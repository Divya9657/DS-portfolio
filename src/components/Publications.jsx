import React from 'react'

const papers = [
  {
    title: 'Coordinate Measurement Machine using OpenCV',
    publisher: 'IEEE Xplore',
    year: '2025',
    link: 'https://ieeexplore.ieee.org/document/10988393'
  }
]

export default function Publications() {
  return (
    <section className="publications container" id="publications">
      <h2>Paper Publications</h2>
      <div className="pub-grid">
        {papers.map(p => (
          <div className="pub-card" key={p.title}>
            <h4>{p.title}</h4>
            <p>{p.publisher} — {p.year}</p>
            <p>This project introduces a Computer Vision-based system integrated with CMMs to automate object dimension measurement. Using
 OpenCV, it detects reference shapes, calculates distances, and compares results with manual measurements to ensure accuracy.
 Excel-based input allows flexible feature selection.</p>
            <a href={p.link} target="_blank" rel="noreferrer" className="view-cert">
              View Paper
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
