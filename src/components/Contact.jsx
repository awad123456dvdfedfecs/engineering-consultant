import { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });
    if (response.ok) {
      setSubmitted(true);
      e.target.reset();
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">تواصل معنا</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          <p className="text-gray-600 mt-4">يسعدنا خدمتك، اترك رسالة وسنرد عليك خلال 24 ساعة.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-10">
          <div className="md:w-1/3 bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">معلومات الاتصال</h3>
            <div className="space-y-5">
              <div className="flex items-center gap-4"><FaPhoneAlt className="text-amber-500 text-xl" /><span className="text-gray-700">+966 12 345 6789</span></div>
              <div className="flex items-center gap-4"><FaEnvelope className="text-amber-500 text-xl" /><span className="text-gray-700">info@engconsult.sa</span></div>
              <div className="flex items-center gap-4"><FaMapMarkerAlt className="text-amber-500 text-xl" /><span className="text-gray-700">الرياض - طريق الملك فهد، برج الأعمال</span></div>
              <div className="flex items-center gap-4"><FaClock className="text-amber-500 text-xl" /><span className="text-gray-700">الأحد - الخميس: 9ص - 6م</span></div>
            </div>
          </div>
          <div className="md:w-2/3 bg-white p-8 rounded-2xl shadow-lg">
            {submitted && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">تم إرسال رسالتك بنجاح، سنتواصل معك قريباً.</div>}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input type="text" name="name" placeholder="الاسم الكامل" required className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800" />
                <input type="email" name="email" placeholder="البريد الإلكتروني" required className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800" />
              </div>
              <input type="text" name="subject" placeholder="عنوان الرسالة" required className="w-full p-3 border border-gray-300 rounded-lg" />
              <textarea name="message" rows="5" placeholder="نص الرسالة..." required className="w-full p-3 border border-gray-300 rounded-lg"></textarea>
              <button type="submit" className="bg-blue-800 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-900 transition shadow-md w-full md:w-auto">إرسال الرسالة</button>
            </form>
          </div>
        </div>
        {/* خريطة Google */}
        <div className="mt-12 rounded-2xl overflow-hidden shadow-xl">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.123456789!2d46.6753!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f038c1e3b9f8b%3A0x9e3b4c5d6e7f8a9b!2sKing%20Fahd%20Road%2C%20Riyadh!5e0!3m2!1sen!2ssa!4v1612345678901!5m2!1sar!2ssa" width="100%" height="300" style={{border:0}} allowFullScreen="" loading="lazy"></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;