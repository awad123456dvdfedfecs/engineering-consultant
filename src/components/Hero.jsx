const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-primary to-secondary overflow-hidden">
      {/* خلفية مع تأثير ضبابي */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          {/* النص */}
          <div className="lg:w-1/2 text-center lg:text-right text-white">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              استشارات هندسية
              <span className="block text-accent">بخبرة تزيد عن 20 عاماً</span>
            </h1>
            <p className="text-lg md:text-xl mt-6 text-gray-200 leading-relaxed">
              نقدم حلولاً هندسية متكاملة في التصميم والإشراف وإدارة المشاريع، نضمن لك الجودة والالتزام بالمواصفات العالمية.
            </p>
            <div className="mt-8 flex gap-4 justify-center lg:justify-start">
              <a href="#contact" className="bg-accent text-primary px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition shadow-lg transform hover:scale-105 inline-block">
                اطلب استشارة مجانية
              </a>
              <a href="#projects" className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-primary transition shadow-lg">
                معرض الأعمال
              </a>
            </div>
          </div>

          {/* الصورة */}
          <div className="lg:w-1/2 flex justify-center">
            <img 
              src="https://i.postimg.cc/rprgCp0j/Gemini-Generated-Image-6xvach6xvach6xva.png" 
              alt="هندسة استشارات" 
              className="rounded-2xl shadow-2xl w-full max-w-lg transform hover:scale-105 transition duration-500"
            />
          </div>
        </div>
      </div>
      
      {/* زر التمرير للأسفل */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#services" className="text-white text-2xl">
          <i className="fas fa-chevron-down"></i>
        </a>
      </div>
    </section>
  );
};

export default Hero;