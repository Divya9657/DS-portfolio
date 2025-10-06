import React from "react";
import FadeInSection from "./FadeInSection";

export default function About() {
  return (
    <FadeInSection>
      <section className="about container" id="about">
        <h2 className="text-3xl font-semibold mb-4 text-accent">About Me</h2>

        <p className="about-text text-muted leading-relaxed mb-8">
          I’m <strong>Divya Shewale</strong>, an enthusiastic{" "}
          <strong>Electronics Engineer</strong> passionate about{" "}
          <strong>Web Development</strong>,{" "}
          <strong>Cloud Computing (AWS)</strong>, and{" "}
          <strong>Machine Learning</strong>. I build{" "}
          <strong>cloud-powered web apps</strong> and{" "}
          <strong>computer vision tools</strong> that drive automation and
          intelligence — bridging the gap between hardware and software with
          scalable, innovative solutions.
        </p>

        <div className="about-grid grid md:grid-cols-3 gap-6">
          {/* Education Section */}
          <div className="bg-card p-5 rounded-xl shadow-md border border-white/5 hover:shadow-lg transition">
            <h4 className="text-accent text-lg font-semibold mb-3">Education</h4>
            <ul className="list-disc list-inside text-muted space-y-2">
              <li>
                <strong>MIT Academy of Engineering, Pune</strong> — B.Tech
                (Electronics Engineering) — CGPA: 8.83/10
              </li>
              <li>
                <strong>New English School, Sakri</strong> — HSC — 90.50%
              </li>
              <li>
                <strong>New English School, Sakri</strong> — SSC — 88.60%
              </li>
            </ul>
          </div>

          {/* Languages Section */}
          <div className="bg-card p-5 rounded-xl shadow-md border border-white/5 hover:shadow-lg transition">
            <h4 className="text-accent text-lg font-semibold mb-3">Languages</h4>
            <ul className="list-disc list-inside text-muted space-y-2">
              <li>English</li>
              <li>Marathi</li>
              <li>Hindi</li>
            </ul>
          </div>

          {/* Hobbies Section */}
          <div className="bg-card p-5 rounded-xl shadow-md border border-white/5 hover:shadow-lg transition">
            <h4 className="text-accent text-lg font-semibold mb-3">Hobbies</h4>
            <ul className="list-disc list-inside text-muted space-y-2">
              <li>Landscape Photography</li>
              <li>Cooking</li>
              <li>Badminton</li>
            </ul>
          </div>
        </div>
      </section>
    </FadeInSection>
  );
}
