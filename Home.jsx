import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getFeaturedProducts, getBanners } from '../services/supabase'
import './Home.css'

function Home() {
  const [banners, setBanners] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [bannersData, productsData] = await Promise.all([
          getBanners(),
          getFeaturedProducts()
        ])
        setBanners(bannersData)
        setProducts(productsData)
      } catch (error) {
        console.error('Error loading home data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  useEffect(() => {
    if (banners.length === 0) return

    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % banners.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [banners])

  const nextBanner = () => {
    setCurrentBannerIndex((prev) => (prev + 1) % banners.length)
  }

  const prevBanner = () => {
    setCurrentBannerIndex((prev) => (prev - 1 + banners.length) % banners.length)
  }

  return (
    <div className="home-page">
      {/* Banner Section */}
      {banners.length > 0 && (
        <div className="banner-section">
          <div className="banner-container">
            {banners.map((banner, index) => (
              <div 
                key={banner.id}
                className={`banner ${index === currentBannerIndex ? 'active' : ''}`}
              >
                <img 
                  src={banner.image} 
                  alt={banner.title}
                  onError={(e) => e.target.src = 'https://via.placeholder.com/1200x400'}
                />
                <div className="banner-content">
                  <h2>{banner.title}</h2>
                  <p>{banner.description}</p>
                </div>
              </div>
            ))}
          </div>

          {banners.length > 1 && (
            <>
              <button className="banner-nav prev" onClick={prevBanner}>
                ❮
              </button>
              <button className="banner-nav next" onClick={nextBanner}>
                ❯
              </button>
              
              <div className="banner-dots">
                {banners.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${index === currentBannerIndex ? 'active' : ''}`}
                    onClick={() => setCurrentBannerIndex(index)}
                  ></button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2>الأقسام الرئيسية</h2>
          <div className="categories-grid">
            <Link to="/products?category=games" className="category-card">
              <div className="category-icon">🎮</div>
              <h3>الألعاب</h3>
              <p>ألعاب متنوعة وحديثة</p>
            </Link>
            <Link to="/products?category=subscriptions" className="category-card">
              <div className="category-icon">📱</div>
              <h3>الاشتراكات</h3>
              <p>اشتراكات الخدمات المختلفة</p>
            </Link>
            <Link to="/products?category=programming" className="category-card">
              <div className="category-icon">💻</div>
              <h3>البرمجة</h3>
              <p>دورات وأدوات برمجية</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="container">
          <h2>المنتجات المميزة</h2>
          
          {loading ? (
            <div className="loading">جاري تحميل المنتجات...</div>
          ) : products.length > 0 ? (
            <div className="products-grid">
              {products.map((product) => (
                <div key={product.id} className="product-item">
                  <div className="product-image">
                    <img 
                      src={product.image || 'https://via.placeholder.com/250x250'}
                      alt={product.title}
                      onError={(e) => e.target.src = 'https://via.placeholder.com/250x250'}
                    />
                  </div>
                  <div className="product-details">
                    <h3>{product.title}</h3>
                    <p className="price">{product.price} ر.س</p>
                    <Link to="/products" className="btn-view">عرض المنتج</Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-products">لا توجد منتجات حالياً</div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <h2>عن الناهي</h2>
          <p>
            الناهي هو متجر إلكتروني موثوق يقدم أفضل المنتجات بأسعار تنافسية وخدمة عملاء متميزة.
            نحن ملتزمون بتقديم تجربة تسوق سهلة وآمنة لجميع عملائنا.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Home
