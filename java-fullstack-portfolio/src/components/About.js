import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Users } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Briefcase className="w-6 h-6" />, label: 'Projects Completed', value: '50+' },
    { icon: <Users className="w-6 h-6" />, label: 'Happy Clients', value: '30+' },
    { icon: <Award className="w-6 h-6" />, label: 'Years Experience', value: '5+' },
    { icon: <GraduationCap className="w-6 h-6" />, label: 'Certifications', value: '8+' }
  ];

  const expertise = [
    {
      title: 'Backend Development',
      description: 'Expert in Java, Spring Boot, Microservices, RESTful APIs, and enterprise-level application architecture.',
      technologies: ['Java', 'Spring Boot', 'Hibernate', 'REST API', 'Microservices']
    },
    {
      title: 'Frontend Development',
      description: 'Proficient in modern JavaScript frameworks and responsive design to create engaging user interfaces.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML5']
    },
    {
      title: 'Database & Cloud',
      description: 'Skilled in database design, optimization, and cloud deployment strategies for scalable applications.',
      technologies: ['MySQL', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker']
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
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
            About <span className="java-gradient">Me</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Result-oriented Senior Java Full Stack Developer with 5+ years of experience designing and 
            developing enterprise-grade microservices and distributed systems
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Enterprise Java Expert & Microservices Architect
          </h3>
            <p className="text-gray-600 mb-4">
              I'm a Senior Java Full Stack Developer with extensive experience in designing and developing 
              enterprise-grade microservices and distributed systems. My expertise spans Java 11, Spring Boot, 
              Microservices Architecture, Kafka, AWS Cloud, and Multi-tenant SaaS platforms.
            </p>
            <p className="text-gray-600 mb-6">
              I specialize in implementing secure authentication and authorization systems using Keycloak and Casbin, 
              with proven ability to design scalable, high-performance systems following SOLID principles, 
              clean architecture, and DevOps best practices. Currently working at Covasant Technologies as 
              Senior Software Engineer, I lead the development of Multi-tenant SaaS platforms and enterprise solutions.
            </p>
            <div className="flex flex-wrap gap-3">
              {['SOLID Principles', 'Clean Architecture', 'DevOps', 'Problem Solver'].map((trait) => (
                <span
                  key={trait}
                  className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium"
                >
                  {trait}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="w-64 h-64 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 p-1">
              <img 
                src="/resources/images/photo.png" 
                alt="Kalyan Kumar Reddy" 
                className="w-full h-full rounded-full object-cover"
                onError={(e) => {
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256' viewBox='0 0 256 256'%3E%3Ccircle cx='128' cy='128' r='128' fill='%23f3f4f6'/%3E%3Ctext x='128' y='128' text-anchor='middle' dy='.3em' font-family='Arial' font-size='80' fill='%236b7280'%3E👨‍💻%3C/text%3E%3C/svg%3E";
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Expertise Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Areas of <span className="java-gradient">Expertise</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {expertise.map((area, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-gray-50 p-6 rounded-xl"
              >
                <h4 className="text-xl font-semibold text-gray-900 mb-3">{area.title}</h4>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <div className="flex flex-wrap gap-2">
                  {area.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-white text-gray-700 rounded-md text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Professional <span className="java-gradient">Stats</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-50 p-6 rounded-xl text-center"
              >
                <div className="flex justify-center mb-3 text-orange-600">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
