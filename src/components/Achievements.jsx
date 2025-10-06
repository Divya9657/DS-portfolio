import React from 'react'

const achievements = [
  {
    title: '🏆 Best Paper Award – IEEE Paper Presentation',
    desc: 'Recognized with the Best Paper Award for presenting “Coordinate Measurement Machine using OpenCV” at the 7th IEEE International Conference on Emerging Smart Computing and Informatics (ESCI-25). The research focused on precise coordinate measurement using computer vision and automation.',
    cert: '/src/assets/cert_bestpaper.jpg'
  },
  {
    title: '🥇 Project-to-Prototype Winner – E-Cell MITAOE',
    desc: 'Secured 1st position in the Project-to-Prototype competition organized by MITAOE’s Entrepreneurship Cell for presenting an innovative engineering solution with real-world applications.',
    cert: '/src/assets/cert_project_proto.jpg'
  },
  {
    title: '🎓 Department Topper – 7th Semester (SGPA: 10.00)',
    desc: 'Achieved perfect SGPA of 10.00 in the 7th semester, securing the top position in the Electronics Department for outstanding academic excellence.',
    cert: '/src/assets/cert_department_topper.jpg'
  }
]

export default function Achievements() {
  return (
    <section className="achievements container" id="achievements">
      <h2>Achievements</h2>
      <div className="achieve-grid">
        {achievements.map((a) => (
          <div key={a.title} className="achieve-card">
            <h4>{a.title}</h4>
            <p>{a.desc}</p>
            {a.cert && (
              <a href={a.cert} target="_blank" rel="noreferrer" className="view-cert">
                View Certificate
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
