// Adapted from three.js r187, examples/physics_rapier_character_controller.html (MIT).
import {
  BoxGeometry,
  CapsuleGeometry,
  Color,
  DirectionalLight,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  OrbitControls,
  PerspectiveCamera,
  RapierHelper,
  RapierPhysics,
  RepeatWrapping,
  Scene,
  SphereGeometry,
  Stats,
  TextureLoader,
  Vector3,
} from "../webgl-vendor.js";
import { bindDirectionPad } from "../direction-pad.js";
import { createRenderer, focusableStage } from "../stage.js";

let camera, scene, renderer, stats;
let physics, characterController, physicsHelper;
let player;
const movement = { forward: 0, right: 0 };

init();

async function init() {

  scene = new Scene();

  scene.background = new Color( 0xbfd1e5 );

  camera = new PerspectiveCamera( 60, document.body.clientWidth / document.body.clientHeight, 0.1, 100 );
  camera.position.set( 2, 5, 15 );

  const ambient = new HemisphereLight( 0x555555, 0xFFFFFF );

  scene.add( ambient );

  const light = new DirectionalLight( 0xffffff, 3 );

  light.position.set( 0, 12.5, 12.5 );
  light.castShadow = true;
  light.shadow.radius = 3;
  light.shadow.blurSamples = 8;
  light.shadow.mapSize.width = 1024;
  light.shadow.mapSize.height = 1024;

  const size = 10;
  light.shadow.camera.left = - size;
  light.shadow.camera.bottom = - size;
  light.shadow.camera.right = size;
  light.shadow.camera.top = size;
  light.shadow.camera.near = 1;
  light.shadow.camera.far = 50;

  scene.add( light );

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.shadowMap.enabled = true;
  document.body.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "绕过障碍与推球", "Navigate Obstacles and Push Balls");
  renderer.setAnimationLoop( animate );

  const controls = new OrbitControls( camera, renderer.domElement );
  controls.target = new Vector3( 0, 2, 0 );
  controls.update();

  const geometry = new BoxGeometry( 20, 0.5, 20 );
  const material = new MeshStandardMaterial( { color: 0xFFFFFF } );

  const ground = new Mesh( geometry, material );
  ground.receiveShadow = true;

  ground.position.y = - 0.25;
  ground.userData.physics = { mass: 0 };

  scene.add( ground );

  new TextureLoader().load( '../cloth-arm/grid.png', function ( texture ) {

    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.repeat.set( 20, 20 );
    ground.material.map = texture;
    ground.material.needsUpdate = true;

  } );

  const obstacles = Array.from({ length: 10 }, () => Math.random() > 0.7);
  // Keep both collision behaviors available on every visit.
  if (obstacles.every(fixed => fixed === obstacles[0])) obstacles[0] = !obstacles[0];
  obstacles.forEach(fixed => addBody(fixed));

  stats = new Stats();
  document.body.appendChild( stats.dom );

  initPhysics();

  onWindowResize();

  bindDirectionPad(held => {
    movement.forward = Number(held.has('w')) - Number(held.has('s'));
    movement.right = Number(held.has('d')) - Number(held.has('a'));
  });

  window.addEventListener( 'resize', onWindowResize, false );

}

function random( min, max ) {

  return Math.random() * ( max - min ) + min;

}

async function initPhysics() {

  //Initialize physics engine using the script in the jsm/physics folder
  physics = await RapierPhysics();

  //Optionally display collider outlines
  physicsHelper = new RapierHelper( physics.world );
  scene.add( physicsHelper );

  physics.addScene( scene );

  addCharacterController( );

}

function addCharacterController() {

  // Character Capsule
  const geometry = new CapsuleGeometry( 0.3, 1, 8, 8 );
  const material = new MeshStandardMaterial( { color: 0x0000ff } );
  player = new Mesh( geometry, material );
  player.castShadow = true;
  player.position.set( 0, 0.8, 0 );
  scene.add( player );

  // Rapier Character Controller
  characterController = physics.world.createCharacterController( 0.01 );
  characterController.setApplyImpulsesToDynamicBodies( true );
  characterController.setCharacterMass( 3 );
  const colliderDesc = physics.RAPIER.ColliderDesc.capsule( 0.5, 0.3 ).setTranslation( 0, 0.8, 0 );
  player.userData.collider = physics.world.createCollider( colliderDesc );

}

function addBody( fixed = true ) {

  const geometry = ( fixed ) ? new BoxGeometry( 1, 1, 1 ) : new SphereGeometry( 0.25 );
  const material = new MeshStandardMaterial( { color: fixed ? 0xFF0000 : 0x00FF00 } );

  const mesh = new Mesh( geometry, material );
  mesh.castShadow = true;

  mesh.position.set( random( - 10, 10 ), 0.5, random( - 10, 10 ) );

  mesh.userData.physics = { mass: fixed ? 0 : 0.5, restitution: fixed ? 0 : 0.3 };

  scene.add( mesh );

}

function onWindowResize( ) {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}


function animate() {

  if ( physicsHelper ) physicsHelper.update();

  renderer.render( scene, camera );

  if ( physics && characterController ) {

    const deltaTime = 1 / 60;

    // Character movement
    const speed = 2.5 * deltaTime;
    const moveVector = new physics.RAPIER.Vector3( movement.right * speed, 0, - movement.forward * speed );

    characterController.computeColliderMovement( player.userData.collider, moveVector );

    // Read the result.
    const translation = characterController.computedMovement();
    const position = player.userData.collider.translation();

    position.x += translation.x;
    position.y += translation.y;
    position.z += translation.z;

    player.userData.collider.setTranslation( position );

    // Sync Three.js mesh with Rapier collider
    player.position.set( position.x, position.y, position.z );

  }

  stats.update();

}
