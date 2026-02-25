import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>الناهي</h3>
            <p>متجر إلكتروني موثوق بتصميم عصري وخدمة عملاء متميزة</p>
          </div>

          <div className="footer-section">
            <h3>روابط سريعة</h3>
            <ul>
              <li><a href="/">الرئيسية</a></li>
              <li><a href="/">المنتجات</a></li>
              <li><a href="/">سياسة الخصوصية</a></li>
              <li><a href="/">شروط الاستخدام</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>الأقسام</h3>
            <ul>
              <li><a href="/">الألعاب</a></li>
              <li><a href="/">الاشتراكات</a></li>
              <li><a href="/">البرمجة</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>تواصل معنا</h3>
            <p>البريد الإلكتروني: contact@alnahi.com</p>
            <p>الهاتف: +966 XX XXX XXXX</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 الناهي - جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
