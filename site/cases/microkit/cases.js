export const collection = {
  id: "microkit",
  title: "MicroKit UI",
  type: "参考项目",
  author: "Henrique Barone",
  url: "https://microkit.co/",
  artwork: {
    kind: "logo",
    src: "./assets/source-art/microkit.png"
  },
  description: "观察操作确认、任务状态、数值输入与菜单切换的细节。",
  categories: [
    {
      title: "按钮与数值输入",
      items: [
        {
          id: "complete-spinner-button",
          title: "收起文字显示完成状态",
          tip: "点击 Complete，等待勾号出现，再试一次。",
          criterion: "等待时按钮收窄，旋转约 1.6 秒后显示勾号，再过 1.8 秒恢复。",
          reference: "https://microkit.co/components/complete-spinner-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/complete-spinner-button",
          outline: []
        },
        {
          id: "copy-confirm-button",
          title: "连续复制时延长确认反馈",
          tip: "复制示例命令，在勾号消失前再复制一次。",
          criterion: "允许复制时图标变成对勾，最后一次成功后约 1.6 秒复位。",
          reference: "https://microkit.co/components/copy-confirm-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/copy-confirm-button",
          outline: []
        },
        {
          id: "count-up-number",
          title: "整数与百分比同时计数",
          tip: "打开演示，比较人数和涨幅的小数位。",
          criterion: "人数停在 48,290，涨幅保留一位小数，显示 +12.4%。",
          reference: "https://microkit.co/components/count-up-number",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/count-up-number",
          outline: []
        },
        {
          id: "cursor-edge-glow-button",
          title: "沿按钮边缘追踪光斑",
          tip: "从左向右扫过按钮，再迅速反向。",
          criterion: "发光位置跟随指针横移，靠近两端时对应侧变亮。",
          reference: "https://microkit.co/components/cursor-edge-glow-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/cursor-edge-glow-button",
          outline: []
        },
        {
          id: "cursor-follow-share-button",
          title: "用悬浮纸飞机跟随指针",
          tip: "在按钮里沿对角线移动。",
          criterion: "纸飞机跟随指针并保持向上的偏移，移出后收起。",
          reference: "https://microkit.co/components/cursor-follow-share-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/cursor-follow-share-button",
          outline: []
        },
        {
          id: "subscribe-shine-button",
          title: "停止悬停后让高光回到起点",
          tip: "悬停约一秒后离开，再次悬停。",
          criterion: "高光沿边缘循环，移出时从当前位置回到起点。",
          reference: "https://microkit.co/components/subscribe-shine-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/subscribe-shine-button",
          outline: []
        },
        {
          id: "magnetic-fill-button",
          title: "按钮吸附与底色填充",
          tip: "靠近按钮两端，移出后观察归位。",
          criterion: "按钮随指针小幅偏移，底色铺开，离开后两种变化都复位。",
          reference: "https://microkit.co/components/magnetic-fill-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/magnetic-fill-button",
          outline: []
        },
        {
          id: "staggered-letter-text-swap",
          title: "逐字滚动替换按钮标签",
          tip: "来回移入 MICROKIT，留意首尾字母。",
          criterion: "字母分批向上移出，同一个字母的副本从下方补位。",
          reference: "https://microkit.co/components/staggered-letter-text-swap",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/staggered-letter-text-swap",
          outline: []
        },
        {
          id: "contact-details-reveal",
          title: "在联系按钮里揭示邮箱",
          tip: "悬停 Contact us，再把指针移开。",
          criterion: "原标签让出位置，邮箱出现，退出后只保留原提示。",
          reference: "https://microkit.co/components/contact-details-reveal",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/contact-details-reveal",
          outline: []
        },
        {
          id: "expanding-newsletter-button",
          title: "圆形箭头挤开订阅文字",
          tip: "悬停 Newsletter，观察左边的箭头。",
          criterion: "圆形从 24px 扩至 34px，文字同时右移，按钮外框不变。",
          reference: "https://microkit.co/components/expanding-newsletter-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/expanding-newsletter-button",
          outline: []
        },
        {
          id: "sliding-send-button",
          title: "文字滑开让出发送图标",
          tip: "悬停 Share it now，再移开。",
          criterion: "文字向右让出空间，纸飞机放大到正常尺寸，移出后文字归位。",
          reference: "https://microkit.co/components/sliding-send-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/sliding-send-button",
          outline: []
        },
        {
          id: "preview-browser-button",
          title: "沿对角线接替外链箭头",
          tip: "悬停链接并跟踪箭头的出入口。",
          criterion: "第一支箭头向右上移出，另一支从左下进入原位。",
          reference: "https://microkit.co/components/preview-browser-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/preview-browser-button",
          outline: []
        },
        {
          id: "fuse-undo-button",
          title: "沿按钮边缘倒计时撤销归档",
          tip: "点击 Archive，沿按钮边缘观察剩余时间。悬停会暂停计时，离开后继续。",
          criterion: "点击 Undo 或等五秒让倒计时结束，按钮均恢复 Archive。用 Tab 聚焦 Undo 时倒计时也会暂停。",
          reference: "https://microkit.co/components/fuse-undo-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/fuse-undo-button",
          outline: []
        },
        {
          id: "scrub-number-field",
          title: "拖动或键入精确数值",
          tip: "从 48 开始横拖修改数值。按住 Shift 加大步长，按住 Alt 微调，单击则切到键入。",
          criterion: "拖动不能越过 0 和 100。键入后按 Enter 提交，按 Escape 放弃修改，方向键可微调。",
          reference: "https://microkit.co/components/scrub-number-field",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/scrub-number-field",
          outline: []
        },
        {
          id: "rolling-number-stepper",
          title: "按数量方向滚动票数",
          tip: "用加减按钮调整 Tickets，按住可连续改变数量。",
          criterion: "增加和减少时数字沿相反方向切换，到达边界后对应按钮失效。",
          reference: "https://microkit.co/components/rolling-number-stepper",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/rolling-number-stepper",
          outline: []
        },
        {
          id: "hold-to-delete-button",
          title: "长按删除与提前取消",
          tip: "按住删除按钮，先提前松开，再完整按住一次。",
          criterion: "提前松手清空进度，持续 1.6 秒才显示删除完成。",
          reference: "https://microkit.co/components/hold-to-delete-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/hold-to-delete-button",
          outline: []
        },
        {
          id: "secure-purchase-button",
          title: "购买按钮的处理与完成状态",
          tip: "点击购买按钮，等待像素波纹播放完毕。",
          criterion: "处理中显示加载动效，成功后显示盾牌，最后恢复可点击状态。",
          reference: "https://microkit.co/components/secure-purchase-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/secure-purchase-button",
          outline: []
        },
        {
          id: "autosave-status",
          title: "输入停顿后的自动保存",
          tip: "编辑标题，停顿一秒，在保存途中再次输入。",
          criterion: "停笔 700 毫秒后显示保存中，再过 900 毫秒显示成功。再次输入会打断计时。仅模拟保存。",
          reference: "https://microkit.co/components/autosave-status",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/autosave-status",
          outline: []
        },
        {
          id: "shake-error-field",
          title: "就地纠正邮箱格式",
          tip: "提交 abc，再改为 a@example.com 并重新提交。",
          criterion: "错误时输入框摇动，继续编辑会清除提示。有效格式触发短暂的成功状态，随后可重试。仅作本地演示。",
          reference: "https://microkit.co/components/shake-error-field",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/shake-error-field",
          outline: []
        },
        {
          id: "verification-code-field",
          title: "六位验证码的校验与重试",
          tip: "先输入 123456，等数字翻出后再输入示例码 246810。",
          criterion: "只接受前六位数字。填满后锁定 700 毫秒，输错时整行轻晃并清空，正确时六格变绿，2.4 秒后恢复。校验仅在本地模拟。",
          reference: "https://microkit.co/components/verification-code-field",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/verification-code-field",
          outline: []
        },
        {
          id: "password-strength-field",
          title: "逐项点亮输入条件",
          tip: "用示例文字 Test1234 试填，再添加感叹号，切换可见性。请勿输入真实密码。",
          criterion: "长度、数字、大写字母和符号四项分别反馈。显隐切换保留输入和已满足的条件。",
          reference: "https://microkit.co/components/password-strength-field",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/password-strength-field",
          outline: []
        },
        {
          id: "focus-input",
          title: "项目名输入框的焦点反馈",
          tip: "点击 Project name 并输入文字，然后移出焦点。",
          criterion: "外框在聚焦时强调，失焦后文字保留，再按 Tab 可返回。",
          reference: "https://github.com/henriquegpb/microkit/blob/0afe639b2d9bb2c16220964e8a9f865f1a81111b/components/interactions/focus-input/component.tsx",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/focus-input",
          outline: []
        }
      ]
    },
    {
      title: "任务与导航",
      items: [
        {
          id: "glide-pill-tabs",
          title: "区分预览背景和选中底色",
          tip: "选中 Music，再滑过 Books 后移出。",
          criterion: "悬停底色跟随指针，离开后 Music 仍选中。",
          reference: "https://microkit.co/components/glide-pill-tabs",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/glide-pill-tabs",
          outline: []
        },
        {
          id: "spotlight-indicator",
          title: "让侧栏光条跟随选中行",
          tip: "从首行跳到 Favorites，再选择中间行。",
          criterion: "光条移动到新行，只有当前行保留选中状态。",
          reference: "https://microkit.co/components/spotlight-indicator",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/spotlight-indicator",
          outline: []
        },
        {
          id: "sliding-underline-tabs",
          title: "下划线定位与内容更换",
          tip: "依次点击 Saved 和 Audience。",
          criterion: "下划线定位到当前标签，内容从第三项切回第一项。",
          reference: "https://microkit.co/components/sliding-underline-tabs",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/sliding-underline-tabs",
          outline: []
        },
        {
          id: "preview-hover-toolbar",
          title: "从短条展开预览工具栏",
          tip: "移入演示区，再悬停各个小按钮，或用 Tab 聚焦。",
          criterion: "短条展开为三个按钮，提示随焦点切换。此例只演示工具栏显隐。",
          reference: "https://microkit.co/components/preview-hover-toolbar",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/preview-hover-toolbar",
          outline: []
        },
        {
          id: "theme-switch-trio",
          title: "比较三种主题切换的起点",
          tip: "依次点击 Wipe、Circle 和 Creative。",
          criterion: "演示区明暗交替，支持视图过渡时可比较斜向扫过、圆形展开与火柴落点。",
          reference: "https://microkit.co/components/theme-switch-trio",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/theme-switch-trio",
          outline: []
        },
        {
          id: "upload-dropzone",
          title: "拖放文件与模拟上传",
          tip: "拖入或点选一个测试文件，在进度结束前移除，再选一次。",
          criterion: "拖入时提示改变，选中后显示文件名和进度。移除可重选，完成时显示对勾。文件留在浏览器中。",
          reference: "https://microkit.co/components/upload-dropzone",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/upload-dropzone",
          outline: []
        },
        {
          id: "stacking-toasts",
          title: "堆叠通知与单条移除",
          tip: "连续触发三次，移入通知堆，再单独关闭其中一条。",
          criterion: "通知展开后可以逐条查看，移除一条时其余通知补位。移开后恢复计时。",
          reference: "https://microkit.co/components/stacking-toasts",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/stacking-toasts",
          outline: []
        },
        {
          id: "drag-reorder-list",
          title: "键盘排序与取消落位",
          tip: "聚焦任务手柄，按空格提起，用方向键移动。先按 Esc 取消，再试一次并用空格确认。",
          criterion: "取消恢复原顺序，确认后焦点跟随移动的任务，也可拖动手柄排序。",
          reference: "https://microkit.co/components/drag-reorder-list",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/drag-reorder-list",
          outline: []
        },
        {
          id: "skeleton-reveal",
          title: "卡片骨架过渡到真实内容",
          tip: "点击 Reload，观察头像、姓名和三组数据怎样从占位块中出现。",
          criterion: "加载约 1.4 秒后显示资料，卡片外框保持原位，再次点击可以重播。",
          reference: "https://microkit.co/components/skeleton-reveal",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/skeleton-reveal",
          outline: []
        },
        {
          id: "notification-badge-bell",
          title: "未读角标递增与清零",
          tip: "等待下一条通知，点击铃铛清空，再观察下一次提醒。",
          criterion: "每隔三秒模拟一条通知。清空时角标收起，下一条从 1 重新出现。",
          reference: "https://microkit.co/components/notification-badge-bell",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/notification-badge-bell",
          outline: []
        },
        {
          id: "squish-toggle-switch",
          title: "按住开关预览切换",
          tip: "按住滑钮暂不松开，再释放。聚焦后也可长按空格。",
          criterion: "按住时滑钮变宽但状态不变，释放时切换状态并恢复宽度。",
          reference: "https://microkit.co/components/squish-toggle-switch",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/squish-toggle-switch",
          outline: []
        },
        {
          id: "expanding-icon-tabs",
          title: "选中图标展开文字",
          tip: "点击不同图标，用左右键移动焦点，按回车选择，再按 Esc 收起。",
          criterion: "只有选中的图标展开文字，焦点移动不会自动改变选择。再次点击同一项也能收起。",
          reference: "https://microkit.co/components/expanding-icon-tabs",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/expanding-icon-tabs",
          outline: []
        },
        {
          id: "hover-glide-cards",
          title: "卡片之间滑动的高亮",
          tip: "把指针从日历移到邮件，再斜向移到文件卡片。",
          criterion: "高亮在卡片间移动，经过间隙时被卡片轮廓裁切。移出后高亮消失。",
          reference: "https://microkit.co/components/hover-glide-cards",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/hover-glide-cards",
          outline: []
        },
        {
          id: "bounce-checkbox",
          title: "复选框与文字划线联动",
          tip: "点击发布清单中的复选框，再取消勾选。",
          criterion: "方框填色、对勾和文字划线依次出现，第二项可独立操作。",
          reference: "https://microkit.co/components/bounce-checkbox",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/bounce-checkbox",
          outline: []
        },
        {
          id: "progress-ring-check",
          title: "用进度环区分任务状态",
          tip: "点击三行任务中的一行，观察环形图标如何切换。",
          criterion: "各行状态独立，虚线、进度弧及完成标记随该行变化。",
          reference: "https://microkit.co/components/progress-ring-check",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/progress-ring-check",
          outline: []
        },
        {
          id: "sliding-content-tabs",
          title: "切换带内容的活动标签",
          tip: "在 Audience、Reactions 和 Saved 间切换。",
          criterion: "选中背景和正文一同过渡，再次返回可读到原标签对应的数据。",
          reference: "https://microkit.co/components/sliding-content-tabs",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/sliding-content-tabs",
          outline: []
        },
        {
          id: "blur-glide-menu",
          title: "带搜索的多级滑动菜单",
          tip: "进入一个带箭头的子菜单，使用搜索再返回上一层。",
          criterion: "切换层级时面板调整高度并滑动，Escape 可以返回或关闭。",
          reference: "https://microkit.co/components/blur-glide-menu",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/blur-glide-menu",
          outline: []
        }
      ]
    },
    {
      title: "按钮动效对照",
      items: [
        {
          id: "circle-fill",
          title: "从圆点到整面填色",
          tip: "移入每个按钮，对比底色从哪里开始扩展。",
          criterion: "圆形表面、内嵌色块与小圆点的起点不同，扩张时文字始终留在前景。",
          reference: "https://microkit.co/components/circle-surface-button",
          relatedReferences: [
            "https://microkit.co/components/inset-circle-button",
            "https://microkit.co/components/orange-circle-fill-button",
            "https://microkit.co/components/yellow-fill-preview-button",
            "https://microkit.co/components/next-dot-fill-button"
          ],
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/circle-fill",
          outline: []
        },
        {
          id: "edge-light",
          title: "边缘光与底色反转",
          tip: "对比下载、项目和开始按钮在悬停时的明暗关系。",
          criterion: "有的边缘亮起，有的底色与前景反转。移开后恢复原对比度。",
          reference: "https://microkit.co/components/aurora-download-button",
          relatedReferences: [
            "https://microkit.co/components/layered-gradient-button",
            "https://microkit.co/components/neon-invert-button",
            "https://microkit.co/components/glow-arrow-button"
          ],
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/edge-light",
          outline: []
        },
        {
          id: "text-roll",
          title: "整行与逐字换位",
          tip: "将指针在几段文字间缓慢移动。",
          criterion: "对比整行上下换位和逐个字母依次出现，移出时文字回到起点。",
          reference: "https://microkit.co/components/project-text-swap-button",
          relatedReferences: [
            "https://microkit.co/components/view-more-text-swap",
            "https://microkit.co/components/staggered-letter-glow-button",
            "https://microkit.co/components/next-reveal-button"
          ],
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/text-roll",
          outline: []
        },
        {
          id: "arrow-passage",
          title: "箭头让位与穿行",
          tip: "从左向右扫过各按钮，观察箭头出现时文字是否跟着移动。",
          criterion: "箭头滑入、穿过或替换原图标。移开后文字与箭头各自归位。",
          reference: "https://microkit.co/components/sliding-arrow-label",
          relatedReferences: [
            "https://microkit.co/components/pricing-slide-link",
            "https://microkit.co/components/projects-arrow-button",
            "https://microkit.co/components/read-more-swap",
            "https://microkit.co/components/see-more-swap-button"
          ],
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/arrow-passage",
          outline: []
        },
        {
          id: "contact-expand",
          title: "联系入口的展开方向",
          tip: "移入联系入口，对比箭头从侧边滑出和绕行的路径。",
          criterion: "同样的联系操作用不同路径露出方向提示，离开后收拢。",
          reference: "https://microkit.co/components/contact-reveal-button",
          relatedReferences: [
            "https://microkit.co/components/expanding-contact-button",
            "https://microkit.co/components/talk-arrow-reveal-button",
            "https://microkit.co/components/white-contact-orbit-button"
          ],
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/contact-expand",
          outline: []
        },
        {
          id: "underline-wipe",
          title: "下划线与描边扫光",
          tip: "沿文字移动，再反方向扫过边缘。",
          criterion: "注意强调色分别出现在文字下沿、字形内部或胶囊边缘，离开后消退。",
          reference: "https://microkit.co/components/contact-underline-button",
          relatedReferences: [
            "https://microkit.co/components/gradient-underline-button",
            "https://microkit.co/components/outline-wipe-button",
            "https://microkit.co/components/whats-new-glow-button"
          ],
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/underline-wipe",
          outline: []
        },
        {
          id: "icon-handoff",
          title: "图标接替与浮起",
          tip: "移入开始、下载和订阅按钮，停留片刻再移开。",
          criterion: "比较圆形装饰与图标的换位，以及整枚订阅按钮浮起的幅度。",
          reference: "https://microkit.co/components/get-started-circle-swap",
          relatedReferences: [
            "https://microkit.co/components/icon-swap-button",
            "https://microkit.co/components/floating-newsletter-button"
          ],
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/icon-handoff",
          outline: []
        },
        {
          id: "social-neighbors",
          title: "相邻社交图标的联动高亮",
          tip: "沿两排图标横向移动，观察当前项和左右相邻项。",
          criterion: "卡片出现局部高亮，圆形图标换成箭头，邻近边框也被照亮。仅演示反馈。",
          reference: "https://microkit.co/components/social-highlight-cards",
          relatedReferences: [
            "https://microkit.co/components/social-icon-buttons"
          ],
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/social-neighbors",
          outline: []
        }
      ]
    }
  ]
};

export const sourceEn = ["MicroKit UI", "Explore action feedback, task states, inputs and navigating menus.", ["Actions and numeric inputs", "Tasks and navigation", "Button motion studies"]];

export const copyEn = {
  "complete-spinner-button": {
    title: "Collapse a button while completing",
    tip: "Press Complete and try again after the check appears.",
    criterion: "The label contracts into a spinner for 1.6 seconds. A check stays for 1.8 seconds before the button resets."
  },
  "copy-confirm-button": {
    title: "Restart a copy confirmation",
    tip: "Copy the sample command twice before the check disappears.",
    criterion: "With clipboard access, the check resets about 1.6 seconds after the last successful copy."
  },
  "count-up-number": {
    title: "Count whole users and fractional growth",
    tip: "Watch the precision of the two counters as the preview appears.",
    criterion: "The count settles at 48,290 while the change retains one decimal place at +12.4%."
  },
  "cursor-edge-glow-button": {
    title: "Track light along a button rim",
    tip: "Sweep across the button and reverse direction.",
    criterion: "The highlight tracks horizontal motion and brightens the corresponding edge near either end."
  },
  "cursor-follow-share-button": {
    title: "Follow a pointer with a paper plane",
    tip: "Move diagonally within the button.",
    criterion: "The plane floats above the pointer and hides on exit."
  },
  "subscribe-shine-button": {
    title: "Return a rotating rim light to rest",
    tip: "Hover for a second, leave and hover again.",
    criterion: "The light loops around the rim and settles back from its current position on exit."
  },
  "magnetic-fill-button": {
    title: "Combine magnetic pull and fill",
    tip: "Move between both ends of the button, then leave.",
    criterion: "The button shifts slightly as the fill expands. Both effects reverse on exit."
  },
  "staggered-letter-text-swap": {
    title: "Roll a label one letter at a time",
    tip: "Hover MICROKIT and compare its first and last letters.",
    criterion: "The letters rise in sequence as matching copies enter from below."
  },
  "contact-details-reveal": {
    title: "Reveal an address inside a contact button",
    tip: "Hover Contact us and leave.",
    criterion: "The label gives way to the email address and returns on exit."
  },
  "expanding-newsletter-button": {
    title: "Make space for a newsletter arrow",
    tip: "Hover Newsletter and watch the arrow at the left.",
    criterion: "The circle grows from 24 to 34 pixels and the label shifts right within the same button."
  },
  "sliding-send-button": {
    title: "Slide a label aside for a send icon",
    tip: "Hover Share it now, then leave.",
    criterion: "The label moves right as a plane scales up and returns to center on exit."
  },
  "preview-browser-button": {
    title: "Exchange external link arrows",
    tip: "Hover and compare the entry and exit points.",
    criterion: "One arrow leaves toward the upper right as another enters from the lower left."
  },
  "glide-pill-tabs": {
    title: "Separate hover and selection on tabs",
    tip: "Choose Music, skim over Books and leave.",
    criterion: "The hover highlight moves independently while Music remains selected."
  },
  "spotlight-indicator": {
    title: "Track a sidebar selection with light",
    tip: "Jump to Favorites and then choose the middle row.",
    criterion: "The light tracks the selected row and only that row stays pressed."
  },
  "sliding-underline-tabs": {
    title: "Move an underline with the active panel",
    tip: "Choose Saved and then Audience.",
    criterion: "The underline follows selection and the panel returns from Content three to Content one."
  },
  "preview-hover-toolbar": {
    title: "Expand a compact preview toolbar",
    tip: "Enter the preview and hover each action, or focus it with Tab.",
    criterion: "A short bar reveals three actions with individual tooltips. The preview demonstrates disclosure only."
  },
  "theme-switch-trio": {
    title: "Compare three origins for a theme change",
    tip: "Try Wipe, Circle and Creative in sequence.",
    criterion: "The preview alternates themes. With view transitions, compare a diagonal wipe, a radial reveal and a match landing."
  },
  "drag-reorder-list": {
    title: "Reorder tasks or cancel a move",
    tip: "Focus a handle, press Space and move with the arrow keys. Cancel with Escape, then repeat and drop with Space.",
    criterion: "Cancel restores the order. Focus follows the task after a drop. Handles also support dragging."
  },
  "stacking-toasts": {
    title: "Expand and dismiss stacked notifications",
    tip: "Trigger three notifications, hover over the stack and dismiss one.",
    criterion: "The stack expands and remaining notices close the gap. Leaving resumes the timer."
  },
  "upload-dropzone": {
    title: "Drop a file and preview upload progress",
    tip: "Drop or choose a sample file, remove it mid-progress and choose it again.",
    criterion: "The drop hint changes, the file name appears and progress ends in a check. Files stay in the browser."
  },
  "verification-code-field": {
    title: "Retry a six-digit verification code",
    tip: "Try 123456, wait for the digits to flip out, then enter the sample code 246810.",
    criterion: "Keep only the first six digits. Lock the field for 700 ms, shake and clear a wrong code, or turn all six borders green for 2.4 seconds after a match. Verify locally."
  },
  "password-strength-field": {
    title: "Check input requirements as you type",
    tip: "Use sample text Test1234, append an exclamation mark and toggle visibility. Avoid real passwords.",
    criterion: "Length, digits, uppercase letters and symbols update independently. Visibility preserves the input and its indicators."
  },
  "shake-error-field": {
    title: "Recover from an invalid email",
    tip: "Submit abc, then try a@example.com.",
    criterion: "An invalid address shakes the field. Editing clears the warning. A valid address shows a temporary local confirmation."
  },
  "autosave-status": {
    title: "Debounce an autosave indicator",
    tip: "Edit the title, pause for a second and type again while saving.",
    criterion: "Saving starts after 700 ms of inactivity and finishes 900 ms later. Typing interrupts this simulated save."
  },
  "fuse-undo-button": {
    title: "Undo an archive before the fuse runs out",
    tip: "Click Archive and watch the remaining time along the edge. Hover to pause the fuse and move away to resume.",
    criterion: "Undo or let the five-second fuse expire to return to Archive. Tabbing to Undo also pauses the timer."
  },
  "scrub-number-field": {
    title: "Drag or type an exact number",
    tip: "Drag horizontally from 48. Hold Shift for coarse steps or Alt for fine steps, or click to type.",
    criterion: "Dragging stays between 0 and 100. Enter commits typed input, Escape discards it and the arrow keys nudge the value."
  },
  "rolling-number-stepper": {
    title: "Roll ticket digits in the direction of change",
    tip: "Click or hold either ticket button.",
    criterion: "Digits move in opposite directions for increments and decrements, with limits at either end."
  },
  "hold-to-delete-button": {
    title: "Hold to delete or release to cancel",
    tip: "Release early on one attempt, then hold through the fill.",
    criterion: "An early release cancels. A 1.6-second hold reaches the completion mark."
  },
  "secure-purchase-button": {
    title: "Follow a purchase through processing",
    tip: "Press the purchase button and wait for the pixel wave.",
    criterion: "Processing gives way to a shield before the action resets."
  },
  "focus-input": {
    title: "Focus a project name field",
    tip: "Click Project name, type a value, then move focus away.",
    criterion: "The focus treatment clears on blur while preserving the typed name."
  },
  "skeleton-reveal": {
    title: "Reveal a profile from a skeleton",
    tip: "Click Reload and follow the avatar, name and statistics.",
    criterion: "The profile replaces its placeholders after about 1.4 seconds without shifting the card. Reload repeats the transition."
  },
  "notification-badge-bell": {
    title: "Clear and restore a notification badge",
    tip: "Wait for an alert, click the bell and wait again.",
    criterion: "Simulated alerts arrive every three seconds. Clearing hides the badge and the next alert brings it back at one."
  },
  "squish-toggle-switch": {
    title: "Compress a switch before toggling",
    tip: "Hold the switch before releasing it. Try holding Space with focus on the switch.",
    criterion: "The thumb widens during the press. The state changes only on release as the thumb returns to its normal width."
  },
  "expanding-icon-tabs": {
    title: "Expand the selected icon label",
    tip: "Select an icon, move focus with arrow keys, press Enter and then Escape.",
    criterion: "Only the selected label expands. Moving focus preserves the selection. Clicking the same item collapses it."
  },
  "hover-glide-cards": {
    title: "Slide a highlight between cards",
    tip: "Move from Calendar to Mail and then diagonally to Files.",
    criterion: "The highlight travels through a mask shaped like the cards, skipping their gaps. Leaving the group hides it."
  },
  "bounce-checkbox": {
    title: "Coordinate a checkbox with its strike-through",
    tip: "Toggle either release task.",
    criterion: "The fill, check mark and strike-through animate together and each task remains independent."
  },
  "progress-ring-check": {
    title: "Cycle a task through ring states",
    tip: "Click any of the three tasks.",
    criterion: "Only that row changes between its dashed ring, progress arc and terminal state."
  },
  "sliding-content-tabs": {
    title: "Slide between activity panels",
    tip: "Switch between Audience, Reactions and Saved.",
    criterion: "The active indicator and panel text follow the selected activity."
  },
  "blur-glide-menu": {
    title: "Navigate a searchable nested menu",
    tip: "Open a submenu, filter its choices and go back.",
    criterion: "The panel slides and adjusts its height. Escape backs out or dismisses it."
  },
  "circle-fill": {
    title: "Fill a button from a dot",
    tip: "Hover each target and compare where the fill begins.",
    criterion: "The surface, inset and dot expand from different origins while the label stays in front."
  },
  "edge-light": {
    title: "Compare rim light and inversion",
    tip: "Hover over the download, project and start buttons.",
    criterion: "Some edges light up while other surfaces reverse contrast. Leave to restore the resting colors."
  },
  "text-roll": {
    title: "Roll a line or stagger letters",
    tip: "Move slowly between the labels.",
    criterion: "Compare a whole line moving vertically with letters arriving in sequence. Move away to reset."
  },
  "arrow-passage": {
    title: "Make room for an arrow",
    tip: "Cross the buttons and watch which labels move with the arrow.",
    criterion: "The arrow enters, crosses or replaces a glyph. Labels and arrows return on exit."
  },
  "contact-expand": {
    title: "Reveal a contact action",
    tip: "Compare arrows sliding in from the side with an orbiting arrow.",
    criterion: "The same contact prompt reveals a direction along different paths and folds on exit."
  },
  "underline-wipe": {
    title: "Sweep across a label",
    tip: "Move along the text, then reverse along its edge.",
    criterion: "The accent appears below a label, inside letterforms or along a capsule and recedes on exit."
  },
  "icon-handoff": {
    title: "Swap icons or lift the surface",
    tip: "Hover the start, download and newsletter buttons in turn.",
    criterion: "Compare the circle and icon handoffs with the lift of the entire newsletter button."
  },
  "social-neighbors": {
    title: "Light up neighboring icons",
    tip: "Sweep along both rows and watch the immediate neighbors.",
    criterion: "Cards light up locally. Round icons swap to arrows and cast light onto neighboring edges. Links are inert in this study."
  }
};
