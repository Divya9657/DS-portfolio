import React from 'react'

const certs = [
  { title: 'Oracle Cloud Infrastructure', issuer: 'Oracle', date: '04 Sep, 2025', file: '/certs/cert_oracle.jpg' },
  { title: 'Cloud Virtual Internship', issuer: 'AICTE', date: '2024', file: '/certs/AICTE.pdf' },
  { title: 'Google Cybersecurity', issuer: 'Google', date: '2024', file: '/certs/cert_google.pdf' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco', date: '2023', file: '/certs/cert_cyber.pdf' },
  { title: 'Introduction to Internet of Things', issuer: 'NPTEL', date: '2024', file: '/certs/cert_IOT.jpg' }
]

export default function Certifications() {
  return (
    <section className="certs container" id="certifications">
      <h2>Certifications</h2>
      <div className="cert-grid">
        {certs.map(c => (
          <div className="cert-card" key={c.title}>
            <h4>{c.title}</h4>
            <p className="issuer">{c.issuer} — {c.date}</p>
            {/* Always open PDF/JPG in new tab */}
            <a className="view-cert" href={c.file} target="_blank" rel="noreferrer">
              View Certificate
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
