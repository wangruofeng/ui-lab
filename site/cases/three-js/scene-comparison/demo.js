// Adapted from three.js r187, examples/webgl_multiple_scenes_comparison.html (MIT).
import {
  Color,
  HemisphereLight,
  IcosahedronGeometry,
  Mesh,
  MeshStandardMaterial,
  OrbitControls,
  PerspectiveCamera,
  Scene,
} from "../webgl-vendor.js";
import { createRenderer, focusableStage, t } from "../stage.js";

let container, camera, renderer, controls;
let sceneL, sceneR;

let split = 0.5;

init();

function init() {

  container = document.querySelector( '.comparison-stage' );

  sceneL = new Scene();
  sceneL.background = new Color( 0xBCD48F );

  sceneR = new Scene();
  sceneR.background = new Color( 0x8FBCD4 );

  camera = new PerspectiveCamera( 35, document.body.clientWidth / document.body.clientHeight, 0.1, 100 );
  camera.position.z = 6;

  controls = new OrbitControls( camera, container );

  const light = new HemisphereLight( 0xffffff, 0x444444, 3 );
  light.position.set( - 2, 2, 2 );
  sceneL.add( light.clone() );
  sceneR.add( light.clone() );

  initMeshes();
  initSlider();

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setScissorTest( true );
  renderer.setAnimationLoop( animate );
  container.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "实体与线框对照", "Solid and Wireframe Comparison");

  window.addEventListener( 'resize', onWindowResize );

}

function initMeshes() {

  const geometry = new IcosahedronGeometry( 1, 3 );

  const meshL = new Mesh( geometry, new MeshStandardMaterial() );
  sceneL.add( meshL );

  const meshR = new Mesh( geometry, new MeshStandardMaterial( { wireframe: true } ) );
  sceneR.add( meshR );

}

function initSlider() {
  const slider = document.querySelector(".slider");
  slider.setAttribute("aria-label", t("实体视图占比", "Solid view percentage"));
  function update(value) {
    split = Math.max(0, Math.min(1, value));
    slider.style.left = (split * 100) + "%";
    slider.setAttribute("aria-valuenow", String(Math.round(split * 100)));
  }
  slider.addEventListener("pointerdown", event => {
    if (!event.isPrimary) return;
    event.stopPropagation();
    controls.enabled = false;
    slider.setPointerCapture(event.pointerId);
  });
  slider.addEventListener("pointermove", event => {
    if (slider.hasPointerCapture(event.pointerId)) update(event.clientX / container.clientWidth);
  });
  slider.addEventListener("lostpointercapture", () => { controls.enabled = true; });
  slider.addEventListener("keydown", event => {
    const values = { ArrowLeft: split - .01, ArrowRight: split + .01, Home: 0, End: 1 };
    if (!Object.hasOwn(values, event.key)) return;
    event.preventDefault();
    update(values[event.key]);
  });
}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}

function animate() {
  const sliderPos = Math.round(split * container.clientWidth);

  renderer.setScissor( 0, 0, sliderPos, document.body.clientHeight );
  renderer.render( sceneL, camera );

  renderer.setScissor( sliderPos, 0, document.body.clientWidth, document.body.clientHeight );
  renderer.render( sceneR, camera );

}
