import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Shield, AlertTriangle, CheckCircle, Download } from 'lucide-react';
import { mockSiemLogs } from '../../../data/mockData';

export function RecentActivity() {
  const getActivityIcon = (event: string) => {
    if (event.includes('Login')) return CheckCircle;
    if (event.includes('Malware')) return AlertTriangle;
    if (event.includes('Scan')) return Shield;
    return Activity;
  };

  const getActivityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-red-400 bg-red-500/10';
      case 'high':
        return 'text-orange-400 bg-orange-500/10';
      case 'warning':
        return 'text-yellow-400 bg-yellow-500/10';
      default:
        return 'text-green-400 bg-green-500/10';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 rounded-xl p-6 border border-gray-700"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Recent Activity</h2>
        <button className="flex items-center text-cyan-500 hover:text-cyan-400 text-sm">
          <Download className="w-4 h-4 mr-1" />
          Export Report
        </button>
      </div>

      <div className="space-y-3">
        {mockSiemLogs.slice(0, 10).map((log, index) => {
          const Icon = getActivityIcon(log.event);
          const colorClass = getActivityColor(log.severity);

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center space-x-3 p-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors"
            >
              <div className={`w-8 h-8 rounded-full ${colorClass} flex items-center justify-center`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-white font-medium">{log.event}</p>
                  <span className="text-gray-400 text-sm">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-gray-400 text-sm">
                  {log.source} • {log.user}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}