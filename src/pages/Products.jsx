import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Products.scss'

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'tiles', name: 'Tiles' },
    { id: 'cement', name: 'Cement' },
    { id: 'bricks', name: 'Bricks' },
    { id: 'sanitary', name: 'Sanitary' },
    { id: 'construction', name: 'Construction Materials' },
  ]

  const products = [
    {
      id: 1,
      name: 'Premium Ceramic Tiles',
      category: 'tiles',
      image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&q=80',
      description: 'High-quality ceramic tiles perfect for floors and walls. Available in various sizes and finishes.',
    },
    {
      id: 2,
      name: 'Vitrified Tiles',
      category: 'tiles',
      image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&q=80',
      description: 'Durable vitrified tiles with superior strength and low water absorption rate.',
    },
    {
      id: 3,
      name: 'Portland Cement',
      category: 'cement',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80',
      description: 'High-grade Portland cement suitable for all types of construction projects.',
    },
    {
      id: 4,
      name: 'OPC 43 Grade',
      category: 'cement',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80',
      description: 'Ordinary Portland Cement 43 Grade for general construction purposes.',
    },
    {
      id: 5,
      name: 'Red Bricks',
      category: 'bricks',
      image: 'https://images.unsplash.com/photo-1594179047945-9d9191444988?w=600&q=80',
      description: 'High-quality red bricks with uniform size and excellent strength.',
    },
    {
      id: 6,
      name: 'Fly Ash Bricks',
      category: 'bricks',
      image: 'https://images.unsplash.com/photo-1594179047945-9d9191444988?w=600&q=80',
      description: 'Eco-friendly fly ash bricks with superior thermal insulation properties.',
    },
    {
      id: 7,
      name: 'Bathroom Fittings',
      category: 'sanitary',
      image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&q=80',
      description: 'Modern and elegant bathroom fittings including faucets, showers, and accessories.',
    },
    {
      id: 8,
      name: 'Sanitary Ware',
      category: 'sanitary',
      image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&q=80',
      description: 'Premium quality sanitary ware including toilets, basins, and bathtubs.',
    },
    {
      id: 9,
      name: 'Steel Reinforcement',
      category: 'construction',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
      description: 'High-tensile steel bars for concrete reinforcement in construction.',
    },
    {
      id: 10,
      name: 'Sand & Gravel',
      category: 'construction',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
      description: 'Fine quality sand and gravel for concrete mixing and construction.',
    },
    {
      id: 11,
      name: 'Marble Tiles',
      category: 'tiles',
      image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&q=80',
      description: 'Luxurious marble tiles for elegant flooring and wall applications.',
    },
    {
      id: 12,
      name: 'Construction Chemicals',
      category: 'construction',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
      description: 'Essential construction chemicals including adhesives, sealants, and waterproofing solutions.',
    },
  ]

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((product) => product.category === selectedCategory)

  return (
    <div className="products-page">
      {/* Hero Section */}
      <section className="products-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Our Products</h1>
          <p className="hero-subtitle">Premium Construction Materials for Every Project</p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="filter-section">
        <div className="container">
          <div className="filter-tabs">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`filter-tab ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <div className="container">
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-container">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="product-image"
                  />
                  <div className="product-overlay"></div>
                </div>
                <div className="product-content">
                  <span className="product-category">{product.category.toUpperCase()}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <Link to="/contact" className="product-link">
                    Inquire Now →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-products">
              <p>No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="products-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Need Help Choosing the Right Products?</h2>
            <p>Our expert team is here to assist you in selecting the perfect materials for your project.</p>
            <Link to="/contact" className="btn btn-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Products

