import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Multi-tenant SaaS Platform',
      description: 'Enterprise-grade multi-tenant SaaS platform using Java 11 and Spring Boot. Implemented tenant-based realm architecture using Keycloak for authentication and identity brokering with Casbin for fine-grained RBAC.',
      image: '/api/placeholder/400/250',
      technologies: ['Java 11', 'Spring Boot', 'Keycloak', 'Casbin', 'Microservices', 'Docker'],
      category: 'fullstack',
      github: 'https://github.com/kkkr1997',
      featured: true
    },
    {
      id: 2,
      title: 'QTC (Quote-to-Cash) System',
      description: 'Comprehensive QTC system supporting order processing, pricing workflows, and ERP/SAP integrations. Developed microservices for transaction management and event-driven processing using Kafka.',
      image: '/api/placeholder/400/250',
      technologies: ['Java', 'Spring Boot', 'Kafka', 'MySQL', 'ERP Integration', 'Spring Batch'],
      category: 'fullstack',
      github: 'https://github.com/kkkr1997',
      featured: true
    },
    {
      id: 3,
      title: 'Transportation TVM System',
      description: 'Ticket Vending Machine (TVM) system for transportation domain supporting fare calculation, ticket issuance, and payment processing with high-volume transaction handling.',
      image: '/api/placeholder/400/250',
      technologies: ['Java', 'Spring Boot', 'Payment Gateway', 'MySQL', 'Spring Batch', 'Kafka'],
      category: 'fullstack',
      github: 'https://github.com/kkkr1997',
      featured: false
    },
    {
      id: 4,
      title: 'Microservices API Gateway',
      description: 'High-performance API Gateway with centralized logging, distributed tracing, and secure authentication. Designed for scalable microservices architecture with dynamic policy management.',
      image: '/api/placeholder/400/250',
      technologies: ['Spring Cloud Gateway', 'Keycloak', 'JWT', 'Docker', 'AWS', 'Redis'],
      category: 'backend',
      github: 'https://github.com/kkkr1997',
      featured: true
    },
    {
      id: 5,
      title: 'Event-driven Transaction System',
      description: 'Real-time transaction processing system using Apache Kafka for event-driven architecture. Implemented batch jobs for transaction reconciliation and end-of-day settlement processes.',
      image: '/api/placeholder/400/250',
      technologies: ['Java', 'Spring Boot', 'Kafka', 'Spring Batch', 'Oracle', 'Docker'],
      category: 'backend',
      github: 'https://github.com/kkkr1997',
      featured: false
    },
    {
      id: 6,
      title: 'React Admin Dashboard',
      description: 'Modern React-based admin dashboard for SaaS platform management with real-time analytics, user management, and system monitoring capabilities.',
      image: '/api/placeholder/400/250',
      technologies: ['React JS', 'HTML5', 'CSS3', 'JavaScript', 'REST API', 'Tailwind'],
      category: 'frontend',
      github: 'https://github.com/kkkr1997',
      featured: false
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'backend', label: 'Backend' },
    { id: 'frontend', label: 'Frontend' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-white">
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
            Featured <span className="java-gradient">Projects</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore my latest work and see how I've helped businesses achieve their goals
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeFilter === filter.id
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
            >
              {/* Project Image */}
              <div className="relative h-48 bg-gradient-to-br from-orange-100 to-blue-100">
                {project.featured && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-orange-600 text-white text-xs font-semibold rounded-full">
                      Featured
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🚀</div>
                    <p className="text-gray-600 text-sm">Project Preview</p>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Project Links */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-gray-600 hover:text-orange-600 transition-colors"
                    >
                      <Github size={18} />
                      <span className="text-sm">Code</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="px-8 py-3 border-2 border-orange-600 text-orange-600 font-medium rounded-lg hover:bg-orange-50 transition-colors">
            View All Projects
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
