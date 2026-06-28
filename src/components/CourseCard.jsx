import React from 'react'
import { motion } from 'framer-motion'
import { Clock, Users, Star } from 'lucide-react'

const CourseCard = ({ course, onClick }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="card p-6 cursor-pointer"
    >
      <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg mb-4 flex items-center justify-center">
        <div className="text-4xl font-bold text-primary-600">{course.icon}</div>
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
  )
}

export default CourseCard
