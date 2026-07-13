import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Check, CheckSquare, MessageSquare, ChevronDown, Video, ShieldAlert, Award, Instagram, Flame, Layout } from 'lucide-react';
import Timeline from './Timeline';
import PricingRevenue from './PricingRevenue';

interface HomeViewProps {
  onNavigate: (tab: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const benefits = [
    { title: 'Free Venue Access', desc: 'Pre-negotiated premium spaces: lofts, rooftops, parks, and high-end studios at zero cost.', icon: Layout },
    { title: 'Stripe & Calendly Setup', desc: 'Done-for-you custom booking configuration, tax compliance, and automated payouts.', icon: Check },
    { title: 'Branded Marketing Flyers', desc: 'Bespoke high-fidelity digital and print flyer designs tailored to your aesthetic.', icon: Sparkles },
    { title: 'Intro Photoshoot', desc: 'A sponsored 1-hour professional session to build your premium content library.', icon: Award },
    { title: '10 vertical video clips/mo', desc: 'High-performing social clips with trending audios and captions ready to publish.', icon: Video },
    { title: 'Local Event Crew', desc: '1-2 trained helpers on-site to handle check-in, set-up, and client greetings.', icon: Flame },
    { title: 'Cross-Channel Promo', desc: 'Feature spots in local city guides, platform newsletters, and direct retargeting campaigns.', icon: MessageSquare }
  ];

  const faqs = [
    { q: 'How does the venue matching work?', a: 'We partner with beautiful properties that have unused morning/evening capacity. We coordinate the scheduling and cover all venue costs out of the platform fee.' },
    { q: 'What is the 3-strike rule?', a: 'To protect client experience and brand trust, we enforce strict guidelines: arrive 15 min early, teach full 60 min, keep spaces clean, and never cancel <24h. Three violations will pause your booking page.' },
    { q: 'When and how do I get paid?', a: 'All client payouts are processed automatically and deposited directly into your connected Stripe account every Friday morning. No invoicing required.' },
    { q: 'Do I keep the rights to my filmed content?', a: 'Yes. Content rights are non-exclusive. You are free to post, distribute, or repurpose any videos filmed during classes.' }
  ];

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="w-full bg-[#f9f7f2]">
      {/* 1. Hero Section */}
      <section className="relative h-[800px] md:h-[850px] w-full flex items-center overflow-hidden border-b border-[#1a1a1a]">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center transition-transform duration-1000 scale-100 hover:scale-105 opacity-85"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2000&auto=format&fit=crop')`
            }}
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#1a1a1a]/70 via-[#1a1a1a]/40 to-transparent" />
        </div>
        
        <div className="relative z-10 px-6 md:px-16 max-w-7xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-2xl text-[#f9f7f2]"
          >
            <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-[#dad7ce] bg-[#1a1a1a] px-3 py-1 inline-block mb-6">
              BABAYOGA • Pilates Partner Platform
            </span>
            <h1 className="font-serif text-[42px] md:text-[72px] leading-none mb-6 uppercase tracking-tight">
              FROM SOLO TEACHER<br />TO SCALABLE BRAND.
            </h1>
            <p className="font-sans text-base md:text-lg text-[#dad7ce] mb-8 max-w-lg leading-relaxed font-light">
              Free venues. Done-for-you content. Weekly payouts. You teach — we run the rest. The ultimate growth engine for Pilates pros.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('onboarding')}
                className="bg-[#f9f7f2] hover:bg-[#e5e2d9] text-[#1a1a1a] px-8 py-4 font-sans text-xs font-bold uppercase tracking-widest transition-all cursor-pointer border border-[#1a1a1a]"
              >
                Become an Instructor
              </button>
              <button
                onClick={() => onNavigate('classes')}
                className="bg-transparent hover:bg-[#f9f7f2]/10 text-[#f9f7f2] px-8 py-4 font-sans text-xs font-bold uppercase tracking-widest transition-all cursor-pointer border border-[#f9f7f2]"
              >
                Find a Class
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. 7-Day Timeline */}
      <Timeline />

      {/* 3. Instructor Benefits Section */}
      <section className="py-20 md:py-32 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            Core Infrastructure
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#1a1a1a]">
            WHAT WE PROVIDE
          </h2>
          <p className="font-sans text-sm text-[#5a5a5a] mt-4 max-w-md mx-auto font-light leading-relaxed">
            We cover the upfront marketing, tech, and production costs so you can launch at absolute zero risk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="p-6 border border-[#1a1a1a] bg-[#f9f7f2] hover:bg-[#e5e2d9]/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="bg-[#1a1a1a] text-[#f9f7f2] w-9 h-9 flex items-center justify-center mb-4">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-lg text-[#1a1a1a] mb-2">{b.title}</h3>
                  <p className="font-sans text-xs text-[#5a5a5a] leading-relaxed font-light">
                    {b.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4 & 5. Revenue model & Services */}
      <PricingRevenue />

      {/* 6. Content Engine Differentiator */}
      <section className="py-20 md:py-32 bg-[#e5e2d9]/40 border-t border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
                The Differentiator
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-[#1a1a1a] leading-tight">
                THE CONTENT MULTIPLIER ENGINE
              </h2>
              <p className="font-sans text-sm text-[#5a5a5a] mt-6 leading-relaxed font-light">
                Creating vertical videos takes hours. Our Content Engine automates it entirely. You teach one class, and we deliver a complete publication calendar.
              </p>
              
              <div className="mt-8 space-y-4">
                <div className="flex gap-3 text-xs text-[#1a1a1a]">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" />
                  <span><strong>AI Slicing:</strong> Clips automatically parsed through OpusClip/CapCut workflow.</span>
                </div>
                <div className="flex gap-3 text-xs text-[#1a1a1a]">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" />
                  <span><strong>SEO Optimised:</strong> Captions + trending audios + custom watermark logo added.</span>
                </div>
                <div className="flex gap-3 text-xs text-[#1a1a1a]">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" />
                  <span><strong>Turnaround:</strong> 10 polished vertical videos + 5 Canva statics + txt captions sent in 48 hours.</span>
                </div>
              </div>
            </div>

            {/* Visual Loop Diagram */}
            <div className="border border-[#1a1a1a] bg-[#f9f7f2] p-8 md:p-10 space-y-6">
              <span className="font-sans text-[10px] font-bold text-[#5a5a5a] tracking-widest uppercase block border-b border-[#1a1a1a]/15 pb-2">
                Loop Architecture: "1 Class → 10 Videos"
              </span>

              <div className="space-y-4 font-sans text-xs text-[#1a1a1a]">
                <div className="p-3 border border-[#1a1a1a] bg-[#e5e2d9]/40 flex items-center justify-between">
                  <span><strong>STEP 1:</strong> Film 60-min session</span>
                  <span className="text-[10px] font-bold text-[#5a5a5a]">RAW INPUT</span>
                </div>
                <div className="text-center">↓</div>
                <div className="p-3 border border-[#1a1a1a] bg-[#e5e2d9]/40 flex items-center justify-between">
                  <span><strong>STEP 2:</strong> Video team slices 8-12 clips</span>
                  <span className="text-[10px] font-bold text-[#5a5a5a]">AI EDITING & WATERMARK</span>
                </div>
                <div className="text-center">↓</div>
                <div className="p-3 border border-[#1a1a1a] bg-[#e5e2d9]/40 flex items-center justify-between">
                  <span><strong>STEP 3:</strong> Receive calendar pack in 48hrs</span>
                  <span className="text-[10px] font-bold text-[#5a5a5a]">ASSET DELIVERY</span>
                </div>
                <div className="text-center">↓</div>
                <div className="p-3 border border-[#1a1a1a] bg-emerald-800 text-[#f9f7f2] flex items-center justify-between">
                  <span><strong>STEP 4:</strong> Instructor posts 2-3x/week</span>
                  <span className="text-[10px] font-bold text-[#dad7ce]">ORGANIC GROWTH</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Instructor Standards Section */}
      <section className="py-20 md:py-32 px-6 md:px-16 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            Quality Assurance
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#1a1a1a]">
            INSTRUCTOR STANDARDS
          </h2>
          <p className="font-sans text-sm text-[#5a5a5a] mt-4 font-light leading-relaxed">
            We protect the reputation of the BABAYOGA network. Every partner teacher agrees to maintain elite execution metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 border border-[#1a1a1a] bg-[#f9f7f2] space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#1a1a1a]">Teacher Rules</h3>
            <ul className="space-y-3 font-sans text-xs text-[#5a5a5a]">
              <li className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-[#1a1a1a] shrink-0" />
                <span>Arrive 15 minutes early to inspect setup</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-[#1a1a1a] shrink-0" />
                <span>Teach full 60 minutes session</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-[#1a1a1a] shrink-0" />
                <span>Space must be left perfectly clean</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-[#1a1a1a] shrink-0" />
                <span>No cancellations within 24 hours of slot</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-[#1a1a1a] shrink-0" />
                <span>Post 2-3x per week on social handles</span>
              </li>
            </ul>
            <div className="flex items-center gap-2 text-[10px] text-red-800 bg-red-50 border border-red-200 p-2.5">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span><strong>3-STRIKE RULE:</strong> Violation leads to temporary page pause.</span>
            </div>
          </div>

          <div className="p-6 border border-[#1a1a1a] bg-[#f9f7f2] space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#1a1a1a]">Event Operations Standards</h3>
            <ul className="space-y-3 font-sans text-xs text-[#5a5a5a]">
              <li className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-[#1a1a1a] shrink-0" />
                <span>Crew on site 45 minutes prior to class start</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-[#1a1a1a] shrink-0" />
                <span>Mats laid out in strict 3-foot grid</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-[#1a1a1a] shrink-0" />
                <span>Welcome sign + check-in QR code displayed</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-[#1a1a1a] shrink-0" />
                <span>Curated Spotify playlist initialized</span>
              </li>
            </ul>
            <div className="p-3 bg-[#e5e2d9]/40 border border-[#1a1a1a]/15 text-[11px] text-[#5a5a5a]">
              Every location event is fully managed by our local crew so the teacher is free to lead the movements.
            </div>
          </div>
        </div>
      </section>

      {/* 11. Social Proof Loop */}
      <section className="py-20 bg-[#e5e2d9] border-t border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 md:px-16 text-center">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            Organic Exposure
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#1a1a1a] mb-12">
            #YOURCITYPILATES LOOP
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=600&auto=format&fit=crop'
            ].map((url, idx) => (
              <div key={idx} className="aspect-square border border-[#1a1a1a] overflow-hidden bg-[#f9f7f2] relative group">
                <img
                  src={url}
                  alt={`Pilates client practice ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#1a1a1a]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram className="w-6 h-6 text-[#f9f7f2]" />
                </div>
              </div>
            ))}
          </div>
          <p className="font-sans text-xs text-[#5a5a5a] mt-6 tracking-wide uppercase">
            We feature spotlights and reshare teacher content daily to 50k+ local health followers.
          </p>
        </div>
      </section>

      {/* 12. FAQ / LEGAL / SLA */}
      <section className="py-20 md:py-32 px-6 md:px-16 max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            Q&A
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-[#1a1a1a]">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>

        {/* Expandable FAQs */}
        <div className="border border-[#1a1a1a] divide-y divide-[#1a1a1a] bg-[#f9f7f2] mb-12">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="w-full">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-4 flex justify-between items-center text-left hover:bg-[#e5e2d9]/20 transition-colors cursor-pointer"
                >
                  <span className="font-sans text-sm font-semibold uppercase text-[#1a1a1a]">
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-[#5a5a5a] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs md:text-sm text-[#5a5a5a] leading-relaxed font-light border-t border-[#1a1a1a]/5 bg-[#e5e2d9]/10">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Service Agreement SLA & PDF Link */}
        <div className="border border-[#1a1a1a] bg-[#e5e2d9]/40 p-6 md:p-8 space-y-6">
          <div>
            <h3 className="font-serif text-xl text-[#1a1a1a]">SERVICE AGREEMENT SUMMARY</h3>
            <p className="font-sans text-xs text-[#5a5a5a] mt-2 leading-relaxed font-light">
              Governing State: Delaware. Terms include Stripe payout sync, Friday settlements, 7-day program hold capability, non-exclusive video rights, and client scheduling priority.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center pt-4 border-t border-[#1a1a1a]/15">
            <div>
              <span className="block font-sans text-[10px] font-bold text-[#5a5a5a] uppercase tracking-wider">Contact SLA Support</span>
              <span className="font-serif text-sm font-semibold text-emerald-800">Guaranteed Reply within 4 Business Hours</span>
            </div>
            <a
              href="https://babayoga.co/docs/service-agreement.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a] border-b border-[#1a1a1a] pb-0.5 hover:opacity-85 transition-opacity"
            >
              View Service Agreement PDF
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
