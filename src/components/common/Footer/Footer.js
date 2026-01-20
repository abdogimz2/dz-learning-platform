import React from 'react';
import './Footer.css';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* القسم الأول: معلومات */}
        <div className="footer-section">
          <h3 className="footer-title">
            <span style={{ marginLeft: '8px' }}>🎓</span>
            المنصة التعليمية الجزائرية
          </h3>
          <p className="footer-description">
            منصة تعليمية رائدة تهدف إلى تطوير المستوى التعليمي 
            للطلاب الجزائريين عبر تقديم محتوى تعليمي متميز.
          </p>
          <div className="social-links">
            <a href="#" className="social-link"><Facebook size={20} /></a>
            <a href="#" className="social-link"><Twitter size={20} /></a>
            <a href="#" className="social-link"><Instagram size={20} /></a>
            <a href="#" className="social-link"><Mail size={20} /></a>
          </div>
        </div>

        {/* القسم الثاني: روابط سريعة */}
        <div className="footer-section">
          <h4 className="footer-subtitle">روابط سريعة</h4>
          <ul className="footer-links">
            <li><a href="/">الرئيسية</a></li>
            <li><a href="/subjects">جميع المواد</a></li>
            <li><a href="/exams">الاختبارات</a></li>
            <li><a href="/leaderboard">المتصدرون</a></li>
            <li><a href="/about">من نحن</a></li>
          </ul>
        </div>

        {/* القسم الثالث: المستويات */}
        <div className="footer-section">
          <h4 className="footer-subtitle">المستويات</h4>
          <ul className="footer-links">
            <li><a href="/level/middle">التعليم المتوسط</a></li>
            <li><a href="/level/highschool">التعليم الثانوي</a></li>
            <li><a href="/level/scientific">شعبة علوم</a></li>
            <li><a href="/level/literary">شعبة آداب</a></li>
            <li><a href="/level/management">شعبة تسيير</a></li>
          </ul>
        </div>

        {/* القسم الرابع: اتصل بنا */}
        <div className="footer-section">
          <h4 className="footer-subtitle">اتصل بنا</h4>
          <div className="contact-info">
            <p><Phone size={16} style={{ marginLeft: '8px' }} /> 0550-123-456</p>
            <p><Mail size={16} style={{ marginLeft: '8px' }} /> contact@dz-learning.dz</p>
            <p><MapPin size={16} style={{ marginLeft: '8px' }} /> الجزائر العاصمة</p>
          </div>
        </div>

      </div>

      {/* حقوق النشر */}
      <div className="copyright">
        <p>© 2024 المنصة التعليمية الجزائرية. جميع الحقوق محفوظة.</p>
        <p className="dev-note">⚡ تم التطوير مع الحب للجزائر</p>
      </div>
    </footer>
  );
};

export default Footer;