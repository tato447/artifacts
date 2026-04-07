import React from 'react';
import Panel from './Panel';
import BaseChart from './BaseChart';
import StatCard from './StatCard';
import {
  companyData,
  monthlyNewCustomers,
  industryDistribution,
  processingProgress,
  companyBindingTasks,
  taskDistribution,
} from '../data/mockData';
import './EnterprisePanel.css';

const EnterprisePanel: React.FC = () => {
  // 客户行业分布饼图配置
  const industryPieOption = {
    tooltip: {
      trigger: 'item' as const,
      formatter: '{b}: {c}%',
    },
    legend: {
      orient: 'vertical' as const,
      right: '2%',
      top: 'center',
      textStyle: { color: '#8ba4b4', fontSize: 10 },
      itemWidth: 10,
      itemHeight: 10,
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
          label: { show: true, fontSize: 12, fontWeight: 'bold' as const, color: '#e8f4f8' },
          itemStyle: { shadowBlur: 15, shadowColor: 'rgba(0, 200, 255, 0.5)' },
        },
        data: industryDistribution.map((item) => ({
          value: item.value,
          name: item.name,
          itemStyle: { color: item.color },
        })),
      },
    ],
  };

  // 账务处理进度环形图配置
  const progressRingOption = {
    tooltip: {
      trigger: 'item' as const,
      formatter: '{b}: {c}%',
    },
    series: [
      {
        type: 'pie' as const,
        radius: ['55%', '80%'],
        center: ['50%', '50%'],
        startAngle: 90,
        itemStyle: {
          borderRadius: 6,
          borderColor: '#0a0e27',
          borderWidth: 3,
        },
        label: { show: false },
        data: [
          { value: processingProgress.completed, name: '已完成', itemStyle: { color: '#00ff88' } },
          { value: processingProgress.inProgress, name: '进行中', itemStyle: { color: '#00c8ff' } },
          { value: processingProgress.overdue, name: '已逾期', itemStyle: { color: '#ef4444' } },
        ],
      },
      {
        type: 'pie' as const,
        radius: ['28%', '32%'],
        center: ['50%', '50%'],
        label: { show: false },
        data: [{ value: 1, itemStyle: { color: 'rgba(0, 200, 255, 0.1)' } }],
      },
    ],
  };

  // 每月新增客户柱状图
  const monthlyTrendOption = {
    tooltip: {
      trigger: 'axis' as const,
      axisPointer: { type: 'shadow' as const },
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '8%', containLabel: true },
    xAxis: {
      type: 'category' as const,
      data: monthlyNewCustomers.map((d) => d.month),
      axisLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.3)' } },
      axisLabel: { color: '#8ba4b4', fontSize: 10 },
    },
    yAxis: {
      type: 'value' as const,
      axisLine: { show: false },
      splitLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.1)' } },
      axisLabel: { color: '#8ba4b4', fontSize: 10 },
    },
    series: [
      {
        type: 'bar' as const,
        barWidth: '50%',
        itemStyle: {
          borderRadius: [3, 3, 0, 0],
          color: {
            type: 'linear' as const,
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: '#00c8ff' },
              { offset: 1, color: 'rgba(0, 200, 255, 0.3)' },
            ],
          },
        },
        data: monthlyNewCustomers.map((d) => d.value),
      },
    ],
  };

  // 装订任务下发量条形图
  const bindingTasksOption = {
    tooltip: {
      trigger: 'axis' as const,
      axisPointer: { type: 'shadow' as const },
    },
    grid: { left: '3%', right: '8%', bottom: '3%', top: '3%', containLabel: true },
    xAxis: {
      type: 'value' as const,
      axisLine: { show: false },
      splitLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.1)' } },
      axisLabel: { color: '#8ba4b4', fontSize: 9 },
    },
    yAxis: {
      type: 'category' as const,
      data: companyBindingTasks.map((d) => d.name).reverse(),
      axisLine: { lineStyle: { color: 'rgba(0, 200, 255, 0.3)' } },
      axisLabel: { color: '#8ba4b4', fontSize: 9 },
    },
    series: [
      {
        type: 'bar' as const,
        barWidth: '55%',
        itemStyle: {
          borderRadius: [0, 3, 3, 0],
          color: {
            type: 'linear' as const,
            x: 0, y: 0, x2: 1, y2: 0,
            colorStops: [
              { offset: 0, color: '#00c8ff' },
              { offset: 1, color: '#00ff88' },
            ],
          },
        },
        data: companyBindingTasks.map((d) => d.tasks).reverse(),
      },
    ],
  };

  // 新增客户趋势面积图
  const customerTrendOption = {
    tooltip: { trigger: 'axis' as const },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
    xAxis: {
      type: 'category' as const,
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
      boundaryGap: false,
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
        type: 'line' as const,
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#a855f7', width: 2 },
        areaStyle: {
          color: {
            type: 'linear' as const,
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(168, 85, 247, 0.3)' },
              { offset: 1, color: 'rgba(168, 85, 247, 0.02)' },
            ],
          },
        },
        data: [180, 220, 280, 250, 310, 326],
      },
    ],
  };

  return (
    <div className="enterprise-panel compact">
      <Panel title="企业端数据" icon="🏢" delay={100}>
        <div className="stats-grid-2x2">
          <StatCard
            title="代理记账公司"
            value={companyData.totalCompanies}
            suffix="家"
            icon="🏛️"
            gradient="linear-gradient(135deg, rgba(0, 200, 255, 0.2) 0%, rgba(0, 200, 255, 0.05) 100%)"
            delay={200}
          />
          <StatCard
            title="代理企业总数"
            value={companyData.totalCustomers}
            suffix="户"
            icon="📋"
            gradient="linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 136, 0.05) 100%)"
            delay={250}
          />
          <StatCard
            title="本月新增"
            value={companyData.newCustomersThisMonth}
            suffix="户"
            icon="📈"
            trend={{ value: 12.5, isUp: true }}
            gradient="linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(168, 85, 247, 0.05) 100%)"
            delay={300}
          />
          <StatCard
            title="待处理账务"
            value={companyData.pendingTasks}
            suffix="份"
            icon="⏳"
            gradient="linear-gradient(135deg, rgba(255, 149, 0, 0.2) 0%, rgba(255, 149, 0, 0.05) 100%)"
            delay={350}
          />
        </div>
      </Panel>

      <div className="charts-row-2col">
        <Panel title="客户行业分布" icon="📊" delay={200} className="chart-panel">
          <BaseChart option={industryPieOption} height="160px" />
        </Panel>
        
        <Panel title="账务处理进度" icon="📋" delay={250} className="chart-panel">
          <div className="progress-ring-container">
            <BaseChart option={progressRingOption} height="140px" />
            <div className="progress-center-text">
              <span className="progress-value">{processingProgress.completed}%</span>
              <span className="progress-label">完成率</span>
            </div>
          </div>
          <div className="progress-legend compact">
            <span className="legend-item"><span className="dot green" />完成</span>
            <span className="legend-item"><span className="dot blue" />进行</span>
            <span className="legend-item"><span className="dot red" />逾期</span>
          </div>
        </Panel>
      </div>

      <div className="charts-row-2col">
        <Panel title="每月新增趋势" icon="📈" delay={300} className="chart-panel">
          <BaseChart option={monthlyTrendOption} height="140px" />
        </Panel>
        
        <Panel title="装订任务 Top5" icon="📦" delay={350} className="chart-panel">
          <BaseChart option={bindingTasksOption} height="140px" />
        </Panel>
      </div>

      <div className="charts-row-2col">
        <Panel title="客户增长趋势" icon="📈" delay={400} className="chart-panel">
          <BaseChart option={customerTrendOption} height="140px" />
        </Panel>
        
        <Panel title="任务分配" icon="⚖️" delay={450} className="chart-panel">
          <div className="distribution-bar compact">
            <div className="distribution-item">
              <span className="distribution-label">学校</span>
              <div className="distribution-track">
                <div 
                  className="distribution-fill school" 
                  style={{ width: `${taskDistribution.schoolRatio}%` }}
                />
              </div>
              <span className="distribution-value">{taskDistribution.schoolRatio}%</span>
            </div>
            <div className="distribution-item">
              <span className="distribution-label">企业</span>
              <div className="distribution-track">
                <div 
                  className="distribution-fill company" 
                  style={{ width: `${taskDistribution.companyRatio}%` }}
                />
              </div>
              <span className="distribution-value">{taskDistribution.companyRatio}%</span>
            </div>
          </div>
          <div className="task-summary">
            <div className="summary-row">
              <span className="summary-label">已完成</span>
              <span className="summary-value green">{companyData.completedTasks}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">装订中</span>
              <span className="summary-value blue">{companyData.bindingTasks}</span>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
};

export default EnterprisePanel;
