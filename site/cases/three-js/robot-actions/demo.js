// Adapted from three.js r187, examples/webgl_animation_skinning_morph.html (MIT).
import {
  Color,
  DirectionalLight,
  GUI,
  GridHelper,
  HemisphereLight,
  Mesh,
  MeshPhongMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  Stats,
} from "../webgl-vendor.js";
import {
  AnimationMixer,
  Fog,
  GLTFLoader,
  LoopOnce,
  Timer,
} from "../editing-vendor.js";
import { createRenderer, focusableStage, t } from "../stage.js";
import { styleGuiSelects, translatedOptions } from "../gui-select.js";

let container, stats, timer, gui, mixer, actions, activeAction, previousAction;
let camera, scene, renderer, model, face;

const api = { state: 'Walking' };
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let userStarted = false;

init();

function init() {

  container = document.createElement( 'div' );
  document.body.appendChild( container );

  camera = new PerspectiveCamera( 45, document.body.clientWidth / document.body.clientHeight, 0.25, 100 );
  camera.position.set( - 5, 3, 10 );
  camera.lookAt( 0, 2, 0 );

  scene = new Scene();
  scene.background = new Color( 0xe0e0e0 );
  scene.fog = new Fog( 0xe0e0e0, 20, 100 );

  timer = new Timer();
  timer.connect( document );

  // lights

  const hemiLight = new HemisphereLight( 0xffffff, 0x8d8d8d, 3 );
  hemiLight.position.set( 0, 20, 0 );
  scene.add( hemiLight );

  const dirLight = new DirectionalLight( 0xffffff, 3 );
  dirLight.position.set( 0, 20, 10 );
  scene.add( dirLight );

  // ground

  const mesh = new Mesh( new PlaneGeometry( 2000, 2000 ), new MeshPhongMaterial( { color: 0xcbcbcb, depthWrite: false } ) );
  mesh.rotation.x = - Math.PI / 2;
  scene.add( mesh );

  const grid = new GridHelper( 200, 40, 0x000000, 0x000000 );
  grid.material.opacity = 0.2;
  grid.material.transparent = true;
  scene.add( grid );

  // model

  const loader = new GLTFLoader();
  loader.load( './RobotExpressive.glb', function ( gltf ) {

    model = gltf.scene;
    scene.add( model );

    createGUI( model, gltf.animations );

  }, undefined, function ( e ) {

    container.insertAdjacentText('afterbegin', t('机器人模型加载失败，请刷新重试。', 'The robot model could not load. Reload to try again.'));
    console.error( e );

  } );

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setAnimationLoop( animate );
  container.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "机器人动作衔接", "Robot Actions and Expressions");

  window.addEventListener( 'resize', onWindowResize );

  // stats
  stats = new Stats();
  container.appendChild( stats.dom );

}

function createGUI( model, animations ) {

  const states = [ 'Idle', 'Walking', 'Running', 'Dance', 'Death', 'Sitting', 'Standing' ];
  const emotes = [ 'Jump', 'Yes', 'No', 'Wave', 'Punch', 'ThumbsUp' ];

  gui = new GUI({ title: t("控制", "Controls") });

  mixer = new AnimationMixer( model );

  actions = {};

  for ( let i = 0; i < animations.length; i ++ ) {

    const clip = animations[ i ];
    const action = mixer.clipAction( clip );
    actions[ clip.name ] = action;

    if ( emotes.indexOf( clip.name ) >= 0 || states.indexOf( clip.name ) >= 4 ) {

      action.clampWhenFinished = true;
      action.loop = LoopOnce;

    }

  }

  // states

  const statesFolder = gui.addFolder( t('基础动作', 'States') );

  const clipCtrl = statesFolder.add(api, 'state', translatedOptions({ Idle: '待机', Walking: '行走', Running: '跑步', Dance: '跳舞', Death: '倒下', Sitting: '坐下', Standing: '站立' })).name(t('动作', 'state'));

  clipCtrl.onChange( function () {

    mixer.removeEventListener('finished', restoreState);
    fadeToAction( api.state, 0.5 );

  } );

  statesFolder.open();

  // emotes

  const emoteFolder = gui.addFolder( t('一次性动作', 'Emotes') );

  const labels = { Jump: '跳跃', Yes: '点头', No: '摇头', Wave: '挥手', Punch: '出拳', ThumbsUp: '竖起拇指', Angry: '愤怒', Surprised: '惊讶', Sad: '悲伤' };
  function createEmoteCallback( name ) {

    api[ name ] = function () {

      fadeToAction( name, 0.2 );

      mixer.addEventListener( 'finished', restoreState );

    };

    emoteFolder.add( api, name ).name(t(labels[name], name));

  }

  function restoreState(event) {
    if (event.action !== activeAction) return;

    mixer.removeEventListener( 'finished', restoreState );

    fadeToAction( api.state, 0.2 );

  }

  for ( let i = 0; i < emotes.length; i ++ ) {

    createEmoteCallback( emotes[ i ] );

  }

  emoteFolder.open();

  // expressions

  face = model.getObjectByName( 'Head_4' );

  const expressions = Object.keys( face.morphTargetDictionary );
  const expressionFolder = gui.addFolder( t('面部表情', 'Expressions') );

  for ( let i = 0; i < expressions.length; i ++ ) {

    expressionFolder.add( face.morphTargetInfluences, i, 0, 1, 0.01 ).name( t(labels[expressions[i]], expressions[i]) );

  }

  styleGuiSelects(gui);
  activeAction = actions[ 'Walking' ];
  activeAction.play();

  expressionFolder.open();

}

function fadeToAction( name, duration ) {

  userStarted = true;
  previousAction = activeAction;
  activeAction = actions[ name ];

  if ( previousAction !== activeAction ) {

    previousAction.fadeOut( duration );

  }

  activeAction
    .reset()
    .setEffectiveTimeScale( 1 )
    .setEffectiveWeight( 1 )
    .fadeIn( duration )
    .play();

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}

function animate() {

  timer.update();

  const dt = timer.getDelta();

  if (mixer) mixer.update(motion.matches && !userStarted ? 0 : dt);

  renderer.render( scene, camera );

  stats.update();

}
