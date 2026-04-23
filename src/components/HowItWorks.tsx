import { motion } from 'motion/react';
import img1 from '../assets/img1.jpeg';
import img2 from '../assets/img2.jpeg';
import img3 from '../assets/img3.jpeg';

const steps = [
  {
    number: '01',
    title: 'Enter your goal',
    description: 'Tell us if you want to lose weight, build muscle, or improve endurance.',
    image: img1
  },
  {
    number: '02',
    title: 'Get AI-generated plan',
    description: 'Our engine computes the optimal exercises, sets, and rest times for your body.',
    image: img2
  },
  {
    number: '03',
    title: 'Track progress',
    description: 'Log your reps. We adjust tomorrow’s workout based on how you did today.',
    image: img3
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 md:w-2/3">
          <h2 className="text-blue-400 font-bold tracking-tight uppercase text-xs mb-3">How It Works</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            From setup to sweat in minutes.
          </h3>
          <p className="text-lg text-slate-400">
            No complex onboarding or endless surveys. Just pure functionality designed to get you moving.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-[150px] left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden mb-8 border border-slate-800 shadow-2xl relative group aspect-[4/3]">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Number Badge */}
                <div className="absolute top-4 left-4 z-20 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  {step.number}
                </div>
              </div>

              <h4 className="text-2xl font-semibold mb-3">{step.title}</h4>
              <p className="text-slate-400 leading-relaxed text-lg">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
