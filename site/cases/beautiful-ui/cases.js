export const collection = {
  id: "beautiful-ui",
  title: "Beautiful UI",
  type: "参考项目",
  author: "Shane Levine",
  url: "https://www.beautifului.dev/",
  artwork: {
    kind: "logo",
    src: "./assets/source-art/beautiful-ui.png"
  },
  description: "查看助手执行过程、审阅表格变更、查找和调整数据。",
  categories: [
    {
      title: "AI 界面",
      items: [
        {
          id: "approval-expired",
          title: "审批失效后怎样继续",
          tip: "切换 Expired、Timed out 和 Failed，分别试一次恢复操作。",
          criterion: "过期、超时和失败对应 Ask again、Resume 和 Retry，恢复后可以重新审批。",
          reference: "https://www.beautifului.dev/#approval-expired",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/approval-expired",
          outline: []
        },
        {
          id: "agent-ask",
          title: "从堆叠请求中选一张处理",
          tip: "悬停卡片上沿选择后方请求，再点 Not now。",
          criterion: "后方卡片展开，选中的一张移到最前，暂缓后下一张接替。",
          reference: "https://www.beautifului.dev/#agent-ask",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/agent-ask",
          outline: []
        },
        {
          id: "task-rows-plan",
          title: "从计划到逐步审批",
          tip: "启动 Run plan，在等待时批准或跳过当前步骤。",
          criterion: "已完成行显示勾号，等待行单独显示操作，全部处理后计划折叠。",
          reference: "https://www.beautifului.dev/#task-rows-plan",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/task-rows-plan",
          outline: []
        },
        {
          id: "automation-sentence",
          title: "把输入的句子转成自动化条件",
          tip: "观察自动输入，或键入 When a r 后按 Tab 接受补全。",
          criterion: "建议文字变成标记，完成条件与动作后可以切换本地开关。",
          reference: "https://www.beautifului.dev/#automation-sentence",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/automation-sentence",
          outline: []
        },
        {
          id: "agent-avatar",
          title: "用玻璃球区分助手状态",
          tip: "在 Idle、Working 和 Waiting 之间切换。",
          criterion: "工作时球内转动加快，等待时出现橙色标记。减少动态效果时仍保留标记。",
          reference: "https://www.beautifului.dev/#agent-avatar",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/agent-avatar",
          outline: []
        },
        {
          id: "approval-card",
          title: "逐题确认助手的执行方案",
          tip: "为冰淇淋产品选择口味数、配料和销售渠道。可返回修改，也可跳过当前问题。",
          criterion: "单选后自动前进，多选等待 Continue；填写自定义答案后按 Enter。最后一题提交后可重新开始。",
          reference: "https://www.beautifului.dev/#approval-card",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/approval-card",
          outline: []
        },
        {
          id: "tool-chips",
          title: "展开工具调用与文件差异",
          tip: "点击运行摘要展开各步，再打开文件差异。",
          criterion: "可逐项查看调用，选择文件后能区分新增和删除的代码行。",
          reference: "https://www.beautifului.dev/#tool-chips",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/tool-chips",
          outline: []
        },
        {
          id: "task-rows",
          title: "切换任务胶囊与列表",
          tip: "点击任务查看细节，再切换 Capsules 或 List。",
          criterion: "两种布局保留相同的任务内容，每行可以独立展开。",
          reference: "https://www.beautifului.dev/#task-rows",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/task-rows",
          outline: []
        },
        {
          id: "selection-actions",
          title: "对选中段落发起改写",
          tip: "点击高亮段落下方的 Improve，等改写结束后重试或放弃。",
          criterion: "浮栏随改写位置移动，依次显示处理中、逐字输出和确认操作。示例使用预设文本。",
          reference: "https://www.beautifului.dev/#selection-actions",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/selection-actions",
          outline: []
        },
        {
          id: "thinking-state",
          title: "切换四种助手执行记录",
          tip: "切换步骤、推理、搜索和编码，点击标题收起或展开记录。",
          criterion: "同一位置按任务类型显示不同明细，切换模式会重新播放，折叠后仍保留摘要。",
          reference: "https://www.beautifului.dev/#thinking-state",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/thinking-state",
          outline: []
        },
        {
          id: "streaming-text",
          title: "流式回答中的行内出处",
          tip: "观察引用标记何时出现，等回答完成后展开来源列表。",
          criterion: "正文逐段出现，引用紧跟对应内容。回答完成后可以查看来源并再次收起。",
          reference: "https://www.beautifului.dev/#streaming-text",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/streaming-text",
          outline: []
        },
        {
          id: "chat-composer",
          title: "发送问题与分阶段回复",
          tip: "输入一个问题并点击发送，观察上一条回复如何让位给新问题。",
          criterion: "发送后输入框清空，新问题留在对话里，预设回答分阶段出现。不会联系外部服务。",
          reference: "https://www.beautifului.dev/#chat-composer",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/chat-composer",
          outline: []
        },
        {
          id: "recommendation-card",
          title: "比较备选建议并确认",
          tip: "打开 Alternatives，选择另一条补货建议，再点击确认。",
          criterion: "切换选择后正文、置信度与操作同步更新。确认只改变演示状态，不会下单。",
          reference: "https://www.beautifului.dev/#recommendation-card",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/recommendation-card",
          outline: []
        },
        {
          id: "context-cards",
          title: "分批呈现检索片段与出处",
          tip: "观察两张检索卡进入，再点击 Replay 重看。",
          criterion: "卡片依次上移，正文先于出处标签出现。",
          reference: "https://www.beautifului.dev/#context-cards",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/context-cards",
          outline: []
        }
      ]
    },
    {
      title: "表格与编辑",
      items: [
        {
          id: "diff-table",
          title: "确认表格中的待应用变更",
          tip: "查看口味表的差异，勾选或排除 Pistachio 后应用。",
          criterion: "勾选状态影响本次提交的变更，完成后可查看结果。",
          reference: "https://www.beautifului.dev/#diff-table",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/diff-table",
          outline: []
        },
        {
          id: "records-table",
          title: "调整公司记录表的列与行",
          tip: "勾选公司记录，在表头排序或拖动列边界。",
          criterion: "可以独立改变行选择、列次序的排序结果及列宽，窄屏可在表内横向浏览。",
          reference: "https://www.beautifului.dev/#records-table",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/records-table",
          outline: []
        },
        {
          id: "filter-table",
          title: "用状态标签筛选任务表",
          tip: "切换 To do、In Progress 和 Completed，再返回 All。",
          criterion: "三个状态分别显示 2、2、1 条记录，All 恢复五行。",
          reference: "https://www.beautifului.dev/#filter-table",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/filter-table",
          outline: []
        },
        {
          id: "flowchart",
          title: "拖动流程节点与编辑条件",
          tip: "拖动订单触发卡片，观察连接线，再点开条件中的口味选项。",
          criterion: "连线端点跟随卡片，修改条件后新值保留，节点位置不重置。",
          reference: "https://www.beautifului.dev/#flowchart",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/flowchart",
          outline: []
        },
        {
          id: "fine-tune-card",
          title: "微调卡片的尺寸与布局",
          tip: "修改宽高、圆角或透明度，再切换布局和类型。",
          criterion: "数值和布局保留各自的选择，类型菜单可选择 Seasonal、Classic 或 Limited。",
          reference: "https://www.beautifului.dev/#fine-tune-card",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/fine-tune-card",
          outline: []
        },
        {
          id: "search",
          title: "即时筛选工作项并清空搜索",
          tip: "输入工作项标题的一部分，再输入不匹配的文字。",
          criterion: "搜索列表实时缩小，清空输入后恢复完整列表。",
          reference: "https://www.beautifului.dev/#search",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/search",
          outline: []
        },
        {
          id: "code-block",
          title: "在代码与差异视图间切换",
          tip: "在 Code 与 Diff 之间切换，在代码视图点击 Copy。",
          criterion: "代码视图可复制原文，差异视图显示增删行和统计。",
          reference: "https://www.beautifului.dev/#code-block",
          kind: "interactive",
          demo: "embedded-case",
          variant: "beautiful-ui/code-block",
          outline: []
        }
      ]
    }
  ]
};

export const sourceEn = ["Beautiful UI", "Inspect assistant activity, review proposed edits and interact with data.", ["AI interfaces", "Tables and editing"]];

export const copyEn = {
  "approval-expired": {
    title: "Recover a lapsed approval",
    tip: "Try the action for Expired, Timed out and Failed.",
    criterion: "Ask again, Resume and Retry each return to a pending approval."
  },
  "agent-ask": {
    title: "Pick a request from a stack",
    tip: "Hover the top edge, pick a card behind the front one and choose Not now.",
    criterion: "The stack fans out. A picked card comes forward and the next one replaces it after dismissal."
  },
  "task-rows-plan": {
    title: "Run a plan with a review step",
    tip: "Start Run plan and approve or skip the waiting step.",
    criterion: "Completed rows show checks, the waiting row offers actions and the plan folds when finished."
  },
  "automation-sentence": {
    title: "Complete an automation sentence",
    tip: "Watch the typing sequence or type When a r and accept a suggestion with Tab.",
    criterion: "A suggestion becomes a token. Completing the trigger and action enables a local switch."
  },
  "agent-avatar": {
    title: "Signal assistant activity in a glass avatar",
    tip: "Switch between Idle, Working and Waiting.",
    criterion: "Motion speeds up while working. Waiting adds an orange badge that remains visible with reduced motion."
  },
  "flowchart": {
    title: "Move workflow nodes and edit a condition",
    tip: "Drag the order trigger, then open the flavor options in the condition.",
    criterion: "The connector follows the card. Choosing another value preserves the node positions."
  },
  "recommendation-card": {
    title: "Compare and accept a recommendation",
    tip: "Open Alternatives, choose another restock suggestion and confirm.",
    criterion: "The recommendation, confidence and action update together. Accepting changes only local state."
  },
  "chat-composer": {
    title: "Send a prompt and watch a staged reply",
    tip: "Enter a question and send it. Watch the previous response give way to your prompt.",
    criterion: "Sending clears the field and keeps the question visible while a scripted local reply appears in stages."
  },
  "streaming-text": {
    title: "Inspect sources in a streamed answer",
    tip: "Watch for inline references and expand the sources after the answer finishes.",
    criterion: "Text appears progressively with inline references. Sources can be expanded and collapsed after completion."
  },
  "thinking-state": {
    title: "Compare four activity traces",
    tip: "Switch between Steps, Reasoning, Search and Coding. Toggle the summary.",
    criterion: "Each mode replays a different trace. Collapsing the details keeps the summary visible."
  },
  "selection-actions": {
    title: "Rewrite a highlighted passage",
    tip: "Choose Improve below the highlighted text, then retry or discard the rewrite.",
    criterion: "The toolbar follows the passage through processing, a streamed rewrite and confirmation. The response is scripted."
  },
  "approval-card": {
    title: "Review an assistant’s plan one question at a time",
    tip: "Choose a flavor count, mix-ins and a sales channel for an ice cream launch. Go back to revise an answer or skip a question.",
    criterion: "A radio answer advances automatically. Multiple choices wait for Continue. Enter submits custom text, and the final confirmation offers a fresh start."
  },
  "tool-chips": {
    title: "Inspect tool calls and file diffs",
    tip: "Expand the run summary and open a file diff.",
    criterion: "Individual calls expand and the diff distinguishes added and removed lines."
  },
  "task-rows": {
    title: "Explore tasks as capsules or rows",
    tip: "Expand a task and switch between Capsules and List.",
    criterion: "Both layouts expose the same steps with per-row disclosure."
  },
  "context-cards": {
    title: "Reveal retrieved passages and their sources",
    tip: "Watch both context cards enter, then press Replay.",
    criterion: "The cards rise in sequence and their source chips appear after the passages."
  },
  "diff-table": {
    title: "Review proposed table changes",
    tip: "Toggle the Pistachio addition before applying the changes.",
    criterion: "The selection controls which changes are included in the result."
  },
  "records-table": {
    title: "Sort, select and resize company records",
    tip: "Select companies, sort by a header or drag a column boundary.",
    criterion: "Selection, sorting and column widths respond independently. The table scrolls horizontally."
  },
  "filter-table": {
    title: "Filter task rows by status",
    tip: "Switch status chips, then return to All.",
    criterion: "The three filtered views show two, two and one task respectively. All restores five."
  },
  "fine-tune-card": {
    title: "Fine-tune card dimensions and layout",
    tip: "Adjust dimensions or opacity and switch the layout and type.",
    criterion: "Fields keep their values and the type menu offers Seasonal, Classic and Limited."
  },
  search: {
    title: "Filter a list of work items",
    tip: "Type part of a work item title, then a query with no matches.",
    criterion: "The results narrow immediately and clearing the field restores the list."
  },
  "code-block": {
    title: "Switch between source code and a diff",
    tip: "Select Code or Diff and use Copy in the code view.",
    criterion: "The code view copies the source while the diff highlights edits and their counts."
  }
};
