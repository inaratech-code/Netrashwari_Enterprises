import { Link } from 'react-router-dom'
import HeroCarousel from '../components/HeroCarousel'
import './Home.scss'

const Home = () => {
  const categories = [
    {
      id: 1,
      name: 'Tiles',
      image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&q=80',
      description: 'Premium quality ceramic and vitrified tiles',
      link: '/products?category=tiles',
    },
    {
      id: 2,
      name: 'Cement',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80',
      description: 'High-grade cement for all construction needs',
      link: '/products?category=cement',
    },
    {
      id: 3,
      name: 'Bricks',
      image: 'https://images.unsplash.com/photo-1594179047945-9d9191444988?w=600&q=80',
      description: 'Durable and reliable brick solutions',
      link: '/products?category=bricks',
    },
    {
      id: 4,
      name: 'Sanitary',
      image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&q=80',
      description: 'Modern sanitary fittings and fixtures',
      link: '/products?category=sanitary',
    },
    {
      id: 5,
      name: 'Construction Materials',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
      description: 'Complete range of construction essentials',
      link: '/products?category=construction',
    },
  ]

  return (
    <div className="home-page">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Introduction Section */}
      <section className="intro-section">
        <div className="container">
          <div className="intro-content">
            <h2 className="section-title">Welcome to Netrashwari Enterprises</h2>
            <p className="section-description">
              With decades of experience in the construction materials industry, Netrashwari
              Enterprises has been a trusted partner for builders, contractors, and homeowners
              alike. We specialize in providing premium quality tiles, cement, bricks, sanitary
              fittings, and a comprehensive range of construction materials.
            </p>
            <p className="section-description">
              Our commitment to excellence, quality assurance, and customer satisfaction has made
              us a leading name in the industry. We source our products from reputed manufacturers
              and maintain strict quality standards to ensure durability and performance.
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories Grid */}
      <section id="products" className="categories-section">
        <div className="container">
          <h2 className="section-title">Our Products</h2>
          <p className="section-subtitle">
            Explore our wide range of premium construction materials
          </p>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={category.link}
                className="category-card"
              >
                <div className="card-image-container">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="card-image"
                  />
                  <div className="card-overlay"></div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{category.name}</h3>
                  <p className="card-description">{category.description}</p>
                  <span className="card-link">View Products →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Your Project?</h2>
            <p className="cta-description">
              Get in touch with us today to discuss your construction material needs.
              Our expert team is here to help you find the perfect solutions.
            </p>
            <div className="cta-buttons">
              <Link to="/products" className="btn btn-primary">
                Explore Products
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

