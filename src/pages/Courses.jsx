import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Code, 
  Database, 
  Globe, 
  Server, 
  Smartphone, 
  TestTube,
  Clock,
  Users,
  Star,
  CheckCircle,
  ArrowRight
} from 'lucide-react'

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState('all')

  const courseCategories = [
    { id: 'all', name: 'All Courses', icon: Code },
    { id: 'software-developer', name: 'Software Developer', icon: Code },
    { id: 'tester', name: 'Tester', icon: TestTube },
    { id: 'full-stack', name: 'Full Stack Web Development', icon: Globe },
    { id: 'backend', name: 'Backend Developer', icon: Server },
    { id: 'frontend', name: 'Frontend Developer', icon: Smartphone }
  ]

  const courses = {
    'software-developer': {
      title: 'Software Developer',
      description: 'Master the fundamentals of software development with hands-on projects and real-world applications. Learn programming languages, algorithms, data structures, and software engineering principles.',
      duration: '6 months',
      level: 'Beginner to Intermediate',
      students: 1200,
      rating: 4.9,
      reviews: 245,
      price: 2999,
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
      features: [
        'Learn multiple programming languages (Python, Java, JavaScript)',
        'Master data structures and algorithms',
        'Build real-world projects and applications',
        'Version control with Git and GitHub',
        'Software testing and debugging techniques',
        'Agile development methodologies',
        'Code review and best practices',
        'Portfolio development and career guidance'
      ],
      curriculum: [
        'Programming Fundamentals',
        'Object-Oriented Programming',
        'Data Structures & Algorithms',
        'Database Design & Management',
        'API Development',
        'Software Testing',
        'Project Management',
        'Career Preparation'
      ]
    },
    'tester': {
      title: 'Software Tester',
      description: 'Become a skilled software tester with comprehensive training in manual and automated testing methodologies. Learn testing tools, frameworks, and best practices used in the industry.',
      duration: '4 months',
      level: 'Beginner',
      students: 800,
      rating: 4.8,
      reviews: 156,
      price: 1999,
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop',
      features: [
        'Manual testing techniques and strategies',
        'Automated testing with Selenium and Cypress',
        'API testing with Postman and REST Assured',
        'Performance testing with JMeter',
        'Mobile app testing methodologies',
        'Test case design and execution',
        'Bug tracking and reporting',
        'Quality assurance processes'
      ],
      curriculum: [
        'Testing Fundamentals',
        'Manual Testing Techniques',
        'Test Automation',
        'API Testing',
        'Performance Testing',
        'Mobile Testing',
        'Test Management Tools',
        'Career Development'
      ]
    },
    'full-stack': {
      title: 'Full Stack Web Development',
      description: 'Master both frontend and backend development to become a complete web developer. Learn modern frameworks, databases, and deployment strategies for building scalable web applications.',
      duration: '8 months',
      level: 'Beginner to Advanced',
      students: 1500,
      rating: 4.9,
      reviews: 312,
      price: 3999,
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop',
      features: [
        'Frontend: HTML, CSS, JavaScript, React, Vue.js',
        'Backend: Node.js, Python, PHP, Java',
        'Database: MySQL, MongoDB, PostgreSQL',
        'Version control with Git and GitHub',
        'API development and integration',
        'Cloud deployment (AWS, Heroku, Vercel)',
        'DevOps and CI/CD pipelines',
        'Full-stack project development'
      ],
      curriculum: [
        'Frontend Development',
        'Backend Development',
        'Database Management',
        'API Design & Development',
        'Authentication & Security',
        'Cloud Deployment',
        'DevOps Fundamentals',
        'Capstone Project'
      ]
    },
    'backend': {
      title: 'Backend Developer',
      description: 'Specialize in server-side development with focus on APIs, databases, and server architecture. Learn to build robust, scalable backend systems for modern applications.',
      duration: '6 months',
      level: 'Intermediate to Advanced',
      students: 900,
      rating: 4.8,
      reviews: 189,
      price: 2799,
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
      features: [
        'Server-side programming (Node.js, Python, Java)',
        'RESTful API design and development',
        'Database design and optimization',
        'Authentication and authorization',
        'Microservices architecture',
        'Cloud services (AWS, Azure, GCP)',
        'Caching strategies and performance optimization',
        'Security best practices'
      ],
      curriculum: [
        'Backend Fundamentals',
        'API Development',
        'Database Design',
        'Authentication Systems',
        'Microservices',
        'Cloud Computing',
        'Security & Performance',
        'Advanced Backend Topics'
      ]
    },
    'frontend': {
      title: 'Frontend Developer',
      description: 'Master modern frontend development with cutting-edge technologies and frameworks. Learn to create responsive, interactive, and performant user interfaces.',
      duration: '5 months',
      level: 'Beginner to Intermediate',
      students: 1100,
      rating: 4.9,
      reviews: 267,
      price: 2299,
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=400&fit=crop',
      features: [
        'HTML5, CSS3, and modern JavaScript (ES6+)',
        'React.js and Vue.js frameworks',
        'Responsive design and mobile-first approach',
        'State management (Redux, Vuex)',
        'Build tools (Webpack, Vite, Parcel)',
        'Testing frameworks (Jest, Cypress)',
        'Performance optimization techniques',
        'Accessibility and SEO best practices'
      ],
      curriculum: [
        'HTML & CSS Fundamentals',
        'JavaScript & ES6+',
        'React.js Development',
        'Vue.js Development',
        'State Management',
        'Testing & Debugging',
        'Performance Optimization',
        'Deployment & DevOps'
      ]
    }
  }

  const selectedCourseData = courses[selectedCourse]

  return (
    <div className="pt-16 lg:pt-20 min-h-screen bg-gray-50">
      <div className="container-custom section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Courses
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our comprehensive range of technology courses designed to launch your career in the tech industry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Course Categories</h3>
              <nav className="space-y-2">
                {courseCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCourse(category.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                      selectedCourse === category.id
                        ? 'bg-gradient-to-r from-primary-100 to-secondary-100 text-primary-700 font-semibold border-l-4 border-primary-600'
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100'
                    }`}
                  >
                    <category.icon size={20} />
                    <span>{category.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            {selectedCourse === 'all' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(courses).map(([key, course]) => (
                  <motion.div
                    key={key}
                    whileHover={{ y: -5 }}
                    className="card p-6 cursor-pointer"
                    onClick={() => setSelectedCourse(key)}
                  >
                    <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg mb-4 flex items-center justify-center">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{course.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <Clock size={16} />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users size={16} />
                        <span>{course.students} students</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium">{course.rating}</span>
                        <span className="text-sm text-gray-500">({course.reviews})</span>
                      </div>
                      <span className="text-lg font-bold text-primary-600">${course.price}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : selectedCourseData ? (
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                {/* Course Header */}
                <div className="relative">
                  <img
                    src={selectedCourseData.image}
                    alt={selectedCourseData.title}
                    className="w-full h-64 md:h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h2 className="text-3xl md:text-4xl font-bold mb-2">{selectedCourseData.title}</h2>
                    <p className="text-lg opacity-90">{selectedCourseData.description}</p>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  {/* Course Info */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center p-4 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-lg border border-primary-100">
                    <Clock className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{selectedCourseData.duration}</div>
                    <div className="text-sm text-gray-600">Duration</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-secondary-50 to-accent-50 rounded-lg border border-secondary-100">
                    <Users className="h-8 w-8 text-secondary-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{selectedCourseData.students}</div>
                    <div className="text-sm text-gray-600">Students</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-accent-50 to-success-50 rounded-lg border border-accent-100">
                    <Star className="h-8 w-8 text-accent-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{selectedCourseData.rating}</div>
                    <div className="text-sm text-gray-600">Rating</div>
                  </div>
                  </div>

                  {/* Course Features */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">What You'll Learn</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedCourseData.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Curriculum */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Curriculum</h3>
                    <div className="space-y-3">
                      {selectedCourseData.curriculum.map((module, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg hover:from-primary-50 hover:to-secondary-50 transition-all duration-200 border border-gray-200 hover:border-primary-200">
                          <span className="font-medium text-gray-900">Module {index + 1}: {module}</span>
                          <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-primary-600" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Enroll Button */}
                  <div className="text-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-primary text-lg px-12 py-4"
                    >
                      Enroll Now - ${selectedCourseData.price}
                    </motion.button>
                  </div>
                </div>
              </div>
            ) : null}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Courses
