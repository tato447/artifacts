import React from 'react';
import ReactECharts from 'echarts-for-react';

interface BaseChartProps {
  // 使用更宽松的类型，避免复杂的 ECharts 类型问题
  option: Record<string, unknown>;
  height?: string;
  className?: string;
}

const BaseChart: React.FC<BaseChartProps> = ({ option, height = '300px', className = '' }) => {
  return (
    <div className={`chart-container ${className}`}>
      <ReactECharts
        option={option}
        style={{ height }}
        opts={{ renderer: 'canvas' }}
        theme="dark"
      />
    </div>
  );
};

export default BaseChart;
