import React from 'react'
import profile from '../assets/profile.jpg'

export default function Hero(){
  return (
    <section className="hero container" id="home">
      <div className="hero-left">
        <h1>Hi, I'm <span className="accent">Divya Shewale</span></h1>
        <p className="subtitle">Electronics Engineer • Web, Cloud & Computer Vision Enthusiast</p>
        <p className="lead">
         I aim to leverage my diverse skill set in web development, 
         cloud computing, core Electronics principles, Python, 
         and leadership to contribute effectively to a forward-thinking organization. I bring innovative thinking and deliver practical solutions that drive the organization’s goals and success.
        </p>
        <div className="hero-cta">
          <a className="btn primary" href="#projects">See Projects</a>
          <a className="btn outline" href="mailto:divya.shewale@mitaoe.ac.in">Contact Me</a>
        </div>
      </div>
      <div className="hero-right">
        <div className="profile-card">
          <img src={profile} alt="Divya" />
          <div className="card-info">
            <h3>Divya Shewale</h3>
            <p>Electronics Engineer</p>
            <div className="socials">
              <a href="https://www.linkedin.com/in/divya-shewale-aab18426a/" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
