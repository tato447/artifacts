import React from 'react';
import Panel from './Panel';
import BaseChart from './BaseChart';
import StatCard from './StatCard';
import {
  schoolData,
  trainingProgress,
  scoreDistribution,
  teacherGuidance,
  weeklyCompletionRate,
} from '../data/mockData';
import './SchoolPanel.css';

const SchoolPanel: React.FC = () => {
  // 实训进度堆叠柱状图
  const progressOption = {
    tooltip: {
      trigger: 'axis' as const,
      axisPointer: { type: 'shadow' as const },
    },
    legend: {
      data: ['完成', '进行'],
      bottom: 0,
      textStyle: { color: '#8ba4b4', fontSize: 9 },
      itemWidth: 12,
      itemHeight: 8,
    },
    grid: { left: '3%', right: '4%', bottom: '18%', top: '5%', containLabel: true },
    xAxis: {
      type: 'category' as const,
      data: trainingProgress.map((d) => d.name),
      axisLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.3)' } },
      axisLabel: { color: '#8ba4b4', fontSize: 9 },
    },
    yAxis: {
      type: 'value' as const,
      max: 100,
      axisLine: { show: false },
      splitLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.1)' } },
      axisLabel: { color: '#8ba4b4', formatter: '{value}%', fontSize: 9 },
    },
    series: [
      {
        name: '完成',
        type: 'bar' as const,
        stack: 'total',
        barWidth: '55%',
        itemStyle: {
          borderRadius: [3, 3, 0, 0],
          color: {
            type: 'linear' as const,
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: '#00ff88' },
              { offset: 1, color: 'rgba(0, 255, 136, 0.5)' },
            ],
          },
        },
        data: trainingProgress.map((d) => d.completed),
      },
      {
        name: '进行',
        type: 'bar' as const,
        stack: 'total',
        barWidth: '55%',
        itemStyle: {
          borderRadius: [3, 3, 0, 0],
          color: {
            type: 'linear' as const,
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: '#00c8ff' },
              { offset: 1, color: 'rgba(0, 200, 255, 0.5)' },
            ],
          },
        },
        data: trainingProgress.map((d) => d.inProgress),
      },
    ],
  };

  // 学生得分分布柱状图
  const scoreDistOption = {
    tooltip: {
      trigger: 'axis' as const,
      axisPointer: { type: 'shadow' as const },
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '5%', containLabel: true },
    xAxis: {
      type: 'category' as const,
      data: scoreDistribution.map((d) => d.range),
      axisLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.3)' } },
      axisLabel: { color: '#8ba4b4', fontSize: 9 },
    },
    yAxis: {
      type: 'value' as const,
      axisLine: { show: false },
      splitLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.1)' } },
      axisLabel: { color: '#8ba4b4', fontSize: 9 },
    },
    series: [
      {
        type: 'bar' as const,
        barWidth: '60%',
        itemStyle: { borderRadius: [3, 3, 0, 0] },
        data: scoreDistribution.map((d) => ({
          value: d.count,
          itemStyle: { color: d.color },
        })),
        label: { show: true, position: 'top' as const, color: '#e8f4f8', fontSize: 9 },
      },
    ],
  };

  // 周完成率趋势折线图
  const weeklyTrendOption = {
    tooltip: { trigger: 'axis' as const },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
    xAxis: {
      type: 'category' as const,
      data: weeklyCompletionRate.map((d) => d.week),
      boundaryGap: false,
      axisLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.3)' } },
      axisLabel: { color: '#8ba4b4', fontSize: 9 },
    },
    yAxis: {
      type: 'value' as const,
      min: 80,
      max: 100,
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
          color: '#00c8ff',
          width: 2,
          shadowColor: 'rgba(0, 200, 255, 0.5)',
          shadowBlur: 8,
        },
        areaStyle: {
          color: {
            type: 'linear' as const,
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(0, 200, 255, 0.3)' },
              { offset: 1, color: 'rgba(0, 200, 255, 0.02)' },
            ],
          },
        },
        data: weeklyCompletionRate.map((d) => d.rate),
      },
    ],
  };

  // 教师指导雷达图
  const guidanceRadarOption = {
    tooltip: {},
    radar: {
      indicator: [
        { name: '指导次数', max: 60 },
        { name: '干预率', max: 20 },
        { name: '解决率', max: 100 },
        { name: '人均指导', max: 50 },
      ],
      shape: 'polygon' as const,
      splitNumber: 4,
      axisName: { color: '#8ba4b4', fontSize: 9 },
      splitLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.15)' } },
      splitArea: { areaStyle: { color: ['rgba(0, 200, 255, 0.03)', 'transparent'] } },
      axisLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.25)' } },
    },
    series: [
      {
        type: 'radar' as const,
        data: [
          {
            value: [48, 12.5, 96.8, 42],
            name: '教师指导',
            areaStyle: { color: 'rgba(0, 200, 255, 0.25)' },
            lineStyle: { color: '#00c8ff', width: 2 },
            itemStyle: { color: '#00c8ff' },
          },
        ],
      },
    ],
  };

  // 学生参与度仪表盘
  const participationOption = {
    tooltip: { formatter: '{a} <br/>{b} : {c}%' },
    series: [
      {
        type: 'gauge' as const,
        center: ['50%', '60%'],
        radius: '80%',
        startAngle: 200,
        endAngle: -20,
        min: 0,
        max: 100,
        splitNumber: 5,
        itemStyle: {
          color: '#00ff88',
        },
        progress: {
          show: true,
          width: 12,
        },
        pointer: { show: false },
        axisLine: {
          lineStyle: { width: 12, color: [[1, 'rgba(0, 200, 255, 0.15)']] },
        },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        anchor: { show: false },
        title: { offsetCenter: [0, '20%'], fontSize: 10, color: '#8ba4b4' },
        detail: {
          valueAnimation: true,
          offsetCenter: [0, '-10%'],
          fontSize: 18,
          fontWeight: 'bold',
          formatter: '{value}%',
          color: '#00ff88',
        },
        data: [{ value: 92, name: '参与度' }],
      },
    ],
  };

  return (
    <div className="school-panel compact">
      <Panel title="学校端实训" icon="🏫" delay={100}>
        <div className="stats-grid-2x2">
          <StatCard
            title="实训学生"
            value={schoolData.totalStudents}
            suffix="人"
            icon="👨‍🎓"
            gradient="linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 136, 0.05) 100%)"
            delay={200}
          />
          <StatCard
            title="实训小组"
            value={schoolData.activeGroups}
            suffix="组"
            icon="👥"
            gradient="linear-gradient(135deg, rgba(0, 200, 255, 0.2) 0%, rgba(0, 200, 255, 0.05) 100%)"
            delay={250}
          />
          <StatCard
            title="累计装订"
            value={schoolData.completedBinding}
            suffix="份"
            icon="📚"
            gradient="linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(168, 85, 247, 0.05) 100%)"
            delay={300}
          />
          <StatCard
            title="今日装订"
            value={schoolData.todayBinding}
            suffix="份"
            icon="✨"
            trend={{ value: 8.3, isUp: true }}
            gradient="linear-gradient(135deg, rgba(255, 149, 0, 0.2) 0%, rgba(255, 149, 0, 0.05) 100%)"
            delay={350}
          />
        </div>
      </Panel>

      <div className="charts-row-2col">
        <Panel title="实训进度" icon="📊" delay={200} className="chart-panel">
          <BaseChart option={progressOption} height="150px" />
        </Panel>
        
        <Panel title="学生得分分布" icon="🎯" delay={250} className="chart-panel">
          <BaseChart option={scoreDistOption} height="150px" />
        </Panel>
      </div>

      <div className="charts-row-2col">
        <Panel title="周完成率趋势" icon="📈" delay={300} className="chart-panel">
          <BaseChart option={weeklyTrendOption} height="140px" />
        </Panel>
        
        <Panel title="学生参与度" icon="📈" delay={350} className="chart-panel">
          <BaseChart option={participationOption} height="140px" />
        </Panel>
      </div>

      <div className="charts-row-2col">
        <Panel title="教师指导统计" icon="👨‍🏫" delay={400} className="chart-panel">
          <BaseChart option={guidanceRadarOption} height="140px" />
          <div className="guidance-stats compact">
            <div className="guidance-stat">
              <span className="guidance-value">{teacherGuidance.totalGuides}</span>
              <span className="guidance-label">总次数</span>
            </div>
            <div className="guidance-stat">
              <span className="guidance-value">{teacherGuidance.avgPerTeacher}</span>
              <span className="guidance-label">人均</span>
            </div>
            <div className="guidance-stat">
              <span className="guidance-value">{teacherGuidance.interventionRate}%</span>
              <span className="guidance-label">干预率</span>
            </div>
          </div>
        </Panel>
        
        <Panel title="核心质量指标" icon="🎯" delay={450} className="chart-panel">
          <div className="quality-indicators compact">
            <div className="quality-item">
              <div className="quality-circle small">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" className="quality-bg" />
                  <circle 
                    cx="50" cy="50" r="42" 
                    className="quality-progress"
                    strokeDasharray={`${schoolData.averageAccuracy * 2.64} 264`}
                  />
                </svg>
                <span className="quality-value">{schoolData.averageAccuracy}%</span>
              </div>
              <span className="quality-label">正确率</span>
            </div>
            <div className="quality-item">
              <div className="quality-circle small">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" className="quality-bg" />
                  <circle 
                    cx="50" cy="50" r="42" 
                    className="quality-progress green"
                    strokeDasharray={`${schoolData.averageScore * 2.64} 264`}
                  />
                </svg>
                <span className="quality-value">{schoolData.averageScore}</span>
              </div>
              <span className="quality-label">综合得分</span>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
};

export default SchoolPanel;
