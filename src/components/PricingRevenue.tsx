import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, X, ShieldCheck, DollarSign, Sparkles, HelpCircle } from 'lucide-react';

export default function PricingRevenue() {
  const [revenueOption, setRevenueOption] = useState<'split' | 'flat'>('split');

  const tiers = [
    {
      name: 'Starter',
      price: '$19',
      period: 'mo',
      description: 'Essential infrastructure for independent instructors who want robust booking.',
      features: {
        booking: true,
        matching: 'Not included',
        crm: true,
        page: false,
        aiVideo: 'Not included',
        calendar: false,
        dfyContent: false,
        smsEmail: false,
        mastermind: false,
        coaching: false
      }
    },
    {
      name: 'Pro',
      price: '$79',
      period: 'mo',
      description: 'Accelerate your growth with custom booking page assets and AI video clipping.',
      features: {
        booking: true,
        matching: '3 matches / mo',
        crm: true,
        page: true,
        aiVideo: '3 clips / mo',
        calendar: true,
        dfyContent: false,
        smsEmail: false,
        mastermind: false,
        coaching: false
      },
      popular: true
    },
    {
      name: 'Premium',
      price: '$199',
      period: 'mo',
      description: 'The complete growth OS. Done-for-you content campaigns and 1:1 business mastermind.',
      features: {
        booking: true,
        matching: 'Unlimited matching',
        crm: true,
        page: true,
        aiVideo: '10 clips / mo',
        calendar: true,
        dfyContent: true,
        smsEmail: true,
        mastermind: true,
        coaching: '1 hr / mo'
      }
    }
  ];

  const addons = [
    { name: 'Google & SEO Setup', price: '$99', type: 'one-time' },
    { name: 'Social Content Calendar', price: '$29', type: 'monthly' },
    { name: 'AI Voiceover Generation', price: '$19', type: 'monthly' },
    { name: 'Loyalty & Reward Setup', price: '$15', type: 'monthly' },
    { name: 'Membership Engine Setup', price: '$39', type: 'one-time' }
  ];

  const eliteTiers = [
    { name: 'Personal Branding Sprint', price: '$499', desc: 'Custom logo, aesthetic color kit, and styled social launch assets.' },
    { name: 'DFY Content Team', price: '$499 – $999/mo', desc: 'Professional local videographer and monthly editing queue.' },
    { name: 'Online Course Builder', price: '$1,500', desc: 'Curriculum structuring, filming day, and Kajabi/Whop hosting upload.' },
    { name: 'Podcast/Show Setup', price: '$1,200/mo', desc: 'Studio booking, recording, custom thumbnails, and audio syndication.' },
    { name: 'Agency Growth Marketing', price: '$1,000+/mo', desc: 'Paid ad campaigns across IG, TikTok, and Google Maps ranking.' },
    { name: 'Studio-in-a-Box Package', price: '$2,500', desc: 'Custom branding, equipment sourcing, mats, signage, and localized launch campaign.' }
  ];

  return (
    <div className="w-full bg-[#f9f7f2]">
      {/* Revenue Model Section */}
      <section className="py-20 max-w-7xl mx-auto px-6 border-b border-[#1a1a1a]">
        <div className="text-center mb-12">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            Revenue Transparency
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#1a1a1a]">
            CHOOSE HOW YOU GET PAID
          </h2>
          <p className="font-sans text-sm text-[#5a5a5a] mt-4 max-w-md mx-auto font-light leading-relaxed">
            Keep your money clean. Select the payout architecture that coordinates best with your class volume.
          </p>

          {/* Toggle Switch */}
          <div className="mt-8 inline-flex items-center p-1 border border-[#1a1a1a] bg-[#e5e2d9] rounded-none">
            <button
              onClick={() => setRevenueOption('split')}
              className={`px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                revenueOption === 'split' ? 'bg-[#1a1a1a] text-[#f9f7f2]' : 'text-[#1a1a1a] hover:bg-[#1a1a1a]/5'
              }`}
            >
              Option A: 80/20 Split
            </button>
            <button
              onClick={() => setRevenueOption('flat')}
              className={`px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                revenueOption === 'flat' ? 'bg-[#1a1a1a] text-[#f9f7f2]' : 'text-[#1a1a1a] hover:bg-[#1a1a1a]/5'
              }`}
            >
              Option B: Flat Subscription
            </button>
          </div>
        </div>

        {/* Dynamic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {/* Card 1: Selected Option Details */}
          <div className="border border-[#1a1a1a] bg-[#e5e2d9]/40 p-8 flex flex-col justify-between">
            <div>
              <span className="font-sans text-[10px] font-bold tracking-widest text-[#5a5a5a] uppercase">
                {revenueOption === 'split' ? 'NO MONTHLY FIXED FEE' : 'KEEP 100% OF TICKET SALES'}
              </span>
              <h3 className="font-serif text-2xl text-[#1a1a1a] mt-2 mb-4">
                {revenueOption === 'split' ? 'The 80/20 Standard' : 'The $99 Flat Operator'}
              </h3>
              <p className="font-sans text-sm text-[#5a5a5a] font-light leading-relaxed mb-6">
                {revenueOption === 'split'
                  ? 'Keep 80% of all ticket sales. We collect 20% to cover bookings infrastructure, venue matching operations, and calendar management.'
                  : 'Pay a flat $99/mo rate. Keep 100% of all class drop-ins and packages. Best for instructors teaching multiple classes weekly.'}
              </p>
              <div className="w-full h-px bg-[#1a1a1a]/15 mb-6" />
              <ul className="space-y-3.5">
                <li className="flex gap-2.5 text-xs text-[#1a1a1a]">
                  <Check className="w-4 h-4 text-[#1a1a1a] shrink-0" />
                  <span><strong>Weekly Friday Payouts:</strong> Direct deposit to your Stripe account.</span>
                </li>
                <li className="flex gap-2.5 text-xs text-[#1a1a1a]">
                  <Check className="w-4 h-4 text-[#1a1a1a] shrink-0" />
                  <span><strong>Stripe Connected:</strong> Automated tax statements and transaction details.</span>
                </li>
                <li className="flex gap-2.5 text-xs text-[#1a1a1a]">
                  <Check className="w-4 h-4 text-[#1a1a1a] shrink-0" />
                  <span><strong>No Hidden Fees:</strong> Customer credit card processing is included in our calculations.</span>
                </li>
              </ul>
            </div>
            <div className="mt-8 font-sans text-xs font-bold text-[#1a1a1a] tracking-widest uppercase">
              Payout Cycle: Every Friday 12:00 PM EST
            </div>
          </div>

          {/* Card 2: Revenue Comparison Calculator */}
          <div className="border border-[#1a1a1a] bg-[#f9f7f2] p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 bg-[#1a1a1a]/5 w-24 h-24 rounded-full" />
            <div>
              <span className="font-sans text-[10px] font-bold tracking-widest text-[#5a5a5a] uppercase">
                ESTIMATED EARNINGS EXAMPLE
              </span>
              <h3 className="font-serif text-2xl text-[#1a1a1a] mt-2 mb-4">
                Payout Matrix
              </h3>
              <p className="font-sans text-xs text-[#5a5a5a] mb-6">
                Based on filling 10 slots per class in a standard 60-min session priced at $25.
              </p>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-[#1a1a1a]/10">
                  <span className="font-sans text-xs text-[#5a5a5a]">Gross Revenue (10 clients @ $25):</span>
                  <span className="font-serif font-bold text-[#1a1a1a]">$250.00</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#1a1a1a]/10">
                  <span className="font-sans text-xs text-[#5a5a5a]">
                    {revenueOption === 'split' ? 'Platform Cut (20%):' : 'Platform Cut ($99 Flat):'}
                  </span>
                  <span className="font-serif font-bold text-red-700">
                    {revenueOption === 'split' ? '-$50.00' : 'Included in Subscription'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#1a1a1a]/10 bg-[#e5e2d9]/25 px-2">
                  <span className="font-sans text-xs font-bold text-[#1a1a1a]">Your Take Home / Class:</span>
                  <span className="font-serif font-bold text-emerald-800 text-lg">
                    {revenueOption === 'split' ? '$200.00' : '$250.00'}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-2 p-3 bg-[#e5e2d9]/40 border border-[#1a1a1a]/15 text-xs text-[#5a5a5a]">
              <ShieldCheck className="w-4 h-4 text-[#1a1a1a]" />
              <span>All agreements have a 7-day pause clause and no long contracts.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Menu Pricing Table */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            Services Menu
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#1a1a1a]">
            CHOOSE YOUR OS PLAN
          </h2>
          <p className="font-sans text-sm text-[#5a5a5a] mt-4 max-w-lg mx-auto font-light leading-relaxed">
            Select the tier that coordinates best with your personal brand growth trajectory.
          </p>
        </div>

        {/* Tier Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {tiers.map((tier, idx) => (
            <div
              key={tier.name}
              className={`flex flex-col justify-between p-8 border border-[#1a1a1a] transition-all relative ${
                tier.popular ? 'bg-[#e5e2d9]/25 shadow-md' : 'bg-[#f9f7f2] hover:bg-[#e5e2d9]/10'
              }`}
            >
              {tier.popular && (
                <span className="absolute top-0 right-8 transform -translate-y-1/2 bg-[#1a1a1a] text-[#f9f7f2] text-[9px] font-bold tracking-widest uppercase px-3 py-1">
                  MOST POPULAR
                </span>
              )}

              <div>
                <span className="font-sans text-xs font-bold tracking-[0.2em] text-[#5a5a5a] uppercase">
                  {tier.name}
                </span>
                <div className="flex items-baseline gap-1 mt-4 mb-3">
                  <span className="font-serif text-5xl font-medium text-[#1a1a1a]">{tier.price}</span>
                  <span className="font-sans text-xs text-[#5a5a5a] font-light">/{tier.period}</span>
                </div>
                <p className="font-sans text-xs md:text-sm text-[#5a5a5a] mb-8 leading-relaxed font-light">
                  {tier.description}
                </p>

                <div className="w-full h-px bg-[#1a1a1a]/10 mb-8" />

                <ul className="space-y-4 mb-8">
                  {/* Features List */}
                  <li className="flex justify-between items-center text-xs">
                    <span className="text-[#5a5a5a]">Booking & Payments:</span>
                    <Check className="w-4 h-4 text-[#1a1a1a]" />
                  </li>
                  <li className="flex justify-between items-center text-xs">
                    <span className="text-[#5a5a5a]">CRM & Reminders:</span>
                    <Check className="w-4 h-4 text-[#1a1a1a]" />
                  </li>
                  <li className="flex justify-between items-center text-xs">
                    <span className="text-[#5a5a5a]">Venue Matching:</span>
                    <span className="font-semibold text-right">
                      {typeof tier.features.matching === 'string' ? tier.features.matching : 'Included'}
                    </span>
                  </li>
                  <li className="flex justify-between items-center text-xs">
                    <span className="text-[#5a5a5a]">Branded Booking Page:</span>
                    <span>{tier.features.page ? <Check className="w-4 h-4 text-[#1a1a1a] ml-auto" /> : <X className="w-4 h-4 text-red-700 ml-auto" />}</span>
                  </li>
                  <li className="flex justify-between items-center text-xs">
                    <span className="text-[#5a5a5a]">AI Video Clipping:</span>
                    <span className="font-semibold text-right">{tier.features.aiVideo}</span>
                  </li>
                  <li className="flex justify-between items-center text-xs">
                    <span className="text-[#5a5a5a]">Content Calendar:</span>
                    <span>{tier.features.calendar ? <Check className="w-4 h-4 text-[#1a1a1a] ml-auto" /> : <X className="w-4 h-4 text-red-700 ml-auto" />}</span>
                  </li>
                  <li className="flex justify-between items-center text-xs">
                    <span className="text-[#5a5a5a]">DFY Content Pack:</span>
                    <span>{tier.features.dfyContent ? <Check className="w-4 h-4 text-[#1a1a1a] ml-auto" /> : <X className="w-4 h-4 text-red-700 ml-auto" />}</span>
                  </li>
                  <li className="flex justify-between items-center text-xs">
                    <span className="text-[#5a5a5a]">SMS & Email Marketing:</span>
                    <span>{tier.features.smsEmail ? <Check className="w-4 h-4 text-[#1a1a1a] ml-auto" /> : <X className="w-4 h-4 text-red-700 ml-auto" />}</span>
                  </li>
                  <li className="flex justify-between items-center text-xs">
                    <span className="text-[#5a5a5a]">Community + Mastermind:</span>
                    <span>{tier.features.mastermind ? <Check className="w-4 h-4 text-[#1a1a1a] ml-auto" /> : <X className="w-4 h-4 text-red-700 ml-auto" />}</span>
                  </li>
                  <li className="flex justify-between items-center text-xs">
                    <span className="text-[#5a5a5a]">1:1 Business Coaching:</span>
                    <span className="font-semibold text-right">
                      {typeof tier.features.coaching === 'string' ? tier.features.coaching : 'Not included'}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Add-ons & Elite High Ticket */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Add-ons List */}
          <div className="lg:col-span-5 border border-[#1a1a1a] p-8 bg-[#e5e2d9]/40 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl text-[#1a1a1a] mb-6">A LA CARTE ADD-ONS</h3>
              <div className="space-y-4">
                {addons.map((addon) => (
                  <div key={addon.name} className="flex justify-between items-center border-b border-[#1a1a1a]/15 pb-2.5">
                    <div>
                      <h4 className="font-sans text-xs font-semibold text-[#1a1a1a]">{addon.name}</h4>
                      <span className="font-sans text-[9px] uppercase tracking-wider text-[#5a5a5a]">{addon.type}</span>
                    </div>
                    <span className="font-serif font-bold text-[#1a1a1a] text-sm">{addon.price}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 text-[11px] font-sans text-[#5a5a5a]">
              * Request add-ons directly via your partner settings tab inside dashboard.
            </div>
          </div>

          {/* Elite Tier Cards */}
          <div className="lg:col-span-7 border border-[#1a1a1a] p-8 bg-[#f9f7f2]">
            <h3 className="font-serif text-2xl text-[#1a1a1a] mb-6">ELITE STACK (HIGH TICKET BRANDING)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {eliteTiers.map((elite) => (
                <div key={elite.name} className="p-4 border border-[#1a1a1a]/25 bg-[#e5e2d9]/25 hover:bg-[#e5e2d9]/50 transition-colors">
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <h4 className="font-sans text-xs font-bold text-[#1a1a1a] uppercase tracking-wider">{elite.name}</h4>
                    <span className="font-serif font-bold text-xs shrink-0 text-emerald-800 bg-[#f9f7f2] border border-[#1a1a1a]/25 px-1.5 py-0.5">{elite.price}</span>
                  </div>
                  <p className="font-sans text-[11px] text-[#5a5a5a] font-light leading-relaxed">
                    {elite.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
