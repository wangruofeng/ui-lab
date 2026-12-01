// Adapted from three.js r187, examples/misc_controls_map.html (MIT).
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  FogExp2,
  GUI,
  InstancedMesh,
  MapControls,
  MeshPhongMaterial,
  Object3D,
  PerspectiveCamera,
  Scene,
} from "../webgl-vendor.js";
import { createRenderer, focusableStage, t } from "../stage.js";

const motion = matchMedia("(prefers-reduced-motion: reduce)");
let camera, controls, scene, renderer;

init();

function init() {

  scene = new Scene();
  scene.background = new Color( 0xcccccc );
  scene.fog = new FogExp2( 0xcccccc, 0.002 );

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setAnimationLoop( animate );
  document.body.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "街区平移与定点缩放", "Pan and Zoom a City Map");

  camera = new PerspectiveCamera( 60, document.body.clientWidth / document.body.clientHeight, 1, 1000 );
  camera.position.set( 0, 200, - 200 );

  // controls

  controls = new MapControls( camera, renderer.domElement );

  controls.enableDamping = !motion.matches;
  motion.addEventListener('change', () => { controls.enableDamping = !motion.matches; });
  controls.dampingFactor = 0.05;

  controls.screenSpacePanning = false;

  controls.minDistance = 100;
  controls.maxDistance = 500;

  controls.maxPolarAngle = Math.PI / 2;

  // world

  const geometry = new BoxGeometry();
  geometry.translate( 0, 0.5, 0 );
  const material = new MeshPhongMaterial( { color: 0xeeeeee, flatShading: true } );

  const mesh = new InstancedMesh( geometry, material, 500 );
  const dummy = new Object3D();

  for ( let i = 0; i < 500; i ++ ) {

    dummy.position.x = Math.random() * 1600 - 800;
    dummy.position.y = 0;
    dummy.position.z = Math.random() * 1600 - 800;
    dummy.scale.x = 20;
    dummy.scale.y = Math.random() * 80 + 10;
    dummy.scale.z = 20;

    dummy.updateMatrix();
    mesh.setMatrixAt( i, dummy.matrix );

  }

  scene.add( mesh );

  // lights

  const dirLight1 = new DirectionalLight( 0xffffff, 3 );
  dirLight1.position.set( 1, 1, 1 );
  scene.add( dirLight1 );

  const dirLight2 = new DirectionalLight( 0x002288, 3 );
  dirLight2.position.set( - 1, - 1, - 1 );
  scene.add( dirLight2 );

  const ambientLight = new AmbientLight( 0x555555 );
  scene.add( ambientLight );

  window.addEventListener( 'resize', onWindowResize );

  const gui = new GUI({ title: t("控制", "Controls") });
  gui.add( controls, 'zoomToCursor' ).name(t('向指针缩放', 'Zoom to cursor'));
  gui.add( controls, 'screenSpacePanning' ).name(t('沿屏幕平移', 'Pan in screen space'));

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}

function animate() {

  controls.update(); // only required if controls.enableDamping = true, or if controls.autoRotate = true

  render();

}

function render() {

  renderer.render( scene, camera );

}
