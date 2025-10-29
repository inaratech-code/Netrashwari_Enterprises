import './About.scss'

const About = () => {
  const milestones = [
    { year: '1990', title: 'Company Founded', description: 'Started as a small supplier of construction materials' },
    { year: '2000', title: 'Expansion', description: 'Expanded product range and opened new showroom' },
    { year: '2010', title: 'Digital Presence', description: 'Launched online catalog and digital services' },
    { year: '2020', title: 'Industry Leader', description: 'Became one of the leading suppliers in the region' },
  ]

  const values = [
    {
      icon: '✓',
      title: 'Quality Assurance',
      description: 'We maintain strict quality standards in all our products and services.',
    },
    {
      icon: '🤝',
      title: 'Customer First',
      description: 'Your satisfaction is our top priority. We go the extra mile for our clients.',
    },
    {
      icon: '🏆',
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of our business operations.',
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'We continuously adapt and innovate to meet evolving market needs.',
    },
  ]

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">About Netrashwari Enterprises</h1>
          <p className="hero-subtitle">Building Strong Foundations Since 1990</p>
        </div>
      </section>

      {/* Company Story */}
      <section className="story-section">
        <div className="container">
          <div className="story-content">
            <h2 className="section-title">Our Story</h2>
            <div className="story-text">
              <p>
                Netrashwari Enterprises was founded in 1990 with a vision to provide high-quality
                construction materials to builders, contractors, and homeowners. What started as a
                small local supplier has grown into one of the region's most trusted names in the
                construction materials industry.
              </p>
              <p>
                Over the decades, we have built strong relationships with leading manufacturers and
                suppliers, enabling us to offer a comprehensive range of products including premium
                tiles, high-grade cement, durable bricks, modern sanitary fittings, and all essential
                construction materials.
              </p>
              <p>
                Our commitment to quality, integrity, and customer satisfaction has been the cornerstone
                of our success. We believe in building lasting partnerships with our clients by providing
                not just products, but comprehensive solutions for their construction needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-content">
              <h2 className="section-title">Our Mission</h2>
              <p className="mission-text">
                To be the most trusted and reliable partner for all construction material needs,
                providing premium quality products and exceptional service that helps our customers
                build lasting structures.
              </p>
              <h2 className="section-title">Our Vision</h2>
              <p className="mission-text">
                To lead the construction materials industry by setting new standards in quality,
                innovation, and customer service while contributing to sustainable building practices.
              </p>
            </div>
            <div className="values-grid">
              {values.map((value, index) => (
                <div key={index} className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section">
        <div className="container">
          <h2 className="section-title">Our Journey</h2>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-year">{milestone.year}</div>
                <div className="timeline-content">
                  <h3 className="timeline-title">{milestone.title}</h3>
                  <p className="timeline-description">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Image */}
      <section className="facility-section">
        <div className="container">
          <h2 className="section-title">Our Facility</h2>
          <div className="facility-image-container">
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80"
              alt="Netrashwari Enterprises Showroom"
              loading="lazy"
              className="facility-image"
            />
            <div className="facility-overlay">
              <p className="facility-text">
                Visit our modern showroom to explore our extensive product range and get expert
                guidance from our team.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

