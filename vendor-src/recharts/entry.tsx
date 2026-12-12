import { createRoot } from 'react-dom/client';
import { autoTheme, RechartsThemeProvider } from 'recharts';
import { english, label } from './language';
import BrushBarChart from './examples/BrushBarChart';
import HighlightAndZoomLineChart from './examples/HighlightAndZoomLineChart';
import SynchronizedLineChart from './examples/SynchronizedLineChart';
import LegendEffectOpacity from './examples/LegendEffectOpacity';
import LineBarAreaComposedChart from './examples/LineBarAreaComposedChart';
import ThreeDimScatterChart from './examples/ThreeDimScatterChart';
import PercentAreaChart from './examples/PercentAreaChart';
import CustomActiveShapePieChart from './examples/CustomActiveShapePieChart';
import NestedTreemap from './examples/NestedTreemap';

import SpecifiedDomainRadarChart from './examples/SpecifiedDomainRadarChart';
import RadialBarChartClickToFocusLegendExample from './examples/RadialBarChartClickToFocusLegendExample';
import SunburstChartThemeColors from './examples/SunburstChartThemeColors';
import CustomContentOfTooltip from './examples/CustomContentOfTooltip';
import ComposedResponsiveContainer from './examples/ComposedResponsiveContainer';
import XAxisAutoHeightExample from './examples/XAxisAutoHeightExample';

import SynchronizedDifferentData from './examples/SynchronizedDifferentData';
import BarChartWithCustomizedEvent from './examples/BarChartWithCustomizedEvent';
import TimelineExample from './examples/TimelineExample';
import WindRoseChart from './examples/WindRoseChart';
import Waterfall from './examples/WaterfallExample';
import BoxPlot from './examples/BoxPlotExample';
import AreaChartFillByValue from './examples/AreaChartFillByValue';
import DynamicZIndexLineChart from './examples/DynamicZIndexLineChart';
const examples = {
  SpecifiedDomainRadarChart, RadialBarChartClickToFocusLegendExample, SunburstChartThemeColors,
  CustomContentOfTooltip, ComposedResponsiveContainer, XAxisAutoHeightExample,
  SynchronizedDifferentData,
  BarChartWithCustomizedEvent,
  TimelineExample,
  WindRoseChart,
  Waterfall,
  BoxPlot,
  AreaChartFillByValue,
  DynamicZIndexLineChart,
  BrushBarChart, HighlightAndZoomLineChart, SynchronizedLineChart,
  LegendEffectOpacity, LineBarAreaComposedChart, ThreeDimScatterChart,
  PercentAreaChart, CustomActiveShapePieChart, NestedTreemap,
};

const name = new URLSearchParams(location.search).get('case') ?? '';
const stage = document.querySelector<HTMLElement>('#chart')!;
document.documentElement.lang = english ? 'en' : 'zh-CN';

if (Object.hasOwn(examples, name)) {
  const Chart = examples[name as keyof typeof examples];
  stage.dataset.example = name;
  createRoot(stage).render(<RechartsThemeProvider value={autoTheme}><Chart /></RechartsThemeProvider>);
} else {
  stage.textContent = label('找不到这个图表示例。', 'Chart example not found.');
}
