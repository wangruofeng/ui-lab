// Adapted from three.js r187, examples/webgl_animation_skinning_ik.html (MIT).
import {
  AmbientLight,
  Color,
  CubeCamera,
  FogExp2,
  GUI,
  MeshBasicMaterial,
  OrbitControls,
  PerspectiveCamera,
  Scene,
  Stats,
  TransformControls,
  Vector3,
  WebGLCubeRenderTarget,
} from "../webgl-vendor.js";
import { GLTFLoader, DRACOLoader, CCDIKSolver, CCDIKHelper } from "../editing-vendor.js";
import { createRenderer, focusableStage, t } from "../stage.js";

let scene, camera, renderer, orbitControls, transformControls;
let mirrorSphereCamera;

const OOI = {};
let IKSolver;

let stats, gui, conf;
const v0 = new Vector3();

init();

async function init() {

  conf = {
    followSphere: false,
    turnHead: true,
    ik_solver: true,
    update: updateIK
  };

  scene = new Scene();
  scene.fog = new FogExp2( 0xffffff, .17 );
  scene.background = new Color( 0xffffff );

  camera = new PerspectiveCamera( 55, document.body.clientWidth / document.body.clientHeight, 0.001, 5000 );
  camera.position.set( 0.9728517749133652, 1.1044765132727201, 0.7316689528482836 );
  camera.lookAt( scene.position );

  const ambientLight = new AmbientLight( 0xffffff, 8 ); // soft white light
  scene.add( ambientLight );

  const dracoLoader = new DRACOLoader().setDecoderPath('./draco/');
  const gltfLoader = new GLTFLoader();
  gltfLoader.setDRACOLoader( dracoLoader );

  const gltf = await gltfLoader.loadAsync( './kira.glb' );
  dracoLoader.dispose();
  gltf.scene.traverse( n => {

    if ( n.name === 'head' ) OOI.head = n;
    if ( n.name === 'lowerarm_l' ) OOI.lowerarm_l = n;
    if ( n.name === 'Upperarm_l' ) OOI.Upperarm_l = n;
    if ( n.name === 'hand_l' ) OOI.hand_l = n;
    if ( n.name === 'target_hand_l' ) OOI.target_hand_l = n;

    if ( n.name === 'boule' ) OOI.sphere = n;
    if ( n.name === 'Kira_Shirt_left' ) OOI.kira = n;

  } );
  scene.add( gltf.scene );

  const targetPosition = OOI.sphere.position.clone(); // for orbit controls
  OOI.hand_l.attach( OOI.sphere );

  // mirror sphere cube-camera
  const cubeRenderTarget = new WebGLCubeRenderTarget( 1024 );
  mirrorSphereCamera = new CubeCamera( 0.05, 50, cubeRenderTarget );
  scene.add( mirrorSphereCamera );
  const mirrorSphereMaterial = new MeshBasicMaterial( { envMap: cubeRenderTarget.texture } );
  OOI.sphere.material = mirrorSphereMaterial;

  OOI.kira.add( OOI.kira.skeleton.bones[ 0 ] );
  const iks = [
    {
      target: 22, // "target_hand_l"
      effector: 6, // "hand_l"
      links: [
        {
          index: 5, // "lowerarm_l"
          rotationMin: new Vector3( 1.2, - 1.8, - .4 ),
          rotationMax: new Vector3( 1.7, - 1.1, .3 )
        },
        {
          index: 4, // "Upperarm_l"
          rotationMin: new Vector3( 0.1, - 0.7, - 1.8 ),
          rotationMax: new Vector3( 1.1, 0, - 1.4 )
        },
      ],
    }
  ];
  IKSolver = new CCDIKSolver( OOI.kira, iks );
  const ccdikhelper = new CCDIKHelper( OOI.kira, iks, 0.01 );
  scene.add( ccdikhelper );

  gui = new GUI({title: t("控制", "Controls")});
  gui.add( conf, 'followSphere' ).name(t("镜头跟随球", "follow sphere"));
  gui.add( conf, 'turnHead' ).name(t("转头看球", "turn head"));
  gui.add( conf, 'ik_solver' ).name(t("自动调整手臂", "IK auto update"));
  gui.add( conf, 'update' ).name(t("手动调整一次", "IK manual update()"));
  gui.open();

  //

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setAnimationLoop( animate );
  document.body.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "拖动目标让角色伸手", "Pose an Arm by Moving Its Target");

  //

  orbitControls = new OrbitControls( camera, renderer.domElement );
  orbitControls.minDistance = 0.2;
  orbitControls.maxDistance = 1.5;
  orbitControls.enableDamping = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  orbitControls.target.copy( targetPosition );

  transformControls = new TransformControls( camera, renderer.domElement );
  transformControls.size = 0.75;
  transformControls.showX = false;
  transformControls.space = 'world';
  transformControls.attach( OOI.target_hand_l );
  scene.add( transformControls.getHelper() );

  // disable orbitControls while using transformControls
  transformControls.addEventListener( 'mouseDown', () => orbitControls.enabled = false );
  transformControls.addEventListener( 'mouseUp', () => orbitControls.enabled = true );

  //

  stats = new Stats();
  document.body.appendChild( stats.dom );

  window.addEventListener( 'resize', onWindowResize, false );

}

function animate( ) {

  if ( OOI.sphere && mirrorSphereCamera ) {

    OOI.sphere.visible = false;
    OOI.sphere.getWorldPosition( mirrorSphereCamera.position );
    mirrorSphereCamera.update( renderer, scene );
    OOI.sphere.visible = true;

  }

  if ( OOI.sphere && conf.followSphere ) {

    // orbitControls follows the sphere
    OOI.sphere.getWorldPosition( v0 );
    orbitControls.target.lerp( v0, 0.1 );

  }

  if ( OOI.head && OOI.sphere && conf.turnHead ) {

    // turn head
    OOI.sphere.getWorldPosition( v0 );
    OOI.head.lookAt( v0 );
    OOI.head.rotation.set( OOI.head.rotation.x, OOI.head.rotation.y + Math.PI, OOI.head.rotation.z );

  }

  if ( conf.ik_solver ) {

    updateIK();

  }

  orbitControls.update();
  renderer.render( scene, camera );

  stats.update(); // fps stats

}

function updateIK() {

  if ( IKSolver ) IKSolver.update();

  scene.traverse( function ( object ) {

    if ( object.isSkinnedMesh ) object.computeBoundingSphere();

  } );

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}
