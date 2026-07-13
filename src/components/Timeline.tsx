import React from 'react';
import { motion } from 'motion/react';
import { FormInput, MapPin, CalendarDays, Camera, Link, Video, Rocket } from 'lucide-react';

export default function Timeline() {
  const steps = [
    {
      day: 'Day 1',
      title: 'Apply & Align',
      icon: FormInput,
      description: 'Fill out our 10-minute onboarding application. We review credentials and match your style goals.',
      detail: 'Intake auto-pipes to your pipeline dashboard.'
    },
    {
      day: 'Day 2',
      title: 'Premium Venue Match',
      icon: MapPin,
      description: 'Get matched with our venue partners (rooftops, luxury lofts, parks) at zero upfront cost to you.',
      detail: 'No lease negotiations required.'
    },
    {
      day: 'Day 3',
      title: 'Stripe & Booking Integration',
      icon: CalendarDays,
      description: 'We wire up your custom scheduling calendars and link your Stripe account for Friday payouts.',
      detail: 'Automated SMS/email reminders set up.'
    },
    {
      day: 'Day 4',
      title: 'Intro Photoshoot',
      icon: Camera,
      description: 'We sponsor and coordinate a 1-hour professional photoshoot to capture high-ticket brand assets.',
      detail: 'Cost fully covered by BABAYOGA.'
    },
    {
      day: 'Day 5',
      title: 'Custom Booking Page Live',
      icon: Link,
      description: 'Your bio, scheduling link, class packages, and booking page go live on the BABAYOGA directory.',
      detail: 'Optimized for mobile-first checkout.'
    },
    {
      day: 'Day 6',
      title: 'Film Your First Session',
      icon: Video,
      description: 'Teach your inaugural class. Our event crew assists with check-in, set-up, and films video clips.',
      detail: 'Event crew arrives 45 mins early.'
    },
    {
      day: 'Day 7',
      title: 'Launch & Content Multiplier',
      icon: Rocket,
      description: 'Receive your 10 polished vertical videos and 5 Canva graphics. We launch your promo across our local guides.',
      detail: 'Content engine delivers in 48 hours.'
    }
  ];

  return (
    <div className="w-full py-20 bg-[#f9f7f2] border-t border-b border-[#1a1a1a]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            7-Day Launch Timeline
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#1a1a1a]">
            FROM SOLO TO SCALABLE
          </h2>
          <p className="font-sans text-sm text-[#5a5a5a] mt-4 max-w-lg mx-auto font-light leading-relaxed">
            We build and launch your local booking pages, photoshoots, and marketing pipelines in one week.
          </p>
        </div>

        {/* Timeline Line */}
        <div className="relative border-l border-[#1a1a1a] ml-4 md:ml-32 py-4 space-y-12">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.day}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative pl-8 md:pl-12 group"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[17px] top-1 bg-[#1a1a1a] text-[#f9f7f2] w-8 h-8 rounded-full border border-[#f9f7f2] flex items-center justify-center transition-all group-hover:scale-110">
                  <Icon className="w-4 h-4" />
                </div>

                {/* Day label on left (desktop only) */}
                <div className="hidden md:block absolute -left-28 top-1.5 w-20 text-right font-sans text-xs font-bold uppercase tracking-[0.15em] text-[#1a1a1a]">
                  {step.day}
                </div>

                {/* Content Card */}
                <div className="bg-[#e5e2d9]/40 border border-[#1a1a1a] p-6 hover:bg-[#e5e2d9]/60 transition-colors">
                  <div className="md:hidden font-sans text-xs font-bold uppercase tracking-wider text-[#5a5a5a] mb-1">
                    {step.day}
                  </div>
                  <h3 className="font-serif text-xl text-[#1a1a1a] mb-2">{step.title}</h3>
                  <p className="font-sans text-sm text-[#5a5a5a] font-light leading-relaxed mb-3">
                    {step.description}
                  </p>
                  <div className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold text-[#1a1a1a] uppercase tracking-wider bg-[#f9f7f2] px-2 py-0.5 border border-[#1a1a1a]/20">
                    <span className="w-1 h-1 rounded-full bg-[#1a1a1a]" />
                    {step.detail}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
