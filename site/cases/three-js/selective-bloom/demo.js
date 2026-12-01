// Adapted from three.js r187, examples/webgl_postprocessing_unreal_bloom_selective.html (MIT).
import {
  Color,
  GUI,
  HalfFloatType,
  IcosahedronGeometry,
  Layers,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  OrbitControls,
  PMREMGenerator,
  PerspectiveCamera,
  Raycaster,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderTarget,
} from "../webgl-vendor.js";
import {
  EffectComposer,
  OutputPass,
  RenderPass,
  RoomEnvironment,
  ShaderPass,
  UnrealBloomPass,
} from "../editing-vendor.js";
import { createRenderer, focusableStage, t } from "../stage.js";

const BLOOM_SCENE = 1;

const bloomLayer = new Layers();
bloomLayer.set( BLOOM_SCENE );

const params = {
  threshold: 0,
  strength: 1,
  radius: 0.5,
  exposure: 1
};

const darkMaterial = new MeshBasicMaterial( { color: 'black' } );
const materials = {};

const renderer = createRenderer( { antialias: false } );
renderer.setPixelRatio( window.devicePixelRatio );
renderer.setSize( document.body.clientWidth, document.body.clientHeight );
renderer.toneMapping = NeutralToneMapping;
document.body.appendChild( renderer.domElement );
focusableStage(renderer.domElement, "点亮球体辉光", "Toggle Bloom on Spheres");

const scene = new Scene();
const pmremGenerator = new PMREMGenerator( renderer );
scene.environment = pmremGenerator.fromScene( new RoomEnvironment(), 0.04 ).texture;

const camera = new PerspectiveCamera( 40, document.body.clientWidth / document.body.clientHeight, 1, 200 );
camera.position.set( 0, 0, 20 );
camera.lookAt( 0, 0, 0 );

const controls = new OrbitControls( camera, renderer.domElement );
controls.maxPolarAngle = Math.PI * 0.5;
controls.minDistance = 1;
controls.maxDistance = 100;
controls.addEventListener( 'change', render );

const renderScene = new RenderPass( scene, camera );

const bloomPass = new UnrealBloomPass( new Vector2( document.body.clientWidth, document.body.clientHeight ), 1.5, 0.4, 0.85 );
bloomPass.threshold = params.threshold;
bloomPass.strength = params.strength;
bloomPass.radius = params.radius;

const bloomRenderTarget = new WebGLRenderTarget( document.body.clientWidth, document.body.clientHeight, { type: HalfFloatType } );
const bloomComposer = new EffectComposer( renderer, bloomRenderTarget );
bloomComposer.renderToScreen = false;
bloomComposer.addPass( renderScene );
bloomComposer.addPass( bloomPass );

const mixPass = new ShaderPass(
  new ShaderMaterial( {
    uniforms: {
      baseTexture: { value: null },
      bloomTexture: { value: bloomComposer.renderTarget2.texture },
      bloomStrength: { value: params.strength }
    },
    vertexShader: `
    varying vec2 vUv;

    void main() {

      vUv = uv;

      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,
    fragmentShader: `
    uniform sampler2D baseTexture;
    uniform sampler2D bloomTexture;
    uniform float bloomStrength;

    varying vec2 vUv;

    void main() {

      gl_FragColor = ( texture2D( baseTexture, vUv ) + texture2D( bloomTexture, vUv ) * bloomStrength );

    }
  `,
    defines: {}
  } ), 'baseTexture'
);
mixPass.needsSwap = true;

const outputPass = new OutputPass();

const finalRenderTarget = new WebGLRenderTarget( document.body.clientWidth, document.body.clientHeight, { type: HalfFloatType, samples: 4 } );
const finalComposer = new EffectComposer( renderer, finalRenderTarget );
finalComposer.addPass( renderScene );
finalComposer.addPass( mixPass );
finalComposer.addPass( outputPass );

const raycaster = new Raycaster();

const mouse = new Vector2();

renderer.domElement.addEventListener( 'pointerdown', onPointerDown );

const gui = new GUI({ title: t("控制", "Controls") });

const bloomFolder = gui.addFolder(t("辉光", "bloom"));

bloomFolder.add( params, 'threshold', 0.0, 1.0 ).name(t("阈值", "threshold")).onChange( function ( value ) {

  bloomPass.threshold = Number( value );
  render();

} );

bloomFolder.add( params, 'strength', 0.0, 3 ).name(t("强度", "strength")).onChange( function ( value ) {

  bloomPass.strength = Number( value );
  mixPass.material.uniforms.bloomStrength.value = bloomPass.strength;

  render();

} );

bloomFolder.add( params, 'radius', 0.0, 1.0 ).name(t("半径", "radius")).step( 0.01 ).onChange( function ( value ) {

  bloomPass.radius = Number( value );
  render();

} );

const toneMappingFolder = gui.addFolder(t("色调映射", "tone mapping"));

toneMappingFolder.add( params, 'exposure', 0.1, 2 ).name(t("曝光", "exposure")).onChange( function ( value ) {

  renderer.toneMappingExposure = Math.pow( value, 4.0 );
  render();

} );

setupScene();

function onPointerDown( event ) {

  mouse.x = ( event.clientX / document.body.clientWidth ) * 2 - 1;
  mouse.y = - ( event.clientY / document.body.clientHeight ) * 2 + 1;

  raycaster.setFromCamera( mouse, camera );
  const intersects = raycaster.intersectObjects( scene.children, false );
  if ( intersects.length > 0 ) {

    const object = intersects[ 0 ].object;
    object.layers.toggle( BLOOM_SCENE );
    render();

  }

}

window.onresize = function () {

  const width = document.body.clientWidth;
  const height = document.body.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize( width, height );

  bloomComposer.setSize( width, height );
  finalComposer.setSize( width, height );

  render();

};

function setupScene() {

  scene.traverse( disposeMaterial );
  scene.children.length = 0;

  const geometry = new IcosahedronGeometry( 1, 15 );

  for ( let i = 0; i < 50; i ++ ) {

    const color = new Color();
    color.setHSL( Math.random(), 0.7, Math.random() * 0.2 + 0.05 );

    const material = new MeshStandardMaterial( { color: color, roughness: 1, metalness: 1 } );
    const sphere = new Mesh( geometry, material );
    sphere.position.x = Math.random() * 10 - 5;
    sphere.position.y = Math.random() * 10 - 5;
    sphere.position.z = Math.random() * 10 - 5;
    sphere.position.normalize().multiplyScalar( Math.random() * 4.0 + 2.0 );
    sphere.scale.setScalar( Math.random() * Math.random() + 0.5 );
    scene.add( sphere );

    if ( Math.random() < 0.25 ) sphere.layers.enable( BLOOM_SCENE );

  }

  render();

}

function disposeMaterial( obj ) {

  if ( obj.material ) {

    obj.material.dispose();

  }

}

function render() {

  scene.traverse( darkenNonBloomed );
  bloomComposer.render();
  scene.traverse( restoreMaterial );

  // render the entire scene, then render bloom scene on top
  finalComposer.render();

}

function darkenNonBloomed( obj ) {

  if ( obj.isMesh && bloomLayer.test( obj.layers ) === false ) {

    materials[ obj.uuid ] = obj.material;
    obj.material = darkMaterial;

  }

}

function restoreMaterial( obj ) {

  if ( materials[ obj.uuid ] ) {

    obj.material = materials[ obj.uuid ];
    delete materials[ obj.uuid ];

  }

}
