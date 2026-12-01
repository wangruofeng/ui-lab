// Adapted from three.js r187, examples/webgl_geometry_csg.html (MIT).
import {
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  GUI,
  HemisphereLight,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OrbitControls,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  Stats,
} from "../webgl-vendor.js";
import { ADDITION, INTERSECTION, SUBTRACTION, Brush, Evaluator } from "../editing-vendor.js";
import { styleGuiSelects } from "../gui-select.js";
import { createRenderer, focusableStage, t } from "../stage.js";

let stats;
let camera, scene, renderer;
let baseBrush, brush;
let core;
let result, evaluator, wireframe;
let lastOperation;
let lastPoseTime;

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const params = {

  operation: SUBTRACTION,
  useGroups: true,
  wireframe: false,

};

init();

function init() {

  // environment
  camera = new PerspectiveCamera( 50, document.body.clientWidth / document.body.clientHeight, 1, 100 );
  camera.position.set( - 1, 1, 1 ).normalize().multiplyScalar( 10 );

  scene = new Scene();
  scene.background = new Color( 0xfce4ec );

  // lights
  const ambient = new HemisphereLight( 0xffffff, 0xbfd4d2, 3 );
  scene.add( ambient );

  const directionalLight = new DirectionalLight( 0xffffff, 0.3 );
  directionalLight.position.set( 1, 4, 3 ).multiplyScalar( 3 );
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.setScalar( 2048 );
  directionalLight.shadow.bias = - 1e-4;
  directionalLight.shadow.normalBias = 1e-4;
  scene.add( directionalLight );

  // renderer
  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setAnimationLoop( animate );
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  document.body.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "立体合并与挖空", "Combine and Carve Solids");

  stats = new Stats();
  document.body.appendChild( stats.dom );

  // add shadow plane
  const plane = new Mesh(
    new PlaneGeometry(),
    new ShadowMaterial( {
      color: 0xd81b60,
      transparent: true,
      opacity: 0.075,
      side: DoubleSide,
    } ),
  );
  plane.position.y = - 3;
  plane.rotation.x = - Math.PI / 2;
  plane.scale.setScalar( 10 );
  plane.receiveShadow = true;
  scene.add( plane );

  // create brushes
  evaluator = new Evaluator();

  baseBrush = new Brush(
    new IcosahedronGeometry( 2, 3 ),
    new MeshStandardMaterial( {
      flatShading: true,

      polygonOffset: true,
      polygonOffsetUnits: 1,
      polygonOffsetFactor: 1,
    } ),
  );

  brush = new Brush(
    new CylinderGeometry( 1, 1, 5, 45 ),
    new MeshStandardMaterial( {
      color: 0x80cbc4,

      polygonOffset: true,
      polygonOffsetUnits: 1,
      polygonOffsetFactor: 1,

    } ),
  );

  core = new Brush(
    new IcosahedronGeometry( 0.15, 1 ),
    new MeshStandardMaterial( {
      flatShading: true,
      color: 0xff9800,
      emissive: 0xff9800,
      emissiveIntensity: 0.35,

      polygonOffset: true,
      polygonOffsetUnits: 1,
      polygonOffsetFactor: 1,

    } ),
  );
  core.castShadow = true;
  scene.add( core );

  // create wireframe
  wireframe = new Mesh(
    undefined,
    new MeshBasicMaterial( { color: 0x009688, wireframe: true } ),
  );
  scene.add( wireframe );

  // controls
  const controls = new OrbitControls( camera, renderer.domElement );
  controls.minDistance = 5;
  controls.maxDistance = 75;

  // set up gui
  const gui = new GUI({ title: t("控制", "Controls") });
  gui.add(params, 'operation', {
    [t("挖空（差集）", "SUBTRACTION")]: SUBTRACTION,
    [t("重叠部分（交集）", "INTERSECTION")]: INTERSECTION,
    [t("合并（并集）", "ADDITION")]: ADDITION,
  }).name(t("组合方式", "operation"));
  styleGuiSelects(gui);
  gui.add( params, 'wireframe' ).name(t('线框', 'wireframe'));
  gui.add( params, 'useGroups' ).name(t('区分表面颜色', 'useGroups'));

  window.addEventListener( 'resize', onWindowResize );
  onWindowResize();

}

function updateCSG() {

  evaluator.useGroups = params.useGroups;
  result = evaluator.evaluate( baseBrush, brush, params.operation, result );

  result.castShadow = true;
  result.receiveShadow = true;
  if (!result.parent) scene.add(result);

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}

function animate() {

  // update the transforms
  const t = (reducedMotion.matches ? 0 : performance.now()) + 9000;
  baseBrush.rotation.x = t * 0.0001;
  baseBrush.rotation.y = t * 0.00025;
  baseBrush.rotation.z = t * 0.0005;
  baseBrush.updateMatrixWorld();

  brush.rotation.x = t * - 0.0002;
  brush.rotation.y = t * - 0.0005;
  brush.rotation.z = t * - 0.001;

  const s = 0.5 + 0.5 * ( 1 + Math.sin( t * 0.001 ) );
  brush.scale.set( s, 1, s );
  brush.updateMatrixWorld();

  // update the csg
  if (lastPoseTime !== t || lastOperation !== params.operation || evaluator.useGroups !== params.useGroups) {
    updateCSG();
    lastPoseTime = t;
    lastOperation = params.operation;
  }

  wireframe.geometry = result.geometry;
  wireframe.position.copy( result.position );
  wireframe.quaternion.copy( result.quaternion );
  wireframe.scale.copy( result.scale );
  wireframe.visible = params.wireframe;

  renderer.render( scene, camera );
  stats.update();

}
