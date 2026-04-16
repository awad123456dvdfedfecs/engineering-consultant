// src/components/Projects.jsx
const Projects = () => {
  // مصفوفة تحتوي على بيانات المشاريع (الصورة، العنوان، التصنيف)
  const projectsData = [
    {
      title: 'برج الأعمال - الرياض',
      category: 'إنشائي',
      image: 'https://i.postimg.cc/hjR7dLdS/brj.jpg',
    },
    {
      title: 'الجسر',
      category: 'بنية تحتية',
      image: 'https://i.postimg.cc/zX2bjZgt/jsr.png',
    },
    {
      title: 'مجمع سكني فاخر - جدة',
      category: 'معماري',
      image: 'https://i.postimg.cc/3NJNXnJQ/mjm-skny-fakhr.png',
    },
    {
      title: 'مستشفى التخصصي - الدمام',
      category: 'صحي',
      image: 'https://i.postimg.cc/1td2Bzy4/Copilot-20260416-120535.png',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* عنوان القسم مع التصميم نفسه */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary">أحدث مشاريعنا</h2>
          <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            نفخر بإنجازاتنا في مختلف المجالات، ونضع ثقتكم أمام أعيننا.
          </p>
        </div>

        {/* شبكة عرض المشاريع: 1 عمود في الجوال، 2 على الأجهزة المتوسطة، 4 على الشاشات الكبيرة */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectsData.map((project, idx) => (
            // كل عنصر من عناصر الشبكة
            <div key={idx} className="group relative overflow-hidden rounded-xl shadow-lg">
              {/* صورة المشروع مع تأثير التكبير عند المرور عليها */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
              />
              {/* تراكب شفاف ونص المشروع في أسفل الصورة */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                <h3 className="text-white text-xl font-bold">{project.title}</h3>
                <p className="text-accent font-semibold">{project.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;