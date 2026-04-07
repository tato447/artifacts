import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import EnterprisePanel from './components/EnterprisePanel';
import SchoolPanel from './components/SchoolPanel';
import ResultPanel from './components/ResultPanel';
import { getCurrentTime, companyData, schoolData, employmentData } from './data/mockData';
import './App.css';

const App: React.FC = () => {
  const [timeInfo, setTimeInfo] = useState(getCurrentTime());

  // 更新时间
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeInfo(getCurrentTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 全屏切换
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="dashboard">
      {/* 背景效果 */}
      <div className="particle-bg" />
      <div className="grid-overlay" />
      
      {/* 顶部标题栏 */}
      <motion.header 
        className="header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="header-left">
          <div className="decoration-line" />
          <div className="logo">
            <span className="logo-icon">📊</span>
            <span className="logo-text">会计工厂可视化驾驶舱</span>
          </div>
        </div>
        
        {/* 核心指标展示 */}
        <div className="header-center">
          <div className="header-stat">
            <span className="stat-value">{companyData.totalCompanies}</span>
            <span className="stat-label">代理公司</span>
          </div>
          <div className="stat-divider" />
          <div className="header-stat">
            <span className="stat-value">{schoolData.totalStudents}</span>
            <span className="stat-label">实训学生</span>
          </div>
          <div className="stat-divider" />
          <div className="header-stat">
            <span className="stat-value">{employmentData.employmentRate}%</span>
            <span className="stat-label">就业率</span>
          </div>
        </div>
        
        <div className="header-right">
          <div className="time-display">
            <span className="time-week">{timeInfo.week}</span>
            <span className="time-date">{timeInfo.date}</span>
            <span className="time-clock">{timeInfo.time}</span>
          </div>
          <button className="fullscreen-btn" onClick={toggleFullscreen} title="全屏">
            ⛶
          </button>
        </div>
      </motion.header>

      {/* 主内容区 - 三栏布局 */}
      <main className="main-content">
        <motion.div
          className="content-layout"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* 左栏 - 企业端 */}
          <div className="column column-left">
            <EnterprisePanel />
          </div>
          
          {/* 中栏 - 学校端 */}
          <div className="column column-center">
            <SchoolPanel />
          </div>
          
          {/* 右栏 - 成效端 */}
          <div className="column column-right">
            <ResultPanel />
          </div>
        </motion.div>
      </main>

      {/* 底部信息栏 */}
      <footer className="footer">
        <div className="footer-left">
          <span className="footer-item pulse-dot">●</span>
          <span className="footer-item">数据实时同步</span>
          <span className="footer-divider">|</span>
          <span className="footer-item">🔒 数据加密传输</span>
          <span className="footer-divider">|</span>
          <span className="footer-item">⚡ 响应时间 &lt; 100ms</span>
        </div>
        <div className="footer-center">
          <span>会计工厂管理系统 v1.0</span>
        </div>
        <div className="footer-right">
          <span>© 2024 智慧财务教育平台</span>
        </div>
      </footer>

      {/* 装饰性粒子 */}
      <div className="floating-particles">
        {Array.from({ length: 15 }).map((_, i) => (
          <div 
            key={i} 
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 12}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
