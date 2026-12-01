// Adapted from three.js r187, examples/webgl_sculpt.html (MIT).
import {
  AmbientLight,
  Color,
  DirectionalLight,
  GUI,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OrbitControls,
  PerspectiveCamera,
  Scene,
  Vector2,
  Vector3,
} from "../webgl-vendor.js";
import {
  CircleGeometry,
  DoubleSide,
  GLTFExporter,
  Matrix3,
  RingGeometry,
  Sculptor,
} from "../editing-vendor.js";
import { createRenderer, focusableStage, t } from "../stage.js";
import { styleGuiSelects, translatedOptions } from "../gui-select.js";

let renderer, scene, camera, controls, sculptor, mesh;
let cursorGroup, cursorRing, cursorDot, cursorMaterial;
let releasedPointerId = null;

const _normal = new Vector3();
const _normalMatrix = new Matrix3();
const _forward = new Vector3( 0, 0, 1 );
const _pointer = new Vector2();
const _mouse = new Vector3();
const _mouseOffset = new Vector3();
const cursorDotRadius = 2.5;

const link = document.createElement( 'a' );
link.style.display = 'none';
document.body.appendChild( link );

function exportGLTF() {

  const exporter = new GLTFExporter();
  const snapshot = mesh.clone();
  snapshot.geometry = sculptor.getGeometry();

  exporter.parse( snapshot, function ( buffer ) {

    const blob = new Blob( [ buffer ], { type: 'application/octet-stream' } );
    const objectURL = URL.createObjectURL( blob );
    link.href = objectURL;
    link.download = 'sculpt.glb';
    link.click();

    setTimeout( function () {

      URL.revokeObjectURL( objectURL );
      link.removeAttribute( 'href' );

    }, 0 );

  }, function ( error ) {

    console.error( error );

  }, { binary: true } );

}

init();

function init() {

  // Renderer

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setAnimationLoop( animate );
  document.body.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "笔刷雕刻球面", "Sculpt a Surface");

  // Scene

  scene = new Scene();
  scene.background = new Color( 0x222222 );

  // Camera

  camera = new PerspectiveCamera( 45, document.body.clientWidth / document.body.clientHeight, 0.1, 100 );
  camera.position.set( 0, 0, 4 );

  // Lights

  scene.add( new AmbientLight( 0x404040 ) );

  const dirLight = new DirectionalLight( 0xffffff, 2.0 );
  dirLight.position.set( 1, 1.5, 2 );
  scene.add( dirLight );

  const dirLight2 = new DirectionalLight( 0x88aaff, 0.5 );
  dirLight2.position.set( - 1, - 0.5, - 1 );
  scene.add( dirLight2 );

  // Mesh

  const geometry = new IcosahedronGeometry( 1, 50 );
  const material = new MeshStandardMaterial( {
    color: 0xcc6644,
    roughness: 0.4,
    metalness: 0.1
  } );
  mesh = new Mesh( geometry, material );
  scene.add( mesh );

  // Sculptor

  sculptor = new Sculptor( mesh, camera );
  sculptor.connect( renderer.domElement );

  sculptor.addEventListener( 'start', function () {

    releasedPointerId = null;
    controls.enabled = false;

  } );

  sculptor.addEventListener( 'end', function () {

    controls.enabled = true;

  } );

  function handlePointerUp( event ) {

    // Ignore releases from other pointers during a stroke.
    if ( sculptor.isSculpting() ) return;

    releasedPointerId = event.pointerId;
    updateCursor( event );

  }

  function handlePointerCancel() {

    releasedPointerId = null;
    cursorGroup.visible = false;

  }

  function handleLostPointerCapture( event ) {

    // Keep the pointerup cursor; capture-loss coordinates are unreliable.
    if ( event.pointerId === releasedPointerId ) {

      releasedPointerId = null;
      return;

    }

    cursorGroup.visible = false;

  }

  renderer.domElement.addEventListener( 'pointerup', handlePointerUp );
  renderer.domElement.addEventListener( 'pointercancel', handlePointerCancel );
  renderer.domElement.addEventListener( 'lostpointercapture', handleLostPointerCapture );

  // Register OrbitControls after Sculptor so sculpt presses can disable orbiting.
  controls = new OrbitControls( camera, renderer.domElement );
  controls.enableDamping = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.dampingFactor = 0.1;

  // GUI

  const params = {
    tool: sculptor.getTool(),
    size: sculptor.getSize(),
    strength: sculptor.getStrength(),
    detail: sculptor.getDetail(),
    negative: sculptor.getNegative(),
    wireframe: false,
    export: exportGLTF
  };

  const gui = new GUI({ title: t("控制", "Controls") });

  const tools = { clay: '黏土', brush: '画笔', inflate: '膨胀', smooth: '平滑', flatten: '压平', pinch: '收拢', crease: '刻痕', drag: '拖拽', scale: '缩放' };
  gui.add( params, 'tool', translatedOptions(tools) ).name(t('笔刷', 'tool')).onChange( function ( value ) {

    sculptor.setTool( value );
    params.size = sculptor.getSize();
    params.strength = sculptor.getStrength();
    params.negative = sculptor.getNegative();
    sizeController.updateDisplay();
    strengthController.updateDisplay();
    negativeController.updateDisplay();
    updateToolControllers();

  } );

  const sizeController = gui.add( params, 'size', 5, 500, 1 ).name(t("半径", "size")).onChange( function ( value ) {

    sculptor.setSize( value );

  } );

  const strengthController = gui.add( params, 'strength', 0, 1 ).name(t("力度", "strength")).onChange( function ( value ) {

    sculptor.setStrength( value );

  } );

  gui.add( params, 'detail', 0, 1 ).name(t("细节", "detail")).onChange( function ( value ) {

    sculptor.setDetail( value );

  } );

  const negativeController = gui.add( params, 'negative' ).name(t("反向", "negative")).onChange( function ( value ) {

    sculptor.setNegative( value );

  } );

  gui.add( params, 'wireframe' ).name(t("线框", "wireframe")).onChange( function ( value ) {

    mesh.material.wireframe = value;

  } );

  gui.add( params, 'export' ).name(t("导出 GLB", "export"));

  function updateToolControllers() {

    const tool = sculptor.getTool();
    const hasStrength = tool !== 'drag' && tool !== 'scale';
    const hasNegative = tool !== 'smooth' && hasStrength;

    strengthController.enable( hasStrength );
    negativeController.enable( hasNegative );

  }

  updateToolControllers();
  styleGuiSelects(gui);

  // Cursor

  cursorMaterial = new MeshBasicMaterial( {
    color: 0xcc0000,
    side: DoubleSide,
    depthTest: false,
    depthWrite: false
  } );

  cursorRing = new Mesh( new RingGeometry( 0.95, 1, 48 ), cursorMaterial );
  cursorDot = new Mesh( new CircleGeometry( 1, 16 ), cursorMaterial );

  cursorGroup = new Group();
  cursorGroup.add( cursorRing );
  cursorGroup.add( cursorDot );
  cursorGroup.visible = false;
  cursorGroup.renderOrder = 1;
  cursorRing.renderOrder = 1;
  cursorDot.renderOrder = 1;
  scene.add( cursorGroup );

  renderer.domElement.addEventListener( 'pointermove', updateCursor );
  renderer.domElement.addEventListener( 'pointerleave', function () {

    if ( sculptor.isSculpting() === false ) cursorGroup.visible = false;

  } );
  controls.addEventListener( 'change', function () {

    // Keep the cursor under the pointer while damping moves the camera.
    if ( cursorGroup.visible && sculptor.isSculpting() === false ) updateCursorPosition();

  } );

  function updateCursorScale( worldRadius ) {

    cursorGroup.scale.setScalar( worldRadius );
    cursorDot.scale.setScalar( cursorDotRadius / sculptor.getSize() );

  }

  function updateCursor( event ) {

    _pointer.set( event.clientX, event.clientY );

    // Hide the cursor while orbiting.
    if ( event.buttons > 0 && sculptor.isSculpting() === false ) {

      cursorGroup.visible = false;
      return;

    }

    updateCursorPosition();

  }

  function updateCursorPosition() {

    if ( sculptor.domElement === null ) {

      cursorGroup.visible = false;
      return;

    }

    const isHovering = sculptor.isSculpting() === false;
    if ( isHovering ) sculptor.pickFromPointer( _pointer.x, _pointer.y );

    const hasHit = sculptor.hasHit();

    if ( hasHit ) {

      mesh.updateWorldMatrix( true, false );

      sculptor.getHitPoint( cursorGroup.position ).applyMatrix4( mesh.matrixWorld );

      _normalMatrix.getNormalMatrix( mesh.matrixWorld );
      sculptor.getHitNormal( _normal ).applyNormalMatrix( _normalMatrix );
      cursorGroup.quaternion.setFromUnitVectors( _forward, _normal );

      updateCursorScale( sculptor.getWorldRadius() );

    } else {

      // Face the camera when the ray misses the mesh.
      const rect = renderer.domElement.getBoundingClientRect();
      const x = ( ( _pointer.x - rect.left ) / rect.width ) * 2 - 1;
      const offsetX = ( ( _pointer.x + sculptor.getSize() - rect.left ) / rect.width ) * 2 - 1;
      const y = - ( ( _pointer.y - rect.top ) / rect.height ) * 2 + 1;
      camera.updateWorldMatrix( true, false );
      _mouse.set( x, y, 0.5 ).unproject( camera );
      _mouseOffset.set( offsetX, y, 0.5 ).unproject( camera );

      cursorGroup.position.copy( _mouse );
      camera.getWorldQuaternion( cursorGroup.quaternion );
      updateCursorScale( _mouse.distanceTo( _mouseOffset ) );

    }

    cursorMaterial.color.setHex( hasHit && isHovering ? 0xcc0000 : 0xcc6600 );
    cursorRing.visible = isHovering;
    cursorDot.visible = true;
    cursorGroup.visible = true;

  }

  // Resize

  window.addEventListener( 'resize', onWindowResize );

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}

function animate() {

  controls.update();
  renderer.render( scene, camera );

}
