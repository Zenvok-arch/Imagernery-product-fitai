import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for getting started with AI-generated workouts.',
    features: [
      '3 AI workouts per week',
      'Basic progress tracking',
      'Bodyweight exercises only',
      'Community support'
    ],
    cta: 'Start for Free',
    popular: false
  },
  {
    name: 'Pro',
    price: '$12',
    description: 'Everything you need to level up your fitness journey.',
    features: [
      'Unlimited AI workouts',
      'Advanced analytics & charts',
      'Equipment integrations',
      'Form correction tips',
      'Priority support'
    ],
    cta: 'Upgrade to Pro',
    popular: true
  },
  {
    name: 'Elite',
    price: '$29',
    description: 'For serious athletes who want maximum personalization.',
    features: [
      'Everything in Pro',
      '1-on-1 human coach review (monthly)',
      'Custom macro planning',
      'Wearable device syncing',
      'Early access to new features'
    ],
    cta: 'Go Elite',
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold tracking-tight uppercase text-xs mb-3">Pricing</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Simple, transparent pricing.
          </h3>
          <p className="text-lg text-slate-600">
            No hidden fees. Cancel anytime.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: tier.popular ? -10 : -4 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${
                tier.popular 
                  ? 'bg-slate-900 text-white border-slate-800 shadow-2xl shadow-slate-900/30 relative -mt-4 lg:-mt-8 lg:mb-8' 
                  : 'bg-white text-slate-900 border-slate-100 shadow-sm'
              } rounded-[2.5rem] p-8 border hover:shadow-xl transition-shadow`}
            >
              {tier.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <h4 className="text-2xl font-bold mb-2">{tier.name}</h4>
              <p className={`text-sm mb-6 h-10 ${tier.popular ? 'text-slate-400' : 'text-slate-500'}`}>{tier.description}</p>
              
              <div className="mb-8">
                <span className="text-5xl font-extrabold">{tier.price}</span>
                <span className={`font-medium ${tier.popular ? 'text-slate-400' : 'text-slate-500'}`}>/mo</span>
              </div>
              
              <ul className="space-y-4 mb-8 h-48">
                {tier.features.map((feature, i) => (
                  <li key={i} className={`flex items-start gap-3 ${tier.popular ? 'text-slate-300' : 'text-slate-600'}`}>
                    <Check size={20} className="text-blue-500 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={`w-full py-4 rounded-xl font-bold transition-transform hover:scale-105 active:scale-95 ${
                  tier.popular 
                    ? 'bg-white text-slate-900 hover:bg-blue-50 focus:outline-none' 
                    : 'bg-slate-900 text-white hover:bg-slate-800 focus:outline-none'
                }`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
