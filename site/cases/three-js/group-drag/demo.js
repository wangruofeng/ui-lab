// Adapted from three.js r187, examples/misc_controls_drag.html (MIT).
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DragControls,
  Group,
  Mesh,
  MeshLambertMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SpotLight,
  TOUCH,
  Vector2,
} from "../webgl-vendor.js";
import { createRenderer, focusableStage, touchToggle } from "../stage.js";

let container;
let camera, scene, renderer;
let controls, group;

const groupButton = touchToggle("group", "编组", "Group");
const rotateButton = touchToggle("rotate", "旋转", "Rotate");
const objects = [];

const mouse = new Vector2(), raycaster = new Raycaster();

init();

function init() {

  container = document.createElement( 'div' );
  document.body.appendChild( container );

  camera = new PerspectiveCamera( 70, document.body.clientWidth / document.body.clientHeight, 0.1, 500 );
  camera.position.z = 25;

  scene = new Scene();
  scene.background = new Color( 0xf0f0f0 );

  scene.add( new AmbientLight( 0xaaaaaa ) );

  const light = new SpotLight( 0xffffff, 10000 );
  light.position.set( 0, 25, 50 );
  light.angle = Math.PI / 9;

  light.castShadow = true;
  light.shadow.camera.near = 10;
  light.shadow.camera.far = 100;
  light.shadow.mapSize.width = 1024;
  light.shadow.mapSize.height = 1024;

  scene.add( light );

  group = new Group();
  scene.add( group );

  const geometry = new BoxGeometry();

  for ( let i = 0; i < 200; i ++ ) {

    const object = new Mesh( geometry, new MeshLambertMaterial( { color: Math.random() * 0xffffff } ) );

    object.position.x = Math.random() * 30 - 15;
    object.position.y = Math.random() * 15 - 7.5;
    object.position.z = Math.random() * 20 - 10;

    object.rotation.x = Math.random() * 2 * Math.PI;
    object.rotation.y = Math.random() * 2 * Math.PI;
    object.rotation.z = Math.random() * 2 * Math.PI;

    object.scale.x = Math.random() * 2 + 1;
    object.scale.y = Math.random() * 2 + 1;
    object.scale.z = Math.random() * 2 + 1;

    object.castShadow = true;
    object.receiveShadow = true;

    scene.add( object );

    objects.push( object );

  }

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  container.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "成组拖动", "Group Dragging");

  controls = new DragControls( [ ... objects ], camera, renderer.domElement );
  controls.rotateSpeed = 2;
  controls.addEventListener( 'drag', render );

  window.addEventListener( 'resize', onWindowResize );

  renderer.domElement.addEventListener( 'click', onClick );
  window.addEventListener( 'keydown', onKeyDown );
  rotateButton.addEventListener('click', () => {
    controls.touches.ONE = rotateButton.getAttribute('aria-pressed') === 'true' ? TOUCH.ROTATE : TOUCH.PAN;
  });

  render();

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

  render();

}

function onKeyDown( event ) {

  if ( event.key.toLowerCase() === "m" && !event.repeat ) {

    rotateButton.click();

  }

}

function onClick( event ) {

  event.preventDefault();

  if ( event.shiftKey || groupButton.getAttribute("aria-pressed") === "true" ) {

    const draggableObjects = controls.objects;

    mouse.x = ( event.clientX / document.body.clientWidth ) * 2 - 1;
    mouse.y = - ( event.clientY / document.body.clientHeight ) * 2 + 1;

    raycaster.setFromCamera( mouse, camera );

    const intersections = raycaster.intersectObjects( objects, true );

    if ( intersections.length > 0 ) {

      const object = intersections[ 0 ].object;
      draggableObjects.length = 0;

      if ( group.children.includes( object ) === true ) {

        object.material.emissive.set( 0x000000 );
        scene.attach( object );

      } else {

        object.material.emissive.set( 0xaaaaaa );
        group.attach( object );

      }

      controls.transformGroup = true;
      draggableObjects.push( group );

    }

    if ( intersections.length > 0 && group.children.length === 0 ) {

      controls.transformGroup = false;
      draggableObjects.length = 0;
      draggableObjects.push( ...objects );

    }

  }

  render();

}

function render() {

  renderer.render( scene, camera );

}
