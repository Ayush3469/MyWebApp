import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../../contexts/AuthContext';
import { DashboardStats } from '../DashboardStats';
import { SecurityAlerts } from './SecurityAlerts';
import { ServiceStatus } from './ServiceStatus';
import { RecentActivity } from './RecentActivity';

export function ClientDashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white">
            Welcome back, {user?.name}
          </h1>
          <p className="text-gray-400 mt-2">
            Here's your security overview for {user?.company || 'your organization'}
          </p>
        </motion.div>

        <DashboardStats />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
          <div className="xl:col-span-2">
            <SecurityAlerts />
          </div>
          <div>
            <ServiceStatus />
          </div>
        </div>

        <RecentActivity />
      </div>
    </div>
  );
}