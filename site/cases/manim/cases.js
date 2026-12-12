const gallery = "https://docs.manim.community/en/stable/examples.html";

function scene(id, example, title, tip, criterion) {
  return {
    id, title, tip, criterion,
    reference: `${gallery}#${example.toLowerCase()}`,
    kind: "interactive",
    demo: "embedded-case",
    variant: `manim/${id}`,
    outline: [],
  };
}

export const collection = {
  id: "manim",
  artwork: { kind: "logo", src: "./assets/source-art/manim.png" },
  title: "Manim",
  type: "参考项目",
  author: "Manim Community",
  url: "https://docs.manim.community/en/stable/examples.html",
  description: "调节几何图形和函数参数，拖动时间轴观察路径、锚点和追踪镜头。",
  categories: [{
    title: "图形联动",
    items: [{
      id: "sine-curve-unit-circle",
      title: "拖动单位圆上的点画出正弦曲线",
      tip: "沿圆周拖动蓝点，或用方向键调节角度，观察右侧曲线怎样随点的高度展开。",
      criterion: "圆上蓝点和曲线端点始终等高。转到 90° 时到达波峰，270° 时到达波谷，360° 时画完一整周期。反向拖动或减小角度时，曲线随之缩短。",
      reference: "https://docs.manim.community/en/stable/examples.html#sinecurveunitcircle",
      kind: "interactive",
      demo: "embedded-case",
      variant: "manim/sine-curve-unit-circle",
      outline: [],
    }, scene("moving-angle", "MovingAngle", "转动射线，跟踪夹角",
      "调节角度，观察蓝色射线、角弧和 θ 的位置。", "角度超过 180° 时，角弧沿逆时针方向继续延伸，θ 始终位于角平分线上。"),
      scene("vector-arrow", "VectorArrow", "让坐标标签跟随向量端点",
        "拖动进度，让箭头依次穿过四个象限，对照端点坐标的正负号。", "起点固定在原点，端点从 (2, 2) 出发，每四分之一圈换一个象限，最后回到 (2, 2)。"),
      scene("brace-annotation", "BraceAnnotation", "对照斜线长度与水平距离",
        "拖动进度升降右端点，比较上下两条花括号的跨度。", "水平距离不变。两端等高时两条括号等长，右端点升高时上方括号沿斜线转动并拉长。"),
      scene("moving-dots", "MovingDots", "让连线跟随两个端点",
        "先看蓝点横移，再看绿点上移，留意红线两端。", "两点先相遇再分开；绿点上移时，连线从水平转为倾斜。"),
      scene("group-to-destination", "MovingGroupToDestination", "把一组点按指定锚点对齐",
        "留意四个点的间距，以及红点与金色目标的距离。", "四点一起平移。结束时第三个点与目标同心，组内间距不变。"),
    ],
  }, {
    title: "集合与函数",
    items: [
      scene("boolean-operations", "BooleanOperations", "用两个椭圆比较四种集合运算",
        "调节两个椭圆的中心间距，对照下方四块着色区域。", "完全重合时交集和并集相同，差集与对称差为空。分开后交集为空，差集只保留左侧椭圆。"),
      scene("arg-min", "ArgMinExample", "沿抛物线寻找最小值",
        "调节横坐标 x，追踪曲线上的点和它的函数值。", "从 0 移向 5 时函数值从 50 降到 0，继续移向 10 时回升到 50。"),
      scene("polygon-on-axes", "PolygonOnAxes", "沿双曲线改变矩形比例",
        "观察矩形在细高、扁宽和正方形之间变化时，右上角走过的路径。", "右上角始终在 y = 25/x 上；宽高从 5 × 5 变为 10 × 2.5、2.5 × 10，再回到 5 × 5。"),
    ],
  }, {
    title: "运动与镜头",
    items: [
      scene("point-with-trace", "PointWithTrace", "为移动的点留下轨迹",
        "拖动进度，沿半圆、上移和左移三段路径追踪同一个点。", "轨迹在点的当前位置结束，往回拖动时沿原路径缩短。"),
      scene("moving-frame-box", "MovingFrameBox", "用移动框分解乘积求导",
        "看公式展开，再跟随高亮框依次读右侧两项。", "框先圈住对 g 求导的一项，再越过加号停在对 f 求导的一项。"),
      scene("moving-around", "MovingAround", "逐段观察方块的变换",
        "把进度停在四分之一、二分之一和四分之三处，比较方块的属性。", "方块依次向左平移、由蓝变橙、缩小到原边长的三成，最后绕自身中心旋转。"),
      scene("point-moving-on-shapes", "PointMovingOnShapes", "切换圆点的旋转中心",
        "观察圆点走完一圈后，如何换一个中心转到线段端点。", "蓝色圆先出现，点从圆心移到圆周并绕行一圈，随后绕圆外的中心转过半圈，落在线段左端。"),
      scene("rotation-updater", "RotationUpdater", "让指针沿原弧线折返",
        "在进度接近一半时暂停，比较换向前后的指针位置。", "金色指针从左侧逆时针转过 2 弧度，随后等速反向转回，最后与灰线重合并停住。"),
      scene("zoomed-camera", "MovingZoomedSceneAround", "让局部放大窗跟随取景框",
        "观察紫框内的白点，再拖到后半段，比较取景框下移时红窗里的画面。", "红窗展开后先变窄，再放大。紫框向下移出白点时，红窗里的白点也随之消失；原图保持不动。"),
      scene("following-graph-camera", "FollowingGraphCamera", "让镜头追踪曲线上的点",
        "先看整条曲线，再观察镜头推近后橙点在画面中的位置。", "镜头推近起点，跟随橙点走到曲线末端；最后拉回全景，两个端点重新同时可见。"),
    ],
  }],
};

export const sourceEn = ["Manim", "Explore geometry and functions, then scrub through motion paths, anchored groups and a tracking camera.", ["Linked diagrams", "Sets and functions", "Motion and camera"]];

export const copyEn = {
  "zoomed-camera": {
    title: "Follow a moving magnifier",
    tip: "Watch the white dot inside the purple frame. Scrub forward until the frame moves down.",
    criterion: "The inset narrows and grows. Its dot leaves view as the frame moves down, while the original image remains fixed.",
  },
  "brace-annotation": {
    title: "Compare a segment with its horizontal span",
    tip: "Raise and lower the right endpoint. Compare the two braces.",
    criterion: "The lower brace stays fixed. The upper brace matches it when level and lengthens as the line tilts.",
  },
  "vector-arrow": {
    title: "Track coordinates at an arrow tip",
    tip: "Scrub a full turn and compare the signs of both coordinates in each quadrant.",
    criterion: "The arrow pivots at the origin. Its tip starts at (2, 2), passes through all four quadrants and returns to (2, 2).",
  },
  "rotation-updater": {
    title: "Reverse a rotating hand",
    tip: "Pause near the middle and compare the hand on either side of the turn.",
    criterion: "The hand travels two radians counterclockwise, retraces the arc at the same speed and rests on the reference line.",
  },
  "point-with-trace": {
    title: "Trace a moving point",
    tip: "Scrub through a half-turn followed by an upward and a leftward move.",
    criterion: "The trace ends at the moving dot and retracts when you scrub backward.",
  },
  "moving-dots": {
    title: "Keep a line attached to two dots",
    tip: "Watch the blue dot move horizontally before the green dot rises.",
    criterion: "The dots meet and pass. The line tilts when the green endpoint rises.",
  },
  "group-to-destination": {
    title: "Align a group by one anchor",
    tip: "Track the spacing of four dots and the distance from the red dot to the gold target.",
    criterion: "All four translate together until the third dot is centered on the target.",
  },
  "moving-frame-box": {
    title: "Follow the two terms of the product rule",
    tip: "Watch the equation appear, then follow the highlight from term to term.",
    criterion: "The box first surrounds the term with g′, then crosses the plus sign to the term with f′.",
  },
  "moving-around": {
    title: "Inspect four square transformations",
    tip: "Scrub to each quarter of the sequence and compare the square.",
    criterion: "It moves left, changes from blue to orange, scales to 30% and rotates about its center.",
  },
  "point-moving-on-shapes": {
    title: "Switch the pivot of a moving point",
    tip: "Follow the dot around the circle and then across to the line segment.",
    criterion: "The circle grows, the dot moves to its rim and completes one lap. A half-turn about a second pivot takes it to the left end of the line.",
  },
  "polygon-on-axes": {
    title: "Resize a rectangle at constant area",
    tip: "Follow the upper-right corner as the rectangle changes aspect ratio.",
    criterion: "Its corner stays on y = 25/x as the dimensions pass through 5 × 5, 10 × 2.5, 2.5 × 10 and back to 5 × 5.",
  },
  "following-graph-camera": {
    title: "Track a point with the camera",
    tip: "Watch the full curve, then track the orange dot as the camera zooms in.",
    criterion: "The camera zooms to the start, centers the moving dot and restores the full view at the end.",
  },
  "moving-angle": {
    title: "Rotate a ray and track its angle",
    tip: "Adjust the angle and follow the blue ray, arc and θ label.",
    criterion: "The arc continues counterclockwise past 180°. The label stays on the angle bisector.",
  },
  "boolean-operations": {
    title: "Compare four set operations on two ellipses",
    tip: "Change the distance between the ellipse centers and compare the four shaded results.",
    criterion: "When the shapes coincide, union and intersection match and both differences are empty. When separated, the intersection is empty and A minus B retains only the left ellipse.",
  },
  "arg-min": {
    title: "Find the minimum on a parabola",
    tip: "Adjust x and follow the point and its function value.",
    criterion: "The value falls from 50 to 0 as x moves from 0 to 5, then rises to 50 at x = 10.",
  },
  "sine-curve-unit-circle": {
    title: "Trace a sine curve from the unit circle",
    tip: "Drag the blue point around the circle or adjust the angle with the arrow keys. Watch the curve grow as the point changes height.",
    criterion: "The point on the circle and the end of the curve always share the same height. The curve peaks at 90°, bottoms out at 270° and completes one period at 360°. Lowering the angle shortens the trace.",
  },
};
