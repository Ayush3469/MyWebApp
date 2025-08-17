import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Twitter, Linkedin, Github } from 'lucide-react';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Logo size={32} />
              <span className="text-xl font-bold text-white">Securestack Solution</span>
            </div>
            <p className="text-gray-400 text-sm">
              Enterprise-grade cybersecurity solutions designed for SMBs and startups. 
              Protect your business with our comprehensive security platform.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-cyan-500">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-500">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-500">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-gray-400 hover:text-cyan-500 text-sm">Threat Detection</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-cyan-500 text-sm">Vulnerability Scanning</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-cyan-500 text-sm">Phishing Simulation</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-cyan-500 text-sm">Encrypted Backup</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-cyan-500 text-sm">vCISO Advisory</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/team" className="text-gray-400 hover:text-cyan-500 text-sm">About Us</Link></li>
              <li><Link to="/team" className="text-gray-400 hover:text-cyan-500 text-sm">Our Team</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-cyan-500 text-sm">Contact</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-cyan-500 text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyan-500 text-sm">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4" />
                <span>support@securestack.com</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Securestack Solution. All rights reserved. Built with enterprise-grade security.
          </p>
        </div>
      </div>
    </footer>
  );
}