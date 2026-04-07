import React from 'react';
import { motion } from 'framer-motion';
import './Panel.css';

interface PanelProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  delay?: number;
  className?: string;
}

const Panel: React.FC<PanelProps> = ({ title, children, icon, delay = 0, className = '' }) => {
  return (
    <motion.div
      className={`panel ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: delay / 1000 }}
    >
      <div className="panel-header">
        <div className="panel-title">
          {icon && <span className="panel-icon">{icon}</span>}
          <span>{title}</span>
        </div>
        <div className="panel-corner tl" />
        <div className="panel-corner tr" />
        <div className="panel-corner bl" />
        <div className="panel-corner br" />
      </div>
      <div className="panel-content">
        {children}
      </div>
      <div className="panel-scanline" />
    </motion.div>
  );
};

export default Panel;
