import React, { useState, useEffect } from 'react'
import { getSettings, updateSettings, createBanner, getBanners, deleteBanner } from '../services/supabase'
import './AdminSettings.css'

function AdminSettings() {
  const [storeName, setStoreName] = useState('الناهي')
  const [storeDescription, setStoreDescription] = useState('')
  const [bankName, setBankName] = useState('عبدالله فهد الشمري')
  const [bankAccount, setBankAccount] = useState('469000010006086053450')
  const [bankIban, setBankIban] = useState('SA76 8000 0469 6080 1605 3450')
  const [banners, setBanners] = useState([])
  const [newBanner, setNewBanner] = useState({ title: '', description: '', image: '' })
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const [settings, bannersData] = await Promise.all([
          getSettings(),
          getBanners()
        ])

        if (settings) {
          setStoreName(settings.store_name || 'الناهي')
          setStoreDescription(settings.store_description || '')
          setBankName(settings.bank_name || 'عبدالله فهد الشمري')
          setBankAccount(settings.bank_account || '469000010006086053450')
          setBankIban(settings.bank_iban || 'SA76 8000 0469 6080 1605 3450')
        }

        setBanners(bannersData)
      } catch (error) {
        console.error('Error loading settings:', error)
      }
    }

    loadSettings()
  }, [])

  const handleSaveSettings = async () => {
    setLoading(true)
    try {
      await updateSettings({
        store_name: storeName,
        store_description: storeDescription,
        bank_name: bankName,
        bank_account: bankAccount,
        bank_iban: bankIban,
        updated_at: new Date()
      })
      setSuccessMessage('تم حفظ الإعدادات بنجاح')
      setTimeout(() => setSuccessMessage(''), 3000)
    } catch (error) {
      console.error('Error saving settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddBanner = async () => {
    if (!newBanner.title || !newBanner.image) {
      alert('يرجى ملء جميع الحقول')
      return
    }

    setLoading(true)
    try {
      await createBanner({
        title: newBanner.title,
        description: newBanner.description,
        image: newBanner.image,
        order: banners.length + 1,
        created_at: new Date()
      })

      const updated = await getBanners()
      setBanners(updated)
      setNewBanner({ title: '', description: '', image: '' })
      setSuccessMessage('تم إضافة الصورة بنجاح')
      setTimeout(() => setSuccessMessage(''), 3000)
    } catch (error) {
      console.error('Error adding banner:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteBanner = async (bannerId) => {
    if (confirm('هل تريد حذف هذه الصورة؟')) {
      try {
        await deleteBanner(bannerId)
        setBanners(banners.filter(b => b.id !== bannerId))
      } catch (error) {
        console.error('Error deleting banner:', error)
      }
    }
  }

  return (
    <div className="admin-settings">
      <div className="container">
        <h1>الإعدادات</h1>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        {/* Store Settings */}
        <section className="settings-section">
          <h2>إعدادات المتجر</h2>
          <div className="form-group">
            <label>اسم المتجر</label>
            <input
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>وصف المتجر</label>
            <textarea
              value={storeDescription}
              onChange={(e) => setStoreDescription(e.target.value)}
              rows="3"
            ></textarea>
          </div>
        </section>

        {/* Bank Settings */}
        <section className="settings-section">
          <h2>معلومات التحويل البنكي</h2>
          <div className="form-group">
            <label>اسم الحساب</label>
            <input
              type="text"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>رقم الحساب</label>
            <input
              type="text"
              value={bankAccount}
              onChange={(e) => setBankAccount(e.target.value)}
              dir="ltr"
            />
          </div>
          <div className="form-group">
            <label>الآيبان</label>
            <input
              type="text"
              value={bankIban}
              onChange={(e) => setBankIban(e.target.value)}
              dir="ltr"
            />
          </div>
        </section>

        {/* Banners Section */}
        <section className="settings-section">
          <h2>صور العرض</h2>
          
          <div className="banner-form">
            <h3>إضافة صورة عرض جديدة</h3>
            <div className="form-group">
              <label>العنوان</label>
              <input
                type="text"
                value={newBanner.title}
                onChange={(e) => setNewBanner({ ...newBanner, title: e.target.value })}
                placeholder="عنوان الصورة"
              />
            </div>
            <div className="form-group">
              <label>الوصف</label>
              <textarea
                value={newBanner.description}
                onChange={(e) => setNewBanner({ ...newBanner, description: e.target.value })}
                placeholder="وصف الصورة"
                rows="2"
              ></textarea>
            </div>
            <div className="form-group">
              <label>رابط الصورة</label>
              <input
                type="text"
                value={newBanner.image}
                onChange={(e) => setNewBanner({ ...newBanner, image: e.target.value })}
                placeholder="رابط الصورة (URL)"
              />
            </div>
            <button 
              className="btn-add"
              onClick={handleAddBanner}
              disabled={loading}
            >
              {loading ? 'جاري...' : 'إضافة صورة'}
            </button>
          </div>

          <div className="banners-list">
            <h3>صور العرض الحالية</h3>
            {banners.length > 0 ? (
              banners.map(banner => (
                <div key={banner.id} className="banner-item">
                  <img src={banner.image} alt={banner.title} />
                  <div className="banner-info">
                    <h4>{banner.title}</h4>
                    <p>{banner.description}</p>
                  </div>
                  <button
                    className="btn-delete"
                    onClick={() => handleDeleteBanner(banner.id)}
                  >
                    حذف
                  </button>
                </div>
              ))
            ) : (
              <p className="no-banners">لا توجد صور عرض</p>
            )}
          </div>
        </section>

        {/* Save Button */}
        <div className="settings-actions">
          <button 
            className="btn-save"
            onClick={handleSaveSettings}
            disabled={loading}
          >
            {loading ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AdminSettings
