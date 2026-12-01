// Adapted from three.js r187, examples/webgl_geometry_text.html (MIT).
import {
  Cache,
  Color,
  DirectionalLight,
  Fog,
  GUI,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhongMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  Vector3,
} from "../webgl-vendor.js";
import { FontLoader, TextGeometry } from "../editing-vendor.js";
import { createRenderer, focusableStage, t } from "../stage.js";

Cache.enabled = true;

let container;

let camera, cameraTarget, scene, renderer;

let group, textMesh1, textMesh2, textGeo, materials;

let firstLetter = true;
let fontRequest = 0;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const entry = document.getElementById('text-entry');
entry.setAttribute('aria-label', t('编辑立体字', 'Edit 3D text'));

const fontNames = ['helvetiker', 'optimer', 'gentilis', 'droid/droid_sans', 'droid/droid_serif'];
let fontIndex = 1;
let fontWeight = 'bold';
let font;
let text = 'three.js';
let bevelEnabled = true;

const depth = 20;
const size = 70;
const hover = 30;
const curveSegments = 4;
const bevelThickness = 2;
const bevelSize = 1.5;
const mirror = true;

let targetRotation = 0;
let targetRotationOnPointerDown = 0;

let pointerX = 0;
let pointerXOnPointerDown = 0;

let windowHalfX = document.body.clientWidth / 2;

init();

function init() {

  container = document.createElement( 'div' );
  document.body.appendChild( container );

  // CAMERA

  camera = new PerspectiveCamera( 30, document.body.clientWidth / document.body.clientHeight, 1, 1500 );
  camera.position.set( 0, 400, 700 );

  cameraTarget = new Vector3( 0, 150, 0 );

  // SCENE

  scene = new Scene();
  scene.background = new Color( 0x000000 );
  scene.fog = new Fog( 0x000000, 250, 1400 );

  // LIGHTS

  const dirLight = new DirectionalLight( 0xffffff, 0.4 );
  dirLight.position.set( 0, 0, 1 ).normalize();
  scene.add( dirLight );

  const pointLight = new PointLight( 0xffffff, 4.5, 0, 0 );
  pointLight.color.setHSL( Math.random(), 1, 0.5 );
  pointLight.position.set( 0, 100, 90 );
  scene.add( pointLight );

  materials = [
    new MeshPhongMaterial( { color: 0xffffff, flatShading: true } ), // front
    new MeshPhongMaterial( { color: 0xffffff } ) // side
  ];

  group = new Group();
  group.position.y = 100;

  scene.add( group );

  loadFont();

  const plane = new Mesh(
    new PlaneGeometry( 10000, 10000 ),
    new MeshBasicMaterial( { color: 0xffffff, opacity: 0.5, transparent: true } )
  );
  plane.position.y = 100;
  plane.rotation.x = - Math.PI / 2;
  scene.add( plane );

  // RENDERER

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setAnimationLoop( animate );
  container.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "输入立体字", "Type in 3D");

  // EVENTS

  container.style.touchAction = 'none';
  container.addEventListener( 'pointerdown', onPointerDown );

  renderer.domElement.addEventListener('keydown', editFromCanvas);
  entry.addEventListener('focus', () => { if (firstLetter) entry.select(); });
  entry.addEventListener('input', () => {
    firstLetter = false;
    text = entry.value;
    refreshText();
  });

  //

  const params = {
    changeColor: function () {

      pointLight.color.setHSL( Math.random(), 1, 0.5 );

    },
    changeFont: function () {

      fontIndex = (fontIndex + 1) % fontNames.length;

      loadFont();

    },
    changeWeight: function () {

      if ( fontWeight === 'bold' ) {

        fontWeight = 'regular';

      } else {

        fontWeight = 'bold';

      }

      loadFont();

    },
    changeBevel: function () {

      bevelEnabled = ! bevelEnabled;

      refreshText();

    }
  };

  //

  const gui = new GUI({ title: t("控制", "Controls") });

  gui.add( params, 'changeColor' ).name(t("换颜色", "change color"));
  gui.add( params, 'changeFont' ).name(t("换字体", "change font"));
  gui.add( params, 'changeWeight' ).name(t("换字重", "change weight"));
  gui.add( params, 'changeBevel' ).name(t("切换倒角", "change bevel"));
  gui.open();

  //

  window.addEventListener( 'resize', onWindowResize );

}

function onWindowResize() {

  windowHalfX = document.body.clientWidth / 2;

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}

//

function editFromCanvas(event) {
  if (event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
  const deletion = event.key === 'Backspace';
  if (!deletion && Array.from(event.key).length !== 1) return;
  event.preventDefault();
  if (firstLetter) text = '';
  firstLetter = false;
  text = deletion ? Array.from(text).slice(0, -1).join('') : text + event.key;
  entry.value = text;
  refreshText();
}

function loadFont() {

  const request = ++fontRequest;
  const loader = new FontLoader();
  loader.load( 'fonts/' + fontNames[fontIndex] + '_' + fontWeight + '.typeface.json', function ( response ) {

    if (request !== fontRequest) return;
    font = response;

    refreshText();

  } );

}

function createText() {

  textGeo = new TextGeometry( text, {

    font: font,

    size: size,
    depth: depth,
    curveSegments: curveSegments,

    bevelThickness: bevelThickness,
    bevelSize: bevelSize,
    bevelEnabled: bevelEnabled

  } );

  if (textGeo.attributes.position.count === 0) return;
  textGeo.computeBoundingBox();

  const centerOffset = - 0.5 * ( textGeo.boundingBox.max.x - textGeo.boundingBox.min.x );

  textMesh1 = new Mesh( textGeo, materials );

  textMesh1.position.x = centerOffset;
  textMesh1.position.y = hover;
  textMesh1.position.z = 0;

  textMesh1.rotation.x = 0;
  textMesh1.rotation.y = Math.PI * 2;

  group.add( textMesh1 );

  if ( mirror ) {

    textMesh2 = new Mesh( textGeo, materials );

    textMesh2.position.x = centerOffset;
    textMesh2.position.y = - hover;
    textMesh2.position.z = depth;

    textMesh2.rotation.x = Math.PI;
    textMesh2.rotation.y = Math.PI * 2;

    group.add( textMesh2 );

  }

}

function refreshText() {

  if (textMesh1) group.remove(textMesh1);
  if (textMesh2) group.remove(textMesh2);
  textGeo?.dispose();
  textGeo = textMesh1 = textMesh2 = undefined;
  if (!text || !font) return;

  createText();

}

function onPointerDown( event ) {

  if ( event.isPrimary === false ) return;

  pointerXOnPointerDown = event.clientX - windowHalfX;
  targetRotationOnPointerDown = targetRotation;

  container.setPointerCapture(event.pointerId);
  container.addEventListener('pointermove', onPointerMove);
  container.addEventListener('lostpointercapture', onPointerUp);

}

function onPointerMove( event ) {

  if ( event.isPrimary === false ) return;

  pointerX = event.clientX - windowHalfX;

  targetRotation = targetRotationOnPointerDown + ( pointerX - pointerXOnPointerDown ) * 0.02;

}

function onPointerUp( event ) {

  if ( event.isPrimary === false ) return;

  container.removeEventListener('pointermove', onPointerMove);
  container.removeEventListener('lostpointercapture', onPointerUp);

}

//

function animate() {

  group.rotation.y += ( targetRotation - group.rotation.y ) * (reducedMotion.matches ? 1 : 0.05);

  camera.lookAt( cameraTarget );

  renderer.clear();
  renderer.render( scene, camera );

}
