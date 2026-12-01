// Adapted from three.js r187, examples/webaudio_timing.html (MIT).
import {
  AmbientLight,
  AudioListener,
  AudioLoader,
  DirectionalLight,
  Mesh,
  MeshLambertMaterial,
  OrbitControls,
  PerspectiveCamera,
  PlaneGeometry,
  PositionalAudio,
  Scene,
  SphereGeometry,
  Timer,
} from "../webgl-vendor.js";
import { createRenderer, focusableStage, t } from "../stage.js";

let scene, camera, renderer, timer;

const objects = [];

const speed = 2.5;
const height = 3;
const offset = 0.5;

const startButton = document.getElementById( 'startButton' );
startButton.textContent = t("播放", "Play");
startButton.addEventListener('click', init, { once: true });

function init() {

  const overlay = document.getElementById( 'audio-start' );
  overlay.remove();

  const container = document.getElementById( 'container' );

  scene = new Scene();

  timer = new Timer();
  timer.connect( document );

  //

  camera = new PerspectiveCamera( 45, document.body.clientWidth / document.body.clientHeight, 0.1, 100 );
  camera.position.set( 7, 3, 7 );

  // lights

  const ambientLight = new AmbientLight( 0xcccccc );
  scene.add( ambientLight );

  const directionalLight = new DirectionalLight( 0xffffff, 2.5 );
  directionalLight.position.set( 0, 5, 5 );
  scene.add( directionalLight );

  const d = 5;
  directionalLight.castShadow = true;
  directionalLight.shadow.camera.left = - d;
  directionalLight.shadow.camera.right = d;
  directionalLight.shadow.camera.top = d;
  directionalLight.shadow.camera.bottom = - d;

  directionalLight.shadow.camera.near = 1;
  directionalLight.shadow.camera.far = 20;

  directionalLight.shadow.mapSize.x = 1024;
  directionalLight.shadow.mapSize.y = 1024;

  // audio

  const audioLoader = new AudioLoader();

  const listener = new AudioListener();
  camera.add( listener );
  if (listener.context.state === 'suspended') listener.context.resume();

  // floor

  const floorGeometry = new PlaneGeometry( 10, 10 );
  const floorMaterial = new MeshLambertMaterial( { color: 0x4676b6 } );

  const floor = new Mesh( floorGeometry, floorMaterial );
  floor.rotation.x = Math.PI * - 0.5;
  floor.receiveShadow = true;
  scene.add( floor );

  // objects

  const count = 5;
  const radius = 3;

  const ballGeometry = new SphereGeometry( 0.3, 32, 16 );
  ballGeometry.translate( 0, 0.3, 0 );
  const ballMaterial = new MeshLambertMaterial( { color: 0xcccccc } );

  // create objects when audio buffer is loaded

  audioLoader.load( './ping_pong.mp3', function ( buffer ) {

    for ( let i = 0; i < count; i ++ ) {

      const s = i / count * Math.PI * 2;

      const ball = new Mesh( ballGeometry, ballMaterial );
      ball.castShadow = true;
      ball.userData.down = false;

      ball.position.x = radius * Math.cos( s );
      ball.position.z = radius * Math.sin( s );

      const audio = new PositionalAudio( listener );
      audio.setBuffer( buffer );
      ball.add( audio );

      scene.add( ball );
      objects.push( ball );

    }

    renderer.setAnimationLoop( animate );

  } );

  //

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.shadowMap.enabled = true;
  container.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "听见小球落地", "Hear Each Bounce");

  //

  const controls = new OrbitControls( camera, renderer.domElement );
  controls.minDistance = 1;
  controls.maxDistance = 25;

  //

  window.addEventListener( 'resize', onWindowResize );

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}

function animate() {

  timer.update();

  const time = timer.getElapsed();

  for ( let i = 0; i < objects.length; i ++ ) {

    const ball = objects[ i ];

    const previousHeight = ball.position.y;
    ball.position.y = Math.abs( Math.sin( i * offset + ( time * speed ) ) * height );

    if ( ball.position.y < previousHeight ) {

      ball.userData.down = true;

    } else {

      if ( ball.userData.down === true ) {

        // ball changed direction from down to up

        const audio = ball.children[ 0 ];
        audio.play(); // play audio with perfect timing when ball hits the surface
        ball.userData.down = false;

      }

    }

  }

  renderer.render( scene, camera );

}
