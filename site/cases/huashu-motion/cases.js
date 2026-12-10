export const collection = {
  "id": "huashu-motion",
  "title": "huashu-motion",
  "type": "参考项目",
  "author": "alchaincyf",
  "url": "https://github.com/alchaincyf/huashu-motion",
  "description": "逐帧回看编辑批注、图解、产品镜头与剪辑节拍。",
  "categories": [
    {
      "title": "逐帧批注",
      "items": [
        {
          "id": "frame-comments",
          "title": "把批注钉在一帧的元素上",
          "tip": "停在一帧，按 C 或点击「批注」，选中标题或圆盘并写下意见。",
          "criterion": "拖走播放头，再点击已保存的批注。播放头回到原帧，选中框重新标出原来的元素。",
          "reference": "https://github.com/alchaincyf/huashu-motion#指着画面改",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/frame-comments",
          "outline": []
        }
      ]
    },
    {
      "title": "解释与论证",
      "items": [
        {
          "id": "math-3b1b",
          "title": "黑板上的公式与曲线变形",
          "tip": "沿时间轴寻找公式换行和曲线变形的时刻。",
          "criterion": "标题、公式与图形分段出现，结论用方框标出。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/templates/math-3b1b/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/math-3b1b",
          "outline": []
        },
        {
          "id": "finance-chart",
          "title": "在营收柱状图中突出一个结论",
          "tip": "暂停在最高柱被标记前后，比较数据和注解的出现顺序。",
          "criterion": "坐标和柱体先建立对比，末尾的倍数注解指向对应数据。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/templates/finance-chart/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/finance-chart",
          "outline": []
        },
        {
          "id": "whiteboard",
          "title": "白板手写、连线与全景回看",
          "tip": "跟随笔迹读每段说明，再看镜头拉远后的关系。",
          "criterion": "文字和草图逐笔出现，连线把局部组织成完整图解。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/templates/whiteboard/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/whiteboard",
          "outline": []
        },
        {
          "id": "vox-collage",
          "title": "在证据拼贴中跟随红线",
          "tip": "跟着镜头在截图和便签之间移动，查看哪行内容被圈出。",
          "criterion": "纸张保留空间关系，红线、荧光笔和圈注依次引导注意。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/templates/vox-collage/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/vox-collage",
          "outline": []
        },
        {
          "id": "talking-head",
          "title": "给口播留出字幕和数据卡的位置",
          "tip": "对照姓名条、数字卡和章节卡的位置，观察中间留给人物的空间。",
          "criterion": "对照姓名条、数字卡和章节卡的位置，观察中间留给人物的空间。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/templates/talking-head/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/talking-head",
          "outline": []
        },
        {
          "id": "showcase",
          "title": "让同一只猫穿过十五种艺术风格",
          "tip": "辨认猫的轮廓，观察笔触、色块与透视如何随时代改变。",
          "criterion": "辨认猫的轮廓，观察笔触、色块与透视如何随时代改变。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/examples/showcase/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/showcase",
          "outline": []
        }
      ]
    },
    {
      "title": "产品与镜头",
      "items": [
        {
          "id": "keynote-ui",
          "title": "先展示产品界面，再框选细节",
          "tip": "在截图卡片出现后暂停，再向前拖动观察局部框选。",
          "criterion": "标题建立主题后，卡片与框选按顺序把视线引向产品细节。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/templates/keynote-ui/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/keynote-ui",
          "outline": []
        },
        {
          "id": "ui-space",
          "title": "把界面拆成空间图层再合拢",
          "tip": "横向拖动进度，观察预览、面板和时间线之间的纵深。",
          "criterion": "镜头侧转时图层拉开，最后回到同一个平面。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/templates/ui-space/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/ui-space",
          "outline": []
        },
        {
          "id": "kurzgesagt",
          "title": "从行星概览推进到卫星内部",
          "tip": "盯住其中一个卫星节点，观察视角何时切进其内部。",
          "criterion": "节点围绕中心展开，选中的节点成为下一段叙事的入口。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/templates/kurzgesagt/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/kurzgesagt",
          "outline": []
        },
        {
          "id": "storytime",
          "title": "用人物反应镜头讲述转折",
          "tip": "在对话、电脑屏幕和人物特写之间来回拖动。",
          "criterion": "对话建立情境，屏幕交代结果，反应特写留出停顿。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/templates/storytime/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/storytime",
          "outline": []
        },
        {
          "id": "object-3d",
          "title": "让镜头绕过立体产品再推进细节",
          "tip": "拖动到镜头掠过设备侧边的时刻，比较机身厚度、屏幕和前景光标的距离。",
          "criterion": "拖动到镜头掠过设备侧边的时刻，比较机身厚度、屏幕和前景光标的距离。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/templates/object-3d/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/object-3d",
          "outline": []
        },
        {
          "id": "hover-posters",
          "title": "悬停播放，移开回到封面帧",
          "tip": "将指针停在卡片上再移开，比较预览的第一帧和恢复的封面。触屏可轻点播放或暂停。",
          "criterion": "将指针停在卡片上再移开，比较预览的第一帧和恢复的封面。触屏可轻点播放或暂停。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/site/build.js",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/hover-posters",
          "outline": []
        }
      ]
    },
    {
      "title": "节奏与剪辑",
      "items": [
        {
          "id": "kinetic-type",
          "title": "用重音词推进动态排版",
          "tip": "逐段查看大字、色带和进度标记如何交接。",
          "criterion": "重音词落定后色带换页，最后的重点词被突出。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/templates/kinetic-type/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/kinetic-type",
          "outline": []
        },
        {
          "id": "blank",
          "title": "用标题、数字和片尾组成三拍",
          "tip": "观察标题让位给数字、数字再交给片尾卡的两个切点。",
          "criterion": "观察标题让位给数字、数字再交给片尾卡的两个切点。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/templates/blank/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/blank",
          "outline": []
        },
        {
          "id": "voice-demo",
          "title": "让字幕和动作落在说出的词上",
          "tip": "打开配音播放，比较关键词高亮和画面动作出现的时刻。",
          "criterion": "打开配音播放，比较关键词高亮和画面动作出现的时刻。",
          "reference": "https://github.com/alchaincyf/huashu-motion/blob/2638cc8afd0764b6c6dda8850e7f08257949d96c/examples/voice-demo/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "huashu-motion/voice-demo",
          "outline": []
        }
      ]
    }
  ],
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/huashu-motion.webp"
  }
};

export const sourceEn = [
  "huashu-motion",
  "Study frame comments, visual explanations, product scenes and editing rhythms.",
  [
    "Frame comments",
    "Visual explanations",
    "Product storytelling",
    "Rhythm and editing"
  ]
];

export const copyEn = {
  "frame-comments": {
    "title": "Pin a comment to an element in a frame",
    "tip": "Pause on a frame, press C or choose Comment, then select the title or the disc and leave a note.",
    "criterion": "Scrub away and choose a saved comment. The playhead returns to the exact frame and the original element is outlined."
  },
  "math-3b1b": {
    "title": "Transform an equation on a blackboard",
    "tip": "Scrub to the equation change and the curve transformation.",
    "criterion": "The title, equation and plot appear in stages before the conclusion is boxed."
  },
  "finance-chart": {
    "title": "Highlight one conclusion in a revenue chart",
    "tip": "Pause before and after the tallest bar is highlighted.",
    "criterion": "The axes and bars establish the comparison before the multiple annotates the selected figure."
  },
  "whiteboard": {
    "title": "Write, connect and reveal the whiteboard",
    "tip": "Follow each drawn annotation, then inspect the full board.",
    "criterion": "Text and sketches appear stroke by stroke and connectors tie them into one diagram."
  },
  "vox-collage": {
    "title": "Follow evidence across a paper collage",
    "tip": "Follow the camera between screenshots and notes to locate the marked line.",
    "criterion": "Paper positions stay consistent while string, highlights and circles direct attention."
  },
  "keynote-ui": {
    "title": "Present a product screen and frame a detail",
    "tip": "Pause on the screenshot card and scrub forward to the highlight.",
    "criterion": "A headline introduces the product before the card and highlight focus on a detail."
  },
  "ui-space": {
    "title": "Separate a UI into depth layers",
    "tip": "Scrub to compare the depths of the preview, panel and timeline.",
    "criterion": "The layers separate in the angled view and converge on the flat interface."
  },
  "kurzgesagt": {
    "title": "Zoom from a planetary map into one node",
    "tip": "Keep track of one satellite as the camera travels into it.",
    "criterion": "Nodes form around a center and one becomes the entry to the next scene."
  },
  "storytime": {
    "title": "Cut to a character reaction",
    "tip": "Scrub between dialogue, the computer screen and the character close-up.",
    "criterion": "Dialogue sets the scene, the screen delivers the result and the reaction supplies a pause."
  },
  "kinetic-type": {
    "title": "Drive kinetic type with accented words",
    "tip": "Follow the large words, color wipes and progress ticks across each beat.",
    "criterion": "An accented word lands before the band wipes to the next page and the final emphasis appears."
  },
  "object-3d": {
    "title": "Orbit a lit product in 3D",
    "tip": "Scrub past the edge of the device and compare the depth of the screen, body and cursor.",
    "criterion": "Scrub past the edge of the device and compare the depth of the screen, body and cursor."
  },
  "talking-head": {
    "title": "Stage captions around a speaker",
    "tip": "Follow the lower third, statistic and chapter card around the area reserved for the speaker.",
    "criterion": "Follow the lower third, statistic and chapter card around the area reserved for the speaker."
  },
  "blank": {
    "title": "Sequence a title, number and end card",
    "tip": "Locate the handoffs from title to number and from number to end card.",
    "criterion": "Locate the handoffs from title to number and from number to end card."
  },
  "showcase": {
    "title": "Follow one cat through art history",
    "tip": "Track the silhouette of the cat as brushwork, palette and perspective change.",
    "criterion": "Track the silhouette of the cat as brushwork, palette and perspective change."
  },
  "voice-demo": {
    "title": "Anchor captions and motion to spoken words",
    "tip": "Enable narration and compare the spoken word with its caption highlight and visual cue.",
    "criterion": "Enable narration and compare the spoken word with its caption highlight and visual cue."
  },
  "hover-posters": {
    "title": "Hover to play, leave to restore the poster",
    "tip": "Hover over a card and leave it. Compare the opening frame with the restored poster. Tap to toggle on touch devices.",
    "criterion": "Hover over a card and leave it. Compare the opening frame with the restored poster. Tap to toggle on touch devices."
  }
};
