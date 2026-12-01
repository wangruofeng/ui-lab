// Adapted from three.js r187, examples/webgl_postprocessing_transition.html (MIT).
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  GUI,
  IcosahedronGeometry,
  InstancedMesh,
  MeshPhongMaterial,
  Object3D,
  PerspectiveCamera,
  Scene,
  Stats,
  TextureLoader,
  Vector3,
} from "../webgl-vendor.js";
import {
  EffectComposer,
  OutputPass,
  RenderTransitionPass,
  TWEEN,
  Timer,
} from "../editing-vendor.js";
import { createRenderer, focusableStage, t } from "../stage.js";
import { styleGuiSelects } from "../gui-select.js";

let stats;
let renderer, composer, renderTransitionPass;

const textures = [];
const timer = new Timer();
timer.connect( document );

const params = {
  sceneAnimate: !matchMedia('(prefers-reduced-motion: reduce)').matches,
  transitionAnimate: !matchMedia('(prefers-reduced-motion: reduce)').matches,
  transition: 0,
  useTexture: true,
  texture: 5,
  cycle: true,
  threshold: 0.1,
};

const fxSceneA = new FXScene( new BoxGeometry( 2, 2, 2 ), new Vector3( 0, - 0.4, 0 ), 0xffffff );
const fxSceneB = new FXScene( new IcosahedronGeometry( 1, 1 ), new Vector3( 0, 0.2, 0.1 ), 0x000000 );

init();

function init() {

  initGUI();
  initTextures();

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setAnimationLoop( animate );
  document.body.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "遮罩场景转场", "Masked Scene Transition");

  composer = new EffectComposer( renderer );

  stats = new Stats();
  document.body.appendChild( stats.dom );

  renderTransitionPass = new RenderTransitionPass( fxSceneA.scene, fxSceneA.camera, fxSceneB.scene, fxSceneB.camera );
  renderTransitionPass.setTexture( textures[ params.texture ] );
  composer.addPass( renderTransitionPass );

  const outputPass = new OutputPass();
  composer.addPass( outputPass );

}

window.addEventListener( 'resize', onWindowResize );

function onWindowResize() {

  fxSceneA.resize();
  fxSceneB.resize();
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  composer.setSize( document.body.clientWidth, document.body.clientHeight );

}

new TWEEN.Tween( params )
  .to( { transition: 1 }, 1500 )
  .onUpdate( function () {

    renderTransitionPass.setTransition( params.transition );

    // Change the current alpha texture after each transition
    if ( params.cycle ) {

      if ( params.transition == 0 || params.transition == 1 ) {

        params.texture = ( params.texture + 1 ) % textures.length;
        renderTransitionPass.setTexture( textures[ params.texture ] );

      }

    }

  } )
  .repeat( Infinity )
  .delay( 2000 )
  .yoyo( true )
  .start();

function animate() {

  timer.update();

  // Transition animation
  if ( params.transitionAnimate ) TWEEN.update();

  const delta = timer.getDelta();
  fxSceneA.update( delta );
  fxSceneB.update( delta );

  render();
  stats.update();

}

function initTextures() {

  const loader = new TextureLoader();

  for ( let i = 0; i < 6; i ++ ) {

    textures[ i ] = loader.load( './masks/transition' + ( i + 1 ) + '.png' );

  }

}

function initGUI() {

  const gui = new GUI({ title: t("控制", "Controls") });

  gui.add( params, 'sceneAnimate' ).name(t("场景旋转", "Animate scene"));
  gui.add( params, 'transitionAnimate' ).name(t("自动转场", "Animate transition"));
  gui.add( params, 'transition', 0, 1, 0.01 ).name(t("转场进度", "Transition")).onChange( function ( value ) {

    renderTransitionPass.setTransition( value );

  } ).listen();

  gui.add( params, 'useTexture' ).name(t("使用遮罩", "Use mask")).onChange( function ( value ) {

    renderTransitionPass.useTexture( value );

  } );

  gui.add( params, 'texture', { [t('噪声', 'Perlin')]: 0, [t('方格', 'Squares')]: 1, [t('细胞', 'Cells')]: 2, [t('扭曲', 'Distort')]: 3, [t('渐变', 'Gradient')]: 4, [t('径向', 'Radial')]: 5 } ).name(t("遮罩图案", "Mask")).onChange( function ( value ) {

    renderTransitionPass.setTexture( textures[ value ] );

  } ).listen();

  gui.add( params, 'cycle' ).name(t("轮换遮罩", "Cycle masks"));

  styleGuiSelects(gui);
  gui.add( params, 'threshold', 0, 1, 0.01 ).name(t("边缘宽度", "Threshold")).onChange( function ( value ) {

    renderTransitionPass.setTextureThreshold( value );

  } );

}

function render() {

  // Prevent render both scenes when it's not necessary
  if ( params.transition === 0 ) {

    renderer.render( fxSceneB.scene, fxSceneB.camera );

  } else if ( params.transition === 1 ) {

    renderer.render( fxSceneA.scene, fxSceneA.camera );

  } else {

    // When 0 < transition < 1 render transition between two scenes
    composer.render();

  }

}

function FXScene( geometry, rotationSpeed, backgroundColor ) {

  const camera = new PerspectiveCamera( 50, document.body.clientWidth / document.body.clientHeight, 0.1, 100 );
  camera.position.z = 20;

  // Setup scene
  const scene = new Scene();
  scene.background = new Color( backgroundColor );
  scene.add( new AmbientLight( 0xaaaaaa, 3 ) );

  const light = new DirectionalLight( 0xffffff, 3 );
  light.position.set( 0, 1, 4 );
  scene.add( light );

  this.rotationSpeed = rotationSpeed;

  const color = geometry.type === 'BoxGeometry' ? 0x0000ff : 0xff0000;
  const material = new MeshPhongMaterial( { color: color, flatShading: true } );
  const mesh = generateInstancedMesh( geometry, material, 500 );
  scene.add( mesh );

  this.scene = scene;
  this.camera = camera;
  this.mesh = mesh;

  this.update = function ( delta ) {

    if ( params.sceneAnimate ) {

      mesh.rotation.x += this.rotationSpeed.x * delta;
      mesh.rotation.y += this.rotationSpeed.y * delta;
      mesh.rotation.z += this.rotationSpeed.z * delta;

    }

  };

  this.resize = function () {

    camera.aspect = document.body.clientWidth / document.body.clientHeight;
    camera.updateProjectionMatrix();

  };

}

function generateInstancedMesh( geometry, material, count ) {

  const mesh = new InstancedMesh( geometry, material, count );

  const dummy = new Object3D();
  const color = new Color();

  for ( let i = 0; i < count; i ++ ) {

    dummy.position.x = Math.random() * 100 - 50;
    dummy.position.y = Math.random() * 60 - 30;
    dummy.position.z = Math.random() * 80 - 40;

    dummy.rotation.x = Math.random() * 2 * Math.PI;
    dummy.rotation.y = Math.random() * 2 * Math.PI;
    dummy.rotation.z = Math.random() * 2 * Math.PI;

    dummy.scale.x = Math.random() * 2 + 1;

    if ( geometry.type === 'BoxGeometry' ) {

      dummy.scale.y = Math.random() * 2 + 1;
      dummy.scale.z = Math.random() * 2 + 1;

    } else {

      dummy.scale.y = dummy.scale.x;
      dummy.scale.z = dummy.scale.x;

    }

    dummy.updateMatrix();

    mesh.setMatrixAt( i, dummy.matrix );
    mesh.setColorAt( i, color.setScalar( 0.1 + 0.9 * Math.random() ) );

  }

  return mesh;

}
