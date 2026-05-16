import { motion } from 'framer-motion';
import { FaCode, FaLayerGroup, FaClock } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import mypic from '../assets/mypic.png';
const About = () => {
  const stats = [
    { icon: FaCode, label: 'Projects Completed', value: portfolioData.stats.projects },
    { icon: FaLayerGroup, label: 'Technologies', value: portfolioData.stats.technologies },
    { icon: FaClock, label: 'Experience', value: portfolioData.stats.experience },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden glass glow-effect">
                <img
                  src={mypic}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-primary to-secondary rounded-full blur-xl opacity-50" />
            </div>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              {portfolioData.name}
            </h3>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Full Stack Developer focused on creating modern, responsive, and user-friendly web applications. I specialize in React.js, Node.js, Express.js, MongoDB, Tailwind CSS, and frontend animations. I enjoy solving real-world problems through clean design and efficient development.

            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">

              Currently, I’m working on multiple academic and personal projects, including management systems and modern web platforms, while continuously improving my skills in both frontend and backend development. My goal is to build impactful digital solutions with professional UI/UX and scalable functionality.
            </p>


            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass rounded-xl p-4 text-center hover:bg-white/10 transition-all"
                  whileHover={{ scale: 1.05 }}
                >
                  <stat.icon className="text-primary text-2xl mx-auto mb-2" />
                  <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
