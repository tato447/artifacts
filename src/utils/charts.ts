// ECharts 主题配置
export const chartTheme = {
  color: ['#00c8ff', '#00ff88', '#ff9500', '#a855f7', '#ec4899', '#64748b'],
  backgroundColor: 'transparent',
  textStyle: {
    color: '#8ba4b4',
    fontSize: 12,
  },
  title: {
    textStyle: {
      color: '#e8f4f8',
      fontSize: 14,
      fontWeight: 'normal',
    },
  },
  legend: {
    textStyle: {
      color: '#8ba4b4',
    },
  },
  tooltip: {
    backgroundColor: 'rgba(17, 22, 56, 0.95)',
    borderColor: 'rgba(0, 200, 255, 0.3)',
    textStyle: {
      color: '#e8f4f8',
    },
  },
};

// 通用图表配置工厂
export const createBaseOption = () => ({
  backgroundColor: 'transparent',
  textStyle: {
    fontFamily: 'Microsoft YaHei, sans-serif',
  },
});

// 数字动画配置
export const numberAnimation = {
  duration: 2000,
  easing: 'cubicOut',
};

// 渐变色生成器
export const createGradient = (color: string, transparent: string = 'rgba(0,0,0,0)') => ({
  type: 'linear' as const,
  x: 0, y: 0, x2: 0, y2: 1,
  colorStops: [
    { offset: 0, color },
    { offset: 1, color: transparent },
  ],
});
