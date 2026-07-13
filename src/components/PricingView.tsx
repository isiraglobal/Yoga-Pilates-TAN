import React from 'react';
import { motion } from 'motion/react';
import { Check, Shield, Info, ArrowRight } from 'lucide-react';

interface PricingViewProps {
  onNavigate: (tab: string) => void;
}

export default function PricingView({ onNavigate }: PricingViewProps) {
  const plans = [
    {
      name: 'ESSENTIAL',
      price: '$140',
      period: 'monthly',
      description: 'Ideal for those seeking to integrate alignment sessions into an existing training or running routine.',
      features: [
        '4 Studio sessions per month',
        'Valid for Yoga & Mat Pilates sessions',
        'Online portal slot scheduling',
        '14-day early booking window',
        'Complimentary locker & high-grip mat service'
      ],
      popular: false
    },
    {
      name: 'THE COLLECTIVE',
      price: '$260',
      period: 'monthly',
      description: 'Our most sought-after membership. Cultivate a disciplined, consistent twice-weekly practice.',
      features: [
        '8 Studio sessions per month',
        'Valid for all sessions including Reformer Pilates',
        '1 Guest pass per month',
        '10% Discount on Summer Intensives & masterclasses',
        '21-day early booking window',
        'Priority studio waitlist status'
      ],
      popular: true
    },
    {
      name: 'UNLIMITED SPACE',
      price: '$420',
      period: 'monthly',
      description: 'Complete, unrestrained access to the physical space. Hone your biomechanics daily.',
      features: [
        'Unlimited Yoga, Mat & Reformer sessions',
        'Max 1 session scheduled per day',
        '2 Guest passes per month',
        '20% Discount on all masterclasses & guest lectures',
        '30-day early booking window',
        'Complimentary luxury linen & spring water service'
      ],
      popular: false
    }
  ];

  const packageRates = [
    { title: 'Single Studio Session (Yoga or Mat)', price: '$40', desc: 'Valid for 30 days.' },
    { title: 'Single Reformer Station', price: '$45', desc: 'Valid for 30 days.' },
    { title: '5-Session Reformer Block', price: '$210', desc: 'Saves $15. Valid for 90 days.' },
    { title: '10-Session Studio Block', price: '$360', desc: 'Saves $40. Valid for 180 days.' }
  ];

  return (
    <div className="w-full bg-background">
      {/* Page Title Header */}
      <section className="py-20 md:py-32 border-b border-[#1a1a1a] bg-[#e5e2d9]">
        <div className="px-6 md:px-16 max-w-7xl mx-auto">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            Financial Terms
          </span>
          <h1 className="font-serif text-[44px] md:text-[68px] leading-tight text-[#1a1a1a]">
            STUDIO PLANS.
          </h1>
          <p className="font-sans text-sm md:text-base text-[#5a5a5a] max-w-2xl leading-relaxed mt-6 font-light">
            Transparent, simple pricing with zero initiation fees or hidden surcharges. Select a frequency that matches your dedication level.
          </p>
        </div>
      </section>

      {/* Main Pricing Cards */}
      <section className="py-20 md:py-32 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {plans.map((plan, idx) => {
            const colSpan = plan.popular ? 'lg:col-span-5' : 'lg:col-span-3';
            const animationX = idx === 1 ? 0 : idx === 0 ? -20 : 20;
            return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, x: animationX }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className={`${colSpan} flex flex-col justify-between p-8 border ${
                plan.popular 
                  ? 'border-[#1a1a1a] bg-[#e5e2d9]/15 ring-1 ring-[#1a1a1a]' 
                  : 'border-[#1a1a1a] bg-[#f9f7f2] hover:bg-[#e5e2d9]/10'
              } transition-all relative`}
            >
              {plan.popular && (
                <span className="absolute top-0 right-8 transform -translate-y-1/2 bg-[#1a1a1a] text-[#f9f7f2] text-[9px] font-bold tracking-widest uppercase px-3 py-1">
                  RECOMMENDED
                </span>
              )}

              <div>
                <span className="font-sans text-xs font-bold tracking-[0.2em] text-[#5a5a5a] uppercase">
                  {plan.name}
                </span>
                <div className="flex items-baseline gap-1 mt-4 mb-3">
                  <span className="font-serif text-5xl md:text-6xl font-medium text-[#1a1a1a]">{plan.price}</span>
                  <span className="font-sans text-xs text-[#5a5a5a] font-light">/{plan.period}</span>
                </div>
                <p className="font-sans text-xs md:text-sm text-[#5a5a5a] mb-8 leading-relaxed font-light">
                  {plan.description}
                </p>

                <div className="w-full h-px bg-[#e5e2d9] mb-8" />

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex gap-3 text-xs md:text-sm text-[#1a1a1a]">
                      <Check className="w-4 h-4 text-[#1a1a1a] shrink-0 mt-0.5" />
                      <span className="font-light">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  onClick={() => onNavigate('classes')}
                  className={`w-full py-4 font-sans text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer text-center flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-[#1a1a1a] text-[#f9f7f2] hover:bg-[#2e2e2e]'
                      : 'border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#e5e2d9]'
                  }`}
                >
                  <span>Begin Practice</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
            );
          })}
        </div>
      </section>

      {/* Package Rates / Ala Carte */}
      <section className="bg-[#e5e2d9] py-20 md:py-32 border-t border-b border-[#1a1a1a]">
        <div className="px-6 md:px-16 max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-[#1a1a1a] mb-4">FLEXIBLE RATES</h2>
            <div className="w-16 h-0.5 bg-[#1a1a1a] mx-auto" />
            <p className="font-sans text-xs md:text-sm text-[#5a5a5a] mt-4 uppercase tracking-widest">
              No commitment, pure physical discipline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packageRates.map((pkg) => (
              <div key={pkg.title} className="p-6 border border-[#1a1a1a] bg-[#f9f7f2] flex flex-col justify-between">
                <div>
                  <h4 className="font-serif text-lg text-[#1a1a1a] mb-1">{pkg.title}</h4>
                  <p className="font-sans text-[11px] text-[#5a5a5a] uppercase tracking-wider mb-4">{pkg.desc}</p>
                </div>
                <div className="font-serif text-3xl text-[#1a1a1a] mt-2">
                  {pkg.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-20 md:py-32 px-6 md:px-16 max-w-3xl mx-auto">
        <h3 className="font-serif text-2xl md:text-3xl text-[#1a1a1a] mb-8 text-center">STUDIO TERMS & DISCIPLINE</h3>
        <div className="space-y-6">
          <div className="flex gap-4 p-5 border border-[#1a1a1a] bg-[#f9f7f2]">
            <Shield className="w-5 h-5 text-[#1a1a1a] shrink-0 mt-1" />
            <div>
              <h5 className="font-serif text-lg text-[#1a1a1a] mb-1">CANCELLATION INTEGRITY</h5>
              <p className="font-sans text-xs md:text-sm text-[#5a5a5a] leading-relaxed font-light">
                We maintain an absolute 12-hour cancellation window. Because our classes are small (8-15 clients max), a late cancel directly impacts fellow practitioners on the waitlist. Late cancellations or no-shows deduct a session or incur a $20 fee.
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-5 border border-[#1a1a1a] bg-[#f9f7f2]">
            <Info className="w-5 h-5 text-[#1a1a1a] shrink-0 mt-1" />
            <div>
              <h5 className="font-serif text-lg text-[#1a1a1a] mb-1">SUSPENSION & HOLDS</h5>
              <p className="font-sans text-xs md:text-sm text-[#5a5a5a] leading-relaxed font-light">
                Monthly memberships can be frozen up to 14 days per semester free of charge for travel, study or medical recovery. Request must be submitted via portal 7 days in advance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
