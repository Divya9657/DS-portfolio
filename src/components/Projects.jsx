import React, { useState } from "react";

// Example projects with multiple images and links
const projects = [
  {
    title: 'Coordinate Measurement Machine using OpenCV',
    desc: <p> •The Coordinate Measurement Machine project uses OpenCV to develop 
           a system that accurately measures objects dimensions byprocessing images captured by a camera.
            <p></p>•It provides precise coordinate and dimension analysis, making it valuable
           for quality control and manufacturing applications.</p>,
    tags: ['Python', 'OpenCV', 'Research'], 
    images: ["/src/assets/project_opencv.png"] // can add more images here

  },
  {
    title: 'E-commerce Shipping Prediction (ML)',
    desc: <p>•E-commerce supply chains face challenges in demand forecasting, inventory, and logistics. 
      <p></p>•Machine Learning (ML) helps optimize these processes with predictive analytics, while MLOps ensures efficient deployment and maintenance of ML models in dynamic environments.</p>,
    tags: ['Machine Learning', 'Python','MLops'],
    images: ["/src/assets/mlops.jpg"]
  },
  {
    title: 'Deployment with CI/CD & CloudFormation',
    desc: '•Deployed web app using S3, EC2, RDS and automated pipeline.',
    tags: ['AWS', 'CI/CD', 'CloudFormation']
  },
  {
    title: 'Face Recognition Door Lock (Raspberry Pi)',
    desc: '•Smart IoT-based security system with camera recognition.',
    tags: ['Python', 'IoT', 'Raspberry Pi']
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    if (!selectedProject?.images) return;
    setCurrentImage((prev) => (prev + 1) % selectedProject.images.length);
  };

  const prevImage = () => {
    if (!selectedProject?.images) return;
    setCurrentImage((prev) =>
      prev === 0 ? selectedProject.images.length - 1 : prev - 1
    );
  };

  return (
    <section className="projects container" id="projects">
      <h2>Projects</h2>

      <div className="proj-grid">
        {projects.map((p) => (
          <article className="proj-card" key={p.title}>
            <div className="proj-content">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="proj-tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <button
  className="btn info-btn"
  onClick={() => {
    setSelectedProject(p);
    setCurrentImage(0);
  }}
>
  Click Here for More Info
</button>

            </div>
          </article>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="modal" onClick={() => setSelectedProject(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}
          >
            {/* Left: Images */}
            {selectedProject.images && selectedProject.images.length > 0 && (
              <div style={{ flex: "1 1 300px", textAlign: "center" }}>
                <img
                  src={selectedProject.images[currentImage]}
                  alt={selectedProject.title}
                  style={{ width: "100%", maxHeight: "300px", objectFit: "cover", borderRadius: "8px" }}
                />
                {selectedProject.images.length > 1 && (
                  <div style={{ marginTop: "0.5rem" }}>
                    <button className="btn outline" onClick={prevImage} style={{ marginRight: "0.5rem" }}>
                      ←
                    </button>
                    <button className="btn outline"  onClick={nextImage}>→</button>
                  </div>
                )}
              </div>
            )}

            {/* Right: Details */}
            <div style={{ flex: "1 1 300px" }}>
              <h3>{selectedProject.title}</h3>
              <p>{selectedProject.desc}</p>
              <div className="proj-tags" style={{ margin: "0.5rem 0" }}>
                {selectedProject.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              {/* Optional Links */}
              {selectedProject.links && (
                <div style={{ marginTop: "0.5rem" }}>
                  {selectedProject.links.paper && (
                    <a href={selectedProject.links.paper} target="_blank" rel="noreferrer" className="btn outline" style={{ marginRight: "0.5rem" }}>
                      Paper
                    </a>
                  )}
                  {selectedProject.links.github && (
                    <a href={selectedProject.links.github} target="_blank" rel="noreferrer" className="btn outline">
                      GitHub
                    </a>
                  )}
                </div>
              )}
              <button
                className="btn outline"
                onClick={() => setSelectedProject(null)}
                style={{ marginTop: "1rem" }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
