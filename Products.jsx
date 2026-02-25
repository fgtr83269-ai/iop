import React, { useState, useEffect } from 'react'
import { getProducts } from '../services/supabase'
import ProductCard from '../components/ProductCard'
import './Products.css'

function Products() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState([])

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts()
        setProducts(data)
      } catch (error) {
        console.error('Error loading products:', error)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  useEffect(() => {
    let filtered = products

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.title.includes(searchTerm) || 
        p.description?.includes(searchTerm)
      )
    }

    setFilteredProducts(filtered)
  }, [products, selectedCategory, searchTerm])

  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
    localStorage.setItem('cart', JSON.stringify(
      existingItem
        ? cart.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...cart, { ...product, quantity: 1 }]
    ))
  }

  const categories = ['all', 'games', 'subscriptions', 'programming']
  const categoryNames = {
    all: 'جميع المنتجات',
    games: 'الألعاب',
    subscriptions: 'الاشتراكات',
    programming: 'البرمجة'
  }

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-header">
          <h1>المنتجات</h1>
        </div>

        <div className="products-toolbar">
          <div className="search-box">
            <input
              type="text"
              placeholder="ابحث عن منتج..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {categoryNames[cat]}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading">جاري تحميل المنتجات...</div>
        ) : (
          <div className="products-list">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))
            ) : (
              <div className="no-products">لا توجد منتجات في هذا القسم</div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Products
