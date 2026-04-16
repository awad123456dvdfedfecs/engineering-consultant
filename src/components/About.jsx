import { FaBuilding, FaUsers, FaTrophy } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img
              src="https://i.postimg.cc/HLX48PRt/Copilot-20260416-111050.png"
              alt="فريق العمل"
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
          <div className="md:w-1/2 text-right">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">من نحن</h2>
            <div className="w-20 h-1 bg-accent rounded-full mb-6"></div>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              تأسس مكتب **"إتقان للاستشارات الهندسية"** عام 2005، ليصبح اليوم أحد أبرز المكاتب في المملكة بفضل التزامه بأعلى معايير الجودة والابتكار.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              يضم فريقنا نخبة من المهندسين والمستشارين ذوي الخبرات المحلية والدولية، نعمل معاً لتقديم حلول هندسية مستدامة تلبي تطلعات عملائنا.
            </p>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-bg-light p-4 rounded-xl">
                <FaBuilding className="text-4xl text-accent mx-auto mb-2" />
                <span className="text-2xl font-bold text-primary block">+200</span>
                <p className="text-gray-600 text-sm">مشروع منجز</p>
              </div>
              <div className="bg-bg-light p-4 rounded-xl">
                <FaUsers className="text-4xl text-accent mx-auto mb-2" />
                <span className="text-2xl font-bold text-primary block">+50</span>
                <p className="text-gray-600 text-sm">مهندس خبير</p>
              </div>
              <div className="bg-bg-light p-4 rounded-xl">
                <FaTrophy className="text-4xl text-accent mx-auto mb-2" />
                <span className="text-2xl font-bold text-primary block">12</span>
                <p className="text-gray-600 text-sm">جائزة هندسية</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;