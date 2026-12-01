// Adapted from three.js r187, examples/webgl_loader_gltf_variants.html (MIT).
import {
  ACESFilmicToneMapping,
  EquirectangularReflectionMapping,
  GUI,
  OrbitControls,
  PerspectiveCamera,
  Scene,
} from "../webgl-vendor.js";
import { GLTFLoader, HDRLoader } from "../editing-vendor.js";
import { createRenderer, focusableStage, t } from "../stage.js";
import { styleGuiSelects } from "../gui-select.js";

let camera, scene, renderer;
let gui;
let variantRequest = 0;

const state = { variant: 'midnight' };

init();
render();

function init() {

  const container = document.createElement( 'div' );
  document.body.appendChild( container );

  camera = new PerspectiveCamera( 45, document.body.clientWidth / document.body.clientHeight, 0.25, 20 );
  camera.position.set( 2.5, 1.5, 3.0 );

  scene = new Scene();

  new HDRLoader()
    .setPath('./')
    .load( 'quarry_01_1k.hdr', function ( texture ) {

      texture.mapping = EquirectangularReflectionMapping;

      scene.background = texture;
      scene.environment = texture;

      render();

      // model

      const loader = new GLTFLoader().setPath('./model/');
      loader.load( 'MaterialsVariantsShoe.gltf', function ( gltf ) {

        gltf.scene.scale.set( 10.0, 10.0, 10.0 );

        scene.add( gltf.scene );

        // GUI
        gui = new GUI({ title: t("控制", "Controls") });

        // Details of the KHR_materials_variants extension used here can be found below
        // https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_variants
        const parser = gltf.parser;
        const variantsExtension = gltf.userData.gltfExtensions[ 'KHR_materials_variants' ];
        const variants = variantsExtension.variants.map( ( variant ) => variant.name );
        const labels = { midnight: '午夜', beach: '海滩', street: '街头' };
        const choices = Object.fromEntries(variants.map(name => [t(labels[name], name), name]));
        const variantsCtrl = gui.add(state, 'variant', choices).name(t('配色', 'Variant'));
        styleGuiSelects(gui);

        selectVariant( scene, parser, variantsExtension, state.variant );

        variantsCtrl.onChange( ( value ) => selectVariant( scene, parser, variantsExtension, value ) );

        render();

      } );

    } );

  renderer = createRenderer( { antialias: true } );
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( document.body.clientWidth, document.body.clientHeight );
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  container.appendChild( renderer.domElement );
  focusableStage(renderer.domElement, "同视角比较鞋款配色", "Compare Shoe Colorways");

  const controls = new OrbitControls( camera, renderer.domElement );
  controls.addEventListener( 'change', render ); // use if there is no animation loop
  controls.minDistance = 2;
  controls.maxDistance = 10;
  controls.target.set( 0, 0.5, - 0.2 );
  controls.update();

  window.addEventListener( 'resize', onWindowResize );

}

async function selectVariant( scene, parser, extension, variantName ) {

  const request = ++variantRequest;
  const variantIndex = extension.variants.findIndex(variant => variant.name === variantName);
  const changes = [];
  scene.traverse(object => {
    const variant = object.userData.gltfExtensions?.KHR_materials_variants;
    if (!object.isMesh || !variant) return;
    object.userData.originalMaterial ??= object.material;
    const mapping = variant.mappings.find(entry => entry.variants.includes(variantIndex));
    const material = mapping ? parser.getDependency('material', mapping.material) : object.userData.originalMaterial;
    changes.push(Promise.resolve(material).then(material => ({ object, material })));
  });
  const materials = await Promise.all(changes);
  if (request !== variantRequest) return;
  for (const { object, material } of materials) {
    object.material = material;
    parser.assignFinalMaterial(object);
  }
  render();
}

function onWindowResize() {

  camera.aspect = document.body.clientWidth / document.body.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize( document.body.clientWidth, document.body.clientHeight );

  render();

}

function render() {

  renderer.render( scene, camera );

}
