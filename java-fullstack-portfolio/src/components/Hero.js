import React from 'react';
import { ArrowDown, Code2, Database, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const scrollToNext = () => {
    const element = document.getElementById('about');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-orange-400 to-orange-600 p-1">
              <img 
                src="/resources/images/photo.png" 
                alt="Kalyan Kumar Reddy" 
                className="w-full h-full rounded-full object-cover"
                onError={(e) => {
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 128 128'%3E%3Ccircle cx='64' cy='64' r='64' fill='%23f3f4f6'/%3E%3Ctext x='64' y='64' text-anchor='middle' dy='.3em' font-family='Arial' font-size='40' fill='%236b7280'%3E👨‍💻%3C/text%3E%3C/svg%3E";
                }}
              />
            </div>
          </motion.div>

          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <h2 className="text-lg font-medium text-gray-600">Hello, I'm</h2>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-gray-900 mb-4"
          >
            <span className="java-gradient">Kalyan Kumar Reddy</span>
            <br />
            <span className="text-gray-900">Kavalakuntla</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto"
          >
            Senior Java Full Stack Developer | 5+ Years | Microservices & SaaS Expert
          </motion.p>

          {/* Skills Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center space-x-8 mb-12"
          >
            <div className="flex flex-col items-center">
              <div className="p-3 bg-orange-100 rounded-full mb-2">
                <Code2 className="w-8 h-8 text-orange-600" />
              </div>
              <span className="text-sm text-gray-600">Frontend</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-3 bg-blue-100 rounded-full mb-2">
                <Database className="w-8 h-8 text-blue-600" />
              </div>
              <span className="text-sm text-gray-600">Backend</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-3 bg-green-100 rounded-full mb-2">
                <Globe className="w-8 h-8 text-green-600" />
              </div>
              <span className="text-sm text-gray-600">Full Stack</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-orange-600 text-white font-medium rounded-lg hover:bg-orange-700 transition-colors shadow-lg hover:shadow-xl"
            >
              View My Work
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 border-2 border-orange-600 text-orange-600 font-medium rounded-lg hover:bg-orange-50 transition-colors"
            >
              Get In Touch
            </button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex justify-center"
          >
            <button
              onClick={scrollToNext}
              className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
            >
              <ArrowDown className="w-6 h-6 text-gray-600 animate-bounce" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
