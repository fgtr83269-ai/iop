import React, { useState } from 'react'
import { loginWithOTP } from '../services/supabase'
import './Login.css'

function Login({ setUser, setIsAdmin }) {
  const [step, setStep] = useState('phone') // phone, otp, name
  const [phone, setPhone] = useState('')
  const [fullName, setFullName] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handlePhoneSubmit = async (e) => {
    e.preventDefault()
    if (!phone.trim()) {
      setError('يرجى إدخال رقم الهاتف')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      // Simulate OTP sending
      localStorage.setItem('tempPhone', phone)
      setStep('otp')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleOtpSubmit = async (e) => {
    e.preventDefault()
    if (!otp.trim()) {
      setError('يرجى إدخال رمز التحقق')
      return
    }

    // In real app, verify OTP with backend
    if (otp !== '1234') {
      setError('رمز التحقق غير صحيح')
      return
    }

    setStep('name')
  }

  const handleNameSubmit = async (e) => {
    e.preventDefault()
    if (!fullName.trim()) {
      setError('يرجى إدخال الاسم الثلاثي')
      return
    }

    setLoading(true)
    setError('')

    try {
      const result = await loginWithOTP(phone, fullName)
      
      if (result.user) {
        localStorage.setItem('userId', result.user.id)
        localStorage.setItem('userPhone', phone)
        setUser(result.user)
        setIsAdmin(result.user.role === 'admin')
        
        // Redirect to home
        window.location.href = '/'
      }
    } catch (err) {
      setError('حدث خطأ في التسجيل: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>الناهي</h1>
          <p>متجر إلكتروني موثوق</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {step === 'phone' && (
          <form onSubmit={handlePhoneSubmit} className="login-form">
            <h2>تسجيل الدخول</h2>
            <div className="form-group">
              <label>رقم الجوال</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="966501234567"
                dir="ltr"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? 'جاري...' : 'إرسال رمز التحقق'}
            </button>
            <p className="form-hint">سيتم إرسال رمز تحقق عبر الرسائل</p>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleOtpSubmit} className="login-form">
            <h2>أدخل رمز التحقق</h2>
            <p className="otp-hint">تم إرسال رمز التحقق إلى {phone}</p>
            <div className="form-group">
              <label>رمز التحقق</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.slice(0, 4))}
                placeholder="1234"
                maxLength="4"
                dir="ltr"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? 'جاري...' : 'التحقق'}
            </button>
            <button 
              type="button" 
              onClick={() => setStep('phone')} 
              className="btn-back"
            >
              عودة
            </button>
            <p className="form-hint">أدخل رمز التحقق من 4 أرقام (الاختبار: 1234)</p>
          </form>
        )}

        {step === 'name' && (
          <form onSubmit={handleNameSubmit} className="login-form">
            <h2>أكمل البيانات</h2>
            <div className="form-group">
              <label>الاسم الثلاثي</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="أحمد محمد علي"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? 'جاري...' : 'تسجيل الدخول'}
            </button>
            <button 
              type="button" 
              onClick={() => {
                setStep('phone')
                setOtp('')
              }} 
              className="btn-back"
            >
              عودة
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default Login
