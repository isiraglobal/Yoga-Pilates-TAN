import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, Users2, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function PartnerForms() {
  const [activeForm, setActiveForm] = useState<'venue' | 'crew'>('venue');
  
  // Venue state
  const [venueName, setVenueName] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [venueContact, setVenueContact] = useState('');
  const [venueRate, setVenueRate] = useState('');
  const [venueAvail, setVenueAvail] = useState('');
  const [referrerName, setReferrerName] = useState('');
  const [referrerEmail, setReferrerEmail] = useState('');
  const [venueSubmitted, setVenueSubmitted] = useState(false);

  // Crew state
  const [crewName, setCrewName] = useState('');
  const [crewPhone, setCrewPhone] = useState('');
  const [crewAvail, setCrewAvail] = useState('');
  const [crewExp, setCrewExp] = useState('');
  const [crewSubmitted, setCrewSubmitted] = useState(false);

  const handleVenueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVenueSubmitted(true);
    setTimeout(() => {
      setVenueSubmitted(false);
      // Reset
      setVenueName('');
      setVenueAddress('');
      setVenueContact('');
      setVenueRate('');
      setVenueAvail('');
      setReferrerName('');
      setReferrerEmail('');
    }, 5000);
  };

  const handleCrewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCrewSubmitted(true);
    setTimeout(() => {
      setCrewSubmitted(false);
      // Reset
      setCrewName('');
      setCrewPhone('');
      setCrewAvail('');
      setCrewExp('');
    }, 5000);
  };

  return (
    <div className="w-full py-20 bg-[#f9f7f2] border-t border-b border-[#1a1a1a]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            Partner Opportunities
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#1a1a1a]">
            GROW WITH THE COLLECTIVE
          </h2>
          <p className="font-sans text-sm text-[#5a5a5a] mt-4 max-w-lg mx-auto font-light leading-relaxed">
            We partner with local premium spaces and energetic helpers to run frictionless Pilates events.
          </p>

          {/* Form Selector */}
          <div className="mt-8 inline-flex items-center p-1 border border-[#1a1a1a] bg-[#e5e2d9]">
            <button
              onClick={() => setActiveForm('venue')}
              className={`px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                activeForm === 'venue' ? 'bg-[#1a1a1a] text-[#f9f7f2]' : 'text-[#1a1a1a] hover:bg-[#1a1a1a]/5'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              Refer a Venue ($50 Reward)
            </button>
            <button
              onClick={() => setActiveForm('crew')}
              className={`px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                activeForm === 'crew' ? 'bg-[#1a1a1a] text-[#f9f7f2]' : 'text-[#1a1a1a] hover:bg-[#1a1a1a]/5'
              }`}
            >
              <Users2 className="w-3.5 h-3.5" />
              Join Event Crew ($20/hr)
            </button>
          </div>
        </div>

        <div className="max-w-2xl mx-auto bg-[#e5e2d9]/40 border border-[#1a1a1a] p-8 md:p-10 relative">
          <AnimatePresence mode="wait">
            {activeForm === 'venue' ? (
              <motion.div
                key="venue-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {venueSubmitted ? (
                  <div className="text-center py-12 space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-emerald-800 mx-auto" />
                    <h3 className="font-serif text-2xl text-[#1a1a1a]">Referral Received!</h3>
                    <p className="font-sans text-sm text-[#5a5a5a] max-w-sm mx-auto leading-relaxed font-light">
                      Thank you for referring this space. We will review it and notify you at your email. If we secure a booking, you will receive $50 via Stripe.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleVenueSubmit} className="space-y-6">
                    <div className="border-b border-[#1a1a1a] pb-3 mb-6">
                      <h3 className="font-serif text-2xl text-[#1a1a1a]">Refer a Venue</h3>
                      <p className="font-sans text-xs text-[#5a5a5a] mt-1 font-light">
                        Suggest studios, rooftops, parks, or lofts. Earn $50 upon our first booking confirmation.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Venue Name</label>
                        <input
                          type="text"
                          required
                          value={venueName}
                          onChange={(e) => setVenueName(e.target.value)}
                          placeholder="e.g. Skyline Rooftops"
                          className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Venue Address / Location</label>
                        <input
                          type="text"
                          required
                          value={venueAddress}
                          onChange={(e) => setVenueAddress(e.target.value)}
                          placeholder="Street Address, City, ZIP"
                          className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Contact Details</label>
                        <input
                          type="text"
                          required
                          value={venueContact}
                          onChange={(e) => setVenueContact(e.target.value)}
                          placeholder="Phone number or email of space owner"
                          className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Estimated Rate ($/hr)</label>
                        <input
                          type="number"
                          required
                          value={venueRate}
                          onChange={(e) => setVenueRate(e.target.value)}
                          placeholder="e.g. 75"
                          className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Availability / Best Times to Book</label>
                        <input
                          type="text"
                          required
                          value={venueAvail}
                          onChange={(e) => setVenueAvail(e.target.value)}
                          placeholder="e.g. Saturday Mornings, Mon-Fri 6am-8am"
                          className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase"
                        />
                      </div>

                      <div className="md:col-span-2 border-t border-[#1a1a1a]/15 pt-4">
                        <span className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-4">Referrer Details (For Payout)</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <input
                              type="text"
                              required
                              value={referrerName}
                              onChange={(e) => setReferrerName(e.target.value)}
                              placeholder="Your Full Name"
                              className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase"
                            />
                          </div>
                          <div>
                            <input
                              type="email"
                              required
                              value={referrerEmail}
                              onChange={(e) => setReferrerEmail(e.target.value)}
                              placeholder="Your Payout Email"
                              className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-6 bg-[#1a1a1a] text-white py-4 font-sans text-xs font-semibold uppercase tracking-widest hover:bg-[#2e2e2e] transition-colors cursor-pointer"
                    >
                      Submit Referral Details
                    </button>
                  </form>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="crew-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {crewSubmitted ? (
                  <div className="text-center py-12 space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-emerald-800 mx-auto" />
                    <h3 className="font-serif text-2xl text-[#1a1a1a]">Application Saved!</h3>
                    <p className="font-sans text-sm text-[#5a5a5a] max-w-sm mx-auto leading-relaxed font-light">
                      Thanks for applying to join the BABAYOGA Event Crew. We will reach out via WhatsApp/SMS to coordinate onboarding within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleCrewSubmit} className="space-y-6">
                    <div className="border-b border-[#1a1a1a] pb-3 mb-6">
                      <h3 className="font-serif text-2xl text-[#1a1a1a]">Join Event Crew</h3>
                      <p className="font-sans text-xs text-[#5a5a5a] mt-1 font-light">
                        Help set up mats, check in clients, distribute booking flyers, and manage audio grids. Earn $20/hr flat rate.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Full Name</label>
                        <input
                          type="text"
                          required
                          value={crewName}
                          onChange={(e) => setCrewName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={crewPhone}
                          onChange={(e) => setCrewPhone(e.target.value)}
                          placeholder="+1 (555) 000-0000"
                          className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">General Availability</label>
                        <input
                          type="text"
                          required
                          value={crewAvail}
                          onChange={(e) => setCrewAvail(e.target.value)}
                          placeholder="e.g. Saturdays 7am-12pm, Thursday nights"
                          className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Prior Experience (Waitressing, events, studio desk, etc.)</label>
                        <textarea
                          required
                          rows={3}
                          value={crewExp}
                          onChange={(e) => setCrewExp(e.target.value)}
                          placeholder="Briefly describe your fitness or service environment background"
                          className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase resize-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-6 bg-[#1a1a1a] text-white py-4 font-sans text-xs font-semibold uppercase tracking-widest hover:bg-[#2e2e2e] transition-colors cursor-pointer"
                    >
                      Submit Crew Application
                    </button>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
