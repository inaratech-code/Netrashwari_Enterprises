import { useState } from 'react'
import './Gallery.scss'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'Modern Residential Project',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      category: 'residential',
    },
    {
      id: 2,
      title: 'Commercial Building',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      category: 'commercial',
    },
    {
      id: 3,
      title: 'Luxury Villa',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      category: 'residential',
    },
    {
      id: 4,
      title: 'Office Complex',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      category: 'commercial',
    },
    {
      id: 5,
      title: 'Apartment Complex',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      category: 'residential',
    },
    {
      id: 6,
      title: 'Shopping Mall',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
      category: 'commercial',
    },
    {
      id: 7,
      title: 'Hospital Project',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80',
      category: 'commercial',
    },
    {
      id: 8,
      title: 'Hotel Complex',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
      category: 'commercial',
    },
    {
      id: 9,
      title: 'Residential Complex',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      category: 'residential',
    },
  ]

  const closeModal = () => {
    setSelectedImage(null)
  }

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Project Gallery</h1>
          <p className="hero-subtitle">See Our Materials in Action</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="gallery-section">
        <div className="container">
          <p className="gallery-intro">
            Explore our portfolio of completed projects showcasing the quality and versatility
            of our construction materials. From residential homes to commercial complexes, our
            products have been part of numerous successful projects.
          </p>
          <div className="gallery-grid">
            {projects.map((project) => (
              <div
                key={project.id}
                className="gallery-item"
                onClick={() => setSelectedImage(project)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="gallery-image"
                />
                <div className="gallery-overlay">
                  <h3 className="gallery-title">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="image-modal" onClick={closeModal}>
          <button className="modal-close" onClick={closeModal} aria-label="Close modal">
            ×
          </button>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.image} alt={selectedImage.title} className="modal-image" />
            <h3 className="modal-title">{selectedImage.title}</h3>
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery

