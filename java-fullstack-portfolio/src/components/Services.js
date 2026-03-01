import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Globe, Cpu, Cloud, Shield } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Multi-tenant SaaS Development',
      description: 'Enterprise-grade multi-tenant SaaS platforms with tenant-based architecture, secure authentication, and scalable design patterns.',
      features: ['Multi-tenant Architecture', 'Keycloak Integration', 'Casbin RBAC', 'Identity Brokering']
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Microservices Architecture',
      description: 'Design and implement scalable microservices with API Gateway, centralized logging, distributed tracing, and event-driven systems.',
      features: ['Microservices Design', 'API Gateway', 'Kafka Messaging', 'Distributed Tracing']
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Enterprise Integration',
      description: 'Seamless ERP/SAP integrations, QTC systems, and enterprise workflow automation with robust transaction processing.',
      features: ['ERP/SAP Integration', 'QTC Systems', 'Transaction Management', 'Workflow Automation']
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: 'Secure Authentication Systems',
      description: 'Implement OAuth2/OIDC with Keycloak, JWT-based authentication, and fine-grained RBAC using Casbin for enterprise security.',
      features: ['OAuth2/OIDC', 'Keycloak Setup', 'JWT Authentication', 'Casbin RBAC']
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: 'Cloud & DevOps Solutions',
      description: 'AWS cloud deployment, Terraform infrastructure as code, Docker containerization, and CI/CD pipeline setup.',
      features: ['AWS Services', 'Terraform IaC', 'Docker Containerization', 'CI/CD Pipelines']
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Performance Optimization',
      description: 'Database query optimization, performance tuning, batch processing with Spring Batch, and system architecture review.',
      features: ['Database Optimization', 'Performance Tuning', 'Spring Batch Jobs', 'Architecture Review']
    }
  ];

  const processSteps = [
    { step: '1', title: 'Consultation', description: 'Understanding your requirements and project goals' },
    { step: '2', title: 'Planning', description: 'Creating detailed project roadmap and technical specifications' },
    { step: '3', title: 'Development', description: 'Building your solution with agile methodology' },
    { step: '4', title: 'Testing', description: 'Comprehensive testing and quality assurance' },
    { step: '5', title: 'Deployment', description: 'Smooth deployment and go-live support' },
    { step: '6', title: 'Support', description: 'Ongoing maintenance and support services' }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Freelance <span className="java-gradient">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Professional Java development services tailored to your business needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Service Icon */}
              <div className="flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6 text-orange-600">
                {service.icon}
              </div>

              {/* Service Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            My <span className="java-gradient">Development Process</span>
          </h3>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-orange-600 text-white rounded-full font-bold mb-4 mx-auto">
                  {step.step}
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{step.title}</h4>
                <p className="text-sm text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-orange-600 to-orange-700 rounded-2xl p-8 text-center text-white"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
          <p className="mb-6 max-w-2xl mx-auto">
            Let's discuss how I can help bring your ideas to life with professional Java development services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-white text-orange-600 font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              Get In Touch
            </button>
            <a
              href="/resources/KalyanKumarReddy_Resume.pdf"
              download="KalyanKumarReddy_Resume.pdf"
              className="px-8 py-3 border-2 border-white text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
            >
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
