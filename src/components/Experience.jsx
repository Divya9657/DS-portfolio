import React from 'react'

const internships = [
  {
    role: 'Computer Vision Intern',
    org: 'Copper Cloud IoTech',
    time: 'May 2023 - Dec 2024',
    bullets: [
      'Developed coordinate measurement system using OpenCV',
      'Improved accuracy & automation for industrial measurements'
    ],
    letter: '/src/assets/copper-cloud-letter.jpg', // link to letter
    thumbnail: '/src/assets/copper-cloud-letter.jpg' // thumbnail image
  },
  {
    role: 'Web Designer',
    org: 'Suvidha Foundation',
    time: 'Jun 2024 - Jul 2024',
    bullets: [
      'Managed website deployment and maintenance',
      'Collaborated with team to meet milestones'
    ],
    letter: '/src/assets/suvidha-letter.jpg',
    thumbnail: '/src/assets/suvidha-letter.jpg'
  }
]

export default function Experience() {
  return (
    <section className="experience container" id="experience">
      <h2>Experience & Internships</h2>
      <div className="exp-list">
        {internships.map(it => (
          <div className="exp-item" key={it.org}>
            <h3>
              {it.role} <span className="exp-org">@ {it.org}</span>
            </h3>
            <p className="exp-time">{it.time}</p>
            <ul>
              {it.bullets.map(b => <li key={b}>{b}</li>)}
            </ul>
            {it.letter && it.thumbnail && (
              <a href={it.letter} target="_blank" rel="noopener noreferrer">
                <img
                  src={it.thumbnail}
                  alt={`${it.role} Letter`}
                  className="exp-thumbnail"
                />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
