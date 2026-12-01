// Adapted from three.js r187, examples/webgl_materials_texture_canvas.html (MIT).
import {
  BoxGeometry,
  CanvasTexture,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Scene,
  Vector2,
} from "../webgl-vendor.js";
import { createRenderer, focusableStage } from "../stage.js";

const motion = matchMedia("(prefers-reduced-motion: reduce)");
let camera, scene, renderer, mesh, material;
const drawStartPos = new Vector2();

init();
setupCanvasDrawing();

function init() {

  camera = new PerspectiveCamera( 50, document.body.clientWidth / document.body.clientHeight, 1, 2000 );
  camera.position.z = 500;

  scene = new Scene();

  material = new MeshBasicMaterial();

  mesh = new Mesh( new BoxGeometry( 200, 200, 200 ), material );
  if (motion.matches) mesh.rotation.set(0.35, 0.55, 0);
  scene.add( mesh );

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setAnimationLoop( animate );
  document.body.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "手绘方块贴图", "Draw on a Cube Texture");

  window.addEventListener( 'resize', onWindowResize );

}

// Sets up the drawing canvas and adds it as the material map

function setupCanvasDrawing() {

  // get canvas and context

  const drawingCanvas = document.getElementById( 'drawing-canvas' );
  focusableStage(drawingCanvas, '方块贴图画板', 'Cube texture drawing pad');
  const drawingContext = drawingCanvas.getContext( '2d' );

  // draw white background

  drawingContext.fillStyle = '#FFFFFF';
  drawingContext.fillRect( 0, 0, 128, 128 );

  // set canvas as material.map (this could be done to any map, bump, displacement etc.)

  material.map = new CanvasTexture( drawingCanvas );

  // set the variable to keep track of when to draw

  let paint = false;

  // add canvas event listeners
  drawingCanvas.addEventListener( 'pointerdown', function ( e ) {

    paint = true;
    drawStartPos.set( e.offsetX, e.offsetY );

  } );

  drawingCanvas.addEventListener( 'pointermove', function ( e ) {

    if ( paint ) draw( drawingContext, e.offsetX, e.offsetY );

  } );

  drawingCanvas.addEventListener( 'pointerup', function () {

    paint = false;

  } );

  drawingCanvas.addEventListener('pointercancel', () => { paint = false; });
  drawingCanvas.addEventListener( 'pointerleave', function () {

    paint = false;

  } );

}

function draw( drawContext, x, y ) {

  drawContext.beginPath();
  drawContext.moveTo( drawStartPos.x, drawStartPos.y );
  drawContext.strokeStyle = '#000000';
  drawContext.lineTo( x, y );
  drawContext.stroke();
  // reset drawing start position to current position.
  drawStartPos.set( x, y );
  // need to flag the map as needing updating.
  material.map.needsUpdate = true;

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}

function animate() {

  if (!motion.matches) {
    mesh.rotation.x += 0.01;
    mesh.rotation.y += 0.01;
  }

  renderer.render( scene, camera );

}
