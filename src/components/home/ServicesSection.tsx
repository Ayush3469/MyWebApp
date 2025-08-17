import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Search, Mail, Database, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ServicesSection() {
  const services = [
    {
      icon: Shield,
      title: 'Threat Detection',
      description: 'Advanced SIEM monitoring with AI-powered threat identification and real-time alerts.',
      features: ['24/7 Monitoring', 'AI Detection', 'Real-time Alerts'],
      color: 'from-red-500 to-orange-500',
    },
    {
      icon: Search,
      title: 'Vulnerability Scanning',
      description: 'Comprehensive security assessments using OpenVAS and Nessus integration.',
      features: ['Automated Scans', 'Detailed Reports', 'Priority Rankings'],
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Mail,
      title: 'Phishing Simulation',
      description: 'Test and train your team with realistic phishing campaigns and education.',
      features: ['Campaign Management', 'Training Programs', 'Progress Tracking'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Database,
      title: 'Encrypted Backup',
      description: 'Secure cloud backup solutions with enterprise-grade encryption.',
      features: ['Auto Backup', 'End-to-End Encryption', 'Disaster Recovery'],
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: Users,
      title: 'vCISO Advisory',
      description: 'Virtual Chief Information Security Officer consulting and strategic guidance.',
      features: ['Expert Consultation', 'Strategic Planning', 'Compliance Guidance'],
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Comprehensive Security Services
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Everything you need to protect your business from cyber threats, 
            all integrated into one powerful platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative group"
            >
              <div className="bg-gray-800 rounded-xl p-6 h-full border border-gray-700 group-hover:border-cyan-500/50 transition-all duration-300">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${service.color} flex items-center justify-center mb-4`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-300 mb-4">{service.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-400">
                      <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link
                  to="/services"
                  className="inline-flex items-center text-cyan-500 hover:text-cyan-400 font-medium group"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            to="/services"
            className="inline-flex items-center bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold px-8 py-4 rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
          >
            Explore All Services
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}