import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createOrder } from '../services/supabase'
import './Checkout.css'

function Checkout() {
  const navigate = useNavigate()
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart') || '[]'))
  const [total] = useState(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0))
  const [deliveryMethod, setDeliveryMethod] = useState('online')
  const [uploadedReceipt, setUploadedReceipt] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const bankDetails = {
    name: 'عبدالله فهد الشمري',
    accountNumber: '469000010006086053450',
    iban: 'SA76 8000 0469 6080 1605 3450'
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedReceipt(event.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCompleteTransfer = async () => {
    if (deliveryMethod === 'bank' && !uploadedReceipt) {
      setError('يرجى رفع صورة إيصال التحويل')
      return
    }

    setLoading(true)
    setError('')

    try {
      const userId = localStorage.getItem('userId')
      
      // Create order
      const order = await createOrder(userId, total)

      if (order) {
        // Clear cart
        localStorage.removeItem('cart')
        
        // Show success message
        alert('تم استقبال طلبك بنجاح! سيتم مراجعة الطلب قريباً.')
        navigate('/')
      }
    } catch (err) {
      setError('حدث خطأ في معالجة الطلب')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <p>لا توجد منتجات في السلة</p>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>الدفع</h1>

        <div className="checkout-layout">
          <div className="checkout-summary">
            <h2>ملخص الطلب</h2>
            <div className="order-items">
              {cart.map(item => (
                <div key={item.id} className="order-item">
                  <span>{item.title}</span>
                  <span>×{item.quantity}</span>
                  <span>{item.price * item.quantity} ر.س</span>
                </div>
              ))}
            </div>
            <div className="order-total">
              <span>الإجمالي:</span>
              <span className="amount">{total} ر.س</span>
            </div>
          </div>

          <div className="payment-section">
            <h2>معلومات التحويل البنكي</h2>
            
            {error && <div className="error-message">{error}</div>}

            <div className="bank-details">
              <div className="detail-row">
                <span className="label">اسم الحساب:</span>
                <span className="value">{bankDetails.name}</span>
              </div>
              <div className="detail-row">
                <span className="label">رقم الحساب:</span>
                <span className="value">{bankDetails.accountNumber}</span>
              </div>
              <div className="detail-row">
                <span className="label">الآيبان:</span>
                <span className="value" dir="ltr">{bankDetails.iban}</span>
              </div>
            </div>

            <div className="payment-method">
              <label>
                <input
                  type="radio"
                  value="online"
                  checked={deliveryMethod === 'online'}
                  onChange={(e) => setDeliveryMethod(e.target.value)}
                />
                <span>تحويل بنكي</span>
              </label>
            </div>

            <div className="receipt-upload">
              <h3>رفع صورة الإيصال</h3>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
              />
              
              {uploadedReceipt && (
                <div className="preview">
                  <img src={uploadedReceipt} alt="Receipt preview" />
                </div>
              )}
            </div>

            <button 
              className="btn-submit"
              onClick={handleCompleteTransfer}
              disabled={loading}
            >
              {loading ? 'جاري المعالجة...' : 'تم التحويل'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
