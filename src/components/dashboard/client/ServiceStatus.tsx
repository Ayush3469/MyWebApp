import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Clock, Shield, Search, Mail, Database, Users } from 'lucide-react';

export function ServiceStatus() {
  const services = [
    {
      name: 'Threat Detection',
      status: 'active',
      icon: Shield,
      lastScan: '2 minutes ago',
    },
    {
      name: 'Vulnerability Scanning',
      status: 'scanning',
      icon: Search,
      lastScan: 'In progress...',
    },
    {
      name: 'Phishing Simulation',
      status: 'active',
      icon: Mail,
      lastScan: '1 hour ago',
    },
    {
      name: 'Encrypted Backup',
      status: 'active',
      icon: Database,
      lastScan: '15 minutes ago',
    },
    {
      name: 'vCISO Advisory',
      status: 'scheduled',
      icon: Users,
      lastScan: 'Next: Tomorrow',
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return CheckCircle;
      case 'scanning':
        return Clock;
      default:
        return AlertCircle;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-400';
      case 'scanning':
        return 'text-yellow-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 rounded-xl p-6 border border-gray-700"
    >
      <h2 className="text-xl font-bold text-white mb-6">Service Status</h2>

      <div className="space-y-4">
        {services.map((service, index) => {
          const StatusIcon = getStatusIcon(service.status);
          const statusColor = getStatusColor(service.status);

          return (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <service.icon className="w-5 h-5 text-cyan-500" />
                <div>
                  <p className="text-white font-medium">{service.name}</p>
                  <p className="text-gray-400 text-sm">{service.lastScan}</p>
                </div>
              </div>
              <StatusIcon className={`w-5 h-5 ${statusColor}`} />
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}