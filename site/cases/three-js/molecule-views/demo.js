// Adapted from three.js r187, examples/css3d_molecules.html (MIT).
import {
  CSS3DObject,
  CSS3DRenderer,
  CSS3DSprite,
  Color,
  GUI,
  Matrix4,
  Object3D,
  PDBLoader,
  PerspectiveCamera,
  Scene,
  TrackballControls,
  Vector3,
} from "../webgl-vendor.js";
import { focusableStage, t } from "../stage.js";
import { styleGuiSelects } from "../gui-select.js";

let camera, scene, renderer;
let controls;
let root;
let modelRequest = 0;
const motion = matchMedia('(prefers-reduced-motion: reduce)');

const objects = [];
const tmpVec1 = new Vector3();
const tmpVec2 = new Vector3();
const tmpVec3 = new Vector3();
const tmpVec4 = new Vector3();
const offset = new Vector3();

const VIZ_TYPE = {
  [t('原子', 'Atoms')]: 0,
  [t('化学键', 'Bonds')]: 1,
  [t('原子与化学键', 'Atoms + Bonds')]: 2
};

const MOLECULES = {
  [t('乙醇', 'Ethanol')]: 'ethanol.pdb',
  [t('阿司匹林', 'Aspirin')]: 'aspirin.pdb',
  [t('咖啡因', 'Caffeine')]: 'caffeine.pdb',
  [t('尼古丁', 'Nicotine')]: 'nicotine.pdb',
  [t('LSD', 'LSD')]: 'lsd.pdb',
  [t('可卡因', 'Cocaine')]: 'cocaine.pdb',
  [t('胆固醇', 'Cholesterol')]: 'cholesterol.pdb',
  [t('番茄红素', 'Lycopene')]: 'lycopene.pdb',
  [t('葡萄糖', 'Glucose')]: 'glucose.pdb',
  [t('氧化铝', 'Aluminium oxide')]: 'Al2O3.pdb',
  [t('立方烷', 'Cubane')]: 'cubane.pdb',
  [t('铜', 'Copper')]: 'cu.pdb',
  [t('萤石', 'Fluorite')]: 'caf2.pdb',
  [t('氯化钠', 'Salt')]: 'nacl.pdb',
  [t('钇钡铜氧超导体', 'YBCO superconductor')]: 'ybco.pdb',
  [t('富勒烯', 'Buckyball')]: 'buckyball.pdb',

  [t('石墨', 'Graphite')]: 'graphite.pdb'
};

const params = {
  vizType: 2,
  molecule: 'caffeine.pdb'
};

const loader = new PDBLoader();
const colorSpriteMap = {};
const baseSprite = document.createElement( 'img' );

init();
animate();

function init() {

  camera = new PerspectiveCamera( 70, document.body.clientWidth / document.body.clientHeight, 1, 5000 );
  camera.position.z = 1000;

  scene = new Scene();

  root = new Object3D();
  scene.add( root );

  renderer = new CSS3DRenderer();
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  document.getElementById( 'container' ).appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "分子结构分层查看", "Explore Atoms and Bonds");

  controls = new TrackballControls( camera, renderer.domElement );
  controls.rotateSpeed = 0.5;

  baseSprite.onload = function () {

    loadMolecule( params.molecule );

  };

  baseSprite.src = './ball.png';

  window.addEventListener( 'resize', onWindowResize );

  const gui = new GUI({ title: t("控制", "Controls") });

  gui.add( params, 'vizType', VIZ_TYPE ).name(t('显示方式', 'vizType')).onChange( changeVizType );
  gui.add( params, 'molecule', MOLECULES ).name(t('分子', 'molecule')).onChange( loadMolecule );
  styleGuiSelects(gui);
  gui.open();

}

function changeVizType( value ) {

  if ( value === 0 ) showAtoms();
  else if ( value === 1 ) showBonds();
  else showAtomsBonds();

}

function showAtoms() {

  for ( let i = 0; i < objects.length; i ++ ) {

    const object = objects[ i ];

    if ( object instanceof CSS3DSprite ) {

      object.element.style.display = '';
      object.visible = true;

    } else {

      object.element.style.display = 'none';
      object.visible = false;

    }

  }

}

function showBonds() {

  for ( let i = 0; i < objects.length; i ++ ) {

    const object = objects[ i ];

    if ( object instanceof CSS3DSprite ) {

      object.element.style.display = 'none';
      object.visible = false;

    } else {

      object.element.style.display = '';
      object.element.style.height = object.userData.bondLengthFull;
      object.visible = true;

    }

  }

}

function showAtomsBonds() {

  for ( let i = 0; i < objects.length; i ++ ) {

    const object = objects[ i ];

    object.element.style.display = '';
    object.visible = true;

    if ( ! ( object instanceof CSS3DSprite ) ) {

      object.element.style.height = object.userData.bondLengthShort;

    }

  }

}

function colorify( ctx, width, height, color ) {

  const r = color.r, g = color.g, b = color.b;

  const imageData = ctx.getImageData( 0, 0, width, height );
  const data = imageData.data;

  for ( let i = 0, l = data.length; i < l; i += 4 ) {

    data[ i + 0 ] *= r;
    data[ i + 1 ] *= g;
    data[ i + 2 ] *= b;

  }

  ctx.putImageData( imageData, 0, 0 );

}

function imageToCanvas( image ) {

  const width = image.width;
  const height = image.height;

  const canvas = document.createElement( 'canvas' );

  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext( '2d' );
  context.drawImage( image, 0, 0, width, height );

  return canvas;

}

function loadMolecule( model ) {

  const url = './models/' + model;

  if (!baseSprite.complete || !baseSprite.naturalWidth) return;
  const request = ++modelRequest;
  loader.load( url, function ( pdb ) {
    if (request !== modelRequest) return;
    for (const object of objects) object.removeFromParent();
    root.clear();
    objects.length = 0;

    const geometryAtoms = pdb.geometryAtoms;
    const geometryBonds = pdb.geometryBonds;
    const json = pdb.json;

    geometryAtoms.computeBoundingBox();
    geometryAtoms.boundingBox.getCenter( offset ).negate();

    geometryAtoms.translate( offset.x, offset.y, offset.z );
    geometryBonds.translate( offset.x, offset.y, offset.z );

    const positionAtoms = geometryAtoms.getAttribute( 'position' );
    const colorAtoms = geometryAtoms.getAttribute( 'color' );

    const position = new Vector3();
    const color = new Color();

    for ( let i = 0; i < positionAtoms.count; i ++ ) {

      position.fromBufferAttribute( positionAtoms, i );
      color.fromBufferAttribute( colorAtoms, i );

      const atomJSON = json.atoms[ i ];
      const element = atomJSON[ 4 ];

      if ( ! colorSpriteMap[ element ] ) {

        const canvas = imageToCanvas( baseSprite );
        const context = canvas.getContext( '2d' );

        colorify( context, canvas.width, canvas.height, color );

        const dataUrl = canvas.toDataURL();

        colorSpriteMap[ element ] = dataUrl;

      }

      const colorSprite = colorSpriteMap[ element ];

      const atom = document.createElement( 'img' );
      atom.alt = '';
      atom.draggable = false;
      atom.src = colorSprite;

      const object = new CSS3DSprite( atom );
      object.position.copy( position );
      object.position.multiplyScalar( 75 );

      object.matrixAutoUpdate = false;
      object.updateMatrix();

      root.add( object );

      objects.push( object );

    }

    const positionBonds = geometryBonds.getAttribute( 'position' );

    const start = new Vector3();
    const end = new Vector3();

    for ( let i = 0; i < positionBonds.count; i += 2 ) {

      start.fromBufferAttribute( positionBonds, i );
      end.fromBufferAttribute( positionBonds, i + 1 );

      start.multiplyScalar( 75 );
      end.multiplyScalar( 75 );

      tmpVec1.subVectors( end, start );
      const bondLength = tmpVec1.length() - 50;

      let bond = document.createElement( 'div' );
      bond.className = 'bond';
      bond.style.height = bondLength + 'px';

      let object = new CSS3DObject( bond );
      object.position.copy( start );
      object.position.lerp( end, 0.5 );

      object.userData.bondLengthShort = bondLength + 'px';
      object.userData.bondLengthFull = ( bondLength + 55 ) + 'px';

      const axis = tmpVec2.set( 0, 1, 0 ).cross( tmpVec1 );
      const radians = Math.acos( tmpVec3.set( 0, 1, 0 ).dot( tmpVec4.copy( tmpVec1 ).normalize() ) );

      const objMatrix = new Matrix4().makeRotationAxis( axis.normalize(), radians );
      object.matrix.copy( objMatrix );
      object.quaternion.setFromRotationMatrix( object.matrix );

      object.matrixAutoUpdate = false;
      object.updateMatrix();

      root.add( object );

      objects.push( object );

      const joint = new Object3D();
      joint.position.copy( start );
      joint.position.lerp( end, 0.5 );

      joint.matrix.copy( objMatrix );
      joint.quaternion.setFromRotationMatrix( joint.matrix );

      joint.matrixAutoUpdate = false;
      joint.updateMatrix();

      bond = document.createElement( 'div' );
      bond.className = 'bond';
      bond.style.height = bondLength + 'px';

      object = new CSS3DObject( bond );
      object.rotation.y = Math.PI / 2;

      object.matrixAutoUpdate = false;
      object.updateMatrix();

      object.userData.bondLengthShort = bondLength + 'px';
      object.userData.bondLengthFull = ( bondLength + 55 ) + 'px';

      object.userData.joint = joint;

      joint.add( object );
      root.add( joint );

      objects.push( object );

    }

    changeVizType( params.vizType );

  } );

}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

}

function animate() {

  requestAnimationFrame( animate );
  controls.update();

  const time = motion.matches ? 0 : Date.now() * 0.0004;

  root.rotation.x = time;
  root.rotation.y = time * 0.7;

  render();

}

function render() {

  renderer.render( scene, camera );

}
