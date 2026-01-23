import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/common/Navbar/Navbar';
import Footer from './components/common/Footer/Footer';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TypeAnimation } from 'react-type-animation';
import { animated, useSpring } from 'react-spring';
import ParticleBackground from './components/common/Particles/ParticleBackground';

// مكون الزر المتحرك - النسخة المصححة
const AnimatedButton = ({ children, type }) => {
  const [hovered, setHovered] = useState(false);
  
  // استخدم useState بدل useSpring للتبسيط
  const buttonStyle = {
    backgroundColor: type === 'primary' ? '#00A859' : 'transparent',
    color: type === 'primary' ? 'white' : '#00A859',
    border: type === 'primary' ? 'none' : '2px solid #00A859',
    padding: '15px 35px',
    fontSize: '1.1rem',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    fontFamily: "'Cairo', sans-serif",
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    transform: hovered ? 'scale(1.05)' : 'scale(1)',
    boxShadow: hovered 
      ? '0 15px 30px rgba(0, 168, 89, 0.3)' 
      : '0 5px 15px rgba(0, 168, 89, 0.2)'
  };

  return (
    <button
      className={type === 'primary' ? 'btn-primary' : 'btn-secondary'}
      style={buttonStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </button>
  );
};

// مكون الإحصائيات المتحركة - النسخة المصححة
const StatItem = ({ number, label, delay }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setCount(parseInt(number));
      }, delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [inView, number, delay]);

  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-number">
        {count}
        {number.includes('/') && '/'}
        {number.includes('+') && '+'}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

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
        
{/* قسم البطل (Hero) - النسخة الخيالية */}
<motion.section 
  className="hero-section"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}
>
  {/* الجسيمات المتحركة */}
  <ParticleBackground />
  
  <div className="hero-content">
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.8 }}
    >
      <h1 className="hero-title">
        <span className="hero-icon">🎓</span>
        <TypeAnimation
          sequence={[
            'المنصة التعليمية الجزائرية',
            1000,
            'منصة المستقبل التعليمي',
            1000,
            'بوابتك للتميز الدراسي',
            1000
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
        />
      </h1>
    </motion.div>
    
    <motion.p 
      className="hero-subtitle"
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.8 }}
    >
      منصة متكاملة للتعلم والاختبارات لجميع المستويات الدراسية
    </motion.p>
    
    <motion.p 
      className="hero-description"
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.8 }}
    >
      نوفر لك بيئة تعليمية تفاعلية تحتوي على دروس مفصلة، 
      اختبارات تقييمية، ونظام تحفيزي لتحقيق أفضل النتائج.
    </motion.p>
    
    <motion.div 
      className="hero-buttons"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.8 }}
    >
      <AnimatedButton type="primary">
        <span className="btn-icon">🚀</span>
        ابدأ التعلم الآن
      </AnimatedButton>
      
      <AnimatedButton type="secondary">
        <span className="btn-icon">📚</span>
        تصفح المواد
      </AnimatedButton>
    </motion.div>
  </div>
  
  <motion.div 
    className="hero-stats"
    initial={{ y: 50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 1, duration: 0.8 }}
  >
    <StatItem number="500+" label="درس تعليمي" delay={1.2} />
    <StatItem number="1000+" label="سؤال اختباري" delay={1.4} />
    <StatItem number="24/7" label="دعم متواصل" delay={1.6} />
  </motion.div>
</motion.section>
        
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