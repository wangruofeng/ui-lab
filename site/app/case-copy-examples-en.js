import { copyEn as picksCopyEn } from "../cases/x-picks/cases.js";
import { copyEn as sourceMgStyles15Copy } from "../cases/mg-styles-15/cases.js";
import { copyEn as sourceHyperframesCopy } from "../cases/hyperframes/cases.js";
import { copyEn as sourceHuashuMotionCopy } from "../cases/huashu-motion/cases.js";
import { copyEn as glassCopyEn } from "../cases/liquid-glass/cases.js";
import { copyEn as mapcnCopyEn } from "../cases/mapcn/cases.js";
import { copyEn as microkitCopyEn } from "../cases/microkit/cases.js";
import { copyEn as threeDIconsCopyEn } from "../cases/3dicons/cases.js";
import { copyEn as beautifulUiCopyEn } from "../cases/beautiful-ui/cases.js";
import { copyEn as pixijsCopyEn } from "../cases/pixijs/cases.js";
import { copyEn as lottieWebCopyEn } from "../cases/lottie-web/cases.js";
import { copyEn as zdogCopyEn } from "../cases/zdog/cases.js";
import { copyEn as konvaCopyEn } from "../cases/konva/cases.js";
import { copyEn as twoJsCopyEn } from "../cases/two-js/cases.js";
import { copyEn as matterCopyEn } from "../cases/matter-js/cases.js";
import { copyEn as kineticsCopyEn } from "../cases/kinetics/cases.js";
import { copyEn as animateiconsCopyEn } from "../cases/animateicons/cases.js";
import { copyEn as benchoCopyEn } from "../cases/bencho/cases.js";
import { copyEn as sixtyFpsCopyEn } from "../cases/60fps/cases.js";
import { iconCopyEn } from "../cases/lucide/icon-catalog.js";
import { copyEn as manimCopyEn } from "../cases/manim/cases.js";
import { copyEn as kubaiCopyEn } from "../cases/kubai-icons/cases.js";
import { copyEn as phosphorCopyEn } from "../cases/phosphor-icons/cases.js";
import { copyEn as onetakeCopyEn } from "../cases/onetake/cases.js";
import { copyEn as lemoopuscarCopyEn } from "../cases/lemo-opuscar/cases.js";
import { copyEn as theatreCopyEn } from "../cases/theatre/cases.js";
import { copyEn as motionCanvasCopyEn } from "../cases/motion-canvas/cases.js";
import { copyEn as effectCraftCopyEn } from "../cases/effectcraft/cases.js";
import { copyEn as remotionCopyEn } from "../cases/remotion/cases.js";
import { copyEn as threeCopyEn } from "../cases/three-js/cases.js";
import { copyEn as p5CopyEn } from "../cases/p5-js/cases.js";
import { copyEn as quarksCopyEn } from "../cases/three-quarks/cases.js";
import { motionCopyEn } from "../cases/motion/copy-en.js";
import { gsapEnglish } from "../cases/gsap/catalog.js";

import {englishStoryCopy} from "../cases/dnd-kit/story-catalog.js";
function motion(scene, tip, additionalChecks, before = "") {
  return {
    scene,
    tip,
    criterion: additionalChecks ? `${tip} ${additionalChecks}` : tip,
    notes: [before, before ? tip : ""],
  };
}

export const caseCopyExamplesEn = {
  "mapcn": mapcnCopyEn,
  "microkit": microkitCopyEn,
  "3dicons": threeDIconsCopyEn,
  "beautiful-ui": beautifulUiCopyEn,
  "pixijs": pixijsCopyEn,
  "lottie-web": lottieWebCopyEn,
  "zdog": zdogCopyEn,
  "konva": konvaCopyEn,
  "two-js": twoJsCopyEn,
  "matter-js": matterCopyEn,
  "kinetics": kineticsCopyEn,
  "animateicons": animateiconsCopyEn,
  "x-picks": picksCopyEn,
  "bencho": benchoCopyEn,
  "liquid-glass": glassCopyEn,
  "60fps": sixtyFpsCopyEn,
  "kubai-icons": kubaiCopyEn,
  manim: manimCopyEn,
  "mg-styles-15": sourceMgStyles15Copy,
  "hyperframes": sourceHyperframesCopy,
  "huashu-motion": sourceHuashuMotionCopy,
  "phosphor-icons": phosphorCopyEn,
  "onetake": onetakeCopyEn,
  "lemo-opuscar": lemoopuscarCopyEn,
  "theatre": theatreCopyEn,
  "motion-canvas": motionCanvasCopyEn,
  "effectcraft": effectCraftCopyEn,
  "remotion": remotionCopyEn,
  "three-js": threeCopyEn,
  "p5-js": p5CopyEn,
  "three-quarks": quarksCopyEn,
  motion: motionCopyEn,
  "libraries-dev": {
    gooey: {
      title: "Gooey · Merging and separating buttons",
      tip: "Open the plus menu, then drag the slider and the project card to see how their outlines deform.",
      criterion: "Adjust blur and contrast to compare the bridge between separating buttons. Switch to Melt and drag the two photos together and apart.",
    },
    image: {
      title: "Image generation · From pixels to a photograph",
      tip: "Press Play, then Reveal image to watch the current preset resolve into a photograph. Select Regenerate to run the loading effect again.",
      criterion: "Try Organic, Mechanic and Gradient Sweep and adjust Strength to compare their textures. Reveal a photo, then try hiding and regenerating it.",
    },
    metal: {
      title: "Liquid metal · Cursor-responsive ring",
      tip: "Select Play and keep the pointer outside the round button to watch the highlight travel around its edge. Approach the button from different directions.",
      criterion: "Compare the ring before and after moving the pointer over it. Follow the dent as it tracks the pointer and look for the button’s reflected color on nearby text.",
    },
    "voice-ring": {
      title: "Voice Ring · Color and mono",
      tip: "Use the demo voice to compare Ring and Mono, then switch between Idle, Listening, Speaking and Processing. You can also enable your microphone to drive the effect.",
      criterion: "Play both types and compare how the ribbon deforms and the two mono loops open as the level changes. Switch to Processing and watch the motion continue apart from the speech rhythm. Try the microphone, then switch back to Demo voice and verify that capture stops.",
    },
    "distortion-waves": {
      title: "Distortion Waves · Vertical and center transitions",
      tip: "Confirm the transfer to watch a wave sweep up from the button. Switch to Center and buy credits to see a ring expand from the icon.",
      criterion: "Confirm the transfer and watch the vertical wave reveal the receipt. Switch to Center with the keyboard or pointer, then select Buy to observe the processing state, the ring around the icon and the updated balance. With reduced motion enabled, both transitions use a crossfade.",
    },
    "prompt-card": {
      title: "Prompt card · Traveling border glow",
      tip: "Watch the glow move around the rounded card while the text in its center stays readable.",
      criterion: "Watch the glow travel along all four sides and around the corners. Pause to see the glow fade out, then resume playback to bring it back.",
    },
    "icon-button": {
      title: "Icon button · Compact border glow",
      tip: "Watch how much of a small button the beam covers and how clearly its icon stands out.",
      criterion: "Play the beam and check that it rounds the button corners while the icon stays clear. Pause to see the button's resting outline.",
    },
    "search-bar": {
      title: "Search bar · Bottom-edge beam",
      tip: "Follow the light along the bottom of the search bar and compare it with the top and side edges.",
      criterion: "Watch a complete cycle and check that the light travels along the bottom edge while the top stays still. Pause and resume to see the beam fade out and return.",
    },
    "beam-playground": {
      title: "Border Beam playground · Rotate and pulse",
      tip: "Start playback and switch the family, type, look and color to compare traveling, inner, outer and pixelated light.",
      criterion: "Play Large, Line, Pulse Inner and Pulse Outside. Switch between Glow and Dither and between Colorful and Mono. Check that the preview and copyable code update together, then pause to see the effect fade out.",
    },
    solving: {
      title: "Solving · Turning bands",
      tip: "Watch the bands turn in layers and realign.",
      criterion: "Play until the bands turn out of alignment and back again. Pause to hold the frame.",
    },
    composing: {
      title: "Composing · Rippling bands",
      tip: "Watch the bands ripple out of phase across the sphere.",
      criterion: "Follow one bright band and compare its motion with its neighbors. Pause to hold the wave in place.",
    },
    listening: {
      title: "Listening · Traveling waveform",
      tip: "Watch the waveform move through the orb’s rings.",
      criterion: "Play and follow a crest through the rings. Pause to hold it in place.",
    },
    working: {
      title: "Working · Tilted orbits",
      tip: "Watch particles travel along orbits tilted at different angles.",
      criterion: "Play and follow a bright particle as it passes in front of and behind the orb.",
    },
    searching: {
      title: "Searching · Globe scan",
      tip: "Watch the bright scan sweep across the dotted sphere.",
      criterion: "Play through one sweep, then pause to compare the brightness of the scan and the surrounding dots.",
    },
    connecting: {
      title: "Connecting · Signals between nodes",
      tip: "Watch a network of nodes form and signals travel along its edges.",
      criterion: "Follow a bright signal along an edge. Pause to see which two nodes it connects.",
    },
    weaving: {
      title: "Weaving · Interlaced strands",
      tip: "Watch three strands weave around the orb.",
      criterion: "Follow one strand and see where it crosses the others as the orb moves.",
    },
    breathing: {
      title: "Breathing · Morphing ring",
      tip: "Watch the front-facing ring slowly change shape.",
      criterion: "Play through a cycle and pause to inspect the ring as its outline changes.",
    },
    shaping: {
      title: "Shaping · Geometric outlines",
      tip: "Watch the dotted outline cycle through a circle, triangle and square.",
      criterion: "Play through all three outlines, then pause to inspect an intermediate shape.",
    },
    "orbs-playground": {
      title: "Thinking Orbs playground · States, sizes and cursor gravity",
      tip: "Switch between seven states and two sizes to compare avatar and inline use. On macOS, try cursor gravity.",
      criterion: "Switch states and alternate between 64px and 20px. Check that the preview and snippet update together, then play, pause and copy. On Mac, turn on gravity and move the pointer toward the orb to see it bend while its tip stays put.",
    },
  },
  "react-bits-pro": {
    "cipher-reveal": {
      title: "Cipher Reveal · Decode a scrambled headline",
      tip: "Watch the headline resolve from left to right, then sweep over it to scramble nearby letters.",
      criterion: "Replay from right to left. The last character should settle first while the rest keep their positions.",
    },
    "3d-letter-swap": {
      title: "3D Letter Swap · Flip letters on hover",
      tip: "Move onto the text and off again to see the two faces of each letter trade places.",
      criterion: "Start from the last letter, change flip direction and replay. Edit the text and repeat.",
    },
    "blur-highlight": {
      title: "Blur Highlight · Focus a paragraph and highlight phrases",
      tip: "Replay the entrance to see the paragraph sharpen and four phrases gain a highlight.",
      criterion: "Change direction and increase the highlight delay. Check which edge the color starts from.",
    },
    "receipt-printer": {
      title: "Receipt Printer · Tear off a thermal receipt",
      tip: "Wait for the receipt to feed out. Turn off autoplay and compare a short tug with a full upward pull.",
      criterion: "A short tug returns the paper to its slot. Pull farther or activate Tear receipt and check that the next order number increases by one.",
    },
    "keycaps": {
      title: "Keycaps · Spring-loaded mechanical keys",
      tip: "Compare typing, wave and chord sequences. Hover over the board to pause and press a key yourself.",
      criterion: "In Combo, watch the keys accumulate and release together. Focus a key and press S to see the matching cap travel and return.",
    },
    "comparison-slider": {
      "title": "Comparison Slider \u00b7 Slide to compare tones",
      "tip": "Drag the divider across the apartment balconies to compare color and monochrome.",
      "criterion": "Drag to either end, then fine-tune with the arrow keys. The balcony edges should stay aligned."
    },
    "hover-preview": {
      "title": "Hover Preview · Reveal logos on hover",
      "tip": "Hover over React, TypeScript or Motion, then move across the word to see its logo follow and tilt.",
      "criterion": "Hover over each keyword to see its logo. Set Image position to Below and Max rotation to 0°. Move across the word again and check that the logo follows below it without tilting."
    },
    "text-morph": {
      title: "Text Morph · Slide shared letters into place",
      tip: "Switch between Imagine, Create and Launch. Watch the shared letters glide into place, then compare how the other letters enter and leave in Liquid and Blur.",
      criterion: "Enter two words with shared letters. Choose Click and increase the duration. Check that shared letters glide to their new positions while other letters thin and grow in Liquid or move out of and into focus in Blur. Change the stagger origin and watch the order in which letters begin to move.",
    },
    "glass-coins": {
      title: "Glass Coins · Looping glass coin flips",
      tip: "Follow the purple stream from back to front. Watch the two bright rims appear as a coin turns edge-on. Open Customize and compare the ice-blue Helix with the amber Vortex.",
      criterion: "Switch among Helix, Grid and Vortex and check that the count, colors and motion change together. Change only Pattern to keep the material. Pause and adjust Bevel and Light angle to inspect the rims. Resume playback and click a coin to send a wave of flips through the scene.",
    },
    "arc-list": {
      title: "Arc List · Browse images along a curve",
      tip: "Drag a title slowly to blend two architectural photographs. Move the pointer away and watch the active title fill with purple before the gallery advances.",
      criterion: "Click or scroll to a work. Check that its title settles at the arrow and its photograph and artist credit match. Compare Arc’s blur with Editorial’s fade, then switch to Index for titles alone. On narrow screens, swipe titles sideways and scroll the page vertically.",
    },
    "instrument-dial": {
      title: "Instrument Dial · Compare a sweep and stepped ticks",
      tip: "Switch between a smooth sweep and stepped ticks. Watch the scale fill as the needle overshoots and settles. Press an individual dial to replay it.",
      criterion: "Replay both needle modes on the same dial and check that the needle settles at the same reading. Switch between full-circle, half-circle and 270° scales, then check that the pointer follows the scale. Replay all three to observe the staggered starts.",
    },
    "pin-screen": {
      title: "Pin Screen · Press a relief into a bed of pins",
      tip: "Choose a relief, then move the pointer or press the board with a finger. Pins sink under the contact and rise back as you release.",
      criterion: "Switch words and observe the pins forming the new relief. Sweep over the same area at low and high pressure, then slow the recovery and compare the depth and duration of the dents. Focus the board and press Space to make a dent in the center.",
    },
    "signature": {
      title: "Signature · Record and replay pen strokes",
      tip: "Switch to Sign and draw with a mouse, pen or finger. Go back to Playback to replay your own strokes.",
      criterion: "Draw multiple strokes at different speeds. Return to Playback and confirm that the stroke order and pauses are preserved. Adjust ink width, then clear the pad.",
    },
    "waveform-player": {
      title: "Waveform Player · Seek through an audio waveform",
      tip: "Play Golden Hour. Hover over the waveform to preview a time, then click or drag to seek. Open Customize to try the podcast and inline players.",
      criterion: "Drag to the middle of the track, then use the arrow keys to skip five seconds. Switch to Podcast, hover to see chapter names, and cycle the speed chip through 1×, 1.5× and 2×.",
    },
    "scratch-card": {
      title: "Scratch Card · Reveal a code at a scratch threshold",
      tip: "Move the pointer to tilt the light on the foil, then drag to scratch. By default the remaining foil breaks away at 60%. Click the revealed coupon code to copy it.",
      criterion: "Trace the same patch twice, then scratch fresh foil until the reward appears. Compare Crumble and Fade. Reset the card, press Space to reveal it, then copy the code with the keyboard.",
    },
    "page-flip": {
      title: "Page Flip · Drag a page across the spine",
      tip: "Click the cover to open the architecture photobook. Click the right page to move forward or the left page to turn back. Move outside the preview to close the leaves in sequence.",
      criterion: "Turn the first leaf and watch the photo on its reverse as the spine shifts. Try dragging or using the arrow keys, then switch the trigger to Hover and compare moving across the pages with leaving the preview.",
    },
  },
  animejs: {
    "periodic-table": {
      title: "Inspecting an element in a 3D periodic table",
      tip: "Open hydrogen in the table, dismiss it with Escape, then switch to the sphere or helix. Move the pointer to tilt the scene.",
      criterion: "Four arrangements share one set of elements. Selecting a card reveals its mass, density, melting point and boiling point. Select it again or press Escape to close it.",
    },
    "additive-creature": {
      title: "Steering a pulsing particle creature",
      tip: "Watch it swim, then move toward a corner and stop. Follow the trailing body until the creature starts swimming on its own again.",
      criterion: "169 glowing points pulse out from the center. Moving the pointer takes over, and automatic movement resumes after about 1.5 seconds of inactivity.",
    },
    "circular-drag": {
      title: "Dragging a disc against a circular boundary",
      tip: "Drag the red disc past the right edge, trace the rim upward, then release. You can also focus the disc and hold an arrow key.",
      criterion: "While dragging, the center of the disc stays within 100 pixels of the origin. Dragging farther sideways moves it along the rim. Releasing brings it back to the center.",
    },
    "canvas-fireworks": {
      title: "Launching fireworks at the pointer",
      tip: "Watch the center, then tap two distant points. Compare how the white ring and the colored sparks fade.",
      criterion: "The first press stops automatic bursts. Each press releases 40 sparks and a fading white ring at that point. Focus the canvas and press Space or Enter to launch at the center.",
    },
    "scroll-panels": {
      title: "Scrolling through fourteen numbered panels",
      tip: "Scroll through the first five panels. Watch 02 slide sideways, 04 expand and 05 rotate into place. Scroll back to revisit a handoff.",
      criterion: "The panels run from 01 to 14. Each entrance overlaps the previous one, and reversing the scroll retraces the transition.",
    },
    "breathing-sphere": {
      title: "Watching a sphere breathe in slices",
      tip: "Follow a red edge as it traces a slice. Once the whole sphere is drawn, watch the highlight travel across neighboring layers.",
      criterion: "The outlines of 21 tilted ellipses appear in sequence. Once drawn, the slices continue shifting as a red highlight travels across the sphere.",
    },
    "tile-weave": {
      title: "Watching tiles unfold into a field of lines",
      tip: "Watch the middle of the white square. Follow the tiles as gaps open and they flatten into dashes, then compare the angle of the center and corner dashes.",
      criterion: "A 17 × 17 grid opens from the center. The tiles scatter, flatten and turn through different angles before closing into a solid white square.",
    },
    "ripple-tunnel": {
      title: "Following rounded rings rippling outward",
      tip: "Watch the smallest outline, then one near the edge. Follow a single corner as it rounds off and fades.",
      criterion: "72 outlines appear in order of increasing size. Each rounded square turns a quarter turn, becomes circular, then reverses and fades as the next wave begins.",
    },
    "suzuka-circuit": {
      title: "Tracing the Suzuka circuit with a car",
      tip: "Follow the white car through the hairpin and the crossing. Watch where the line starts again on the next lap.",
      criterion: "The car follows a closed circuit at constant speed and turns with the bends. Each lap lasts five seconds and the stroke advances with the car.",
    },
    "sortable-list": {
      title: "Reordering a list with spring-loaded neighbors",
      tip: "Grab a dotted handle, cross two rows and release. Alternatively, focus a row with Tab and use the arrow keys.",
      criterion: "Ten rows snap at fixed intervals. The grabbed row grows slightly, its neighbors spring aside and the new order persists on release.",
    },
    "rotating-carousel": {
      title: "Dragging a carousel around a cylinder",
      tip: "Drag across the yellow cards, release, then use the previous and next buttons. Watch the edge-on cards move forward.",
      criterion: "Twelve cards form a ring. Dragging rotates the ring, releasing snaps in 30-degree steps and each button advances one card.",
    },
    "onscroll": {
      title: "Tracking matching tokens through a code rewrite",
      tip: "Scroll down over the code, following matching tokens to their new positions in the shorter snippet. Scroll back up to retrace them.",
      criterion: "Scrolling shrinks the block. Shared tokens move, removed tokens scatter and new tokens fade in. Reverse scrolling retraces the change.",
    },
    "onscroll-responsive-scope": {
      title: "Gathering cards differently in wide and tall stages",
      tip: "Scroll inside the stage, change its width and repeat. Follow the first card to see which edge it comes from.",
      criterion: "On wide stages the cards enter from the left and fan out. On tall stages they rise from below at alternating angles and gather into a stack.",
    },
    "svg-line-drawing": {
      title: "Drawing pulsing lines and concentric arcs",
      tip: "Follow the vertical strokes as they grow from their midpoints, then watch where the strokes start on the concentric rings.",
      criterion: "One hundred vertical lines extend and retract from their centers. Fifty concentric circles draw and withdraw their arcs with staggered timing.",
    },
    "scramble-tl": {
      title: "Revealing a title sequence through scrambled characters",
      tip: "Watch the central Introducing resolve, followed by its neighbors and the colored words on the next slide. Replay to compare the three passages.",
      criterion: "Three slides resolve and clear in sequence. The central title emerges outward from its middle and the final version number dissolves.",
    },
    "timeline-50k-stars": {
      title: "Watching a star button reach fifty thousand",
      tip: "Replay and follow the first star, the crowd of cursors and the final press. Watch how the count slows near the milestone.",
      criterion: "Simulated clicks launch stars while the count accelerates and slows. After a pause at 49,999 one final press brings it to 50,000.",
    },
    "planets": {
      title: "Rearranging planet cards across five layouts",
      tip: "Add Jupiter and Saturn, then switch from the grid to stripes and a stack. Open a card and close its detail view.",
      criterion: "Four planets start in a grid. Five layouts share the same collection, which can be shuffled, expanded to eight or reduced. Closing the details returns focus to its card.",
    },
    "additive-fireflies": {
      title: "Scattering fireflies around a held light",
      tip: "Move the light to one side, hold it, then release. Compare the center with the particles around it.",
      criterion: "225 particles follow the pointer. Holding shrinks and brightens the center while widening the particle field. Releasing restores the center and draws the swarm closer.",
    },
    "hover-effects": {
      title: "Hovering six animated text cards",
      tip: "Enter the wave, rotating words and exploding characters in turn, then move away. On touchscreens, press and release. On a keyboard, Tab between cards.",
      criterion: "The six cards slide, ripple, drop, highlight, rotate or scatter their text. On exit the letters settle into place or return to their original brightness.",
    },
    "animejs-v4-logo-animation": {
      title: "Assembling the Anime.js wordmark from a falling line",
      tip: "Follow the falling stroke into the bouncing letters, then watch the 4 and the caption appear. Replay the sequence to catch the transitions.",
      criterion: "The stroke falls and bends, the letters spring up and the js strokes draw in. The 4 sharpens, the caption resolves from the center outward, and the lockup exits.",
    },
    "layered-css-transforms": {
      title: "Following solid and outlined shapes",
      tip: "Track an outlined shape, then find its smaller solid counterpart. Compare when each changes direction or shape.",
      criterion: "A circle, rectangle and triangle each appear in solid and outline form. Each moves and rotates independently as its radius, sides or vertices change.",
    },
    "canvas-2d": {
      title: "Watching warm particles spread and leave trails",
      tip: "Watch the bright center, then follow a single particle as it changes direction. Replay to see the initial burst again.",
      criterion: "Four thousand warm particles start at the same point and move toward successive random targets. Trails fade over several frames and overlapping lights brighten.",
    },
    "timeline-refresh-starlings": {
      title: "Following a flock of starlings through a turn",
      tip: "Watch the outline of the flock, then follow a small cluster at its tail as the front turns.",
      criterion: "Against a gradient sky, 2,500 dark points pursue a moving center with a changing radius. Their staggered movement gathers and stretches the flock.",
    },
    "accordion": {
      title: "Expanding multiple planets in an accordion",
      tip: "Open Mercury, then Venus, and close Mercury. Follow the next heading as each paragraph appears.",
      criterion: "All eight sections start closed and toggle independently. The plus turns into a cross as the paragraph fades into focus.",
    },
    "nav": {
      title: "Moving a shared highlight between planets",
      tip: "Switch from Mercury to Mars, then Neptune. Watch the highlight travel as the description changes below it.",
      criterion: "Mercury starts selected. A single highlight moves and changes color between eight buttons as the active description crossfades.",
    },
    "draggable-infinite-auto-carousel": {
      title: "Taking over an auto-scrolling carousel",
      tip: "Hold a red card until it slows down, drag the other way and release. Follow the sequence past card four.",
      criterion: "Four cards of different widths travel left in a repeating strip. Holding slows the automatic motion, releasing resumes it, and the wheel shifts the strip.",
    },
    "onscroll-sticky": {
      title: "Fanning out a deck as the page scrolls",
      tip: "Scroll inside the stage until the deck sticks, then reverse direction. Follow the individual cards as their faces turn into view.",
      criterion: "The deck turns and fans out with scroll progress. Scrolling back closes it, and hovering an exposed card lifts it farther.",
    },
    "irregular-playback-typewriter": {
      title: "Typing a greeting with uneven keystrokes",
      tip: "Follow the red caret across words and spaces. Replay the line and watch for pauses between keystrokes.",
      criterion: "Letters appear in order while the caret advances one cell at a time. The completed sentence stays visible as the caret blinks.",
    },
    "svg-graph": {
      title: "Revealing a traffic chart alongside its counter",
      tip: "Watch the count in the top right as the curve unfolds. Follow the edge that disappears first at the end of the cycle.",
      criterion: "The curve reveals from left to right as the count reaches 1,145,097. After a hold it wipes away from the left, the number fades and the cycle repeats.",
    },
    "advanced-grid-staggering": {
      title: "Following a ripple across a dot grid",
      tip: "Follow the red dot and watch the nearest white dots move first. Compare the next ripple after the red dot changes position.",
      criterion: "A 41 × 41 grid displaces, grows and settles in order of distance from the red marker. Each cycle starts at a new random position.",
    },
    "timeline-seamless-loop": {
      title: "Tracking a wave around a color wheel",
      tip: "Pick a strip at the top and watch it brighten, move outward and return. Follow the same crest around the rim.",
      criterion: "Five hundred colored strips bend, extend and settle in sequence. The crest makes a continuous circuit in about six seconds.",
    },
    "todo-list": {
      title: "Moving tasks between two lists",
      tip: "Add two tasks, check one and uncheck it. Follow the same row as the two lists make room for it.",
      criterion: "New tasks appear at the top of Pending. Checking and unchecking move the task to the top of its destination. Deleting the last task also collapses its group heading.",
    },
    "grid-columns": {
      title: "Changing grid density and card details",
      tip: "Switch from four columns to three, then to five. Follow a single color tile as it wraps to a new row and its description appears or disappears.",
      criterion: "All 16 tiles retain their order. Three columns reveal the descriptions. Four and five show only the color names. Adding and removing columns stagger the moves in opposite orders.",
    },
    "animatable-follow-cursor": {
      title: "Following the pointer with a staggered particle grid",
      tip: "Move quickly to one side, double back and stop. Watch the center and outer particles catch up.",
      criterion: "All 21 × 21 particles follow the same target. The center arrives before the edges, and the square grid reforms when the pointer rests.",
    },
    "draggable-mouse-scroll-snap-carousel": {
      title: "Snapping cards after a drag or wheel gesture",
      tip: "Release the numbered cards between positions, then try the wheel. Compare where a gentle drag and a fast flick land.",
      criterion: "Dragging moves the strip horizontally. Release snaps it to the card spacing. The wheel also navigates all eight cards.",
    },
    "clock-playback-controls": {
      title: "Driving a rolling clock with one timeline",
      tip: "Play and pause, scrub across a minute boundary and play backward. Watch the seconds and minutes roll together in both directions.",
      criterion: "Pausing holds every digit. Scrubbing still updates them together, reversing counts backward, and normal speed restores the clock's regular pace.",
    },
    "spring-bouncy": {
      title: "Spring Bouncy easing editor",
      tip: "Drag the horizontal handle upward and watch the squares overshoot and settle. Select rotation or scale to see its code.",
      criterion: "Bouncy starts at 0.4 bounce and 500 ms perceived duration, settling in 1240 ms. Editing the parameters updates the curve and all four motions. Reset restores the preset.",
    },
  },
  gsap: gsapEnglish,
  recharts: {
    "compare-two-lines": { title: "Compare values on the same date", tip: "Move along the line and leave the plot.", criterion: "Hover reveals comparison lines and a segment spanning the difference. Leaving restores the primary series." },
    "target-price-chart": { title: "Read labels on a price band", tip: "Sweep across the orange band.", criterion: "The date changes and the actual and target prices appear beside their respective lines." },
    "crosshair": { title: "Follow the pointer with a crosshair", tip: "Move diagonally between ticks.", criterion: "The intersection tracks movement continuously and disappears on exit." },
    "data-snap": { title: "Snap a crosshair to data", tip: "Move horizontally and then vertically.", criterion: "Each axis snaps to the nearest data value independently. Small movements may preserve both values." },
    "axis-ticks-snap": { title: "Snap a crosshair to ticks", tip: "Move back and forth between grid lines.", criterion: "Crossing the midpoint moves the guide to the next tick and keeps the intersection on the grid." },
    "area-chart-range": { title: "Trace a continuous temperature range", tip: "Compare the band on 05-01 and 05-05.", criterion: "The edges follow highs and lows. The first day crosses zero and the band narrows on 05-05." },
    "bar-chart-range": { title: "Separate daily ranges with floating bars", tip: "Move from the first bar to the fifth.", criterion: "The first spans −1 to 10 and the fifth spans 12 to 16, each with its own baseline." },
    "ranged-stacked-bar-chart": { title: "Distinguish touching, overlapping and disjoint intervals", tip: "Compare columns A, B and C.", criterion: "Intervals touch in A, overlap in B and leave gaps in C." },
    "population-pyramid": { title: "Mirror age groups around a baseline", tip: "Compare the two bars for one age group.", criterion: "The groups extend in opposite directions and both sides read as positive percentages." },
    "candlestick": { title: "Separate the body and wicks of a candle", tip: "Hover candles of different colors.", criterion: "Bodies span open and close, wicks reach the extremes and the tooltip lists all four values." },
    "bar-chart-stacked-by-sign": { title: "Split a stack by sign", tip: "Find a column with both positive and negative values.", criterion: "Like signs accumulate together and opposite signs extend away from zero." },
    "stacked-bar-chart-with-horizontal-line": { title: "Compare stack totals with a threshold", tip: "Move across columns and compare their labels with the red line.", criterion: "The labels sum three segments and the threshold stays at 18,000." },
    "banded-chart": { title: "Keep a reference band out of the tooltip", tip: "Move along the magenta curve over the gray area.", criterion: "The band changes width but only the line appears in the legend and tooltip." },
    "scatter-and-line-of-best-fit": { title: "Compare point clouds with fitted lines", tip: "Find points far from the two straight lines.", criterion: "Each series has a matching trend line without extra point markers." },
    "error-bar": { title: "Show uncertainty along both axes", tip: "Compare the horizontal and vertical marks around one point.", criterion: "The two ranges vary independently and the vertical extent can be asymmetric." },
    "joint-line-scatter-chart": { title: "Distinguish connected scatter series", tip: "Compare the lines joining crosses and diamonds.", criterion: "Crosses use straight segments and diamonds use a smooth curve." },
    "multiple-y-axes-scatter-chart": { title: "Read scatter series on two scales", tip: "Point to both groups and compare their vertical axes.", criterion: "Both share the height axis and use separate left and right weight scales." },
    "biaxial-line-chart": { title: "Align two scales by category", tip: "Move horizontally and inspect both vertical axes.", criterion: "A shared category reveals two values plotted against separate scales." },
    "vertical-composed-chart": { title: "Read a horizontal composed chart", tip: "Move vertically across categories.", criterion: "Each row uses a shared numeric horizontal axis for area, bar and line." },
    "bubble-chart": { title: "Align hourly bubbles by weekday", tip: "Compare one hour down the rows and then scan a single day.", criterion: "Seven rows share hourly positions and larger values produce larger bubbles." },
    "funnel-chart": { title: "Trace a conversion funnel", tip: "Move from impressions down to orders.", criterion: "Five stages narrow from 100 to 26 with labels beside their layers." },
    "sankey-custom-node": { title: "Follow branches in a Sankey diagram", tip: "Trace Visit through Page-Click and compare the outgoing branches.", criterion: "Wider ribbons carry more flow. The final labels face inward." },
    "two-level-pie-chart": { title: "Match two rings of categories", tip: "Compare Group A with A1 and A2.", criterion: "The inner 400 slice spans the combined angle of 100 and 300 on the outer ring." },
    "pie-chart-with-needle": { title: "Point into a semicircular gauge", tip: "Move among the three colored sectors.", criterion: "A needle rotates from the same center toward the active sector while the boundaries stay fixed." },
    "nightingale-chart": { title: "Compare directions with equal angles", tip: "Compare south and northeast.", criterion: "All eight angles match. South at 74 extends farther than northeast at 28." },
    "pie-chart-with-customized-label": { title: "Focus pie slices with internal labels", tip: "Move between sectors and then outside.", criterion: "Percentages stay inside their sectors. Inactive slices fade and recover on exit." },
    "treemap-with-padding-and-gaps": { title: "Separate treemap levels with insets", tip: "Compare the parent edges and gaps between siblings.", criterion: "Children sit inside their parent edges and siblings remain visibly separated." },
    "stacked-area-chart": { title: "Read contributions in a stacked area", tip: "Follow each band and compare its upper edge.", criterion: "The top contour tracks the total while each band thickness shows its contribution." },
    "line-chart-connect-nulls": { title: "Break or bridge a missing reading", tip: "Find Page D in both plots.", criterion: "The first line breaks and the second bridges the gap without inventing a data point for D." },
    "line-chart-with-reference-lines": { title: "Cross two fixed guides", tip: "Trace the series past the marked category and the 500 level.", criterion: "The red guides stay fixed while the tooltip moves." },
    "line-chart-negative-values-with-reference-lines": { title: "Locate zero inside a signed plot", tip: "Compare the internal zero lines with the outer axes.", criterion: "The guides meet at the origin as the curve crosses between signs." },
    "bar-chart-with-multi-x-axis": { title: "Group monthly bars by quarter", tip: "Move from March to April.", criterion: "The same columns align with month ticks and a second tier of quarter labels." },
    "bar-chart-with-min-height": { title: "Keep tiny values visible", tip: "Inspect the short bar at Page C.", criterion: "The bar for 8 remains visible and its tooltip retains the original value." },
    "bar-chart-with-pattern-fill": { title: "Distinguish bars by pattern", tip: "Compare four bars in each group with their legend.", criterion: "Gradients and repeating marks remain distinct across bars of different heights." },
    "bar-chart-with-label-background": { title: "Back labels inside stacked bars", tip: "Compare numbers in the upper and lower segments.", criterion: "Each label has its own background with distinct padding and corners." },
    "custom-shape-bar-chart": { title: "Read tapered columns", tip: "Move between the curved peaks.", criterion: "Tips indicate values and bases stay on the baseline. Hover reveals the original reading." },
    "customized-dot-line-chart": { title: "Encode a threshold with faces", tip: "Compare high and low points on the first line.", criterion: "The expression changes above 2,500 while the second line keeps ordinary dots." },
    "specified-domain-radar-chart": { title: "Comparing radar profiles on a fixed scale", tip: "Follow the Math and English axes outward and compare Mike’s and Lily’s profiles.", criterion: "All six subjects share a 0–150 scale. Mike reaches farther on Math, while Lily reaches farther on English." },
    "radial-bar-legend-focus": { title: "Focusing a radial bar from its legend", tip: "Click a colored arc, switch to another item in the legend, then activate that item again.", criterion: "The selected arc and its legend entry retain full opacity. Other entries fade. Legend buttons support selection and reset with the keyboard." },
    "sunburst-theme-colors": { title: "Tracing departments through a sunburst", tip: "Follow Engineering outward to Backend and then API. Hover over each sector to read its value.", criterion: "Engineering, Backend and API occupy successive rings in the same branch color. Their tooltip values are 60, 20 and 12." },
    "custom-tooltip-content": { title: "Adding context to a bar tooltip", tip: "Move between Page A and Page B, then move out of the plot.", criterion: "The tooltip switches from 2400 to 1398 and displays the corresponding merchandise description. It disappears on exit." },
    "composed-responsive-container": { title: "Resizing a composed chart with its container", tip: "Change the window width and watch the bars, line and area realign. Hover over the same category before and after.", criterion: "The chart follows its parent’s width and stays 300 pixels tall. Page A still reports pv as 800 after resizing." },
    "automatic-x-axis-height": { title: "Fitting rotated X-axis labels", tip: "Compare the slanted channel names on the two charts, especially the longer paid-search and social-media labels.", criterion: "Both charts use the same data and label angle. The top chart clips long labels at its fixed axis height. The lower chart measures the labels and reserves space for them." },
    "sync-different-data": { title: "Link charts by the nearest date", tip: "Move from January 1 to January 6 in the upper chart, then to the end of the month.", criterion: "The lower chart samples every fifth day. Only the closest reading within two days is highlighted." },
    "bar-multi-highlight": { title: "Keep multiple bars highlighted", tip: "Click the first bar, then the third, then the first again.", criterion: "The two bars can be highlighted together. The last click clears only the first one." },
    "test-timeline": { title: "Inspect intervals on a task timeline", tip: "Move between the two blue intervals of TEST 1 and compare TEST 2.", criterion: "The active interval has an orange outline and a time range. Color encodes outcome and gaps show waiting time." },
    "wind-rose": { title: "Compare wind speeds by direction", tip: "Move between N and S on the compass and compare the three bands.", criterion: "Each direction stacks three speed ranges. The southern readings are 18, 12 and 5, totaling 35." },
    "waterfall": { title: "Follow a running total in a waterfall", tip: "Move from Revenue to Taxes and Profit. Compare the starting heights.", criterion: "Changes start at the previous endpoint. Taxes subtract 60. The final profit of 280 starts from zero." },
    "box-plot": { title: "Read quartiles and outliers", tip: "Point to boxes A and B and compare the center lines and edges.", criterion: "The medians are 24 and 18 respectively. Red points distinguish outliers from the boxes." },
    "zero-crossing-area": { title: "Split positive and negative areas at zero", tip: "Move across pages B, C and D and watch the fill change at zero.", criterion: "Green marks positive values and red marks negatives. Page C reads −1000 and Page D returns to 500." },
    "dynamic-line-order": { title: "Bring a line forward at crossings", tip: "Hover over legend entries and inspect where the lines cross. Then move away.", criterion: "The active line comes to the front at half opacity. Leaving restores the original order and opacity." },
    "brush-bar-chart": { title: "Selecting a range with a brush", tip: "Narrow the range with the two handles below the bars, then drag the selection sideways.", criterion: "Moving a handle changes the number of visible categories. Panning preserves the window width and updates the bars and labels together." },
    "highlight-and-zoom-line-chart": { title: "Drag to zoom on a dual-axis line chart", tip: "Drag across the plot to inspect cost and impressions in one interval. Choose Zoom Out to restore the full chart.", criterion: "The selection is visible during the drag. Releasing it updates the horizontal domain and each vertical scale. Resetting allows another selection." },
    "synchronized-line-chart": { title: "Synchronized line and area charts", tip: "Move across any chart, then adjust the brush on the middle chart and compare all three axes.", criterion: "The three tooltips report the same category. Adjusting the middle brush changes the visible range on all three charts." },
    "legend-effect-opacity": { title: "Focusing a series from the legend", tip: "Hover over pv and uv in turn, then move away from the legend.", criterion: "The hovered series retains full opacity while the other line drops to half opacity. Both return to full opacity on exit." },
    "line-bar-area-composed-chart": { title: "Comparing four measures on one plot", tip: "Move from Page A to Page B to compare the area, bars, line and points.", criterion: "Area shows amt, bars show pv, the line shows uv and points show cnt. Their shared axes let readers compare heights for a single category." },
    "three-dim-scatter-chart": { title: "Encoding a third variable with marker size", tip: "Point to a star and a triangle. Compare their coordinates, sizes and tooltip values.", criterion: "Shape identifies the school, the axes show stature and weight, and marker area represents score. Hovering reveals all three values." },
    "percent-area-chart": { title: "Reading a percentage area chart", tip: "Move along the axis to compare each category’s total and the shares of x, y and z.", criterion: "Each stack reaches 100%. The tooltip displays the total, the original values and their rounded percentages." },
    "custom-active-shape-pie-chart": { title: "Annotating the active pie sector", tip: "Move between slices and follow the outer ring, center label and leader line.", criterion: "Only the active slice has an outer ring. Group A shows its name in the center and a callout with 400 and 40.00%." },
    "nested-treemap": { title: "Drilling into a nested treemap", tip: "Open data, then render. Use the breadcrumb below the chart to return to a parent.", criterion: "The children fill the plot on each drill-down. Selecting an ancestor restores its level and relative tile areas." },
  },
  "dnd-kit": {
    ...englishStoryCopy,
    "free-drag": { title: "Free dragging", tip: "Drag the button, then release it. With a keyboard, focus the button, press Space and move with the arrow keys.", criterion: "The button follows the pointer or arrow keys and returns to its starting point on release." },
    "drag-handle": { title: "Dragging by a handle", tip: "Try dragging the text, then grab the six-dot handle on the right.", criterion: "Dragging the text leaves the card in place. Dragging the handle moves the whole card." },
    "drop-zone": { title: "Moving into and out of a drop zone", tip: "Drag the button into the box, release when the border lights up, then drag it out again.", criterion: "The target highlights on entry and holds the released button. Dropping outside restores the starting position." },
    "multiple-targets": { title: "Moving between three drop targets", tip: "Drop the button into one box, then drag it into another and watch the active border.", criterion: "Only the current target highlights. Dropping moves the button there and leaves its previous target empty." },
    "vertical-list": { title: "Sorting a vertical list", tip: "Drag item 1 below item 2, or focus item 1 and press Space, Arrow Down and Space.", criterion: "The first two items read 2, 1 after the drop. Scroll down to reach all 100 items." },
    "horizontal-list": { title: "Sorting a horizontal list", tip: "Drag the first card past the second one, then release. Scroll sideways to reach the other cards.", criterion: "Neighbors move sideways to make room. All ten cards stay in one row in their new order." },
    "sortable-grid": { title: "Sorting across grid rows", tip: "Drag item 1 onto a card in the next row and follow the numbers in both rows.", criterion: "Neighboring cards fill the gap across rows and all twenty numbers remain present exactly once after the drop." },
  },
  "magic-ui": {
    "rainbow-button": { tip: "Watch the colors travel around the border and through the glow below.", criterion: "Watch the colors travel around the border and through the glow below." },
    "shimmer-button": { tip: "Follow the moving highlight, then press and hold to see the button depress.", criterion: "Follow the moving highlight, then press and hold to see the button depress." },
    "ripple-button": { tip: "Click opposite ends and watch each blue ripple spread from the pointer.", criterion: "Click opposite ends and watch each blue ripple spread from the pointer." },
    "pulsating-button": { tip: "Watch the translucent ring expand 8px beyond the button and contract every 1.5 seconds.", criterion: "Watch the translucent ring expand 8px beyond the button and contract every 1.5 seconds." },
    "interactive-hover-button": { tip: "Hover and leave to compare the expanding dot, shifting label and arrow.", criterion: "Hover and leave to compare the expanding dot, shifting label and arrow." },
    "aurora-text": { tip: "Compare Ship with beautiful as the gradient moves inside the second word.", criterion: "Compare Ship with beautiful as the gradient moves inside the second word." },
    "retro-grid": { tip: "Track a horizontal line and compare grid spacing near and far.", criterion: "Track a horizontal line and compare grid spacing near and far." },
    "hyper-text": { tip: "Hover over HOVER ME! once it settles. Random characters resolve into the original from left to right.", criterion: "Hover over HOVER ME! once it settles. Random characters resolve into the original from left to right." },
    "text-3d-flip": { tip: "Hover over the sentence. Characters flip upward in sequence from the first letter and settle in place.", criterion: "Hover over the sentence. Characters flip upward in sequence from the first letter and settle in place." },
    "word-rotate": { tip: "Watch Word move down and out before Rotate drops into the same position from above.", criterion: "Watch Word move down and out before Rotate drops into the same position from above." },
    "spinning-text": { tip: "Follow a bullet around the circle. The letters keep their spacing as the ring rotates.", criterion: "Follow a bullet around the circle. The letters keep their spacing as the ring rotates." },
    "interactive-grid-pattern": { tip: "Sweep across the slanted grid, pause on a cell and leave. Earlier cells fade while the current one stays highlighted.", criterion: "Sweep across the slanted grid, pause on a cell and leave. Earlier cells fade while the current one stays highlighted." },
    "animated-grid-pattern": { tip: "Watch a square fade in and out. Other squares light up at staggered times in new positions.", criterion: "Watch a square fade in and out. Other squares light up at staggered times in new positions." },
    "grid-pattern": { tip: "Compare filled squares with the grid lines and inspect the fading edges.", criterion: "Compare filled squares with the grid lines and inspect the fading edges." },
  },
  "embla-carousel": {
  "default": {
    "tip": "Advance to the last slide, then return using the first dot.",
    "criterion": "Advance to the last slide, then return using the first dot."
  },
  "loop": {
    "tip": "Advance past the last slide to wrap back to the first.",
    "criterion": "Advance past the last slide to wrap back to the first."
  },
  "right-to-left": {
    "tip": "Advance and watch the next slide enter from the left.",
    "criterion": "Advance and watch the next slide enter from the left."
  },
  "slides-to-scroll": {
    "tip": "Advance one page to move two slides together.",
    "criterion": "Advance one page to move two slides together."
  },
  "drag-free": {
    "tip": "Flick the track and let it coast to rest between slides.",
    "criterion": "Flick the track and let it coast to rest between slides."
  },
  "drag-free-snap": {
    "tip": "Flick and release to coast into a snap position.",
    "criterion": "Flick and release to coast into a snap position."
  },
  "align": {
    "tip": "Select the first and last slides and inspect the space beside the centered card.",
    "criterion": "Select the first and last slides and inspect the space beside the centered card."
  },
  "variable-widths": {
    "tip": "Drag through cards of different widths and follow the position counter.",
    "criterion": "Drag through cards of different widths and follow the position counter."
  },
  "y-axis": {
    "tip": "Drag vertically and use a dot to jump to its slide.",
    "criterion": "Drag vertically and use a dot to jump to its slide."
  },
  "slides-per-view": {
    "tip": "Resize the viewport to compare how many slides fit at once.",
    "criterion": "Resize the viewport to compare how many slides fit at once."
  },
  "thumbnails": {
    "tip": "Select a thumbnail and check that its highlight follows the main slide.",
    "criterion": "Select a thumbnail and check that its highlight follows the main slide."
  },
  "accessibility": {
    "tip": "Tab to a navigation button and press Enter to update the live announcement.",
    "criterion": "Tab to a navigation button and press Enter to update the live announcement."
  },
  "autoplay": {
    "tip": "Watch the timer, pause playback and resume automatic paging.",
    "criterion": "Watch the timer, pause playback and resume automatic paging."
  },
  "auto-scroll": {
    "tip": "Toggle continuous movement and compare it with stepping by one page.",
    "criterion": "Toggle continuous movement and compare it with stepping by one page."
  },
  "auto-height": {
    "tip": "Switch between cards and follow the viewport height and controls.",
    "criterion": "Switch between cards and follow the viewport height and controls."
  },
  "fade": {
    "tip": "Advance through photos and watch them crossfade in place.",
    "criterion": "Advance through photos and watch them crossfade in place."
  },
  "class-names": {
    "tip": "Drag and select slides to inspect styles driven by state classes.",
    "criterion": "Drag and select slides to inspect styles driven by state classes."
  },
  "parallax": {
    "tip": "Drag slowly and compare the movement of the image with its frame.",
    "criterion": "Drag slowly and compare the movement of the image with its frame."
  },
  "scale": {
    "tip": "Drag slowly to see adjacent slides grow toward the center.",
    "criterion": "Drag slowly to see adjacent slides grow toward the center."
  },
  "opacity": {
    "tip": "Drag slowly and watch slides fade as they move away from the center.",
    "criterion": "Drag slowly and watch slides fade as they move away from the center."
  },
  "progress": {
    "tip": "Flick the carousel and follow its progress through the glide.",
    "criterion": "Flick the carousel and follow its progress through the glide."
  },
  "lazy-load": {
    "tip": "Open an unvisited slide and watch the loader give way to its image.",
    "criterion": "Open an unvisited slide and watch the loader give way to its image."
  },
  "scroll-bar": {
    "tip": "Drag the scrollbar to seek, then drag the track and watch the thumb follow.",
    "criterion": "Drag the scrollbar to seek, then drag the track and watch the thumb follow."
  },
  "infinite-scroll": {
    "tip": "Reach the end, wait for more slides and continue scrolling.",
    "criterion": "Reach the end, wait for more slides and continue scrolling."
  },
  "ios-style-picker-default": {
    "tip": "Drag the hour and minute wheels separately and check their endpoints.",
    "criterion": "Drag the hour and minute wheels separately and check their endpoints."
  },
  "ios-style-picker-loop": {
    "tip": "Drag hours or minutes past the endpoint and watch the wheel wrap.",
    "criterion": "Drag hours or minutes past the endpoint and watch the wheel wrap."
  }
},
  lucide: {
    ...iconCopyEn,
    "find-by-tag": {title: "Find icons by use and preview with the keyboard", tip: "Search for lens, navigate with Up or Down, and press Enter to preview.", criterion: "Names and tags match in the six-icon sample. Clearing an empty search result restores the list."},
    "file-type-label": {title: "Fit a file type inside an icon", tip: "Replace JS with PDF or HTML and compare the 48px and 24px previews.", criterion: "Long labels shrink within the outline. Clearing the label leaves the file shape visible."},
    "stroke-placement": {title: "Place a stroke relative to its path", tip: "Compare the ring diameters as you move the stroke inside, outside or across the dashed circle.", criterion: "For a 14px reference diameter and a 2px stroke, centered, inside and outside placement produce outer diameters of 16, 14 and 18px."},
    "inherit-color": {title: "Let icons inherit the text color", tip: "Change the parent text color and compare the two inbox labels.", criterion: "Both labels change color. Only the currentColor envelope follows the text."},
    "folder-family": {title: "Find the shared outline in a folder family", tip: "Switch folder variants and dim the shared outline to isolate their modifiers.", criterion: "All three share the folder path. Add and Remove overlay a plus and minus respectively."},
    "accessible-icon-button": {title: "Keep an icon-only button named", tip: "Hide the text, focus Favorite with Tab and toggle it with Space. Inspect its name and pressed state.", criterion: "The icon stays hidden from assistive technology. Favorite keeps its name as its pressed state changes."},
    "scan-portrait": {title: "Position a portrait inside a scanner", tip: "Drag inside the frame or move the portrait with the coordinate sliders.", criterion: "The portrait is centered at (6, 6). Each slider moves only one axis while the frame stays fixed."},
    "half-star-rating": {title: "Display half-star ratings", tip: "Click either half of a star or use the slider and compare the full and partial stars.", criterion: "At 2.5, two full stars and one half star are highlighted. All five positions remain visible at both endpoints."},
    "curve-tangent": {title: "Join two curves smoothly", tip: "Adjust the right handle until the dashed guides form a straight line. Inspect the curve at actual size.", criterion: "At 11px the tangents align. Moving the handle above or below introduces a kink."},
    "corner-radius": {title: "Size corner radii to the shape", tip: "Compare sharp, uniform and size-specific corners on the two rectangles.", criterion: "By size uses 2px on the large rectangle and 1px on the small one. Uniform uses 2px on both."},
    "unread-mail": {title: "Show unread mail with a badge", tip: "Toggle the unread state and watch the upper-right corner of the envelope.", criterion: "The badge disappears when the message is read. The envelope stays in place."},
    "pixel-grid": {title: "How does a half-pixel offset affect sharpness?", tip: "Move a 2px line horizontally and inspect its edges at both scales.", criterion: "At half a pixel, both edges cover half a pixel column. At one pixel, both edges are sharp again."},
    "stroke-endings": {title: "Shape stroke caps and joins", tip: "Change the cap at each end, then change the join at the top.", criterion: "The cap affects both ends. The join affects only the top corner."},
    "canvas-safe-zone": {title: "Measure clipping at the canvas edge", tip: "Increase the circle radius and inspect the clearance around its stroke.", criterion: "At radius 10px the 2px stroke leaves 1px of clearance. At radius 12px it is clipped by 1px on each side."},
    "stroke-scaling": {title: "Should strokes scale with the icon?", tip: "Enlarge the camera from 24px to 48px, then toggle fixed strokes.", criterion: "At 48px a 2px stroke renders at 4px by default and 2px with fixed strokes."},
    "spacing-probe": {title: "Measure a gap with a 2px dot", tip: "Drag the dot between the strokes or move it with the arrow keys.", criterion: "A 2px dot fits in a 2px gap. Reduce the gap to 1px to see the overlap."},
    "visual-weight": {title: "Compare visual weight at equal stroke widths", tip: "Compare the calculator with the circle and square, then blur the icons to see where ink clusters.", criterion: "Keep size, position and stroke width constant. Inspect the keypad when blurred."},
  },
  "radix-primitives": {
    "toggle-group": {
      "title": "Clear an exclusive alignment choice",
      "tip": "Click the selected center button to clear it. Move with the arrow keys and press Space to select.",
      "criterion": "The group allows an empty selection. Moving focus alone preserves the selection."
    },
    "one-time-password-field": {
      "title": "Enter or paste a six-digit code",
      "tip": "Type digits in the first slot and watch focus advance. Clear the fields and paste a six-digit sample code.",
      "criterion": "The six input values combine into one hidden field."
    },
    "progress": {
      "title": "Animate a progress update",
      "tip": "Open or reload the page to watch the indicator advance.",
      "criterion": "The initial value is 13. After half a second it becomes 66 and the white fill transitions to match."
    },
    "navigation-menu": {
      "title": "Switch navigation panels",
      "tip": "Hover Learn, then Overview. Press Escape to dismiss.",
      "criterion": "The shared viewport switches link groups and the indicator follows the active trigger."
    },
    "dialog": {
      "title": "Edit profile fields in a dialog",
      "tip": "Open Edit profile, change the name and username, then select Save changes.",
      "criterion": "Focus enters the name field and returns to the trigger on close. Reopening shows the original example values."
    },
    "tooltip": {
      "title": "Discover an icon action with a tooltip",
      "tip": "Hover over the plus, move away, then Tab to the button and dismiss with Escape.",
      "criterion": "Both hover and keyboard focus reveal Add to library. Escape dismisses it while preserving focus."
    },
    "switch": {
      "title": "Toggle airplane mode",
      "tip": "Click the Airplane mode label, focus the switch and press Space.",
      "criterion": "The thumb moves with the checked state and returns when the switch is turned off."
    },
    "accordion": {
      "title": "Navigate and collapse an accordion",
      "tip": "Use the arrow keys to focus the second question, then press Enter twice.",
      "criterion": "Opening a question closes the previous one. All questions can be collapsed."
    },
    "collapsible": {
      "title": "Reveal the remaining starred repositories",
      "tip": "Click the disclosure button, then press Space to collapse the list.",
      "criterion": "The first repository stays visible while the other two appear or disappear."
    },
    "select": {
      "title": "Type ahead in a grouped select",
      "tip": "Open Food, type br to focus Broccoli, then press Down and Enter.",
      "criterion": "Navigation skips the disabled Carrot and the trigger displays Courgette."
    },
    "password-toggle-field": {
      "title": "Reveal and conceal a password",
      "tip": "Enter sample text, click the eye toggle, then use the keyboard to hide it.",
      "criterion": "Toggling visibility preserves the input value."
    },
    "tabs": {
      "title": "Switch account panels with arrow keys",
      "tip": "Focus Account, press Right to open Password, then press Left to return.",
      "criterion": "The focused tab becomes selected and displays its corresponding form."
    },
    "alert-dialog": {
      "title": "Confirmation dialog and focus return",
      "tip": "Open Delete account, explore the actions with Tab, then press Escape.",
      "criterion": "Cancel initially receives focus. Focus cycles inside the dialog and returns to the trigger on dismissal."
    },
    "scroll-area": {
      "title": "Scroll through version tags",
      "tip": "Scroll inside the version list or hover and drag the scrollbar thumb to the bottom.",
      "criterion": "The thumb follows the list from beta.50 to beta.1."
    },
    "radio-group": {
      "title": "Choose view density with arrow keys",
      "tip": "Focus Default, press Down to select Comfortable, then click the Compact label.",
      "criterion": "Arrow navigation selects the focused density, with exactly one option checked."
    },
    "toolbar": {
      "title": "Keyboard formatting toolbar",
      "tip": "Enter with Tab, move with the arrow keys and press Space to toggle formatting.",
      "criterion": "Moving focus preserves selection. Bold and italic can coexist; alignments are exclusive."
    },
    "context-menu": { title: "Open a menu at the pointer", tip: "Right-click inside the dashed area, toggle Show Full URLs and open it again elsewhere.", criterion: "The menu adjusts to the available space and remembers the check mark. Escape closes it." },
    "dropdown-menu": { title: "Switch profiles in a dropdown menu", tip: "Select Colm Tuite under People, reopen and choose Pedro Duarte.", criterion: "Only one profile has a dot. Open More Tools with the keyboard and press Left to return." },
    "hover-card": { title: "Keep a hover card open while reading", tip: "Pause over the avatar, move into the profile and then leave both.", criterion: "A quick pass does not open the card. Moving into it keeps it visible until the pointer leaves." },
    "menubar": {
      "title": "Navigate a desktop menu bar",
      "tip": "Open File and use arrow keys to switch to Edit or enter the Share submenu.",
      "criterion": "Left returns from Share to its parent. Escape closes the menu."
    },
    "toast": {
      "title": "Swipe or release a notification",
      "tip": "Click Add to calendar. Try a short drag to the right, then a longer one.",
      "criterion": "A short swipe springs back; a swipe past the threshold dismisses the toast."
    },
    "popover": {
      "title": "Popover collision and animation",
      "tip": "Open and close the dimensions panel. Scroll down inside the purple area and reopen it.",
      "criterion": "The panel flips above or below its trigger according to available space."
    },
    "checkbox": {
      "title": "Checked and unchecked states",
      "tip": "Click the checkbox or its label, or focus it and press Space.",
      "criterion": "A centered check mark appears when checked. The box is empty when unchecked."
    },
    "form": {
      "title": "Required and invalid field feedback",
      "tip": "Submit an empty form, then enter an invalid email and submit again. Correct the address.",
      "criterion": "The email messages distinguish missing and malformed input; the question field validates independently."
    }
  },
  "utopia": {
    "fluid-space": {"title": "Pair two spacing steps", "tip": "Sweep from 360 to 1240 and compare s, l and s-l.", "criterion": "The default s-l pair moves from 18px to 40px, reaching 29px at 800px."},
    "fluid-grid": {"title": "Derive a grid width from its gutters", "tip": "Move to the right endpoint and change 12 columns to 8.", "criterion": "The default cap falls from 1240px to 840px. At this endpoint each column is 60px wide."},
    "fluid-clamp": {"title": "Reverse a fluid length", "tip": "Set lengths to 40 and 18, then choose container units.", "criterion": "As width increases the length falls from 40px to 18px. The slope stays negative as vw changes to cqw."},
    "fluid-type-scale": {
      title: "Explore a fluid type scale",
      tip: "Set the endpoint sizes and ratios, then vary the preview width to inspect each type step.",
      criterion: "Match the configured scales at both endpoints and interpolate continuously between them.",
    },
  },
  "cubic-bezier": {
    "easing-curves": {
      title: "Compare two easing curves",
      tip: "Move the control points, select a reference curve, and play both tracks together.",
      criterion: "Use the same distance and duration for both tracks. After editing, replay to check how the curve affects motion.",
    },
  },
  "aceternity-ui": {
    "team-sections": {
      title: "Team Sections",
      tip: "Drag photos in the team album, then switch to the profile cards and compact roster to compare how much information fits on screen.",
      criterion: "Check the photo drag and release behavior, the order in which profile cards appear, and how portraits and biographies reflow on narrow screens. Keep all profiles readable with reduced motion.",
    },
    "cta-sections": {
      title: "CTA Sections",
      tip: "Switch between seven layouts to see how gradients, galleries, grids, and portraits draw attention to the call to action.",
      criterion: "Switch layouts and focus the buttons with the keyboard. Check the order of text, images, and actions on narrow screens. Hover or focus a portrait to reveal its label.",
    },
    "logo-clouds": {
      title: "Logo Clouds",
      tip: "Switch between single and multiple rows, swapping marks, blur, spotlight, marquee, and flip layouts.",
      criterion: "Check all seven layouts. Run only the selected example, keep the logos aligned on narrow screens, and verify keyboard and reduced-motion behavior.",
    },
    "compare-slider": {
      title: "Compare Slider · Bend the divider between two pages",
      tip: "Drag across the screenshots. Reverse direction to see the divider flex, colors split, and particles scatter.",
      criterion: "Release to straighten the divider and clear the images. Check arrow keys and reduced motion.",
    },
    "speed-counter": {
      title: "Speed Counter",
      tip: "Choose New number and watch each digit roll sideways. Faster digits leave a stronger blur.",
      criterion: "Keep currency and separators sharp. Rapid changes settle on the latest amount. Show it immediately with reduced motion.",
    },
    "direction-aware-selection": {
      title: "Direction Aware Selection",
      tip: "Enter the icons and words in the introduction from different edges. Watch the selection bounds, size labels, and logo colors.",
      criterion: "Align the frame with the individual icon or word after resizing or wrapping. Keep the icon monochrome when hovering over a word. Check each entry edge, keyboard focus, and reduced motion.",
    },
    "liquid-carousel": {
      title: "Liquid Carousel",
      tip: "Use the buttons below the photo, swipe, or press the arrow keys to watch one image ripple and break into droplets as the next image appears underneath.",
      criterion: "Reverse the flow when moving back. Keep the caption and image in sync after rapid input and switch directly with reduced motion.",
    },
    lens: {
      title: "Inspect photo details with a movable lens",
      tip: "Hover over the Apple Vision Pro card, then switch to the static lens and React component examples.",
      criterion: "Compare the pointer-following and fixed lenses. Inspect how the content of the card is magnified.",
    },
    "direction-aware-hover": {
      title: "Enter an image card from different directions",
      tip: "Move into and out of the card from each edge and watch how the image and caption respond.",
      criterion: "Match the motion to the entry and exit edges. Make the caption available with touch and keyboard input.",
    },
    "compare": {
      title: "Compare two images with a slider",
      tip: "Explore hover, drag, and autoplay to reveal differences between two images in the same frame.",
      criterion: "Keep both image layers aligned and verify the divider position in hover, drag, and autoplay modes.",
    },
  },
  "motion-primitives": {
    accordion: motion("Frequently asked questions", "Select a heading to expand its content and move the items below it.", "Allow only one open item in the group. Keep aria-expanded and content accessibility in sync, and test rapid switching.", "Select a heading. Its content and the items below jump into place."),
    disclosure: motion("Shipping information", "Select the button to reveal or collapse the content below it.", "Keep the trigger in place and remove links and buttons inside collapsed content from keyboard focus order.", "Select the button. All of the extra information appears or disappears at once."),
    dialog: motion("Notification settings", "Open the dialog to see the scrim fade in and the form move up a short distance.", "Use a native dialog or equivalent modal semantics. Support Escape and return focus to the trigger. Skip the animation when reduced motion is enabled.", "Open the dialog. The scrim and the form appear at the same instant."),
    "morphing-dialog": motion("Route details", "Share position, size, or imagery between the card and the detail view. Verify Escape to close, focus restoration, and reduced motion."),
    "morphing-popover": motion("Trip notes", "Expand and collapse the editor from its trigger. Check narrow-screen boundaries, Escape to close, and input focus."),
    "animated-background": motion("Traffic trends", "Slide one shared background between options. During rapid switching, update the semantic selection and content immediately and keep the background aligned with the latest selection."),
    "animated-group": motion("Import history", "Select Show records to reveal three entries in reading order.", "Limit the delay between entries so the whole group becomes readable quickly. Allow clearing and replay while preserving the original DOM order.", "Select Show records. All three entries appear at once."),
    carousel: motion("Weekend destinations", "Choose a destination to slide the old image out and the new one in from the matching direction.", "Use opposite directions for previous and next. Keep direct selection, a clear selected state, and keyboard controls. Avoid autoplay.", "Choose a destination. The entire image and caption change instantly."),
    "transition-panel": motion("Create a project", "Move forward and backward to see the panels travel in opposite directions.", "Disable interaction with the outgoing form, preserve entered values, and keep step navigation and focus stable.", "Switch steps. The entire form changes instantly."),
    "toolbar-dynamic": motion("Canvas tools", "Switch tools to see contextual actions move a short distance into or out of the shared toolbar.", "Keep persistent tools and their selection states stable. Animate only the contextual area and make actions available immediately.", "Switch tools. The action list underneath changes instantly."),
    "toolbar-expandable": motion("Sharing actions", "Select More actions to expand Export and Copy from the same toolbar.", "Keep the trigger in place. Expose secondary actions promptly when expanded and remove them from the focus order when collapsed.", "Select More actions. The entire row of buttons appears at once."),
    "animated-number": motion("Fundraising progress", "Select Update to count continuously to the exact amount.", "Keep thousands separators and tabular digits. On another update, resume from the current value. Announce only the final value to screen readers.", "Select Update. The amount jumps from one value to the other."),
    "sliding-number": motion("Minutes until departure", "Select Refresh to see only the changed digits roll while the other positions stay still.", "Clip each digit separately and reverse direction for increases and decreases. Keep units and separators stable.", "Select Refresh. Several digits change at once."),
    "spinning-text": motion("Studio wordmark", "Select Play to spin the ring of text around a stationary mark.", "Space the letters evenly around the circle and rotate only the outer ring. Provide a pause control and a readable static version without autoplay.", "Select Play. The wordmark changes color and stays in place."),
    "text-effect": motion("Exhibition opening", "Select Replay to fade in the phrase in reading order.", "Use a short movement and staggered word fades, limit the total duration, and expose the full sentence to assistive technology.", "Select Replay. The whole sentence appears at once."),
    "text-loop": motion("Ticket status", "Select Switch to move the old status up and bring the new status in from below.", "Alternate status labels in a clipped window of fixed height. Keep statuses distinguishable without motion, and prevent overlaps during rapid changes.", "Select Switch. The status label changes instantly."),
    "text-morph": motion("View names", "Select Switch to slide shared letters to their new positions and animate the other characters in or out.", "Match characters by identity and animate shared letters from their measured positions. Always expose the complete new word to assistive technology.", "Select Switch. The whole word changes at once."),
    "text-roll": motion("List sorting", "Select Switch to roll the sort label to the next option one character at a time.", "Reserve this effect for short labels. Roll out the old character before showing the new one. Keep an accessible label and switch instantly under reduced motion.", "Select Switch. The entire sort label changes at once."),
    "text-scramble": motion("Pickup code", "Select Generate to scramble characters briefly before they resolve from left to right.", "Limit the scramble duration and character set. Make the final characters match exactly. Keep intermediate frames out of screen reader output and prevent them from being copied as a code.", "Select Generate. The new passcode appears all at once."),
    "text-shimmer": motion("Document export", "Select Start to sweep a highlight across the status text once.", "Keep the highlight inside the glyphs. Maintain a readable status label and avoid repeated sweeps or low contrast.", "Select Start. A static loading message appears."),
    "text-shimmer-wave": motion("File sync", "Select Replay to send a wave of highlights through the characters.", "Apply a per-character delay to decorative characters, keep the status readable throughout, and stop after one sweep.", "Select Replay. The entire line lights up at once."),
    "image-comparison": motion("Photo color comparison", "Drag the slider to compare warm and cool colors at the same boundary.", "Align images with identical dimensions and cropping. Map the native slider value to the clipping boundary and preserve keyboard operation.", "Drag the slider. The entire image switches between warm and cool at the midpoint."),
    "in-view": motion("Exhibition guide", "Scroll inside the box to see the guide move up, fade in, and sharpen.", "Use the demo's scroll container as the observation root and leave room near the bottom to trigger the effect. Allow replay by scrolling back to the top and respect the system's reduced-motion setting.", "Scroll down inside the panel. The guide text appears without a transition."),
    "infinite-slider": motion("Gallery labels", "Select Play to scroll the labels at a steady speed and wrap the end back to the start.", "Duplicate the decorative sequence and match spacing at the seam. Drive the loop with transform, provide a pause control, and hide repeated content from screen readers.", "Select Play. After the last card, the whole row jumps back to the start."),
    "progressive-blur": motion("Saved places", "Scroll the list to see content soften near the edge.", "Overlay a limited band of static layered blur along the scroll edge. Remove the edge cue at the end of the list and keep the overlay from blocking interaction.", "Scroll the list. A hard edge clips the content at the bottom."),
    "scroll-progress": motion("Reading progress", "Scroll the article to watch the progress bar advance with your reading position.", "Normalize the scroll range to 0–1 and show progress with horizontal scaling. Handle content without overflow, zoom, and keyboard scrolling.", "Scroll the article and gauge your progress from a percentage that updates in steps."),
    "border-trail": motion("File import", "Trigger the effect to send a short highlight once around the control.", "Keep the border thickness fixed while the highlight moves along it. Support replay from the keyboard and reduced motion.", "Trigger the effect. The entire border lights up at once."),
    cursor: motion("Canvas sampling", "Move the pointer to follow the sampling marker and read its coordinates.", "Keep the native pointer, align the marker to local coordinates, and reset on exit. Provide a designated sample position for touch and keyboard input.", "Move the pointer. The sample marker stays in the center of the canvas."),
    dock: motion("Workspace shortcuts", "Hover or focus a shortcut to lift and enlarge it while adjacent icons respond slightly.", "Scale with transform so the hit area and layout stay fixed. Give keyboard focus equivalent feedback and preserve click-to-select behavior.", "Hover or focus an icon. Only the color changes."),
    "glow-effect": motion("Ambient lighting", "Trigger the effect to reveal a soft, localized colored glow.", "Use a pre-rendered radial gradient and animate opacity and a small amount of scale. Keep the glow clear of the label and turn it off when the state changes.", "Trigger the effect. A flat color replaces the original background."),
    magnetic: motion("Save shortcut", "Move the pointer over the button to draw its contents toward it, then move away to re-center them.", "Keep the hit target fixed and cap movement of its contents. Preserve the action on touch and keyboard and with reduced motion.", "Move the pointer. Only the button background changes."),
    spotlight: motion("Night display", "Move the pointer to illuminate the details beneath the spotlight.", "Track the pointer within the card and let clicks pass through the decoration. Provide a fixed keyboard preview and keep the text legible.", "Move the pointer. The spotlight stays in the center."),
    tilt: motion("Material sample", "Move the pointer to tilt the card on two axes.", "Limit rotation on both axes and keep the hit area stable. Reset on pointer exit and provide a fixed-angle keyboard preview.", "Move the pointer. The sample card stays flat."),
  },
  "break-ui": {
    "team-member-row": {
      tip: "Switch to edge-case data to compare the same member row's layout and wording before and after the fixes.",
      criterion: "Use one data entry point for regular and edge-case records. Cover at least a long name, an email address without spaces, and a count of one project. At narrow widths, verify the full email is readable, the avatar and badge retain their sizes, and the count reads “1 project.” Check missing fields, empty lists, and large counts separately.",
      outline: [
        "Set min-width: 0 on the text column so a long email address can wrap when needed.",
        "Keep the avatar and role badge at fixed sizes and top-aligned after the text wraps.",
        "Use singular or plural according to the project count, with a thousands separator for large counts.",
      ],
    },
    "missing-member-fields": {
      tip: "Switch to a record with a missing name and avatar to see the email address become the primary identifier.",
      criterion: "Test actual missing values and blank strings for name, avatar, and role. Use the email address when a name is missing, show a recognizable avatar placeholder, and omit the empty badge.",
    },
    "multilingual-names": {
      tip: "Switch to names with emoji and Arabic script to compare avatar initials and name punctuation.",
      criterion: "Test initials with emoji containing skin-tone modifiers and zero-width joiners. Keep the full grapheme intact. Use automatic text direction for Arabic names and check punctuation such as parentheses.",
    },
    "project-counts": {
      tip: "Compare 0 projects, 1 project, and 1,284 projects to check plurals and thousands separators. Select Edge cases again to switch back.",
      criterion: "Use the target locale's plural rules and number formatter. Verify 0 projects, 1 project, and 1,284 projects, and check that counts remain legible on narrow screens.",
    },
    "empty-member-list": {
      tip: "Switch the member data to an empty array and compare a blank area with an explicit empty state.",
      criterion: "Test an empty array and a populated list through the same data entry point. Keep the list region and show a clear message when empty. Restore the member rows when data returns.",
    },
    "pagination-boundary": {
      tip: "The edge-case data exactly fills a page of three records. Try Next on the left, then switch back to four regular records and check that both sides paginate.",
      criterion: "With a page size of three, test totals of three and four. Disable Next when the records exactly fill the page. When a fourth record exists, show it on page two and allow navigation back.",
    },
    "date-time-zone": {
      tip: "The same publication time falls on December 31 in Los Angeles and January 1 in Taipei. The right side uses the scheduled Taipei time zone.",
      criterion: "Keep a single timestamp with time zone and format the date in the zone required by the task. Confirm Los Angeles and Taipei produce different calendar dates at New Year and label the zones clearly.",
    },
    "out-of-range-progress": {
      tip: "Compare the progress bars when they receive 142% and −3%. The revised bars display 100% and 0%.",
      criterion: "Use the same 0–100 range for the label, fill, and accessible value. Test inputs of 142, −3, and the normal value of 68.",
    },
    "long-file-name": {
      tip: "End truncation on the left hides the .pdf extension. The right side preserves it and offers a control to reveal the full name in place.",
      criterion: "Test a long file name in a narrow container. Keep the extension visible and let touch and keyboard users reveal the complete name.",
    },
    "tag-overflow": {
      tip: "Compare all 12 tags with a layout that initially shows the first three. Open the remaining tags on the right to see the full list.",
      criterion: "Test a card with many tags and with one unusually long tag. Limit the visible tags by default, show the exact hidden count on the expansion control, and allow long tags to wrap once expanded.",
    },
    "request-retry": {
      tip: "Both sides simulate a failed request. Select Retry on the right to restore the project list.",
      criterion: "Simulate a list request failure and show a clear explanation with an inline retry action. After a successful retry, restore the list and move keyboard focus to the result.",
    },
  },
  "make-interfaces-feel-better": {
    "responsive-text-wrap": {
      tip: "Drag the width slider to compare headline line lengths and lone words at the end of the body copy.",
      criterion: "Use identical content and width on both sides. Compare default wrapping with balanced headlines and pretty body text. Confirm there is no horizontal overflow at narrow widths.",
    },
    "optical-button-padding": {
      tip: "The right side moves 6 px of space from the icon side to the other side to balance the play icon visually. Turn off the padding guides and compare again.",
      criterion: "Keep button width, icon size, and copy the same. Compare equal padding with optical compensation. Check the visual center of the icon and text, the touch target, and keyboard focus.",
    },
    "concentric-radius": {
      tip: "Both inner radii are 12 px. Change the padding to compare a fixed 20 px outer radius with one that adjusts to the padding.",
      criterion: "Use the same inner radius and padding on both sides. The fixed version should match the calculated version at 8 px of padding. After a change, the calculated outer radius should still equal inner radius plus padding.",
    },
    "staggered-entrance": {
      tip: "Switch between three entrances and replay each. The word-by-word version splits only the heading and keeps the body copy together.",
      criterion: "Use the same content to compare a single-block entrance, a staggered group entrance, and a word-by-word heading entrance. Cancel the previous effect on replay and show content immediately with reduced motion.",
    },
    "interruptible-motion": {
      tip: "Toggle the panel rapidly to reverse it mid-motion. The left side jumps to a preset start and the right side reverses from its current position.",
      criterion: "Use one toggle for both panels. Compare fixed-start keyframes with a CSS transition that can change targets. Check the final state after rapid reversals and with reduced motion.",
    },
    "subtle-drawer-exit": {
      tip: "Close the drawer to compare a full slide on the left and a short movement with a fade on the right. Both entrances are the same when reopened.",
      criterion: "Keep drawer content, entrance path, and duration identical. Compare a full slide with a shortened exit and fade. Check the final state after rapid toggling.",
    },
    "contextual-copy-icon": {
      tip: "Copy the sample text to compare an instant icon swap, a crossfade, and a crossfade with scale and blur. Check that the icon eventually switches back.",
      criterion: "Show confirmation only after the copy succeeds. Use the same duration for both animations and keep the icon container the same size. Swap immediately with reduced motion and retain text feedback.",
    },
    "shadow-on-backgrounds": {
      tip: "Switch between light, dark, and photo backgrounds. Compare the solid border and translucent shadow on each. Hover to see the shadow deepen.",
      criterion: "Keep button size, color, and position the same. Check edge definition for both treatments across backgrounds and verify hover and keyboard focus.",
    },
  },
  stageshow: {
    "static-card": {
      tip: "Compare desktop and phone widths to see how the selected customer, amount, and side card guide your attention.",
      criterion: "Switch between desktop and phone previews. Check that the primary information and supporting card are still distinguishable and that cropping preserves meaning.",
    },
    "payout-flow": {
      tip: "Play the payout scene and watch when the steps, connecting lines, and completion state appear. Slow down or step through frames to inspect the timing.",
      criterion: "Reveal steps in reading order and leave time to recognize each piece of information. Hold the completed result on screen.",
    },
    "hero-demo": {
      tip: "Follow the cursor as it opens the toolbar, selects an area, adds a text annotation, and hands content off to the terminal.",
      criterion: "Connect the sequence with clear action cues. Position the cursor before each state change and leave enough time to read the final result.",
    },
    "panel-annotation": {
      tip: "Change the settings palette and follow the connector to the payout button that changes color in the main window.",
      criterion: "Locate the settings panel in open space around the main content and use a connector to tie the setting to its result. Keep the important content visible.",
    },
    "device-pair": {
      tip: "Compare desktop and phone widths and match the payout amount in the dashboard with the lock-screen notification.",
      criterion: "Show enough of the amount and name on both screens to identify the same event. Overlay the phone where there is room.",
    },
    "close-up": {
      tip: "Watch the cursor enable two-factor authentication and see how the enlarged window frame keeps the setting in context.",
      criterion: "Enlarge the full window and keep the settings row, label, and toggle visible. Crop only secondary content and scale the cursor to match.",
    },
    "opposite-corners": {
      tip: "Watch messages appear in the upper right. Compare the space between them and the lower-left copy at desktop and phone widths.",
      criterion: "Place the product view and heading in opposite corners. Verify that arriving messages do not cover the copy and that cropping leaves message text readable.",
    },
    "window-row": {
      tip: "Watch the middle conversation move into review while the side windows use the same row structure to preserve the context of the work.",
      criterion: "Keep window heights and gaps consistent. Put the main window in front and crop only secondary content from the side windows.",
    },
    "fade-crop": {
      tip: "Switch between desktop and phone previews to see how the bottom of the list fades while the deployment records above stay readable.",
      criterion: "Fade only secondary rows. Keep the key records and the window-edge shadow visible and check the crop at different widths.",
    },
    "many-of-one": {
      tip: "Switch between desktop and phone widths and find the only card in the grid that keeps all of its information.",
      criterion: "Use repetition to establish scale and keep the focus card's text visible on a distinct layer. Check that edge cropping does not cut off its information.",
    },
    "corner-chip": {
      tip: "Watch the support availability card appear after the window settles. Switch to phone width to check its relationship to the main content.",
      criterion: "Overlap the status card with a window corner at a distinct elevation. Verify it does not cover primary text.",
    },
    "stacked-cards": {
      tip: "Compare the usage bar and the chart below it to see how desktop and phone previews retain both the summary and the trend.",
      criterion: "Align the cards at equal widths. Show the entire usage summary above and keep the chart's subject identifiable after cropping below.",
    },
    "tilted-stack": {
      tip: "Switch between desktop and phone widths to see how slight rotation in the lower cards frames the top card.",
      criterion: "Expose enough of the lower cards' edges and outlines to establish the stack. Keep the top content clear and the stacking order readable on narrow screens.",
    },
    "chart-scrub": {
      tip: "Follow the pointer to see the reference line, data point, and headline value update together.",
      criterion: "Keep the pointer, reference line, data point, and headline value tied to the same record.",
    },
    "table-edit": {
      tip: "Play the cell edit and watch the total update after the amount is submitted.",
      criterion: "Show the edit and submission result in place, then update the total so the relationship between the two values is clear.",
    },
    presence: {
      tip: "Watch how a name label, cursor, selection, and typing all identify the same collaborator.",
      criterion: "Give each collaborator a consistent name and color. Align their cursor and selection with the actual editing position.",
    },
    "ai-cards": {
      tip: "Play the conversation from options to result and see how answered cards remain in the history.",
      criterion: "Retain submitted choices as a record and put further confirmation actions and results in the corresponding card.",
    },
    share: {
      tip: "Watch the email become a recipient chip, the role menu open, and the invited member appear in the list.",
      criterion: "Keep entry, role selection, and the result visually connected. After success, make the new member and role easy to verify in place.",
    },
    "ai-chat": {
      tip: "Watch the submitted question move into a waiting state, then a streamed answer, followed by sources.",
      criterion: "Present waiting, answer, and sources in reading order. Expand the answer area as content arrives, and keep existing text in the same reading order when sources appear.",
    },
    story: {
      tip: "Follow the connector between the invoice and pricing plan, then compare how the amount changes with usage and tier selection.",
      criterion: "Keep the invoice as the visual anchor and make it clear how usage and tier affect the amount. Confirm usage does not count backward visibly when the loop resets.",
    },
    annotations: {
      tip: "Use the Study menu to choose among eight demos, including chart annotation, measurement, flows, and target tracking. Replay to inspect when connectors appear and update.",
      criterion: "Check that each connector identifies the correct element and that its endpoints and labels follow the target when it moves or resizes.",
    },
    "form-error": {
      tip: "Submit an invalid email to see where the error appears and how it clears after correction.",
      criterion: "Associate the error with the field that caused it. Clear it when corrected and show the success confirmation at the original submit button position.",
    },
    loading: {
      tip: "Watch the skeleton turn into content row by row, then see it reappear on refresh.",
      criterion: "Keep row height, column width, and surrounding structure consistent from loading to loaded. Verify nearby content stays in place.",
    },
    subscriptions: {
      tip: "Follow the subscription chip from payment into the list, and notice when monthly recurring revenue (MRR) updates.",
      criterion: "Use continuous motion to show the chip's source and destination. Update the summary when the list receives it and make the loop reset understandable.",
    },
    choreography: {
      tip: "Switch markets and watch currency, price, payment method, and address fields update in sequence.",
      criterion: "Sequence changes by dependency so currency updates before price. Keep the frame and pay button in place throughout.",
    },
    "dark-hero": {
      tip: "Watch the new deployment row enter, report progress, and change the same status label from deploying to ready.",
      criterion: "Use different background depths for the sidebar and the content. Reserve accent color for the status change and keep the label in place.",
    },
    upload: {
      tip: "Play through the file drop, upload progress, completed entry, and keyboard undo.",
      criterion: "Mark the drop area, synchronize progress with the uploaded size, leave the file record in place on completion, and remove it after undo.",
    },
    reorder: {
      tip: "Pause or step through frames to see the handle grabbed, the row lift, neighboring rows make room, and the row settle.",
      criterion: "Use the same row throughout pickup, movement, and drop. Make the target position visible during the drag and keep the final order consistent with the target.",
    },
    swipe: {
      tip: "Step through frames to see the archive action revealed, the row continue after release, and adjacent rows fill the gap.",
      criterion: "Continue the archive motion in the release direction at a matching speed, then collapse the empty space once the row is removed.",
    },
    "cursor-resize": {
      tip: "Watch the cursor change at the bottom, side, and corners, and see the size readout update during drag.",
      criterion: "Match each handle's cursor direction to its available axis. Update dimensions while dragging and preserve the final size on release.",
    },
    calendar: {
      tip: "Watch the meeting move to the target slot, check each attendee, then undo the move.",
      criterion: "Mark the drop location during drag and align the meeting with the target time. Check attendee status after the drop and verify undo restores the original time and state.",
    },
    "dynamic-island": {
      tip: "Watch the pickup in the expanded view, then see the delivery estimate make room for a second timer.",
      criterion: "Text remains undistorted through expansion. Minutes and progress update together and the two activities stay distinct when collapsed.",
    },
    "phone-touch": {
      tip: "Watch the event card expand into details, show the running timer, and collapse to its original position.",
      criterion: "Expand the detail view from the original card and keep position and shape traceable in both directions. Check that the timer is readable after expansion.",
    },
    "cursor-morph": {
      tip: "Watch the cursor select four styles in sequence. Pause mid-morph and step through frames to inspect the changing outline.",
      criterion: "Connect movement, press, and shape change on the same cursor. Check position stays continuous across all four shapes and the loop returns to its starting state.",
    },
    "freeform-drag": {
      tip: "Step through the drag to see how the calendar card follows the pointer and when the dashed drop target moves to the next cell.",
      criterion: "Keep the card's offset from the pointer fixed throughout the drag. Snap the target outline to the grid and drop the card into the last indicated cell.",
    },
  },
};
