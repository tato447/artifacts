import React from 'react';
import Panel from './Panel';
import BaseChart from './BaseChart';
import StatCard from './StatCard';
import {
  employmentData,
  teachingQuality,
  employmentTrend,
  satisfactionDistribution,
} from '../data/mockData';
import './ResultPanel.css';

const ResultPanel: React.FC = () => {
  // 就业率趋势折线图
  const employmentTrendOption = {
    tooltip: { trigger: 'axis' as const },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '12%', containLabel: true },
    xAxis: {
      type: 'category' as const,
      data: employmentTrend.map((d) => d.month),
      boundaryGap: false,
      axisLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.3)' } },
      axisLabel: { color: '#8ba4b4', fontSize: 9 },
    },
    yAxis: {
      type: 'value' as const,
      min: 60,
      max: 80,
      axisLine: { show: false },
      splitLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.1)' } },
      axisLabel: { color: '#8ba4b4', formatter: '{value}%', fontSize: 9 },
    },
    series: [
      {
        type: 'line' as const,
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: {
          color: '#00ff88',
          width: 2,
          shadowColor: 'rgba(0, 255, 136, 0.5)',
          shadowBlur: 8,
        },
        areaStyle: {
          color: {
            type: 'linear' as const,
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(0, 255, 136, 0.3)' },
              { offset: 1, color: 'rgba(0, 255, 136, 0.02)' },
            ],
          },
        },
        data: employmentTrend.map((d) => d.rate),
        markLine: {
          silent: true,
          lineStyle: { color: '#ff9500', type: 'dashed' as const },
          data: [{ yAxis: 70 }],
          label: { formatter: '目标', color: '#ff9500', fontSize: 9 },
        },
      },
    ],
  };

  // 教学质量雷达图
  const qualityRadarOption = {
    tooltip: {},
    legend: {
      data: ['教师', '企业'],
      bottom: 0,
      textStyle: { color: '#8ba4b4', fontSize: 9 },
      itemWidth: 10,
      itemHeight: 8,
    },
    radar: {
      indicator: teachingQuality.map((q) => ({
        name: q.name,
        max: 100,
      })),
      shape: 'polygon' as const,
      splitNumber: 5,
      axisName: { color: '#8ba4b4', fontSize: 8 },
      splitLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.15)' } },
      splitArea: { areaStyle: { color: ['rgba(0, 200, 255, 0.03)', 'transparent'] } },
      axisLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.25)' } },
    },
    series: [
      {
        type: 'radar' as const,
        data: [
          {
            value: teachingQuality.map((q) => q.teacher),
            name: '教师',
            areaStyle: { color: 'rgba(0, 200, 255, 0.25)' },
            lineStyle: { color: '#00c8ff', width: 2 },
            itemStyle: { color: '#00c8ff' },
          },
          {
            value: teachingQuality.map((q) => q.company),
            name: '企业',
            areaStyle: { color: 'rgba(0, 255, 136, 0.25)' },
            lineStyle: { color: '#00ff88', width: 2 },
            itemStyle: { color: '#00ff88' },
          },
        ],
      },
    ],
  };

  // 满意度分布饼图
  const satisfactionOption = {
    tooltip: {
      trigger: 'item' as const,
      formatter: '{b}: {c}人',
    },
    legend: {
      orient: 'vertical' as const,
      right: '2%',
      top: 'center',
      textStyle: { color: '#8ba4b4', fontSize: 9 },
      itemWidth: 8,
      itemHeight: 8,
    },
    series: [
      {
        type: 'pie' as const,
        radius: ['40%', '65%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 4,
          borderColor: '#0a0e27',
          borderWidth: 2,
        },
        label: { show: false },
        emphasis: {
          label: { show: true, fontSize: 11, fontWeight: 'bold' as const, color: '#e8f4f8' },
          itemStyle: { shadowBlur: 15, shadowColor: 'rgba(0, 255, 136, 0.5)' },
        },
        data: [
          { value: satisfactionDistribution[0].count, name: '非常满意', itemStyle: { color: '#00ff88' } },
          { value: satisfactionDistribution[1].count, name: '满意', itemStyle: { color: '#00c8ff' } },
          { value: satisfactionDistribution[2].count, name: '一般', itemStyle: { color: '#ff9500' } },
          { value: satisfactionDistribution[3].count, name: '不满意', itemStyle: { color: '#ef4444' } },
        ],
      },
    ],
  };

  // 关键成效指标数据
  const effectivenessData = [
    { label: '持证率', value: employmentData.certificateRate, color: '#00c8ff' },
    { label: '实习转化', value: employmentData.internshipRate, color: '#00ff88' },
    { label: '就业率', value: employmentData.employmentRate, color: '#a855f7' },
    { label: '满意度', value: employmentData.satisfactionRate, color: '#ff9500' },
    { label: '优秀率', value: employmentData.excellentRate, color: '#ec4899' },
  ];

  return (
    <div className="result-panel compact">
      <Panel title="教学就业成效" icon="🎓" delay={100}>
        <div className="stats-grid-2x2">
          <StatCard
            title="持证率"
            value={employmentData.certificateRate}
            suffix="%"
            icon="📜"
            trend={{ value: 5.2, isUp: true }}
            gradient="linear-gradient(135deg, rgba(0, 200, 255, 0.2) 0%, rgba(0, 200, 255, 0.05) 100%)"
            delay={200}
          />
          <StatCard
            title="实习转化"
            value={employmentData.internshipRate}
            suffix="%"
            icon="🏢"
            trend={{ value: 8.1, isUp: true }}
            gradient="linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 136, 0.05) 100%)"
            delay={250}
          />
          <StatCard
            title="对口就业"
            value={employmentData.employmentRate}
            suffix="%"
            icon="💼"
            trend={{ value: 3.5, isUp: true }}
            gradient="linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(168, 85, 247, 0.05) 100%)"
            delay={300}
          />
          <StatCard
            title="满意度"
            value={employmentData.satisfactionScore}
            suffix="分"
            icon="⭐"
            trend={{ value: 0.15, isUp: true }}
            gradient="linear-gradient(135deg, rgba(255, 149, 0, 0.2) 0%, rgba(255, 149, 0, 0.05) 100%)"
            delay={350}
          />
        </div>
      </Panel>

      <Panel title="关键成效指标" icon="📊" delay={200}>
        <div className="effectiveness-bar compact">
          {effectivenessData.map((item, index) => (
            <div key={item.label} className="bar-item" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="bar-header">
                <span className="bar-label">{item.label}</span>
                <span className="bar-value" style={{ color: item.color }}>{item.value}%</span>
              </div>
              <div className="bar-track">
                <div 
                  className="bar-fill" 
                  style={{ 
                    width: `${item.value}%`,
                    background: `linear-gradient(90deg, ${item.color}, ${item.color}88)`,
                    boxShadow: `0 0 8px ${item.color}55`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="charts-row-2col">
        <Panel title="就业率趋势" icon="📈" delay={300} className="chart-panel">
          <BaseChart option={employmentTrendOption} height="130px" />
        </Panel>
        
        <Panel title="满意度" icon="⭐" delay={350} className="chart-panel">
          <BaseChart option={satisfactionOption} height="130px" />
        </Panel>
      </div>

      <Panel title="教学质量评价" icon="🤝" delay={400}>
        <BaseChart option={qualityRadarOption} height="160px" />
        <div className="evaluation-summary compact">
          <div className="summary-item teacher">
            <span className="summary-label">教师评价</span>
            <span className="summary-value">
              {(teachingQuality.reduce((sum, q) => sum + q.teacher, 0) / teachingQuality.length).toFixed(1)}
            </span>
          </div>
          <div className="summary-divider" />
          <div className="summary-item company">
            <span className="summary-label">企业评价</span>
            <span className="summary-value">
              {(teachingQuality.reduce((sum, q) => sum + q.company, 0) / teachingQuality.length).toFixed(1)}
            </span>
          </div>
        </div>
      </Panel>

      <Panel title="就业质量" icon="💰" delay={500}>
        <div className="employment-quality compact">
          <div className="quality-card">
            <span className="quality-icon">💵</span>
            <div className="quality-info">
              <span className="quality-label">平均薪资</span>
              <span className="quality-value">¥{employmentData.avgSalary.toLocaleString()}</span>
            </div>
          </div>
          <div className="quality-trend">
            <span className="trend-badge up">↑ 8.5%</span>
          </div>
        </div>
        <div className="salary-distribution compact">
          <div className="salary-bar" style={{ width: '15%', background: '#ef4444' }}><span>3K↓</span></div>
          <div className="salary-bar" style={{ width: '25%', background: '#ff9500' }}><span>3-5K</span></div>
          <div className="salary-bar" style={{ width: '35%', background: '#00c8ff' }}><span>5-8K</span></div>
          <div className="salary-bar" style={{ width: '20%', background: '#00ff88' }}><span>8-10K</span></div>
          <div className="salary-bar" style={{ width: '5%', background: '#a855f7' }}><span>10K+</span></div>
        </div>
      </Panel>
    </div>
  );
};

export default ResultPanel;
