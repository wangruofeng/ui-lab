export const collection = {
  id: "mapcn",
  title: "mapcn",
  type: "参考项目",
  author: "Anmoldeep Singh",
  url: "https://www.mapcn.dev/",
  artwork: {
    kind: "logo",
    src: "./assets/source-art/mapcn.svg"
  },
  description: "查找门店和社区成员，比较驾车路线，用热力图和运营看板观察地理数据。",
  categories: [
    {
      title: "地图上的信息密度",
      items: [
        {
          id: "clusters",
          title: "地震点的聚合与展开",
          tip: "点击数字圆点放大地图。点开单个震点，查看震级和海啸标记。",
          criterion: "放大到聚合点拆分，依次打开两个震点的弹窗，关闭弹窗后缩小地图，观察邻近震点重新归组。",
          reference: "https://www.mapcn.dev/docs/clusters",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/clusters",
          outline: []
        },
        {
          id: "heatmap",
          title: "缩放地震热力图",
          tip: "在美国西部的黄色或红色热区上连续放大，再缩小。",
          criterion: "远看是地震密度，放大后热区逐渐淡出，可以分辨大小和颜色随震级变化的单个震点。",
          reference: "https://www.mapcn.dev/blocks/heatmap",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/heatmap",
          outline: []
        },
        {
          id: "dot-map",
          title: "在世界点阵图上标出六个国家",
          tip: "切换 Basic 和 Highlight countries，比较同一片陆地的点阵。",
          criterion: "高亮模式只加深美国、巴西、印度、澳大利亚、英国和法国。切回基础模式，点位和地图范围保持不变。",
          reference: "https://www.mapcn.dev/docs/dot-map",
          relatedReferences: [
            "https://www.mapcn.dev/docs/dot-map#highlight-countries"
          ],
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/dot-map",
          outline: []
        },
        {
          id: "dot-map-globe",
          title: "转动点阵地球追踪城市连线",
          tip: "沿伦敦和纽约之间的蓝线拖动地球，转到背面再转回。",
          criterion: "四条弧线连接伦敦与纽约、达喀尔、内罗毕、迪拜。拖动时陆地点阵和航线随球面移动，滚轮不改变缩放。",
          reference: "https://www.mapcn.dev/docs/dot-map#globe",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/dot-map-globe",
          outline: []
        },
        {
          id: "choropleth",
          title: "按国家比较访客数量",
          tip: "在德国、法国和没有访客数据的国家之间移动指针。",
          criterion: "有数据的国家在悬停时高亮并显示名称和访客数，移到无数据地区后提示消失。",
          reference: "https://www.mapcn.dev/blocks/choropleth",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/choropleth",
          outline: []
        }
      ]
    },
    {
      title: "地点与区域",
      items: [
        {
          id: "markers",
          title: "地标的悬停提示与坐标弹窗",
          tip: "在纽约地图上悬停一个标记，再点击它。",
          criterion: "提示显示地标名称，弹窗显示名称与坐标，另选标记可对照地点。",
          reference: "https://www.mapcn.dev/docs/markers#basic-example",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/markers",
          outline: []
        },
        {
          id: "draggable-marker",
          title: "拖动图钉更新位置",
          tip: "拖动纽约地图上的图钉，再点击图钉查看坐标。",
          criterion: "松开后图钉留在新位置，弹窗中的经纬度与移动前不同。",
          reference: "https://www.mapcn.dev/docs/markers#draggable-marker",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/draggable-marker",
          outline: []
        },
        {
          id: "standalone-popup",
          title: "打开并关闭固定地点弹窗",
          tip: "打开纽约地点说明，分别用弹窗按钮和关闭图标收起。",
          criterion: "弹窗始终锚定到同一坐标，关闭后可以从地图按钮再次打开。",
          reference: "https://www.mapcn.dev/docs/popups",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/standalone-popup",
          outline: []
        },
        {
          id: "popup-click",
          title: "点选地图位置并复制坐标",
          tip: "点击旧金山地图的不同位置。复制一组坐标，关闭弹窗后再点地图。",
          criterion: "弹窗从北纬 37.7749、西经 122.4194 开始，坐标保留四位小数。复制按纬度、经度排列，换点后按钮恢复，关闭后点击可重新打开。",
          reference: "https://www.mapcn.dev/docs/popups#open-on-click",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/popup-click",
          outline: []
        },
        {
          id: "map-overlay",
          title: "比较区域叠层与底图",
          tip: "在旧金山地图上缩放或平移半透明蓝色区域。",
          criterion: "多边形轮廓与地理位置保持一致，仍能看到下方街网。",
          reference: "https://www.mapcn.dev/docs/geojson#overlay-on-a-map",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/map-overlay",
          outline: []
        },
        {
          id: "custom-layer",
          title: "显示或隐藏纽约公园图层",
          tip: "点击 Show Parks 显示绿色图层，悬停公园查看名称，再点击 Hide Parks 隐藏。",
          criterion: "仅公园覆盖层改变可见性，重新显示后可查看公园名称。",
          reference: "https://www.mapcn.dev/docs/advanced-usage#example-custom-geojson-layer",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/custom-layer",
          outline: []
        },
        {
          id: "rich-popups",
          title: "点开纽约地标的图文卡片",
          tip: "点击 Museum、Landmark 或 Transit 标记，查看照片、评分和开放时间。",
          criterion: "切换地标后，照片和信息随所选地点更新，卡片锚定在对应标记上。",
          reference: "https://www.mapcn.dev/docs/markers#rich-popups",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/rich-popups",
          outline: []
        }
      ]
    },
    {
      title: "路线与航线",
      items: [
        {
          id: "route",
          title: "沿路线查看停靠点",
          tip: "从 City Hall 沿蓝线移动到 Central Park，悬停各站。",
          criterion: "站点与路线在缩放时保持对齐，提示显示各站名称。",
          reference: "https://www.mapcn.dev/docs/routes#basic-route",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/route",
          outline: []
        },
        {
          id: "route-progress",
          title: "沿路线更新车辆进度",
          tip: "拖动 Progress，从起点移动到终点。",
          criterion: "蓝色已行驶路段、车辆标记及百分比同步，反向拖动也能回退。",
          reference: "https://www.mapcn.dev/docs/routes#route-progress",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/route-progress",
          outline: []
        },
        {
          id: "arc",
          title: "旋转地球查看伦敦航线",
          tip: "拖动地球或缩放，查看伦敦连接的八座城市。",
          criterion: "目的地随地球旋转，虚线贴合球面并在地平线后隐藏。",
          reference: "https://www.mapcn.dev/docs/arcs#basic-arc",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/arc",
          outline: []
        },
        {
          id: "interactive-arc",
          title: "悬停航线查看运输方式",
          tip: "将指针移到海运或空运弧线上，再移开。",
          criterion: "命中航线后线条加粗并显示运输信息，离开后提示消失。",
          reference: "https://www.mapcn.dev/docs/arcs#interactive-arcs",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/interactive-arc",
          outline: []
        },
        {
          id: "route-planning",
          title: "比较两条城际驾车路线",
          tip: "在阿姆斯特丹和鹿特丹之间，点击路线列表的另一行，也可以直接点地图上的路线。",
          criterion: "当前路线加粗并移到上层，列表的选中状态与线条同步，每条路线都显示时长和距离。",
          reference: "https://www.mapcn.dev/docs/routes#route-planning",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/route-planning",
          outline: []
        }
      ]
    },
    {
      title: "门店与社区",
      items: [
        {
          id: "store-locator",
          title: "按街区查找旧金山门店",
          tip: "打开门店列表，搜索 North Beach，再选择搜索结果。",
          criterion: "列表和图钉同步筛选，选店后地图移向对应地点并显示营业时间、地址和电话。",
          reference: "https://www.mapcn.dev/blocks/store-locator",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/store-locator",
          outline: []
        },
        {
          id: "community-globe",
          title: "在地球上寻找醒着的社区成员",
          tip: "切换到 Awake，从列表中选择一位成员，再选另一座城市的成员。",
          criterion: "列表与头像标记同步筛选，地球转向所选成员，弹窗显示城市与当地时间。",
          reference: "https://www.mapcn.dev/blocks/community-globe",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/community-globe",
          outline: []
        }
      ]
    },
    {
      title: "运营看板",
      items: [
        {
          id: "logistics-network",
          title: "按运输方式筛选物流网络",
          tip: "打开筛选栏，依次切换 Air Freight、Delayed 或某个地区。",
          criterion: "关闭筛选项会隐藏相关线路并重新计算货运量，恢复筛选项后线路和统计同步恢复。",
          reference: "https://www.mapcn.dev/blocks/logistics-network",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/logistics-network",
          outline: []
        },
        {
          id: "delivery-tracker",
          title: "查看配送车辆与剩余路程",
          tip: "沿布鲁克林的配送线路平移或缩放，对照取餐点、车辆位置与收货点。",
          criterion: "车辆位于已行驶与剩余路段的交界处，车旁的剩余时间与订单卡一致。",
          reference: "https://www.mapcn.dev/blocks/delivery-tracker",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/delivery-tracker",
          outline: []
        },
        {
          id: "uptime-monitor",
          title: "查看边缘节点的延迟和可用率",
          tip: "把指针移到不同颜色的节点上，将城市和延迟与旁边的列表对照。",
          criterion: "每个节点的提示显示城市、节点编号和可用率，离线节点的延迟显示为横线。",
          reference: "https://www.mapcn.dev/blocks/uptime-monitor",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/uptime-monitor",
          outline: []
        },
        {
          id: "analytics-map",
          title: "按城市查看活跃用户",
          tip: "平移地图并悬停城市圆点，再向下浏览页面、来源、国家和浏览器明细。",
          criterion: "不同城市显示各自的活跃用户数，圆点大小反映人数，四组明细可逐项比较。",
          reference: "https://www.mapcn.dev/blocks/analytics-map",
          kind: "interactive",
          demo: "embedded-case",
          variant: "mapcn/analytics-map",
          outline: []
        }
      ]
    }
  ]
};

export const sourceEn = ["mapcn", "Find stores and community members, compare driving routes, and explore geographic data with heatmaps and dashboards.", ["Map density", "Places and regions", "Routes and arcs", "Stores and communities", "Operations dashboards"]];

export const copyEn = {
  clusters: {
    title: "Explore earthquake clusters",
    tip: "Click a numbered circle to zoom in. Select an individual earthquake to inspect its magnitude and tsunami flag.",
    criterion: "Expand a cluster, open two individual popups in turn, close the popup and zoom out until nearby points group again."
  },
  markers: {
    title: "Inspect New York landmarks",
    tip: "Hover a marker and click it.",
    criterion: "The tooltip names the landmark and the popup adds its geographic coordinates."
  },
  "draggable-marker": {
    title: "Relocate a map pin",
    tip: "Drag the pin to a different part of New York and open it.",
    criterion: "The pin stays at the drop point and reports its new coordinates."
  },
  "standalone-popup": {
    title: "Reopen a location popup",
    tip: "Open the New York description and dismiss it with either close control.",
    criterion: "The map button reopens the popup at the same coordinates."
  },
  "popup-click": {
    title: "Pick and copy map coordinates",
    tip: "Click around San Francisco, copy a coordinate pair, close the popup and click again.",
    criterion: "Start at 37.7749, -122.4194. Show and copy latitude before longitude to four decimal places. Reset the copy label when the point changes and reopen a closed popup at the next click."
  },
  "map-overlay": {
    title: "Inspect a translucent map overlay",
    tip: "Pan or zoom around the blue area in San Francisco.",
    criterion: "The polygon remains anchored to its coordinates and streets stay visible beneath it."
  },
  "custom-layer": {
    title: "Toggle a parks layer",
    tip: "Select Show Parks, hover over a green area, then hide the parks.",
    criterion: "The basemap stays visible and park labels return with the layer."
  },
  route: {
    title: "Follow a route through Manhattan",
    tip: "Trace the line from City Hall to Central Park and hover the stops.",
    criterion: "The stops remain on the route as the map zooms and each tooltip names its stop."
  },
  "route-progress": {
    title: "Scrub a vehicle along its route",
    tip: "Drag Progress from the beginning to the end.",
    criterion: "The blue segment, vehicle and percentage move together in either direction."
  },
  arc: {
    title: "Rotate a globe of London connections",
    tip: "Turn or zoom the globe to inspect eight destinations.",
    criterion: "Dashed arcs and destination labels follow their positions on the globe."
  },
  "interactive-arc": {
    title: "Inspect shipping lanes on hover",
    tip: "Move onto an air or sea lane, then leave it.",
    criterion: "The hovered arc thickens and shows route details until the pointer leaves."
  },
  "heatmap": {
    title: "Zoom from earthquake density to individual events",
    tip: "Zoom into a yellow or red patch in the western United States, then zoom back out.",
    criterion: "The heat fades into individual circles whose size and color encode magnitude."
  },
  "dot-map": {
    title: "Highlight six countries on a dotted map",
    tip: "Switch between Basic and Highlight countries and compare the same stretch of land.",
    criterion: "Only the US, Brazil, India, Australia, the UK and France darken. Switch back without moving the dots or changing the bounds."
  },
  "dot-map-globe": {
    title: "Follow city connections on a dotted globe",
    tip: "Drag along the blue arc between London and New York, rotate past the horizon, then turn back.",
    criterion: "Four arcs connect London to New York, Dakar, Nairobi and Dubai. Land dots and routes follow the globe. The wheel does not change the zoom."
  },
  "choropleth": {
    title: "Compare visitor counts by country",
    tip: "Move the pointer between Germany, France and a country without visitor data.",
    criterion: "Countries with data highlight and show their name and count. The tooltip clears over areas without data."
  },
  "rich-popups": {
    title: "Open a landmark photo card",
    tip: "Select the Museum, Landmark or Transit pin to inspect its photo, rating and opening hours.",
    criterion: "Selecting another pin opens the card with the corresponding photo and place details."
  },
  "route-planning": {
    title: "Compare two driving routes",
    tip: "Select a row or click an alternative route between Amsterdam and Rotterdam.",
    criterion: "The selected route becomes thicker and moves to the front. Its row shows the matching duration and distance."
  },
  "store-locator": {
    title: "Find a San Francisco store by neighborhood",
    tip: "Open the store list, search for North Beach and select the result.",
    criterion: "The list and pins filter together. Selecting a store moves the map and shows its hours, address and phone number."
  },
  "community-globe": {
    title: "Find awake community members on the globe",
    tip: "Switch to Awake and select members from two different cities.",
    criterion: "The list and avatar markers filter together. The globe flies to the selected member and shows their city and local time."
  },
  "logistics-network": {
    title: "Filter a logistics network",
    tip: "Open the sidebar and toggle Air Freight, Delayed or a region.",
    criterion: "Matching routes disappear and shipment totals update. Restoring the filters restores the routes and totals."
  },
  "delivery-tracker": {
    title: "Read a delivery route and remaining time",
    tip: "Pan or zoom around the Brooklyn delivery to compare pickup, courier and drop-off positions.",
    criterion: "The truck sits where the covered and remaining segments meet. Its time estimate matches the order card."
  },
  "uptime-monitor": {
    title: "Inspect edge node health",
    tip: "Hover over nodes of different colors and compare their cities and latency with the list.",
    criterion: "Each tooltip shows the city, node ID and uptime. A down node shows a dash for latency."
  },
  "analytics-map": {
    title: "Inspect active users by city",
    tip: "Pan the map and hover over city bubbles, then scroll down to the page, referrer, country and browser breakdowns.",
    criterion: "Each tooltip names its city and active-user count. Bubble size reflects the count and all four breakdowns are available below."
  }
};
