export const collection = {
  "id": "three-js",
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/three-js.svg"
  },
  "type": "参考项目",
  "title": "three.js",
  "author": "Three.js Authors",
  "description": "重排三维布局，编辑曲线与曲面，探索场景中的视角、角色动作与转场。",
  "url": "https://threejs.org/examples/",
  "categories": [
    {
      "title": "空间布局",
      "items": [
        {
          "id": "periodic-table",
          "title": "元素周期表 · 空间重排",
          "tip": "切换到球体或螺旋，跟随一张元素卡片从表格移动到新位置，再拖动查看背面的卡片。",
          "criterion": "118 张元素卡片可在表格、球体、螺旋和网格之间切换。重新选择布局时，卡片从当前位置继续移动。",
          "reference": "https://threejs.org/examples/css3d_periodictable.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/periodic-table"
        }
      ]
    },
    {
      "title": "对象选择与编辑",
      "items": [
        {
          "id": "box-selection",
          "title": "方块框选",
          "tip": "从方块之间的空隙开始拖动。扩大或缩小蓝色选框，观察哪些方块变成白色。",
          "criterion": "拖动时实时高亮选区内的方块。松开后保留高亮，再次框选会替换上一组选区。",
          "reference": "https://threejs.org/examples/misc_boxselection.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/box-selection"
        },
        {
          "id": "group-drag",
          "title": "成组拖动",
          "tip": "先拖动一个方块。按住 Shift 依次单击两个方块，再拖动其中一个，观察它们之间的距离。触屏可用「编组」按钮选择成员。",
          "criterion": "编组成员变亮，拖动时一起移动。移出全部成员后，每个方块可以再次单独拖动。",
          "reference": "https://threejs.org/examples/misc_controls_drag.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/group-drag"
        },
        {
          "id": "voxel-painter",
          "title": "体素搭建",
          "tip": "沿网格移动红色预览块，单击放下方块，再点它的顶面或侧面继续搭建。",
          "criterion": "预览和放置都吸附到网格。Shift + 单击只删除命中的方块，触屏可以切换「移除」完成同一操作。",
          "reference": "https://threejs.org/examples/webgl_interactive_voxelpainter.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/voxel-painter"
        },
        {
          "id": "spline-editor",
          "title": "曲线控制点编辑",
          "tip": "移到彩色控制点上，拖动坐标轴箭头，让三条曲线一起改道。触屏先轻点控制点。",
          "criterion": "三条曲线经过同一组控制点。添加或移动控制点后路径立即更新，移除操作至少保留四个点，导出可读取当前坐标。",
          "reference": "https://threejs.org/examples/webgl_geometry_spline_editor.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/spline-editor"
        },
        {
          "id": "draw-texture",
          "title": "手绘方块贴图",
          "tip": "在右上角白色画板上画一个不对称的符号，观察它如何出现在方块的各个面上。",
          "criterion": "按下并移动时，黑色笔迹同步映射到方块上。松开后再落笔可以另起一笔，已经画下的线条会保留。",
          "reference": "https://threejs.org/examples/webgl_materials_texture_canvas.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/draw-texture"
        },
        {
          "id": "surface-sculpt",
          "title": "笔刷雕刻球面",
          "tip": "从球面上按住拖动，堆出一道凸脊，再换平滑笔刷抚平边缘。打开线框，从侧面观察表面变形。",
          "criterion": "在球面上拖动只改变笔刷覆盖的区域，在背景上拖动可环绕观察。切换笔刷会更新可用控件，导出的 GLB 保留当前造型。",
          "reference": "https://threejs.org/examples/webgl_sculpt.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/surface-sculpt"
        },
        {
          "id": "solid-operations",
          "title": "立体合并与挖空",
          "tip": "先看圆柱从球体上挖出的孔，再切到「重叠部分」和「合并」。拖动视角，从侧面观察孔壁和外轮廓。",
          "criterion": "差集留下带孔的球体，交集只保留球和圆柱重叠的体积，并集将两者连成一体。线框与当前结果吻合。",
          "reference": "https://threejs.org/examples/webgl_geometry_csg.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/solid-operations"
        },
        {
          "id": "type-in-3d",
          "title": "输入立体字",
          "tip": "点击画布后输入 LAB，或在触屏输入框中改字。左右拖动看字的厚度，再切换倒角和字重，比较笔画边缘。",
          "criterion": "第一次输入替换默认的 three.js。增删文字、更换字体或切换倒角时，字形与倒影同步更新，已选的旋转角度保留。",
          "reference": "https://threejs.org/examples/webgl_geometry_text.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/type-in-3d"
        },
        {
          "id": "surface-decals",
          "title": "在曲面上贴花",
          "tip": "点一下额头，再点一下脸颊。拖动模型转到侧面，看两张贴花如何沿不同的曲面弯折，最后试试清除贴花。",
          "criterion": "每次点按在命中位置添加一张独立贴花。拖动只转动视角，贴花始终附在原处。清除操作保留头部模型。",
          "reference": "https://threejs.org/examples/webgl_decals.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/surface-decals"
        },
        {
          "id": "instance-paint",
          "title": "扫过球阵逐颗着色",
          "tip": "在白球上滑动，再拖动旋转球阵。把数量降到零，然后恢复到 1000。",
          "criterion": "每颗球首次命中时获得随机颜色。重复划过不会改色，旋转或恢复数量后颜色仍跟着原来的球。",
          "reference": "https://threejs.org/examples/webgl_instancing_raycast.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/instance-paint"
        },
        {
          "id": "blend-shapes",
          "title": "叠加球化和扭转",
          "tip": "先把球化拉到 100，再逐步增加扭转，拖动模型观察侧边。",
          "criterion": "球化让方块的棱角变圆。扭转会沿横轴拉长并旋拧模型。两项归零后恢复方块。",
          "reference": "https://threejs.org/examples/webgl_morphtargets.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/blend-shapes"
        }
      ]
    },
    {
      "title": "视图与表现",
      "items": [
        {
          "id": "scene-comparison",
          "title": "实体与线框对照",
          "tip": "左右拖动粉色手柄，让分界线穿过球体。在手柄外拖动旋转视角，比较同一位置的表面和网格。",
          "criterion": "初始分界线居中。拖动手柄只改变两侧可见范围，旋转或缩放时两个视图保持对齐。",
          "reference": "https://threejs.org/examples/webgl_multiple_scenes_comparison.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/scene-comparison"
        },
        {
          "id": "ascii-sphere",
          "title": "ASCII 弹跳球",
          "tip": "跟着一块亮面看球体如何起落和转动，再拖动改变视角，观察球体和底板如何由字符勾勒出来。",
          "criterion": "字符随光照明暗组成球面，拖动可改变观察角度。开启减少动态效果后停住自动弹跳，仍可拖动观察。",
          "reference": "https://threejs.org/examples/webgl_effects_ascii.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/ascii-sphere"
        },
        {
          "id": "paired-portals",
          "title": "成对传送门",
          "tip": "盯住左侧门框，缓慢左右拖动房间，再对照右侧门框里出现的墙面和小球。",
          "criterion": "两扇门分别显示从另一扇门看见的房间。拖动或缩放时，门框内外的透视同步变化。",
          "reference": "https://threejs.org/examples/webgl_portal.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/paired-portals"
        },
        {
          "id": "shoe-colorways",
          "title": "同视角比较鞋款配色",
          "tip": "转到能看清鞋带和侧面的角度，再依次切换午夜、海滩和街头配色，比较同一位置的用色。",
          "criterion": "初始显示午夜配色。切换选项只更换鞋面材质，已选的观察角度、缩放和环境光照保持一致。快速切换后显示最后一次选择。",
          "reference": "https://threejs.org/examples/webgl_loader_gltf_variants.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/shoe-colorways"
        },
        {
          "id": "molecule-views",
          "title": "分子结构分层查看",
          "tip": "从咖啡因开始，依次查看原子、化学键和组合视图。保持只看化学键，再换一种分子，比较两者的连接结构。",
          "criterion": "只看化学键时连接线延伸至原子中心，组合显示时缩短以露出原子。更换分子保留当前显示方式，拖动可从背面查看。",
          "reference": "https://threejs.org/examples/css3d_molecules.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/molecule-views"
        },
        {
          "id": "section-planes",
          "title": "三轴剖切",
          "tip": "暂停旋转，在 X 轴剖面下打开「显示平面」，拖动「平面位置」。再反转切面，对照平面两侧留下的形状。",
          "criterion": "三个轴可独立调整。移动平面时，金色外壳的切口始终由粉色截面填满。反转后可看到平面另一侧。",
          "reference": "https://threejs.org/examples/webgl_clipping_stencil.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/section-planes"
        },
        {
          "id": "selective-bloom",
          "title": "点选球体开关辉光",
          "tip": "点亮两个暗球，再点其中一个熄灭它。拖动空白处转动视角，找回仍在发光的球。",
          "criterion": "每次点选只切换最前方命中球体的辉光。其他球体保留各自状态，旋转视角后仍能看到原先的选择。",
          "reference": "https://threejs.org/examples/webgl_postprocessing_unreal_bloom_selective.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/selective-bloom"
        },
        {
          "id": "point-waves",
          "title": "从不同高度观察点阵波浪",
          "tip": "把指针从画面中心移向上沿，再移向下沿，对比波峰和波谷。",
          "criterion": "视角随指针逐渐升降，圆点越高越大。减少动态效果时波浪停止起伏，视角仍可移动。",
          "reference": "https://threejs.org/examples/webgl_points_waves.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/point-waves"
        }
      ]
    },
    {
      "title": "空间导航与定位",
      "items": [
        {
          "id": "map-navigation",
          "title": "街区平移与定点缩放",
          "tip": "拖动街区，松手观察滑行。打开「向指针缩放」，把指针放到画面边缘的一栋楼上，再滚动放大。",
          "criterion": "初始拖动沿地面平移，松手后逐渐停止。开启定点缩放后，镜头向指针下的位置靠近。",
          "reference": "https://threejs.org/examples/misc_controls_map.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/map-navigation"
        },
        {
          "id": "terrain-probe",
          "title": "山地表面探针",
          "tip": "把指针从山谷移上山坡。跟着彩色锥体的尖端，观察同一个标记如何随坡度改变朝向。",
          "criterion": "指针命中地形时，锥体贴在对应位置并沿当地表面法线朝外。转动视角后仍能定位在山体上。",
          "reference": "https://threejs.org/examples/webgl_geometry_terrain_raycast.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/terrain-probe"
        },
        {
          "id": "spline-ride",
          "title": "沿曲线乘行",
          "tip": "先打开「显示随行镜头」，在全景中看镜头沿轨道运行。切到「随行视角」，再打开「看向前方」，比较进入弯道时的朝向。",
          "criterion": "全景和随行视角共用同一条路线。前瞻模式改变镜头朝向，切回全景时仍可看到镜头沿当前轨道移动。",
          "reference": "https://threejs.org/examples/webgl_geometry_extrude_splines.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/spline-ride"
        },
        {
          "id": "character-collision",
          "title": "绕过障碍与推球",
          "tip": "点击画布，用方向键或 WASD 操纵蓝色角色。先迎面走向红色方块，再侧移绕开，试着把绿色小球推离原位。触屏可按住画面里的方向键。",
          "criterion": "红色方块保持原位并挡住角色。角色撞上绿色小球时，球可以被推动。松开方向键后角色停下。",
          "reference": "https://threejs.org/examples/physics_rapier_character_controller.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/character-collision"
        },
        {
          "id": "vehicle-steering",
          "title": "车辆转向与制动",
          "tip": "按住前进再向左转，松开油门后观察车辆滑行。按空格刹车，按 R 回到起点。触屏可同时按住方向和油门。",
          "criterion": "加速时转向会改变行驶路线。松开油门后车辆仍有惯性，制动使其减速。复位恢复初始位置与朝向，并清除车身速度。",
          "reference": "https://threejs.org/examples/physics_rapier_vehicle_controller.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/vehicle-steering"
        },
        {
          "id": "point-focus",
          "title": "在点阵中放大单个圆点",
          "tip": "把指针移到画面中央的圆点，再缓慢移到旁边的圆点。",
          "criterion": "命中的圆点单独放大，移开后恢复原始大小。开启减少动态效果后，点阵停止旋转，仍能逐点放大。",
          "reference": "https://threejs.org/examples/webgl_interactive_points.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/point-focus"
        },
        {
          "id": "face-outline",
          "title": "在重叠的三角面中描出轮廓",
          "tip": "在彩色碎片之间移动指针，观察白线在哪个三角面上闭合，再移到空白处。",
          "criterion": "白线沿最靠近视点的命中面描边，跨过遮挡边界时切换到另一个面，移到空白处消失。",
          "reference": "https://threejs.org/examples/webgl_interactive_buffergeometry.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/face-outline"
        },
        {
          "id": "point-trail",
          "title": "在点云上划出轨迹",
          "tip": "慢慢划过起伏的红、绿、青三片点云，再移到空白处。留意新标记出现的位置，以及之前的标记怎样缩小。",
          "criterion": "红色标记出现在指针命中的点云表面。旧标记留在原位置逐渐缩小，移到空白处会停止添加。开启减少动态效果时，视角固定，仍可划出轨迹。",
          "reference": "https://threejs.org/examples/webgl_interactive_raycasting_points.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/point-trail"
        }
      ]
    },
    {
      "title": "角色与动效",
      "items": [
        {
          "id": "robot-actions",
          "title": "机器人动作衔接",
          "tip": "将基础动作从行走切到跑步，再让机器人挥手。等它回到跑步后，调高「惊讶」观察面部。",
          "criterion": "一次性手势播完会回到选定的基础动作。面部滑块独立生效，改变表情时，身体动作继续。",
          "reference": "https://threejs.org/examples/webgl_animation_skinning_morph.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/robot-actions"
        },
        {
          "id": "masked-transition",
          "title": "遮罩场景转场",
          "tip": "关闭自动转场，把进度拖到中间。交替选择方格与径向遮罩，观察两个场景从哪些位置先显现。",
          "criterion": "进度两端各显示一个完整场景。中间位置的显隐边界随遮罩和阈值改变，关闭遮罩后两个场景均匀交叉淡化。",
          "reference": "https://threejs.org/examples/webgl_postprocessing_transition.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/masked-transition"
        },
        {
          "id": "cloth-arm",
          "title": "转臂与悬挂布料",
          "tip": "按住 Q 让横臂转动，松开时盯住布料下缘，再按住 A 反向。触屏可按住画面底部的方向按钮。",
          "criterion": "布料上方两个角随横臂移动，自由边滞后并形成褶皱。松开后横臂制动，布料继续摆动。",
          "reference": "https://threejs.org/examples/physics_ammo_cloth.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/cloth-arm"
        },
        {
          "id": "flock-avoidance",
          "title": "划开鸟群",
          "tip": "用指针或手指横穿鸟群，再停住。展开控制面板，调大「间距」后，观察相邻的鸟如何散开。",
          "criterion": "靠近划动位置的鸟会转向避让，随后继续群飞。开启减少动态效果后，鸟群随划动短暂飞行，停手后恢复静止。",
          "reference": "https://threejs.org/examples/webgl_gpgpu_birds.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/flock-avoidance"
        },
        {
          "id": "bounce-audio",
          "title": "听见小球落地",
          "tip": "点击播放，盯住一个小球，听它由落下转为弹起时的短音。拖动画布换个方位，再分辨其余四个球的落地声。",
          "criterion": "五个小球错开弹跳，各自的碰撞声从对应球的位置发出。转动视角改变听音方位，落地的先后顺序保持一致。",
          "reference": "https://threejs.org/examples/webaudio_timing.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/bounce-audio"
        },
        {
          "id": "reach-target",
          "title": "拖动目标让角色伸手",
          "tip": "拖动球旁的绿色箭头，观察上臂和前臂如何一起调整。窄屏可先收起控制面板。关闭「自动调整手臂」后，再移动目标并点「手动调整一次」。",
          "criterion": "自动模式下，手臂朝目标弯曲，球随手移动。关闭自动调整后可以单独挪动目标，手动更新时手臂才改变姿势。",
          "reference": "https://threejs.org/examples/webgl_animation_skinning_ik.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/reach-target"
        },
        {
          "id": "target-turn",
          "title": "比较渐进转向与瞬间转向",
          "tip": "点击换目标，看锥体如何追随红点。勾选瞬间转向再换一次目标。",
          "criterion": "默认每两秒更换目标，锥体每秒最多转过 90°。勾选后直接指向新目标。减少动态效果时仅手动换目标。",
          "reference": "https://threejs.org/examples/webgl_math_orientation_transform.html",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-js/target-turn"
        }
      ]
    }
  ]
};

export const sourceEn = [
  "three.js",
  "Rearrange spatial layouts, edit curves and surfaces, and explore viewpoints, character actions and scene transitions.",
  [
    "Spatial layouts",
    "Selecting and Editing Objects",
    "Views and Rendering",
    "Navigation and Surface Picking",
    "Character Animation and Transitions"
  ]
];

export const copyEn = {
  "point-waves": {
    "title": "Change perspective over a wave of dots",
    "tip": "Move from the center to the top and bottom of the scene.",
    "criterion": "The viewpoint eases up and down. Dots grow as they rise. Reduced motion freezes the wave but still allows a change of viewpoint."
  },
  "target-turn": {
    "title": "Compare gradual and instant turns",
    "tip": "Choose a new target, then enable Instant turn and choose another.",
    "criterion": "The cone turns up to 90 degrees per second or snaps to the red dot. Targets change every two seconds unless reduced motion is enabled."
  },
  "blend-shapes": {
    "title": "Blend a sphere and a twist",
    "tip": "Raise Spherify to 100, add Twist and orbit the object.",
    "criterion": "The cube rounds into a sphere. Twist stretches and turns the surface along the horizontal axis. Both controls at zero restore the cube."
  },
  "instance-paint": {
    "title": "Paint a grid of spheres",
    "tip": "Sweep over white spheres and drag to orbit. Lower the count to zero and restore it to 1000.",
    "criterion": "Each sphere picks up one random color on first contact. Its color survives another pass, a rotation and a change in count."
  },
  "periodic-table": {
    "title": "Periodic Table · Spatial Layouts",
    "tip": "Switch to the sphere or helix, follow a card into its new position, then drag to see the far side.",
    "criterion": "All 118 cards switch between table, sphere, helix and grid. Changing layouts mid-transition redirects the cards from their current positions."
  },
  "box-selection": {
    "title": "Box Selection",
    "tip": "Drag from a gap between cubes. Widen and narrow the blue rectangle to see which cubes turn white.",
    "criterion": "Cubes light up as the rectangle moves. Releasing keeps the highlight, and drawing another rectangle replaces the selection."
  },
  "group-drag": {
    "title": "Group Dragging",
    "tip": "Drag one cube, then Shift-click two cubes and drag either one. Watch the distance between them. On a touchscreen, use Group to select members.",
    "criterion": "Group members brighten and move together. Removing every member restores individual dragging."
  },
  "voxel-painter": {
    "title": "Voxel Painter",
    "tip": "Move the red preview across the grid, click to place a cube, then click its top or side to build outward.",
    "criterion": "The preview and placed cubes snap to the grid. Shift-click removes only the cube you hit. On touchscreens, toggle Remove to do the same."
  },
  "scene-comparison": {
    "title": "Solid and Wireframe Comparison",
    "tip": "Drag the pink handle across the sphere. Drag outside the handle to rotate the view and compare the surface and mesh at the same position.",
    "criterion": "The divider starts in the center. Moving it reveals each side without moving the camera. Both views stay aligned when rotating or zooming."
  },
  "ascii-sphere": {
    "title": "Bouncing ASCII Sphere",
    "tip": "Follow a bright facet as the sphere bounces and turns. Drag to see how characters describe the sphere and the plane from another angle.",
    "criterion": "Characters of different densities describe the lit sphere. Dragging changes the viewpoint. Reduced motion stops the automatic bounce while keeping camera controls available."
  },
  "spline-editor": {
    "title": "Spline Editor",
    "tip": "Hover over a colored control point and drag an axis arrow to bend all three curves. On touchscreens, tap the point first.",
    "criterion": "All three curves share the same control points. Adding or moving a point immediately changes the paths. Removal leaves at least four points, and export shows their current coordinates."
  },
  "draw-texture": {
    "title": "Draw on a Cube Texture",
    "tip": "Draw an asymmetric symbol on the white pad in the upper right. Watch it appear on each face of the cube.",
    "criterion": "While drawing, black strokes appear on the cube. Lifting the pointer and drawing again starts a separate stroke and preserves the earlier marks."
  },
  "map-navigation": {
    "title": "Pan and Zoom a City Map",
    "tip": "Drag the city and release to see it coast. Turn on Zoom to cursor, point at a building near the edge, then scroll to zoom in.",
    "criterion": "Dragging initially pans along the ground and slows to a stop after release. With cursor zoom enabled, zooming in approaches the location under the pointer."
  },
  "terrain-probe": {
    "title": "Terrain Surface Probe",
    "tip": "Move the pointer from a valley up a slope. Follow the colored cone to see how its direction changes with the terrain.",
    "criterion": "Where the pointer hits the terrain, the cone sits on the surface and points along its local normal. Picking still works after orbiting to another viewpoint."
  },
  "paired-portals": {
    "title": "Paired Portals",
    "tip": "Watch the left opening while slowly orbiting the room. Compare its walls and bouncing sphere with the view in the right opening.",
    "criterion": "Each opening shows the room from its partner. Orbiting or zooming changes the perspective inside both frames along with the main view."
  },
  "surface-sculpt": {
    "title": "Sculpt a Surface",
    "tip": "Drag across the sphere to build a ridge, then smooth its edges with the Smooth brush. Turn on the wireframe and inspect the surface from the side.",
    "criterion": "Dragging on the sphere changes the area beneath the brush. Dragging the background orbits the result. Each tool exposes its applicable settings, and GLB export preserves the current shape."
  },
  "robot-actions": {
    "title": "Robot Actions and Expressions",
    "tip": "Switch the base action from Walking to Running and trigger Wave. Once the robot resumes running, increase Surprised to change its expression.",
    "criterion": "A one-shot gesture returns to the selected base action when it ends. Facial sliders change the expression independently while the body animation continues."
  },
  "masked-transition": {
    "title": "Masked Scene Transition",
    "tip": "Turn off automatic transitions and drag the progress halfway. Alternate between Squares and Radial to see which regions of each scene appear first.",
    "criterion": "The endpoints show the two complete scenes. In between, the mask and threshold shape the reveal. Disabling the mask produces a uniform crossfade."
  },
  "shoe-colorways": {
    "title": "Compare Shoe Colorways",
    "tip": "Orbit until the laces and side panel are visible, then switch between Midnight, Beach and Street to compare their colors from the same angle.",
    "criterion": "The shoe starts in Midnight. Changing variants swaps the material while preserving the camera angle, zoom and lighting. The last choice wins even during rapid changes."
  },
  "molecule-views": {
    "title": "Explore Atoms and Bonds",
    "tip": "Start with caffeine and switch between atoms, bonds and their combined view. Stay in Bonds and choose another molecule to compare its connections.",
    "criterion": "Bonds extend to atom centers in the bonds-only view and shorten when the atoms are visible. Switching molecules retains the display mode, and dragging reveals the far side."
  },
  "cloth-arm": {
    "title": "Swing a Hanging Cloth",
    "tip": "Hold Q to turn the arm, release and watch the lower edge of the cloth, then hold A to reverse. On touchscreens, hold either direction button.",
    "criterion": "The two upper corners follow the arm while the free edge lags and folds. Releasing the control brakes the arm while the suspended cloth keeps swinging."
  },
  "section-planes": {
    "title": "Section a Solid",
    "tip": "Pause rotation, show the X plane and move it through the knot. Flip the plane to inspect the other side.",
    "criterion": "Each axis can be adjusted independently. Pink caps fill the cuts through the gold surface as each plane moves. Flipping a plane reveals the opposite side."
  },
  "selective-bloom": {
    "title": "Toggle Bloom on Spheres",
    "tip": "Click two dim spheres, then click one again to turn off its glow. Orbit from an empty area to find the sphere that is still glowing.",
    "criterion": "Each press toggles bloom on the frontmost sphere under the pointer. Other spheres retain their state, including when the camera orbits."
  },
  "spline-ride": {
    "title": "Ride a Spline",
    "tip": "Enable cameraHelper to track the moving camera from outside. Switch to animationView, then turn on lookAhead as the camera approaches a bend.",
    "criterion": "Both viewpoints follow the same route. Look-ahead changes the direction of view. Returning to the overview shows the camera continuing along the selected track."
  },
  "flock-avoidance": {
    "title": "Disturb a Flock",
    "tip": "Sweep the pointer or a finger through the flock, then stop. Open Controls and increase separation to watch neighboring birds spread apart.",
    "criterion": "Nearby birds steer away from the moving pointer and then resume flocking. With reduced motion enabled, the flock moves briefly during a sweep and settles into a still frame afterward."
  },
  "solid-operations": {
    "title": "Combine and Carve Solids",
    "tip": "Inspect the hole the cylinder cuts through the sphere, then choose INTERSECTION and ADDITION. Orbit to see the inner wall and outer contour.",
    "criterion": "Subtraction cuts a hole, intersection retains only the shared volume, and addition joins the two solids. The wireframe follows the current result."
  },
  "character-collision": {
    "title": "Navigate Obstacles and Push Balls",
    "tip": "Focus the scene and use WASD or the arrow keys to steer the blue capsule. Walk into a red block, move around it, then nudge a green ball. On touchscreens, hold the on-screen arrows.",
    "criterion": "Red blocks stop the character and stay in place. Green balls can move when pushed. Releasing the direction control stops the character."
  },
  "type-in-3d": {
    "title": "Type in 3D",
    "tip": "Focus the canvas and type LAB, or edit the text field on a touchscreen. Drag sideways to see the depth, then toggle the bevel and weight to compare the edges.",
    "criterion": "The first edit replaces three.js. Typing, deleting or changing the font or bevel updates both the letters and their reflection while preserving their rotation."
  },
  "surface-decals": {
    "title": "Place Decals on a Surface",
    "tip": "Click the forehead and then a cheek. Orbit to see how the two decals wrap around different contours, then clear them.",
    "criterion": "Each tap adds one decal at the hit point. Orbiting preserves the placement and adds no new decals. Clear removes the decals and keeps the head."
  },
  "bounce-audio": {
    "title": "Hear Each Bounce",
    "tip": "Press Play and follow one ball. Listen for its short tap as it starts rising again. Orbit and listen for the other four balls.",
    "criterion": "Five balls bounce out of phase. Each impact sound originates at its ball. Orbiting changes the listening position while preserving the order of impacts."
  },
  "reach-target": {
    "title": "Pose an Arm by Moving Its Target",
    "tip": "Drag the green arrow beside the ball and watch the upper arm and forearm bend together. On a narrow screen, collapse Controls to reach the handle. Turn off IK auto update, move the target again, then press IK manual update().",
    "criterion": "With automatic updates, the arm bends toward the target and the ball follows the hand. With updates off, the target moves separately until a manual update changes the pose."
  },
  "vehicle-steering": {
    "title": "Steer and Brake a Vehicle",
    "tip": "Accelerate, steer left and release the accelerator to coast. Hold Space to brake or press R to return to the start. On touchscreens, hold a steering arrow and the accelerator together.",
    "criterion": "Steering changes the path while driving. The vehicle coasts after the accelerator is released and slows under braking. Reset restores its starting position and orientation and clears its velocity."
  },
  "point-focus": {
    "title": "Enlarge one point at a time",
    "tip": "Move over the central dot, then slowly move to a neighboring dot.",
    "criterion": "Only the hit point grows. Moving away restores its original size. Reduced motion freezes rotation but keeps picking active."
  },
  "face-outline": {
    "title": "Outline the frontmost triangle",
    "tip": "Sweep across overlapping shards, then move into empty space.",
    "criterion": "A white outline follows the nearest hit triangle, switches at occlusion boundaries and disappears over empty space."
  },
  "point-trail": {
    "title": "Trace a Point Cloud",
    "tip": "Sweep slowly across the red, green and cyan point clouds, then move into empty space. Follow the newest red markers and watch earlier ones shrink.",
    "criterion": "Hits place red markers on the cloud surface. Older markers shrink in place, and empty space produces no new ones. Reduced motion fixes the viewpoint while keeping tracing available."
  }
};
