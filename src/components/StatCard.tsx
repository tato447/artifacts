import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import './StatCard.css';

interface StatCardProps {
  title: string;
  value: number | string;
  suffix?: string;
  icon: React.ReactNode;
  trend?: { value: number; isUp: boolean };
  gradient?: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  suffix = '',
  icon,
  trend,
  gradient = 'linear-gradient(135deg, rgba(0, 200, 255, 0.2) 0%, rgba(0, 200, 255, 0.05) 100%)',
  delay = 0,
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  // 数字递增动画
  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof value === 'number') {
        const duration = 2000;
        const steps = 60;
        const increment = value / steps;
        let current = 0;
        const interval = duration / steps;
        
        const counter = setInterval(() => {
          current += increment;
          if (current >= value) {
            setDisplayValue(value);
            clearInterval(counter);
          } else {
            setDisplayValue(Math.floor(current));
          }
        }, interval);
        
        return () => clearInterval(counter);
      }
    }, delay);
    
    return () => clearTimeout(timer);
  }, [value, delay]);

  return (
    <motion.div
      ref={cardRef}
      className="stat-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: delay / 1000 }}
      style={{ background: gradient }}
    >
      <div className="stat-card-inner">
        <div className="stat-icon">{icon}</div>
        <div className="stat-content">
          <span className="stat-title">{title}</span>
          <div className="stat-value-row">
            <span className="stat-value">
              {typeof value === 'number' ? displayValue.toLocaleString() : value}
            </span>
            {suffix && <span className="stat-suffix">{suffix}</span>}
          </div>
          {trend && (
            <div className={`stat-trend ${trend.isUp ? 'up' : 'down'}`}>
              <span className="trend-icon">{trend.isUp ? '↑' : '↓'}</span>
              <span>{Math.abs(trend.value)}%</span>
            </div>
          )}
        </div>
      </div>
      <div className="stat-card-border" />
      <div className="stat-glow" />
    </motion.div>
  );
};

export default StatCard;
