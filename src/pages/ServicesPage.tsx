import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Search, Mail, Database, Users, Play, Download, Settings } from 'lucide-react';
import { Button } from '../components/common/Button';
import { mockVulnerabilityScans, mockSiemLogs } from '../data/mockData';

export function ServicesPage() {
  const [activeService, setActiveService] = useState('threat-detection');

  const services = [
    {
      id: 'threat-detection',
      name: 'Threat Detection',
      icon: Shield,
      description: 'Advanced SIEM monitoring with AI-powered threat identification',
    },
    {
      id: 'vulnerability-scanning',
      name: 'Vulnerability Scanning',
      icon: Search,
      description: 'Comprehensive security assessments and vulnerability management',
    },
    {
      id: 'phishing-simulation',
      name: 'Phishing Simulation',
      icon: Mail,
      description: 'Test and train your team with realistic phishing campaigns',
    },
    {
      id: 'encrypted-backup',
      name: 'Encrypted Backup',
      icon: Database,
      description: 'Secure cloud backup with enterprise-grade encryption',
    },
    {
      id: 'vciso-advisory',
      name: 'vCISO Advisory',
      icon: Users,
      description: 'Virtual CISO consulting and strategic security guidance',
    },
  ];

  const renderServiceContent = () => {
    switch (activeService) {
      case 'threat-detection':
        return <ThreatDetectionPanel />;
      case 'vulnerability-scanning':
        return <VulnerabilityPanel />;
      case 'phishing-simulation':
        return <PhishingPanel />;
      case 'encrypted-backup':
        return <BackupPanel />;
      case 'vciso-advisory':
        return <VCisoPanel />;
      default:
        return <ThreatDetectionPanel />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-4">Security Services</h1>
          <p className="text-xl text-gray-300">
            Comprehensive cybersecurity tools and services for your business
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Service Navigation */}
          <div className="lg:w-1/4">
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h2 className="text-lg font-semibold text-white mb-4">Services</h2>
              <nav className="space-y-2">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setActiveService(service.id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all ${
                      activeService === service.id
                        ? 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/30'
                        : 'text-gray-300 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    <service.icon className="w-5 h-5" />
                    <span className="font-medium">{service.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Service Content */}
          <div className="lg:w-3/4">
            <motion.div
              key={activeService}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderServiceContent()}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ThreatDetectionPanel() {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Threat Detection & SIEM</h2>
          <p className="text-gray-300">Real-time security monitoring and threat analysis</p>
        </div>
        <Button variant="primary">
          <Settings className="w-4 h-4 mr-2" />
          Configure
        </Button>
      </div>

      {/* SIEM Logs */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-4">Live Security Events</h3>
        <div className="bg-gray-900 rounded-lg p-4 max-h-64 overflow-y-auto">
          {mockSiemLogs.map((log, index) => (
            <div
              key={index}
              className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0"
            >
              <div className="flex-1">
                <span className="text-white font-mono text-sm">{log.timestamp}</span>
                <span className="text-gray-300 ml-4">{log.event}</span>
                <span className="text-cyan-500 ml-2">({log.source})</span>
              </div>
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${
                  log.severity === 'critical'
                    ? 'bg-red-500/20 text-red-400'
                    : log.severity === 'high'
                    ? 'bg-orange-500/20 text-orange-400'
                    : log.severity === 'warning'
                    ? 'bg-yellow-500/20 text-yellow-400'
                    : 'bg-green-500/20 text-green-400'
                }`}
              >
                {log.severity}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-700/50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-cyan-500">24/7</div>
          <div className="text-gray-300">Monitoring</div>
        </div>
        <div className="bg-gray-700/50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-green-500">98.9%</div>
          <div className="text-gray-300">Detection Rate</div>
        </div>
        <div className="bg-gray-700/50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-yellow-500">&lt;60s</div>
          <div className="text-gray-300">Response Time</div>
        </div>
      </div>
    </div>
  );
}

function VulnerabilityPanel() {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Vulnerability Scanning</h2>
          <p className="text-gray-300">Automated security assessments and vulnerability management</p>
        </div>
        <Button variant="primary">
          <Play className="w-4 h-4 mr-2" />
          Start Scan
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Recent Scans</h3>
          <div className="space-y-3">
            {mockVulnerabilityScans.map((scan) => (
              <div
                key={scan.id}
                className="bg-gray-700/50 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium">{scan.targetUrl}</span>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      scan.status === 'completed'
                        ? 'bg-green-500/20 text-green-400'
                        : scan.status === 'running'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    {scan.status}
                  </span>
                </div>
                {scan.status === 'completed' && (
                  <div className="flex space-x-4 text-sm">
                    <span className="text-red-400">Critical: {scan.criticalCount}</span>
                    <span className="text-orange-400">High: {scan.highCount}</span>
                    <span className="text-yellow-400">Medium: {scan.mediumCount}</span>
                    <span className="text-green-400">Low: {scan.lowCount}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Scan Configuration</h3>
          <div className="bg-gray-700/50 rounded-lg p-4">
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Target URL
                </label>
                <input
                  type="url"
                  className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  placeholder="https://example.com"
                />
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Scan Type
                </label>
                <select className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500">
                  <option>Quick Scan</option>
                  <option>Full Scan</option>
                  <option>Custom Scan</option>
                </select>
              </div>
              <Button className="w-full">
                Schedule Scan
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhishingPanel() {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Phishing Simulation</h2>
          <p className="text-gray-300">Test and educate your team against phishing attacks</p>
        </div>
        <Button variant="primary">
          <Play className="w-4 h-4 mr-2" />
          Launch Campaign
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Campaign Templates</h3>
          <div className="space-y-3">
            {[
              { name: 'Banking Phish', difficulty: 'Medium', success: '23%' },
              { name: 'Tech Support Scam', difficulty: 'Hard', success: '12%' },
              { name: 'Social Media Alert', difficulty: 'Easy', success: '45%' },
            ].map((template, index) => (
              <div
                key={index}
                className="bg-gray-700/50 rounded-lg p-4 hover:bg-gray-700 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium">{template.name}</span>
                  <span className="text-cyan-500 text-sm">{template.success} avg click rate</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      template.difficulty === 'Easy'
                        ? 'bg-green-500/20 text-green-400'
                        : template.difficulty === 'Medium'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    {template.difficulty}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Recent Campaigns</h3>
          <div className="space-y-3">
            {[
              { name: 'Q1 Security Training', sent: 150, clicked: 23, reported: 12 },
              { name: 'Holiday Phish Test', sent: 200, clicked: 45, reported: 8 },
            ].map((campaign, index) => (
              <div key={index} className="bg-gray-700/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium">{campaign.name}</span>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-cyan-500 font-bold">{campaign.sent}</div>
                    <div className="text-gray-400">Sent</div>
                  </div>
                  <div className="text-center">
                    <div className="text-red-500 font-bold">{campaign.clicked}</div>
                    <div className="text-gray-400">Clicked</div>
                  </div>
                  <div className="text-center">
                    <div className="text-green-500 font-bold">{campaign.reported}</div>
                    <div className="text-gray-400">Reported</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BackupPanel() {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Encrypted Backup</h2>
          <p className="text-gray-300">Secure cloud backup with enterprise-grade encryption</p>
        </div>
        <Button variant="primary">
          <Settings className="w-4 h-4 mr-2" />
          Configure
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Backup Status</h3>
          <div className="bg-gray-700/50 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-medium">Last Backup</span>
              <span className="text-green-400">Completed</span>
            </div>
            <p className="text-gray-400 text-sm">January 15, 2024 at 2:30 AM</p>
            <div className="mt-3">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Progress</span>
                <span className="text-gray-400">100%</span>
              </div>
              <div className="w-full bg-gray-600 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full w-full"></div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">Total Data</span>
              <span className="text-white">2.4 TB</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">Encrypted</span>
              <span className="text-green-400">AES-256</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">Retention</span>
              <span className="text-white">90 days</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">Next Backup</span>
              <span className="text-cyan-500">Tonight at 2:00 AM</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Backup History</h3>
          <div className="space-y-2">
            {[
              { date: '2024-01-15', size: '2.4 TB', status: 'Success' },
              { date: '2024-01-14', size: '2.3 TB', status: 'Success' },
              { date: '2024-01-13', size: '2.3 TB', status: 'Success' },
              { date: '2024-01-12', size: '2.2 TB', status: 'Failed' },
              { date: '2024-01-11', size: '2.2 TB', status: 'Success' },
            ].map((backup, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg"
              >
                <div>
                  <div className="text-white font-medium">{backup.date}</div>
                  <div className="text-gray-400 text-sm">{backup.size}</div>
                </div>
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    backup.status === 'Success'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {backup.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function VCisoPanel() {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">vCISO Advisory</h2>
          <p className="text-gray-300">Virtual CISO consulting and strategic guidance</p>
        </div>
        <Button variant="primary">
          Schedule Consultation
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Your vCISO</h3>
          <div className="bg-gray-700/50 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-black" />
              </div>
              <div>
                <h4 className="text-white font-bold">Sarah Johnson, CISSP</h4>
                <p className="text-gray-300 text-sm">Senior Security Consultant</p>
                <p className="text-cyan-500 text-sm">15+ years experience</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">Next Meeting</span>
              <span className="text-cyan-500">Jan 20, 2024 - 2:00 PM</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">Meeting Type</span>
              <span className="text-white">Monthly Security Review</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">Duration</span>
              <span className="text-white">60 minutes</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Recent Activities</h3>
          <div className="space-y-3">
            {[
              { title: 'Security Policy Review', date: 'Jan 10, 2024', status: 'Completed' },
              { title: 'Compliance Assessment', date: 'Jan 5, 2024', status: 'In Progress' },
              { title: 'Risk Assessment Report', date: 'Dec 28, 2023', status: 'Completed' },
            ].map((activity, index) => (
              <div key={index} className="bg-gray-700/30 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">{activity.title}</div>
                    <div className="text-gray-400 text-sm">{activity.date}</div>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      activity.status === 'Completed'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {activity.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}