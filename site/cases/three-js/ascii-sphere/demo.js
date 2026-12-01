// Adapted from three.js r187, examples/webgl_effects_ascii.html (MIT).
import {
  AsciiEffect,
  Color,
  Mesh,
  MeshBasicMaterial,
  MeshPhongMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  SphereGeometry,
  TrackballControls,
} from "../webgl-vendor.js";
import { createRenderer, focusableStage } from "../stage.js";

let camera, controls, scene, renderer, effect;

let sphere, plane;

const start = Date.now();
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

init();

function init() {

  camera = new PerspectiveCamera( 70, document.body.clientWidth / document.body.clientHeight, 1, 1000 );
  camera.position.y = 150;
  camera.position.z = 500;

  scene = new Scene();
  scene.background = new Color( 0, 0, 0 );

  const pointLight1 = new PointLight( 0xffffff, 3, 0, 0 );
  pointLight1.position.set( 500, 500, 500 );
  scene.add( pointLight1 );

  const pointLight2 = new PointLight( 0xffffff, 1, 0, 0 );
  pointLight2.position.set( - 500, - 500, - 500 );
  scene.add( pointLight2 );

  sphere = new Mesh( new SphereGeometry( 200, 20, 10 ), new MeshPhongMaterial( { flatShading: true } ) );
  scene.add( sphere );

  // Plane

  plane = new Mesh( new PlaneGeometry( 400, 400 ), new MeshBasicMaterial( { color: 0xe0e0e0 } ) );
  plane.position.y = - 200;
  plane.rotation.x = - Math.PI / 2;
  scene.add( plane );

  renderer = createRenderer();
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setAnimationLoop( animate );

  effect = new AsciiEffect( renderer, ' .:-+*=%@#', { invert: true } );
  effect.setSize( document.body.clientWidth, document.body.clientHeight );
  effect.domElement.style.color = 'white';
  effect.domElement.style.backgroundColor = 'black';

  // Special case: append effect.domElement, instead of renderer.domElement.
  // AsciiEffect creates a custom domElement (a div container) where the ASCII elements are placed.

  document.body.appendChild( effect.domElement );
  focusableStage(effect.domElement, "ASCII 弹跳球", "Bouncing ASCII Sphere");

  controls = new TrackballControls( camera, effect.domElement );

  window.addEventListener( 'resize', onWindowResize );

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  effect.setSize( document.body.clientWidth, document.body.clientHeight );

}

function animate() {

  const timer = reducedMotion.matches ? 0 : Date.now() - start;

  sphere.position.y = Math.abs( Math.sin( timer * 0.002 ) ) * 150;
  sphere.rotation.x = timer * 0.0003;
  sphere.rotation.z = timer * 0.0002;

  controls.update();

  effect.render( scene, camera );

}
