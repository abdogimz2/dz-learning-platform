import React from 'react';
import './Navbar.css';
import { School } from 'lucide-react'; 

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* الشعار */}
        <div className="navbar-logo">
          <School size={28} className="logo-icon" />
          <span className="logo-text">المنصة التعليمية الجزائرية</span>
        </div>

        {/* روابط التنقل */}
        <div className="nav-links">
          <a href="/" className="nav-link active">الرئيسية</a>
          <a href="/subjects" className="nav-link">المواد</a>
          <a href="/leaderboard" className="nav-link">المتصدرون</a>
          <a href="/about" className="nav-link">من نحن</a>
          <a href="/contact" className="nav-link">اتصل بنا</a>
        </div>

        {/* أزرار المستخدم */}
        <div className="nav-buttons">
          <button className="btn-login">تسجيل الدخول</button>
          <button className="btn-register">إنشاء حساب</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;