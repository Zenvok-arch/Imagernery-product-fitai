import { motion } from 'motion/react';
import { ArrowRight, PlayCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-50 via-white to-white" />
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[600px] bg-gradient-to-tr from-blue-100 to-purple-100 rounded-full blur-[100px] opacity-60 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider mb-6 w-fit"
            >
              <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
              New: AI Version 2.0
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]"
            >
              Train <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Smarter.</span><br/>
              Not Harder.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-slate-500 mb-10 max-w-lg leading-relaxed"
            >
              AI-powered workouts personalized for your body, goals, and available equipment. 
              Experience the future of home fitness today.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:shadow-xl transition-all group"
              >
                Get Started Free
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: 'white' }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-semibold text-slate-700 transition-colors"
              >
                <PlayCircle size={20} className="text-slate-400" />
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Testimonial Snippet */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 flex items-center gap-4 p-4 bg-white/50 rounded-2xl border border-slate-100 max-w-sm"
            >
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-slate-200">
                    <img 
                      src={`https://i.pravatar.cc/150?img=${i + 10}`} 
                      alt="User" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 font-medium">
                "Transformed my morning routine!" <br/>
                <span className="text-slate-800">— Alex R. & 2k+ others</span>
              </p>
            </motion.div>
          </div>

          {/* Right Column: Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="lg:col-span-5 relative"
          >
            <div className="bg-white p-4 sm:p-6 rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900">Today's Plan</h3>
                <span className="text-[10px] font-bold text-blue-600 px-2 py-1 bg-blue-50 rounded-full">45 MINS</span>
              </div>
              
              <div className="space-y-3 sm:space-y-4">
                {[
                  { id: '01', title: 'Dynamic Warm-up', sub: 'Mobility & Activation', active: false },
                  { id: '02', title: 'High Intensity Interval', sub: 'Core & Explosive Power', active: true },
                  { id: '03', title: 'Post-workout Stretch', sub: 'Recovery Focus', active: false },
                ].map((item) => (
                  <div 
                    key={item.id}
                    className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl border transition-all ${
                      item.active 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 border-transparent' 
                        : 'bg-slate-50 text-slate-900 border-slate-100'
                    }`}
                  >
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 ${
                      item.active ? 'bg-white/20' : 'bg-white border border-slate-200 text-blue-600'
                    }`}>
                      {item.id}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold leading-none mb-1 truncate">{item.title}</p>
                      <p className={`text-[10px] truncate ${item.active ? 'opacity-80' : 'text-slate-400'}`}>{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress Widget */}
              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-white border border-slate-100 shadow-xl rounded-2xl p-3 sm:p-4 w-28 sm:w-32 flex flex-col items-center">
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 mb-2 shrink-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-slate-100 stroke-[3]" />
                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-blue-600 stroke-[3]" strokeDasharray="75, 100" />
                  </svg>
                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-bold">75%</span>
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Daily Goal</span>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-2xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
