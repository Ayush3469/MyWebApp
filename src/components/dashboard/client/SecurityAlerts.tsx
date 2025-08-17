import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Shield, CheckCircle, Clock } from 'lucide-react';
import { mockAlerts } from '../../../data/mockData';

export function SecurityAlerts() {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return AlertTriangle;
      case 'high':
        return AlertTriangle;
      case 'medium':
        return Shield;
      default:
        return CheckCircle;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'text-red-400 bg-red-500/10 border-red-500/30';
      case 'high':
        return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
      case 'medium':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      default:
        return 'text-green-400 bg-green-500/10 border-green-500/30';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 rounded-xl p-6 border border-gray-700"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Security Alerts</h2>
        <span className="text-gray-400 text-sm">Last 24 hours</span>
      </div>

      <div className="space-y-4">
        {mockAlerts.map((alert, index) => {
          const Icon = getAlertIcon(alert.type);
          const colorClass = getAlertColor(alert.type);

          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border ${colorClass}`}
            >
              <div className="flex items-start space-x-3">
                <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-white">{alert.title}</h3>
                    <span className="text-xs uppercase tracking-wide font-semibold">
                      {alert.type}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm mt-1">{alert.description}</p>
                  <div className="flex items-center mt-2 space-x-4">
                    <div className="flex items-center text-gray-400 text-xs">
                      <Clock className="w-3 h-3 mr-1" />
                      {new Date(alert.timestamp).toLocaleString()}
                    </div>
                    {!alert.resolved && (
                      <button className="text-cyan-500 hover:text-cyan-400 text-xs font-medium">
                        Mark as Resolved
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}