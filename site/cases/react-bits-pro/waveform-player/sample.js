const rate = 16000;
const beats = [.49, .49, .98, .49, .49, 1.47];
const notes = [130.81, 164.81, 196, 146.83, 174.61, 220];

// Generate an original, short sample and extract peaks from the same PCM data.
export function createTrack(duration, peaks) {
  const samples = Math.round(duration * rate);
  const wave = new ArrayBuffer(44 + samples * 2);
  const view = new DataView(wave);
  for (const [offset, text] of [[0, "RIFF"], [8, "WAVEfmt "], [36, "data"]]) {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  }
  view.setUint32(4, wave.byteLength - 8, true);
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  view.setUint32(40, samples * 2, true);
  const cycle = beats.reduce((total, beat) => total + beat, 0);
  let note = 0;
  let start = 0;
  for (let i = 0; i < samples; i++) {
    const time = i / rate;
    if (time >= start + beats[note]) {
      start += beats[note];
      note = (note + 1) % notes.length;
    }
    const age = time - start;
    const phase = age * notes[note] * Math.PI * 2;
    const accent = .74 + .26 * Math.sin(time / cycle * Math.PI);
    const attack = Math.min(1, age * 120) * Math.min(1, (beats[note] - age) * 85);
    const tone = (Math.sin(phase) + .28 * Math.sin(phase * 2.01) + .08 * Math.sin(phase * 4)) * Math.exp(-age * 3.2);
    const value = tone * attack * accent * Math.min(1, (duration - time) * 3) * .45;
    view.setInt16(44 + i * 2, Math.round(value * 32767), true);
    const bar = Math.floor(i * peaks.length / samples);
    peaks[bar] = Math.max(peaks[bar], Math.abs(value));
  }
  return URL.createObjectURL(new Blob([wave], { type: "audio/wav" }));
}
