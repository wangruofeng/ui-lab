// All three views use the same mono recording. Analyze the decoded samples once,
// so stepping backwards shows the same waveform as playing the recording.
const clip = new URL("./remotion-made-this-picture-move.mp3", import.meta.url);
const svgNS = "http://www.w3.org/2000/svg";

function envelope(samples, start, length, bins) {
  const stride = Math.floor(length / bins);
  return Array.from({length: bins}, (_, index) => {
    const first = start + index * stride;
    const end = Math.min(samples.length, first + stride);
    let sum = 0;
    for (let i = Math.max(0, first); i < end; i++) sum += Math.abs(samples[i]);
    return sum / stride;
  });
}

function oscilloscope(svg, samples, rate, frames, fps) {
  const trace = svg.querySelector("path");
  const step = 876 / 63;
  const paths = Array.from({length: frames}, (_, frame) => {
    const start = Math.floor((frame / fps - 0.175) * rate);
    const wave = envelope(samples, start, 0.35 * rate, 64);
    const y = wave.map((value, i) => 150 + (i % 2 ? 300 : -300) * value);
    let path = `M12 ${y[0]}`;
    for (let i = 1; i < y.length; i++) {
      const x = 12 + step * i;
      const prev = Math.max(0, i - 2);
      const next = Math.min(y.length - 1, i + 1);
      const x1 = x - step + 0.2 * step * (i - prev);
      const y1 = y[i - 1] + 0.2 * (y[i] - y[prev]);
      const x2 = x - 0.2 * step * (next - i + 1);
      const y2 = y[i] - 0.2 * (y[next] - y[i - 1]);
      path += ` C${x1.toFixed(2)} ${y1.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)} ${x.toFixed(2)} ${y[i].toFixed(2)}`;
    }
    return path;
  });
  return frame => trace.setAttribute("d", paths[frame]);
}

function appendBar(svg, x, width) {
  const bar = document.createElementNS(svgNS, "rect");
  bar.setAttribute("x", x);
  bar.setAttribute("width", width);
  bar.setAttribute("rx", width / 2);
  svg.append(bar);
  return bar;
}

function setHeight(bar, height) {
  bar.setAttribute("height", height);
  bar.setAttribute("y", 150 - height / 2);
}

function voiceNote(svg, samples, rate, frames, fps) {
  const levels = envelope(samples, 0, frames / fps * rate, 64);
  const peak = Math.max(...levels) || 1;
  const width = (884 - 63 * 5) / 64;
  levels.forEach((level, i) => {
    const bar = appendBar(svg, 8 + i * (width + 5), width);
    setHeight(bar, Math.max(10, 210 * Math.sqrt(level / peak)));
  });
  const boundary = svg.querySelectorAll("[data-boundary]");
  return frame => boundary.forEach(stop => stop.setAttribute("offset", frame / (frames - 1)));
}

function mirroredSpectrum(svg, samples, rate, frames, fps) {
  const size = 512;
  const bands = 33;
  let peak = 0;
  for (const sample of samples) peak = Math.max(peak, Math.abs(sample));
  // Only the lowest 33 bins are shown. Three neighboring bins supply the
  // frequency smoothing at the outer edge of the visible spectrum.
  const kernels = Array.from({length: bands + 3}, (_, k) => {
    const cosine = new Float64Array(size);
    const sine = new Float64Array(size);
    for (let j = 0; j < size; j++) {
      const angle = 2 * Math.PI * k * j / size;
      cosine[j] = Math.cos(angle);
      sine[j] = Math.sin(angle);
    }
    return {cosine, sine};
  });
  const spectra = Array.from({length: frames + 2}, (_, index) => {
    const start = Math.floor((index - 1) * rate / fps) - size / 2;
    const bins = kernels.map(({cosine, sine}) => {
      let real = 0;
      let imag = 0;
      for (let j = Math.max(0, -start); j < Math.min(size, samples.length - start); j++) {
        real += samples[start + j] * cosine[j];
        imag += samples[start + j] * sine[j];
      }
      return Math.hypot(real, imag) / (size / 2 * (peak || 1));
    });
    const smoothed = bins.slice();
    for (let pass = 0; pass < 3; pass++) {
      const from = pass === 0 ? bins : smoothed;
      for (let i = 1; i < bins.length - 1; i++) {
        smoothed[i] = (from[i - 1] + from[i] + from[i + 1]) / 3;
      }
    }
    return smoothed;
  });
  const width = (900 - 64 * 8) / 65;
  const bars = Array.from({length: 65}, (_, i) => appendBar(svg, i * (width + 8), width));
  return frame => bars.forEach((bar, i) => {
    const bin = Math.abs(i - 32);
    const energy = (spectra[frame][bin] + spectra[frame + 1][bin] + spectra[frame + 2][bin]) / 3;
    setHeight(bar, Math.max(4, Math.min(300, 450 * Math.sqrt(energy))));
  });
}

const views = {"oscilloscope": oscilloscope, "waveform-progress": voiceNote, "mirrored-spectrum": mirroredSpectrum};

export async function audioPreview(id, art, frames, fps) {
  const response = await fetch(clip);
  if (!response.ok) throw new Error("Recording unavailable");
  const decoder = new OfflineAudioContext(1, 1, 44100);
  const recording = await decoder.decodeAudioData(await response.arrayBuffer());
  const samples = recording.getChannelData(0);
  const render = views[id](art.querySelector("svg"), samples, recording.sampleRate, frames, fps);
  // Pad the final fraction of a frame so each sound loop is exactly 271 frames.
  const buffer = decoder.createBuffer(1, Math.round(frames * recording.sampleRate / fps), recording.sampleRate);
  buffer.copyToChannel(samples.subarray(0, buffer.length), 0);
  let context;
  let gain;
  let source;
  let origin;
  return {
    render,
    async enable() {
      if (!context) {
        context = new AudioContext();
        gain = context.createGain();
        gain.connect(context.destination);
      }
      await context.resume();
    },
    volume(value) {
      if (gain) gain.gain.value = value;
    },
    sync(frame, audible) {
      if (source) {
        source.stop();
        source.disconnect();
        source = null;
      }
      if (!audible || !context) return;
      source = context.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(gain);
      const now = context.currentTime;
      origin = now - frame / fps;
      source.start(now, frame / fps);
    },
    position() {
      return source ? ((context.currentTime - origin) * fps) % frames : null;
    },
  };
}
