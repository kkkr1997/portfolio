import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Core Technologies',
      icon: '☕',
      skills: [
        { name: 'Java 11', level: 95, color: 'bg-orange-500' },
        { name: 'Spring Boot', level: 90, color: 'bg-green-500' },
        { name: 'Spring MVC', level: 85, color: 'bg-green-600' },
        { name: 'Hibernate/JPA', level: 85, color: 'bg-blue-500' },
        { name: 'REST APIs', level: 90, color: 'bg-purple-500' },
        { name: 'Microservices', level: 90, color: 'bg-indigo-500' }
      ]
    },
    {
      title: 'Architecture & Security',
      icon: '🔐',
      skills: [
        { name: 'Microservices Architecture', level: 90, color: 'bg-cyan-500' },
        { name: 'Keycloak (OAuth2/OIDC)', level: 85, color: 'bg-red-500' },
        { name: 'Casbin RBAC', level: 80, color: 'bg-yellow-500' },
        { name: 'Multi-tenant SaaS', level: 85, color: 'bg-blue-600' },
        { name: 'Event-driven Systems', level: 80, color: 'bg-purple-600' },
        { name: 'JWT', level: 85, color: 'bg-green-600' }
      ]
    },
    {
      title: 'Cloud & Tools',
      icon: '☁️',
      skills: [
        { name: 'AWS (S3, Lambda, SNS, SQS)', level: 80, color: 'bg-orange-500' },
        { name: 'Apache Kafka', level: 85, color: 'bg-indigo-500' },
        { name: 'Terraform', level: 75, color: 'bg-blue-500' },
        { name: 'Docker', level: 80, color: 'bg-blue-600' },
        { name: 'React JS', level: 75, color: 'bg-cyan-500' },
        { name: 'Git/Bitbucket', level: 90, color: 'bg-red-600' }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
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
            Technical <span className="java-gradient">Skills</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive expertise across the full stack development spectrum
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-xl shadow-lg"
            >
              {/* Category Header */}
              <div className="flex items-center mb-6">
                <span className="text-3xl mr-3">{category.icon}</span>
                <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: skillIndex * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.2 + skillIndex * 0.05 }}
                        viewport={{ once: true }}
                        className={`h-2 rounded-full ${skill.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Additional <span className="java-gradient">Technologies</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
          'MySQL', 'Oracle', 'MongoDB', 'Spring Batch', 'Maven', 'Gradle', 'Tomcat',
          'JUnit', 'Mockito', 'IntelliJ IDEA', 'VS Code', 'Windsurf', 'HTML5', 'CSS3',
          'JavaScript', 'SQL', 'CI/CD', 'API Gateway', 'Centralized Logging', 'Distributed Tracing'
        ].map((tech, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-full text-sm font-medium hover:border-orange-300 hover:text-orange-600 transition-colors"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
