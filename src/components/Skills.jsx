import React from 'react'
import { motion } from 'framer-motion'
import FadeInSection from './FadeInSection'

const skillCategories = [
  {
    title: 'Programming Languages',
    items: ['C', 'Python', 'Java', 'SQL']
  },
  {
    title: 'Web Development',
    items: ['HTML', 'CSS', 'JavaScript', 'React','SQL','Java','Springboot']
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'Cloud Computing', 'CI/CD Pipelines']
  },
  {
    title: 'Machine Learning & Computer Vision',
    items: ['Regression', 'Random Forest', 'KNN', 'SVM', 'OpenCV']
  },
  {
    title: 'Tools & Data Science',
    items: ['VS Code', 'Google Colab', 'GitHub', 'NumPy', 'Pandas', 'Matplotlib']
  },
  {
    title: 'Soft Skills',
    items: ['Communication', 'Punctuality', 'Teamwork', 'Time Management']
  }
]

export default function Skills() {
  return (
    <FadeInSection>
      <section className="skills container" id="skills">
        <h2>Skills</h2>
        <div className="skill-grid">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              className="skill-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
            >
              <h4>{cat.title}</h4>
              <div className="skill-list">
                {cat.items.map(s => (
                  <span key={s} className="skill">{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </FadeInSection>
  )
}
