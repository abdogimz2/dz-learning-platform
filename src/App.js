import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/common/Navbar/Navbar';
import Footer from './components/common/Footer/Footer';

function App() {
  // حالة لزر التمرير للأعلى
  const [showScrollTop, setShowScrollTop] = useState(false);

  // تأثير للتحقق من التمرير
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // دالة للتمرير للأعلى
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="App">
      {/* Navbar في الأعلى */}
      <Navbar />
      
      {/* المحتوى الرئيسي */}
      <main className="main-content">
        
        {/* قسم البطل (Hero) */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="hero-icon">🎓</span>
              المنصة التعليمية الجزائرية
            </h1>
            
            <p className="hero-subtitle">
              منصة متكاملة للتعلم والاختبارات لجميع المستويات الدراسية
              في الجزائر
            </p>
            
            <p className="hero-description">
              نوفر لك بيئة تعليمية تفاعلية تحتوي على دروس مفصلة، 
              اختبارات تقييمية، ونظام تحفيزي لتحقيق أفضل النتائج.
            </p>
            
            <div className="hero-buttons">
              <button className="btn-primary">
                <span className="btn-icon">🚀</span>
                ابدأ التعلم الآن
              </button>
              <button className="btn-secondary">
                <span className="btn-icon">📚</span>
                تصفح المواد
              </button>
            </div>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">درس تعليمي</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">سؤال اختباري</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">دعم متواصل</div>
            </div>
          </div>
        </section>
        
        {/* قسم الميزات */}
        <section className="features-section">
          <h2 className="section-title">لماذا تختار منصتنا؟</h2>
          <p className="section-subtitle">
            نقدم حلولاً تعليمية مبتكرة تناسب جميع الاحتياجات
          </p>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3 className="feature-title">مواد شاملة</h3>
              <p className="feature-description">
                جميع المواد الدراسية للمرحلة المتوسطة والثانوية
                مع تحديث مستمر للمحتوى
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3 className="feature-title">اختبارات تفاعلية</h3>
              <p className="feature-description">
                آلاف الأسئلة مع التصحيح التلقائي والتقييم الفوري
                لأداء الطالب
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3 className="feature-title">نظام تحفيزي</h3>
              <p className="feature-description">
                كسب النقاط، المنافسة على الصدارة، ومكافآت
                لتحفيز الاستمرارية
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">👨‍🏫</div>
              <h3 className="feature-title">محتوى مميز</h3>
              <p className="feature-description">
                دروس فيديو عالية الجودة، نصوص ميسرة، وأمثلة
                تطبيقية
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">منصات متعددة</h3>
              <p className="feature-description">
                وصول سهل من الحاسوب، اللوحي، أو الهاتف الذكي
                في أي وقت
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💼</div>
              <h3 className="feature-title">مهني ومعتمد</h3>
              <p className="feature-description">
                محتوى معتمد من مختصين تربويين ومتوافق مع
                المناهج الرسمية
              </p>
            </div>
          </div>
        </section>
        
        {/* قسم المستويات الدراسية */}
        <section className="levels-section">
          <h2 className="section-title">المستويات المتاحة</h2>
          
          <div className="levels-container">
            <div className="level-card middle-level">
              <div className="level-header">
                <h3>التعليم المتوسط</h3>
                <span className="level-grade">السنة 1-4</span>
              </div>
              <ul className="level-subjects">
                <li>الرياضيات</li>
                <li>اللغة العربية</li>
                <li>اللغة الفرنسية</li>
                <li>اللغة الإنجليزية</li>
                <li>العلوم الطبيعية</li>
                <li>الفيزياء</li>
                <li>التاريخ والجغرافيا</li>
                <li>التربية الإسلامية</li>
                <li>التربية المدنية</li>
                <li>التربية الفنية</li>
                <li>الإعلام الآلي</li>
              </ul>
              <button className="level-btn">تصفح المواد</button>
            </div>
            
            <div className="level-card highschool-level">
              <div className="level-header">
                <h3>التعليم الثانوي</h3>
                <span className="level-grade">السنة 1-3</span>
              </div>
              <div className="specialties">
                <div className="specialty">
                  <h4>شعبة علوم</h4>
                  <ul>
                    <li>الرياضيات</li>
                    <li>الفيزياء</li>
                    <li>العلوم الطبيعية</li>
                  </ul>
                </div>
                <div className="specialty">
                  <h4>شعبة آداب</h4>
                  <ul>
                    <li>الفلسفة</li>
                    <li>التاريخ والجغرافيا</li>
                    <li>اللغات الأجنبية</li>
                  </ul>
                </div>
                <div className="specialty">
                  <h4>شعبة تسيير</h4>
                  <ul>
                    <li>الاقتصاد</li>
                    <li>التسيير</li>
                    <li>المحاسبة</li>
                  </ul>
                </div>
              </div>
              <button className="level-btn">تصفح التخصصات</button>
            </div>
          </div>
        </section>
        
        {/* قسم دعوة للعمل */}
        <section className="cta-section">
          <div className="cta-content">
            <h2 className="cta-title">جاهز لبدء رحلتك التعليمية؟</h2>
            <p className="cta-text">
              انضم إلى آلاف الطلاب الذين يستفيدون من منصتنا يومياً
            </p>
            <div className="cta-buttons">
              <button className="cta-btn-primary">
                سجل حساباً جديداً
              </button>
              <button className="cta-btn-secondary">
                تعرف على العروض
              </button>
            </div>
          </div>
        </section>
        
      </main>
      
      {/* Footer في الأسفل */}
      <Footer />

      {/* زر التمرير للأعلى */}
      {showScrollTop && (
        <button 
          className="scroll-top-btn"
          onClick={scrollToTop}
          aria-label="التمرير إلى الأعلى"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default App;