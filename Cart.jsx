import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Cart.css'

function Cart() {
  const [cartItems, setCartItems] = useState([])
  const [total, setTotal] = useState(0)

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      const items = JSON.parse(savedCart)
      setCartItems(items)
      calculateTotal(items)
    }
  }, [])

  const calculateTotal = (items) => {
    const sum = items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
    setTotal(sum)
  }

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeItem(id)
      return
    }

    const updated = cartItems.map(item =>
      item.id === id ? { ...item, quantity } : item
    )
    setCartItems(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
    calculateTotal(updated)
  }

  const removeItem = (id) => {
    const updated = cartItems.filter(item => item.id !== id)
    setCartItems(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
    calculateTotal(updated)
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <h2>السلة فارغة</h2>
            <p>لم تضف أي منتجات بعد</p>
            <Link to="/products" className="btn-continue-shopping">
              تصفح المنتجات
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>سلة التسوق</h1>

        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img 
                  src={item.image || 'https://via.placeholder.com/100x100'}
                  alt={item.title}
                  onError={(e) => e.target.src = 'https://via.placeholder.com/100x100'}
                />
                <div className="item-info">
                  <h3>{item.title}</h3>
                  <p className="item-price">{item.price} ر.س</p>
                </div>
                <div className="item-quantity">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <input 
                    type="number" 
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                  />
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className="item-total">
                  {(item.price * item.quantity)} ر.س
                </div>
                <button 
                  className="btn-remove"
                  onClick={() => removeItem(item.id)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>ملخص الطلب</h2>
            <div className="summary-row">
              <span>الإجمالي:</span>
              <span>{total} ر.س</span>
            </div>
            <Link to="/checkout" className="btn-checkout">
              متابعة الدفع
            </Link>
            <Link to="/products" className="btn-continue">
              العودة للتسوق
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
