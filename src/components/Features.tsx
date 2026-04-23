import { motion } from 'motion/react';
import { Brain, LineChart, Dumbbell, Zap, Bell, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI Workout Generator',
    description: 'Dynamic routines that adapt to your progress, fatigue levels, and feedback in real-time.',
  },
  {
    icon: LineChart,
    title: 'Progress Tracking',
    description: 'Beautiful charts and metrics that help you visualize your strength and endurance gains.',
  },
  {
    icon: Dumbbell,
    title: 'No Equipment Needed',
    description: 'Start with bodyweight limits or input your home gym gear. We tailor the exercises to match.',
  },
  {
    icon: Zap,
    title: 'Smart Recommendations',
    description: 'Personalized warm-ups, cool-downs, and stretching protocols based on your specific workout.',
  },
  {
    icon: Bell,
    title: 'Daily Reminders',
    description: 'Gentle nudges to keep you consistent without feeling overwhelmed or strictly scheduled.',
  },
  {
    icon: ShieldCheck,
    title: 'Form Correction Checks',
    description: 'Learn exactly how to perform movements safely with our growing library of biomechanical tips.',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold tracking-tight uppercase text-xs mb-3">Features</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Everything you need. Nothing you don't.
          </h3>
          <p className="text-lg text-slate-600">
            We stripped away the noise to give you a clean, focused, and incredibly smart workout companion.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/40 transition-shadow duration-300 group cursor-default"
            >
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon size={24} />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
