// Adapted from three.js r187, examples/webgl_clipping_stencil.html (MIT).
import {
  AlwaysStencilFunc,
  AmbientLight,
  BackSide,
  DecrementWrapStencilOp,
  DirectionalLight,
  DoubleSide,
  FrontSide,
  GUI,
  Group,
  IncrementWrapStencilOp,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NotEqualStencilFunc,
  OrbitControls,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  PlaneHelper,
  ReplaceStencilOp,
  Scene,
  ShadowMaterial,
  Stats,
  Timer,
  TorusKnotGeometry,
  Vector3,
} from "../webgl-vendor.js";
import { createRenderer, focusableStage, t } from "../stage.js";

let camera, scene, renderer, object, stats;
let planes, planeObjects, planeHelpers;
let timer;

const params = {

  animate: !matchMedia('(prefers-reduced-motion: reduce)').matches,
  planeX: {

    constant: 0,
    negated: false,
    displayHelper: false

  },
  planeY: {

    constant: 0,
    negated: false,
    displayHelper: false

  },
  planeZ: {

    constant: 0,
    negated: false,
    displayHelper: false

  }


};

init();

function createPlaneStencilGroup( geometry, plane, renderOrder ) {

  const group = new Group();
  const baseMat = new MeshBasicMaterial();
  baseMat.depthWrite = false;
  baseMat.depthTest = false;
  baseMat.colorWrite = false;
  baseMat.stencilWrite = true;
  baseMat.stencilFunc = AlwaysStencilFunc;

  // back faces
  const mat0 = baseMat.clone();
  mat0.side = BackSide;
  mat0.clippingPlanes = [ plane ];
  mat0.stencilFail = IncrementWrapStencilOp;
  mat0.stencilZFail = IncrementWrapStencilOp;
  mat0.stencilZPass = IncrementWrapStencilOp;

  const mesh0 = new Mesh( geometry, mat0 );
  mesh0.renderOrder = renderOrder;
  group.add( mesh0 );

  // front faces
  const mat1 = baseMat.clone();
  mat1.side = FrontSide;
  mat1.clippingPlanes = [ plane ];
  mat1.stencilFail = DecrementWrapStencilOp;
  mat1.stencilZFail = DecrementWrapStencilOp;
  mat1.stencilZPass = DecrementWrapStencilOp;

  const mesh1 = new Mesh( geometry, mat1 );
  mesh1.renderOrder = renderOrder;

  group.add( mesh1 );

  return group;

}

function init() {

  timer = new Timer();
  timer.connect( document );

  scene = new Scene();

  camera = new PerspectiveCamera( 36, document.body.clientWidth / document.body.clientHeight, 1, 100 );
  camera.position.set( 2, 2, 2 );

  scene.add( new AmbientLight( 0xffffff, 1.5 ) );

  const dirLight = new DirectionalLight( 0xffffff, 3 );
  dirLight.position.set( 5, 10, 7.5 );
  dirLight.castShadow = true;
  dirLight.shadow.camera.right = 2;
  dirLight.shadow.camera.left = - 2;
  dirLight.shadow.camera.top  = 2;
  dirLight.shadow.camera.bottom = - 2;

  dirLight.shadow.mapSize.width = 1024;
  dirLight.shadow.mapSize.height = 1024;
  scene.add( dirLight );

  planes = [
    new Plane( new Vector3( - 1, 0, 0 ), 0 ),
    new Plane( new Vector3( 0, - 1, 0 ), 0 ),
    new Plane( new Vector3( 0, 0, - 1 ), 0 )
  ];

  planeHelpers = planes.map( p => new PlaneHelper( p, 2, 0xffffff ) );
  planeHelpers.forEach( ph => {

    ph.visible = false;
    scene.add( ph );

  } );

  const geometry = new TorusKnotGeometry( 0.4, 0.15, 220, 60 );
  object = new Group();
  scene.add( object );

  // Set up clip plane rendering
  planeObjects = [];
  const planeGeom = new PlaneGeometry( 4, 4 );

  for ( let i = 0; i < 3; i ++ ) {

    const poGroup = new Group();
    const plane = planes[ i ];
    const stencilGroup = createPlaneStencilGroup( geometry, plane, i + 1 );

    // plane is clipped by the other clipping planes
    const planeMat =
      new MeshStandardMaterial( {

        color: 0xE91E63,
        metalness: 0.1,
        roughness: 0.75,
        clippingPlanes: planes.filter( p => p !== plane ),

        stencilWrite: true,
        stencilRef: 0,
        stencilFunc: NotEqualStencilFunc,
        stencilFail: ReplaceStencilOp,
        stencilZFail: ReplaceStencilOp,
        stencilZPass: ReplaceStencilOp,

      } );
    const po = new Mesh( planeGeom, planeMat );
    po.onAfterRender = function ( renderer ) {

      renderer.clearStencil();

    };

    po.renderOrder = i + 1.1;

    object.add( stencilGroup );
    poGroup.add( po );
    planeObjects.push( po );
    scene.add( poGroup );

  }

  const material = new MeshStandardMaterial( {

    color: 0xFFC107,
    metalness: 0.1,
    roughness: 0.75,
    clippingPlanes: planes,
    clipShadows: true,
    shadowSide: DoubleSide,

  } );

  // add the color
  const clippedColorFront = new Mesh( geometry, material );
  clippedColorFront.castShadow = true;
  clippedColorFront.renderOrder = 6;
  object.add( clippedColorFront );


  const ground = new Mesh(
    new PlaneGeometry( 9, 9, 1, 1 ),
    new ShadowMaterial( { color: 0x000000, opacity: 0.25, side: DoubleSide } )
  );

  ground.rotation.x = - Math.PI / 2; // rotates X/Y to X/Z
  ground.position.y = - 1;
  ground.receiveShadow = true;
  scene.add( ground );

  // Renderer
  renderer = createRenderer( { antialias: true, stencil: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setClearColor( 0x263238 );
  renderer.setAnimationLoop( animate );
  renderer.shadowMap.enabled = true;
  renderer.localClippingEnabled = true;
  document.body.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "三轴剖切", "Section a Solid");

  // Stats
  stats = new Stats();
  document.body.appendChild( stats.dom );

  //

  window.addEventListener( 'resize', onWindowResize );

  // Controls
  const controls = new OrbitControls( camera, renderer.domElement );
  controls.minDistance = 2;
  controls.maxDistance = 20;
  controls.update();

  // GUI
  const gui = new GUI({ title: t("控制", "Controls") });
  gui.add( params, 'animate' ).name(t("旋转模型", "animate"));

  for (const [index, axis] of ["X", "Y", "Z"].entries()) {
    const settings = params["plane" + axis];
    const plane = planes[index];
    const folder = gui.addFolder(t(axis + " 轴剖面", "plane" + axis));
    folder.add(settings, "displayHelper").name(t("显示平面", "displayHelper"))
      .onChange(visible => { planeHelpers[index].visible = visible; });
    const offset = folder.add(settings, "constant", -1, 1).name(t("平面位置", "constant"))
      .onChange(value => { plane.constant = value; });
    folder.add(settings, "negated").name(t("反转切面", "negated")).onChange(() => {
      plane.negate();
      settings.constant = plane.constant;
      offset.updateDisplay();
    });
    folder.open();
  }

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}

function animate() {

  timer.update();

  const delta = timer.getDelta();

  if ( params.animate ) {

    object.rotation.x += delta * 0.5;
    object.rotation.y += delta * 0.2;

  }

  for ( let i = 0; i < planeObjects.length; i ++ ) {

    const plane = planes[ i ];
    const po = planeObjects[ i ];
    plane.coplanarPoint( po.position );
    po.lookAt(
      po.position.x - plane.normal.x,
      po.position.y - plane.normal.y,
      po.position.z - plane.normal.z,
    );

  }

  stats.begin();
  renderer.render( scene, camera );
  stats.end();

}
