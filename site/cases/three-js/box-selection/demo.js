// Adapted from three.js r187, examples/misc_boxselection.html (MIT).
import {
  AmbientLight,
  BoxGeometry,
  Color,
  Mesh,
  MeshLambertMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  SelectionBox,
  SelectionHelper,
  SpotLight,
  Stats,
} from "../webgl-vendor.js";
import { createRenderer, focusableStage } from "../stage.js";

let container, stats;
let camera, scene, renderer;

init();

function init() {

  container = document.createElement( 'div' );
  document.body.appendChild( container );

  camera = new PerspectiveCamera( 70, document.body.clientWidth / document.body.clientHeight, 0.1, 500 );
  camera.position.z = 50;

  scene = new Scene();
  scene.background = new Color( 0xf0f0f0 );

  scene.add( new AmbientLight( 0xaaaaaa ) );

  const light = new SpotLight( 0xffffff, 10000 );
  light.position.set( 0, 25, 50 );
  light.angle = Math.PI / 5;

  light.castShadow = true;
  light.shadow.camera.near = 10;
  light.shadow.camera.far = 100;
  light.shadow.mapSize.width = 1024;
  light.shadow.mapSize.height = 1024;

  scene.add( light );

  const geometry = new BoxGeometry();

  for ( let i = 0; i < 200; i ++ ) {

    const object = new Mesh( geometry, new MeshLambertMaterial( { color: Math.random() * 0xffffff } ) );

    object.position.x = Math.random() * 80 - 40;
    object.position.y = Math.random() * 45 - 25;
    object.position.z = Math.random() * 45 - 25;

    object.rotation.x = Math.random() * 2 * Math.PI;
    object.rotation.y = Math.random() * 2 * Math.PI;
    object.rotation.z = Math.random() * 2 * Math.PI;

    object.scale.x = Math.random() * 2 + 1;
    object.scale.y = Math.random() * 2 + 1;
    object.scale.z = Math.random() * 2 + 1;

    object.castShadow = true;
    object.receiveShadow = true;

    scene.add( object );

  }

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setAnimationLoop( animate );
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  container.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "方块框选", "Box Selection");

  stats = new Stats();
  container.appendChild( stats.dom );

  window.addEventListener( 'resize', onWindowResize );

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}

function animate() {

  renderer.render( scene, camera );

  stats.update();

}

const selectionBox = new SelectionBox( camera, scene );
const helper = new SelectionHelper( renderer, 'selectBox' );

renderer.domElement.addEventListener( 'pointerdown', function ( event ) {
  renderer.domElement.setPointerCapture(event.pointerId);

  for ( const item of selectionBox.collection ) {

    item.material.emissive.set( 0x000000 );

  }

  selectionBox.startPoint.set(
    ( event.clientX / document.body.clientWidth ) * 2 - 1,
    - ( event.clientY / document.body.clientHeight ) * 2 + 1,
    0.5 );

} );

renderer.domElement.addEventListener( 'pointermove', function ( event ) {

  if ( helper.isDown ) {

    for ( let i = 0; i < selectionBox.collection.length; i ++ ) {

      selectionBox.collection[ i ].material.emissive.set( 0x000000 );

    }

    selectionBox.endPoint.set(
      ( event.clientX / document.body.clientWidth ) * 2 - 1,
      - ( event.clientY / document.body.clientHeight ) * 2 + 1,
      0.5 );

    const allSelected = selectionBox.select();

    for ( let i = 0; i < allSelected.length; i ++ ) {

      allSelected[ i ].material.emissive.set( 0xffffff );

    }

  }

} );

renderer.domElement.addEventListener( 'pointerup', function ( event ) {

  selectionBox.endPoint.set(
    ( event.clientX / document.body.clientWidth ) * 2 - 1,
    - ( event.clientY / document.body.clientHeight ) * 2 + 1,
    0.5 );

  const allSelected = selectionBox.select();

  for ( let i = 0; i < allSelected.length; i ++ ) {

    allSelected[ i ].material.emissive.set( 0xffffff );

  }

} );
