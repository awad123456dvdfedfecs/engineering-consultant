// src/components/Footer.jsx
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-12 pb-6">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">إتقان الهندسية</h3>
            <p className="text-gray-300 text-sm">شركاؤك في النجاح الهندسي، نقدم حلولاً مبتكرة ومستدامة.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#home" className="hover:text-accent">الرئيسية</a></li>
              <li><a href="#services" className="hover:text-accent">خدماتنا</a></li>
              <li><a href="#projects" className="hover:text-accent">مشاريعنا</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">الخدمات</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>التصميم الهندسي</li>
              <li>الإشراف على التنفيذ</li>
              <li>إدارة المشاريع</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">تابعنا</h4>
            <div className="flex gap-4 text-xl">
              <a href="#" className="hover:text-accent"><FaFacebookF /></a>
              <a href="#" className="hover:text-accent"><FaTwitter /></a>
              <a href="#" className="hover:text-accent"><FaLinkedinIn /></a>
              <a href="#" className="hover:text-accent"><FaInstagram /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} إتقان الهندسية. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
};

export default Footer;