import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Globe, Clock, Award, Lock } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      description: 'Military-level encryption and security protocols trusted by Fortune 500 companies.',
    },
    {
      icon: Zap,
      title: 'Lightning Fast Response',
      description: 'AI-powered threat detection responds to incidents in under 60 seconds.',
    },
    {
      icon: Globe,
      title: 'Global Threat Intelligence',
      description: 'Real-time threat data from our global network of security researchers.',
    },
    {
      icon: Clock,
      title: '24/7 Monitoring',
      description: 'Round-the-clock security operations center monitoring your infrastructure.',
    },
    {
      icon: Award,
      title: 'Compliance Ready',
      description: 'GDPR, HIPAA, SOX, and PCI DSS compliance built into every solution.',
    },
    {
      icon: Lock,
      title: 'Zero Trust Architecture',
      description: 'Never trust, always verify. Complete zero-trust security implementation.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose CyberSecure?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We provide enterprise-level cybersecurity solutions designed specifically 
            for small and medium businesses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg group-hover:shadow-cyan-500/25 transition-all duration-300"
              >
                <feature.icon className="w-8 h-8 text-black" />
              </motion.div>
              
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}