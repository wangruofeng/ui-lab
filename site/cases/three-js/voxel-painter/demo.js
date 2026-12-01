// Adapted from three.js r187, examples/webgl_interactive_voxelpainter.html (MIT).
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  GridHelper,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  SRGBColorSpace,
  Scene,
  TextureLoader,
  Vector2,
} from "../webgl-vendor.js";
import { createRenderer, focusableStage, touchToggle } from "../stage.js";

let camera, scene, renderer;
let plane;
let pointer, raycaster;

let rollOverMesh, rollOverMaterial;
let cubeGeo, cubeMaterial;

const removeButton = touchToggle("remove", "移除", "Remove");
const objects = [];

init();
render();

function init() {

  camera = new PerspectiveCamera( 45, document.body.clientWidth / document.body.clientHeight, 1, 10000 );
  camera.position.set( 500, 800, 1300 );
  camera.lookAt( 0, 0, 0 );

  scene = new Scene();
  scene.background = new Color( 0xf0f0f0 );

  // roll-over helpers

  const rollOverGeo = new BoxGeometry( 50, 50, 50 );
  rollOverMaterial = new MeshBasicMaterial( { color: 0xff0000, opacity: 0.5, transparent: true } );
  rollOverMesh = new Mesh( rollOverGeo, rollOverMaterial );
  scene.add( rollOverMesh );

  // cubes

  const map = new TextureLoader().load( './square-outline-textured.png', render );
  map.colorSpace = SRGBColorSpace;
  cubeGeo = new BoxGeometry( 50, 50, 50 );
  cubeMaterial = new MeshLambertMaterial( { color: 0xfeb74c, map: map } );

  // grid

  const gridHelper = new GridHelper( 1000, 20 );
  scene.add( gridHelper );

  raycaster = new Raycaster();
  pointer = new Vector2();

  const geometry = new PlaneGeometry( 1000, 1000 );
  geometry.rotateX( - Math.PI / 2 );

  plane = new Mesh( geometry, new MeshBasicMaterial( { visible: false } ) );
  scene.add( plane );

  objects.push( plane );

  // lights

  const ambientLight = new AmbientLight( 0x606060, 3 );
  scene.add( ambientLight );

  const directionalLight = new DirectionalLight( 0xffffff, 3 );
  directionalLight.position.set( 1, 0.75, 0.5 ).normalize();
  scene.add( directionalLight );

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  document.body.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "体素搭建", "Voxel Painter");

  renderer.domElement.addEventListener( 'pointermove', onPointerMove );
  renderer.domElement.addEventListener( 'pointerdown', onPointerDown );

  window.addEventListener( 'resize', onWindowResize );

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

  render();

}

function onPointerMove( event ) {

  pointer.set( ( event.clientX / document.body.clientWidth ) * 2 - 1, - ( event.clientY / document.body.clientHeight ) * 2 + 1 );

  raycaster.setFromCamera( pointer, camera );

  const intersects = raycaster.intersectObjects( objects, false );

  if ( intersects.length > 0 ) {

    const intersect = intersects[ 0 ];

    rollOverMesh.position.copy( intersect.point ).add( intersect.face.normal );
    rollOverMesh.position.divideScalar( 50 ).floor().multiplyScalar( 50 ).addScalar( 25 );

    render();

  }

}

function onPointerDown( event ) {

  pointer.set( ( event.clientX / document.body.clientWidth ) * 2 - 1, - ( event.clientY / document.body.clientHeight ) * 2 + 1 );

  raycaster.setFromCamera( pointer, camera );

  const intersects = raycaster.intersectObjects( objects, false );

  if ( intersects.length > 0 ) {

    const intersect = intersects[ 0 ];

    // delete cube

    if ( event.shiftKey || removeButton.getAttribute("aria-pressed") === "true" ) {

      if ( intersect.object !== plane ) {

        scene.remove( intersect.object );

        objects.splice( objects.indexOf( intersect.object ), 1 );

      }

      // create cube

    } else {

      const voxel = new Mesh( cubeGeo, cubeMaterial );
      voxel.position.copy( intersect.point ).add( intersect.face.normal );
      voxel.position.divideScalar( 50 ).floor().multiplyScalar( 50 ).addScalar( 25 );
      scene.add( voxel );

      objects.push( voxel );

    }

    render();

  }

}

function render() {

  renderer.render( scene, camera );

}
