import React from 'react';

import { FiArrowUp, FiArrowDown } from 'react-icons/fi';

export default function StatCard({ title, value, icon, bg, change }) {
  const isPositive = change && change.startsWith('+');
  
  return (
    <div className={`stat-card ${bg}`}>
      <div className={`icon-wrapper ${bg}`}>
        {icon}
      </div>
      <div className="stat-content">
        <div className="stat-title">{title}</div>
        <div className="stat-value">{value}</div>
        {change && (
          <div className={`stat-change ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? <FiArrowUp /> : <FiArrowDown />}
            <span className="ml-1">{change}</span>
          </div>
        )}
      </div>
    </div>
  );
}
