import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, FileText, CalendarDays, ClipboardCheck, ArrowRight, UserCheck, AlertCircle } from 'lucide-react';

export default function InstructorOnboarding() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [instagram, setInstagram] = useState('');
  const [style, setStyle] = useState('Mat');
  const [preferredLocation, setPreferredLocation] = useState('');
  const [whyDoYouTeach, setWhyDoYouTeach] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [headshot, setHeadshot] = useState<File | null>(null);

  // 14 Dayparts (Monday-Sunday, morning/evening)
  const daypartsList = [
    'Mon AM', 'Mon PM',
    'Tue AM', 'Tue PM',
    'Wed AM', 'Wed PM',
    'Thu AM', 'Thu PM',
    'Fri AM', 'Fri PM',
    'Sat AM', 'Sat PM',
    'Sun AM', 'Sun PM'
  ];
  const [selectedDayparts, setSelectedDayparts] = useState<string[]>([]);

  const [submitted, setSubmitted] = useState(false);
  const [simulatedStep, setSimulatedStep] = useState(1);

  const toggleDaypart = (dp: string) => {
    setSelectedDayparts(prev =>
      prev.includes(dp) ? prev.filter(x => x !== dp) : [...prev, dp]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitted(true);

    // Simulate onboarding steps pipeline
    setTimeout(() => {
      setSimulatedStep(2); // Added to Pipeline Sheet
    }, 2000);
    setTimeout(() => {
      setSimulatedStep(3); // Awaiting 10-min Calendly call
    }, 4000);
  };

  return (
    <div className="w-full py-20 bg-[#f9f7f2]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            Onboarding Funnel
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#1a1a1a]">
            BECOME A PARTNER TEACHER
          </h2>
          <p className="font-sans text-sm text-[#5a5a5a] mt-4 max-w-md mx-auto font-light leading-relaxed">
            We manage branding, venues, booking tech, and video clipping. You focus on the magic of teaching.
          </p>
        </div>

        <div className="bg-[#e5e2d9]/40 border border-[#1a1a1a] p-8 md:p-10 relative">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="onboarding-form"
                onSubmit={handleSubmit}
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="border-b border-[#1a1a1a] pb-3">
                  <h3 className="font-serif text-xl text-[#1a1a1a]">Instructor Intake Form</h3>
                  <p className="font-sans text-xs text-[#5a5a5a] mt-1">
                    Complete all 9 fields to initialize your local brand setup.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@example.com"
                      className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Instagram Handle</label>
                    <input
                      type="text"
                      required
                      value={instagram}
                      onChange={(e) => setInstagram(e.target.value)}
                      placeholder="@jane_teaches_pilates"
                      className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Primary Teaching Style</label>
                    <select
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                      className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase"
                    >
                      <option value="Mat">Mat Pilates</option>
                      <option value="Reformer">Reformer Pilates</option>
                      <option value="Classical">Classical Pilates</option>
                      <option value="Contemporary">Contemporary Pilates</option>
                      <option value="Hybrid">Yoga/Pilates Hybrid</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">Preferred Location (ZIP Code)</label>
                    <input
                      type="text"
                      required
                      value={preferredLocation}
                      onChange={(e) => setPreferredLocation(e.target.value)}
                      placeholder="e.g. 10012"
                      className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs"
                    />
                  </div>
                </div>

                {/* Daypart Checkboxes */}
                <div>
                  <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">
                    Availability Dayparts (Select all that apply)
                  </label>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {daypartsList.map((dp) => {
                      const isSelected = selectedDayparts.includes(dp);
                      return (
                        <button
                          key={dp}
                          type="button"
                          onClick={() => toggleDaypart(dp)}
                          className={`py-2 text-[10px] font-sans font-bold border transition-colors cursor-pointer text-center ${
                            isSelected
                              ? 'bg-[#1a1a1a] border-[#1a1a1a] text-[#f9f7f2]'
                              : 'bg-[#f9f7f2] border-[#1a1a1a]/25 text-[#1a1a1a] hover:bg-[#e5e2d9]'
                          }`}
                        >
                          {dp}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Why do you teach */}
                <div>
                  <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">
                    Why do you teach? (2-3 sentences)
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={whyDoYouTeach}
                    onChange={(e) => setWhyDoYouTeach(e.target.value)}
                    placeholder="Tell us about your philosophy, client outcomes, and why you love Pilates."
                    className="w-full bg-[#f9f7f2] border border-[#1a1a1a] p-3 font-sans text-xs uppercase resize-none"
                  />
                </div>

                {/* Headshot Upload (Mock) */}
                <div>
                  <label className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-2">
                    Professional Headshot
                  </label>
                  <div className="border border-dashed border-[#1a1a1a]/40 bg-[#f9f7f2] p-4 text-center">
                    <input
                      type="file"
                      accept="image/*"
                      id="headshot-upload"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setHeadshot(e.target.files[0]);
                        }
                      }}
                    />
                    <label htmlFor="headshot-upload" className="cursor-pointer font-sans text-xs font-semibold uppercase tracking-wider text-[#1a1a1a] hover:underline">
                      {headshot ? `Selected: ${headshot.name}` : 'Click to Upload Image File'}
                    </label>
                  </div>
                </div>

                {/* Agreement Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="agreement-chk"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1"
                  />
                  <label htmlFor="agreement-chk" className="font-sans text-xs text-[#5a5a5a] font-light leading-relaxed">
                    I agree to the BABAYOGA service guidelines, including keeping a clean space, arriving 15 minutes prior to classes, and the 3-strike policy.
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!agreed}
                  className={`w-full py-4 font-sans text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer ${
                    agreed
                      ? 'bg-[#1a1a1a] text-white hover:bg-[#2e2e2e]'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed border-0'
                  }`}
                >
                  Submit Application
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="pipeline-tracker"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8 py-6 text-center"
              >
                <div className="space-y-2">
                  <CheckCircle2 className="w-12 h-12 text-emerald-800 mx-auto" />
                  <h3 className="font-serif text-2xl text-[#1a1a1a]">Application Submitted Successfully!</h3>
                  <p className="font-sans text-xs text-[#5a5a5a] max-w-sm mx-auto font-light">
                    Your form details have been successfully saved. Monitor your pipeline progress below.
                  </p>
                </div>

                {/* Pipeline visualizer */}
                <div className="border border-[#1a1a1a] bg-[#f9f7f2] p-6 max-w-md mx-auto">
                  <span className="block font-sans text-[10px] font-bold text-[#5a5a5a] tracking-widest uppercase mb-4 text-left border-b border-[#1a1a1a]/15 pb-2">
                    Application Tracking System (ATS)
                  </span>

                  <div className="space-y-6 text-left">
                    {/* Step 1 */}
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-full bg-emerald-800 text-white flex items-center justify-center font-sans text-xs font-bold">
                        1
                      </div>
                      <div>
                        <h4 className="font-sans text-xs font-bold text-[#1a1a1a] uppercase tracking-wider">Intake Submitted</h4>
                        <span className="font-sans text-[10px] text-emerald-800 font-semibold">COMPLETE</span>
                      </div>
                    </div>

                    {/* Step 2 */}
                    <div className="flex items-center gap-4">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center font-sans text-xs font-bold ${
                        simulatedStep >= 2 ? 'bg-emerald-800 text-white' : 'bg-gray-300 text-gray-600'
                      }`}>
                        2
                      </div>
                      <div>
                        <h4 className="font-sans text-xs font-bold text-[#1a1a1a] uppercase tracking-wider">Synced to Pipeline Sheet</h4>
                        <span className="font-sans text-[10px] font-semibold">
                          {simulatedStep >= 2 ? (
                            <span className="text-emerald-800">AUTOMATICALLY INTEGRATED</span>
                          ) : (
                            <span className="text-[#5a5a5a] animate-pulse">WRITING TO SHEETS...</span>
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div className="flex items-center gap-4">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center font-sans text-xs font-bold ${
                        simulatedStep >= 3 ? 'bg-emerald-800 text-white' : 'bg-gray-300 text-gray-600'
                      }`}>
                        3
                      </div>
                      <div className="flex-1 flex justify-between items-center">
                        <div>
                          <h4 className="font-sans text-xs font-bold text-[#1a1a1a] uppercase tracking-wider">Calendly Confirm Call</h4>
                          <span className="font-sans text-[10px] font-semibold">
                            {simulatedStep >= 3 ? (
                              <span className="text-emerald-800">READY TO SCHEDULE</span>
                            ) : (
                              <span className="text-[#5a5a5a]">PENDING PIPELINE APPROVAL</span>
                            )}
                          </span>
                        </div>
                        {simulatedStep >= 3 && (
                          <a
                            href="https://calendly.com/mock-babayoga/confirm-call"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#1a1a1a] text-[#f9f7f2] font-sans text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 hover:bg-[#2e2e2e] transition-colors flex items-center gap-1 shrink-0"
                          >
                            Book Call <ArrowRight className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setSimulatedStep(1);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setInstagram('');
                      setPreferredLocation('');
                      setWhyDoYouTeach('');
                      setAgreed(false);
                    }}
                    className="font-sans text-xs font-semibold uppercase tracking-widest text-[#5a5a5a] hover:text-[#1a1a1a] transition-colors border-b border-[#1a1a1a]/30 pb-0.5"
                  >
                    Submit Another Application
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
