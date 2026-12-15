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
import CompareTwoLines from './examples/CompareTwoLines';
import TargetPriceChart from './examples/TargetPriceChart';
import CrosshairExample from './examples/CrosshairExample';
import DataSnapExample from './examples/DataSnapExample';
import AxisTicksSnapExample from './examples/AxisTicksSnapExample';
import AreaChartRangeExample from './examples/AreaChartRangeExample';
import BarChartRangeExample from './examples/BarChartRangeExample';
import RangedStackedBarChart from './examples/RangedStackedBarChart';
import PopulationPyramid from './examples/PopulationPyramidExample';
import Candlestick from './examples/CandlestickExample';
import BarChartStackedBySign from './examples/BarChartStackedBySign';
import StackedBarChartWithHorizontalLine from './examples/StackedBarChartWithHorizontalLine';
import BandedChart from './examples/BandedChart';
import ScatterAndLineOfBestFit from './examples/ScatterAndLineOfBestFit';
import ErrorBarExample from './examples/ErrorBarExample';
import JointLineScatterChart from './examples/JointLineScatterChart';
import MultipleYAxesScatterChart from './examples/MultipleYAxesScatterChart';
import BiaxialLineChart from './examples/BiaxialLineChart';
import VerticalComposedChart from './examples/VerticalComposedChart';
import BubbleChart from './examples/BubbleChart';
import FunnelChartExample from './examples/FunnelChartExample';
import SankeyCustomNodeExample from './examples/SankeyCustomNodeExample';
import TwoLevelPieChart from './examples/TwoLevelPieChart';
import PieChartWithNeedle from './examples/PieChartWithNeedle';
import NightingaleChart from './examples/NightingaleChart';
import PieChartWithCustomizedLabel from './examples/PieChartWithCustomizedLabel';
import TreemapWithPaddingAndGaps from './examples/TreemapWithPaddingAndGaps';
import StackedAreaChart from './examples/StackedAreaChart';
import LineChartConnectNulls from './examples/LineChartConnectNulls';
import LineChartWithReferenceLines from './examples/LineChartWithReferenceLines';
import LineChartNegativeValuesWithReferenceLines from './examples/LineChartNegativeValuesWithReferenceLines';
import BarChartWithMultiXAxis from './examples/BarChartWithMultiXAxis';
import BarChartWithMinHeight from './examples/BarChartWithMinHeight';
import BarChartWithPatternFill from './examples/BarChartWithPatternFill';
import BarChartWithLabelBackground from './examples/BarChartWithLabelBackground';
import CustomShapeBarChart from './examples/CustomShapeBarChart';
import CustomizedDotLineChart from './examples/CustomizedDotLineChart';
const examples = {
  CompareTwoLines,
  TargetPriceChart,
  CrosshairExample,
  DataSnapExample,
  AxisTicksSnapExample,
  AreaChartRangeExample,
  BarChartRangeExample,
  RangedStackedBarChart,
  PopulationPyramid,
  Candlestick,
  BarChartStackedBySign,
  StackedBarChartWithHorizontalLine,
  BandedChart,
  ScatterAndLineOfBestFit,
  ErrorBarExample,
  JointLineScatterChart,
  MultipleYAxesScatterChart,
  BiaxialLineChart,
  VerticalComposedChart,
  BubbleChart,
  FunnelChartExample,
  SankeyCustomNodeExample,
  TwoLevelPieChart,
  PieChartWithNeedle,
  NightingaleChart,
  PieChartWithCustomizedLabel,
  TreemapWithPaddingAndGaps,
  StackedAreaChart,
  LineChartConnectNulls,
  LineChartWithReferenceLines,
  LineChartNegativeValuesWithReferenceLines,
  BarChartWithMultiXAxis,
  BarChartWithMinHeight,
  BarChartWithPatternFill,
  BarChartWithLabelBackground,
  CustomShapeBarChart,
  CustomizedDotLineChart,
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
