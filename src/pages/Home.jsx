import React from 'react'
import { motion } from 'framer-motion'
import { 
  ArrowRight, 
  Users, 
  Globe, 
  Monitor, 
  Star,
  CheckCircle,
  Code,
  Database,
  Smartphone,
  TestTube
} from 'lucide-react'
import CourseCard from '../components/CourseCard'
import TestimonialCard from '../components/TestimonialCard'

const Home = () => {
  const companies = [
    'Google', 'Microsoft', 'Amazon', 'Apple', 'Meta',
    'Netflix', 'Uber', 'Airbnb', 'Spotify', 'Tesla'
  ]

  const teachingModes = [
    {
      icon: Users,
      title: 'Offline Classes',
      description: 'Interactive classroom sessions with hands-on coding practice and direct instructor guidance.',
      features: ['Small batch sizes', 'Personal attention', 'Real-time feedback', 'Group projects']
    },
    {
      icon: Globe,
      title: 'Online Classes',
      description: 'Flexible learning from anywhere with live sessions and recorded content for self-paced learning.',
      features: ['Live streaming', 'Recorded sessions', 'Online assignments', '24/7 support']
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Software Developer at Google',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      content: 'TechEdu Institute transformed my career. The hands-on approach and industry-relevant curriculum helped me land my dream job at Google.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Full Stack Developer at Microsoft',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      content: 'The instructors are amazing and the course content is up-to-date with the latest technologies. Highly recommended!',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Frontend Developer at Netflix',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      content: 'I learned everything from scratch and now I\'m working at Netflix. The practical projects really helped me understand real-world development.',
      rating: 5
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-100 via-secondary-50 to-accent-50 overflow-hidden">
        <div className="absolute inset-0 opacity-50">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233b82f6' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat'
          }}></div>
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6"
            >
              Empowering Future
              <span className="bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent block">Developers</span>
            </motion.h1>
            
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed"
            >
              Master cutting-edge technologies with hands-on projects and industry mentorship. 
              Launch your tech career with confidence.
            </motion.p>
            
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-lg flex items-center space-x-2"
              >
                <span>Explore Courses</span>
                <ArrowRight size={20} />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-lg"
              >
                Watch Demo
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={itemVariants} className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                At TechEdu Institute, we believe that everyone deserves access to quality technology education. 
                Our mission is to bridge the gap between traditional education and industry requirements by 
                providing practical, hands-on training that prepares students for real-world challenges.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Industry-relevant curriculum</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Hands-on project experience</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Expert instructor guidance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Career placement assistance</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              variants={itemVariants}
              className="relative"
            >
                <div className="bg-gradient-to-br from-primary-100 via-secondary-100 to-accent-100 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300">
                    <Code className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">500+</div>
                    <div className="text-sm text-gray-600">Students Placed</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300">
                    <Users className="h-8 w-8 text-secondary-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">50+</div>
                    <div className="text-sm text-gray-600">Expert Instructors</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300">
                    <Database className="h-8 w-8 text-accent-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">15+</div>
                    <div className="text-sm text-gray-600">Courses Available</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300">
                    <Star className="h-8 w-8 text-success-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">4.9</div>
                    <div className="text-sm text-gray-600">Average Rating</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center mb-12"
          >
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Our Students Work At
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              Join thousands of successful graduates who are now working at top tech companies worldwide.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center"
          >
            {companies.map((company, index) => (
              <motion.div
                key={company}
                variants={itemVariants}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-200"
              >
                <div className="text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">{company}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Teaching Modes Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Choose Your Learning Style
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              We offer flexible learning options to fit your schedule and learning preferences.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {teachingModes.map((mode, index) => (
              <motion.div
                key={mode.title}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="card p-8"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-xl">
                    <mode.icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">{mode.title}</h3>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {mode.description}
                </p>
                
                <ul className="space-y-3">
                  {mode.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              What Our Students Say
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              Don't just take our word for it. Here's what our successful graduates have to say about their experience.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
