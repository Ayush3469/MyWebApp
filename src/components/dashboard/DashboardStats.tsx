import React from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle, Activity } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

function StatCard({ title, value, change, changeType, icon: Icon, color }: StatCardProps) {
  const changeColors = {
    positive: 'text-green-400',
    negative: 'text-red-400',
    neutral: 'text-gray-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-white mt-1">{value}</p>
          <p className={`text-sm mt-1 ${changeColors[changeType]}`}>{change}</p>
        </div>
        <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
}

export function DashboardStats() {
  const stats = [
    {
      title: 'Security Score',
      value: '92%',
      change: '+5% from last month',
      changeType: 'positive' as const,
      icon: Shield,
      color: 'bg-green-500',
    },
    {
      title: 'Active Threats',
      value: '3',
      change: '-2 from yesterday',
      changeType: 'positive' as const,
      icon: AlertTriangle,
      color: 'bg-red-500',
    },
    {
      title: 'Resolved Issues',
      value: '47',
      change: '+12 this week',
      changeType: 'positive' as const,
      icon: CheckCircle,
      color: 'bg-blue-500',
    },
    {
      title: 'System Health',
      value: '98.9%',
      change: 'Stable',
      changeType: 'neutral' as const,
      icon: Activity,
      color: 'bg-cyan-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <StatCard {...stat} />
        </motion.div>
      ))}
    </div>
  );
}