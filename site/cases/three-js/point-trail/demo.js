// Adapted from three.js r187, examples/webgl_interactive_raycasting_points.html (MIT).
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Raycaster,
  Scene,
  SphereGeometry,
  Stats,
  Timer,
  Vector2,
} from "../webgl-vendor.js";
import { createRenderer, focusableStage } from "../stage.js";

let renderer, scene, camera, stats;
let pointclouds;
let raycaster;
let intersection = null;
let spheresIndex = 0;
let timer;
let toggle = 0;

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = new Vector2();
const spheres = [];

const threshold = 0.1;
const pointSize = 0.05;
const width = 80;
const length = 160;
const rotateY = new Matrix4().makeRotationY( 0.005 );

init();

function generatePointCloudGeometry( color, width, length ) {

  const geometry = new BufferGeometry();
  const numPoints = width * length;

  const positions = new Float32Array( numPoints * 3 );
  const colors = new Float32Array( numPoints * 3 );

  let k = 0;

  for ( let i = 0; i < width; i ++ ) {

    for ( let j = 0; j < length; j ++ ) {

      const u = i / width;
      const v = j / length;
      const x = u - 0.5;
      const y = ( Math.cos( u * Math.PI * 4 ) + Math.sin( v * Math.PI * 8 ) ) / 20;
      const z = v - 0.5;

      positions[ 3 * k ] = x;
      positions[ 3 * k + 1 ] = y;
      positions[ 3 * k + 2 ] = z;

      const intensity = ( y + 0.1 ) * 5;
      colors[ 3 * k ] = color.r * intensity;
      colors[ 3 * k + 1 ] = color.g * intensity;
      colors[ 3 * k + 2 ] = color.b * intensity;

      k ++;

    }

  }

  geometry.setAttribute( 'position', new BufferAttribute( positions, 3 ) );
  geometry.setAttribute( 'color', new BufferAttribute( colors, 3 ) );
  geometry.computeBoundingBox();

  return geometry;

}

function createPointCloud(color, x, indexed, grouped) {
  const geometry = generatePointCloudGeometry(color, width, length);
  if (indexed) {
    const indices = Uint16Array.from({length: width * length}, (_, i) => i);
    geometry.setIndex(new BufferAttribute(indices, 1));
    if (grouped) geometry.addGroup(0, indices.length);
  }
  const material = new PointsMaterial({ size: pointSize, vertexColors: true });
  const cloud = new Points(geometry, material);
  cloud.scale.set(5, 10, 10);
  cloud.position.x = x;
  return cloud;
}

function init() {

  const container = document.getElementById( 'container' );

  scene = new Scene();

  timer = new Timer();
  timer.connect( document );

  camera = new PerspectiveCamera( 45, document.body.clientWidth / document.body.clientHeight, 1, 10000 );
  camera.position.set( 10, 10, 10 );
  camera.lookAt( scene.position );
  camera.updateMatrix();

  //

  pointclouds = [
    createPointCloud(new Color(1, 0, 0), -5, false, false),
    createPointCloud(new Color(0, 1, 0), 0, true, false),
    createPointCloud(new Color(0, 1, 1), 5, true, true),
  ];
  scene.add(...pointclouds);

  const sphereGeometry = new SphereGeometry( 0.1, 32, 32 );
  const sphereMaterial = new MeshBasicMaterial( { color: 0xff0000 } );

  for ( let i = 0; i < 40; i ++ ) {

    const sphere = new Mesh( sphereGeometry, sphereMaterial );
    scene.add( sphere );
    spheres.push( sphere );

  }

  //

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.setAnimationLoop( animate );
  container.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "在点云上划出轨迹", "Trace a Point Cloud");

  //

  raycaster = new Raycaster();
  raycaster.params.Points.threshold = threshold;

  //

  stats = new Stats();
  container.appendChild( stats.dom );

  //

  window.addEventListener( 'resize', onWindowResize );
  const canvas = renderer.domElement;
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerdown', onPointerMove);
  canvas.addEventListener('pointerleave', () => pointer.set(2, 2));
  canvas.addEventListener('keydown', event => {
    const offsets = { ArrowLeft: [-0.03, 0], ArrowRight: [0.03, 0], ArrowUp: [0, 0.03], ArrowDown: [0, -0.03] };
    const step = offsets[event.key];
    if (!step) return;
    event.preventDefault();
    if (pointer.x > 1 || pointer.y > 1) pointer.set(0, 0);
    pointer.x = Math.max(-1, Math.min(1, pointer.x + step[0]));
    pointer.y = Math.max(-1, Math.min(1, pointer.y + step[1]));
  });

}

function onPointerMove( event ) {

  pointer.x = ( event.clientX / document.body.clientWidth ) * 2 - 1;
  pointer.y = - ( event.clientY / document.body.clientHeight ) * 2 + 1;

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}

function animate() {

  timer.update();

  render();
  stats.update();

}

function render() {

  if (!reducedMotion.matches) camera.applyMatrix4(rotateY);
  camera.updateMatrixWorld();

  raycaster.setFromCamera( pointer, camera );

  const intersections = raycaster.intersectObjects( pointclouds, false );
  intersection = ( intersections.length ) > 0 ? intersections[ 0 ] : null;

  if ( toggle > 0.02 && intersection !== null ) {

    spheres[ spheresIndex ].position.copy( intersection.point );
    spheres[ spheresIndex ].scale.set( 1, 1, 1 );
    spheresIndex = ( spheresIndex + 1 ) % spheres.length;

    toggle = 0;

  }

  for ( let i = 0; i < spheres.length; i ++ ) {

    const sphere = spheres[ i ];
    sphere.scale.multiplyScalar( 0.98 );
    sphere.scale.clampScalar( 0.01, 1 );

  }

  toggle += timer.getDelta();

  renderer.render( scene, camera );

}
