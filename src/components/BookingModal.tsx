import React, { useState } from 'react';
import { StudioClass, ClassSlot, Booking } from '../types';
import { X, Calendar, Clock, MapPin, User, Mail, Phone, Info, Check, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSlot: ClassSlot | null;
  selectedClass: StudioClass | null;
  onBookingSuccess: (booking: Booking) => void;
  existingBookings: Booking[];
}

export default function BookingModal({
  isOpen,
  onClose,
  selectedSlot,
  selectedClass,
  onBookingSuccess,
  existingBookings
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSpot, setSelectedSpot] = useState<number | null>(null);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !selectedSlot || !selectedClass) return null;

  // Determine booked spots for this slot
  const bookedSpotsForThisSlot = existingBookings
    .filter((b) => b.slotId === selectedSlot.id)
    .map((b) => b.spotNumber)
    .filter((s): s is number => s !== undefined);

  const isPilates = selectedClass.type === 'Pilates';
  const totalSpotsCount = selectedClass.capacity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!phone.trim()) {
      setError('Please enter your phone number for updates.');
      return;
    }
    if (isPilates && selectedSpot === null) {
      setError('Please select a Reformer Carriage spot on the grid.');
      return;
    }

    setIsSubmitting(true);

    // Simulate database latency
    setTimeout(() => {
      const newBooking: Booking = {
        id: `EST-${Math.floor(100000 + Math.random() * 900000)}`,
        slotId: selectedSlot.id,
        className: selectedClass.name,
        instructor: selectedClass.instructor,
        type: selectedClass.type,
        day: selectedSlot.day,
        time: selectedSlot.time,
        room: selectedClass.room,
        spotNumber: isPilates && selectedSpot !== null ? selectedSpot : undefined,
        userName: name,
        userEmail: email,
        userPhone: phone,
        notes: notes || undefined,
        createdAt: new Date().toISOString()
      };

      onBookingSuccess(newBooking);
      setIsSubmitting(false);
      // Reset state
      setName('');
      setEmail('');
      setPhone('');
      setSelectedSpot(null);
      setNotes('');
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#1a1a1a]/40 backdrop-blur-xs cursor-pointer"
        />

        {/* Drawer Content */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 180 }}
          className="relative w-full max-w-lg md:max-w-xl h-full bg-background text-[#1a1a1a] border-l border-[#1a1a1a] flex flex-col z-10 overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#1a1a1a] bg-[#e5e2d9]">
            <div>
              <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#5a5a5a] uppercase">
                Reservation Portal
              </span>
              <h3 className="font-serif text-2xl text-[#1a1a1a] mt-1">Book Your Practice</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#5a5a5a] hover:text-[#1a1a1a] hover:bg-[#f9f7f2] transition-all cursor-pointer"
              aria-label="Close portal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {/* Class Summary Card */}
            <div className="p-5 border border-[#1a1a1a] bg-[#f9f7f2] space-y-3">
              <span className="inline-block text-[10px] font-semibold tracking-widest uppercase bg-[#1a1a1a] text-[#f9f7f2] px-2 py-0.5">
                {selectedClass.type} • {selectedClass.level}
              </span>
              <h4 className="font-serif text-xl text-[#1a1a1a]">{selectedClass.name}</h4>
              <p className="text-xs text-[#5a5a5a] italic leading-relaxed">{selectedClass.description}</p>
              
              <div className="grid grid-cols-2 gap-y-2 pt-2 text-xs border-t border-[#e5e2d9] text-[#1a1a1a]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#5a5a5a]" />
                  <span>{selectedSlot.day}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#5a5a5a]" />
                  <span>{selectedSlot.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#5a5a5a]" />
                  <span>{selectedClass.room}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-[#5a5a5a]" />
                  <span>Sessional: {selectedClass.instructor}</span>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 border border-red-200 bg-red-50 text-red-700 text-xs flex items-center gap-2">
                <Info className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Step 1: User details */}
            <div className="space-y-4">
              <h5 className="text-[12px] font-semibold uppercase tracking-widest text-[#1a1a1a] border-b border-[#1a1a1a] pb-1">
                1. Practitioner Information
              </h5>
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-medium text-[#5a5a5a] uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-[#5a5a5a]" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Jean-Michel Frank"
                      required
                      maxLength={100}
                      autoComplete="name"
                      className="w-full bg-[#e5e2d9] border-0 border-b border-[#1a1a1a] py-2.5 pl-10 pr-4 text-sm focus:ring-0 focus:border-[#1a1a1a] transition-all outline-hidden text-[#1a1a1a]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-[#5a5a5a] uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-[#5a5a5a]" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g., frank@design.com"
                        required
                        maxLength={254}
                        autoComplete="email"
                        inputMode="email"
                        className="w-full bg-[#e5e2d9] border-0 border-b border-[#1a1a1a] py-2.5 pl-10 pr-4 text-sm focus:ring-0 focus:border-[#1a1a1a] transition-all outline-hidden text-[#1a1a1a]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#5a5a5a] uppercase tracking-wider mb-1">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 w-4 h-4 text-[#5a5a5a]" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g., +1 (555) 019-2834"
                        required
                        maxLength={32}
                        autoComplete="tel"
                        inputMode="tel"
                        className="w-full bg-[#e5e2d9] border-0 border-b border-[#1a1a1a] py-2.5 pl-10 pr-4 text-sm focus:ring-0 focus:border-[#1a1a1a] transition-all outline-hidden text-[#1a1a1a]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Spot Selector (especially for Pilates reform carriage) */}
            <div className="space-y-4">
              <div className="flex justify-between items-end border-b border-[#1a1a1a] pb-1">
                <h5 className="text-[12px] font-semibold uppercase tracking-widest text-[#1a1a1a]">
                  {isPilates ? '2. Select Reformer Carriage' : '2. Studio Layout Position'}
                </h5>
                <span className="text-[10px] text-[#5a5a5a] tracking-wider uppercase">
                  {isPilates ? '8 Beds Config' : `${totalSpotsCount} Mats Config`}
                </span>
              </div>

              {isPilates ? (
                <div className="space-y-3">
                  <p className="text-xs text-[#5a5a5a] leading-relaxed">
                    Our Reformer Room is engineered with a strict 8-bed bilateral grid layout. Choose your preferred reformer station for this practice.
                  </p>
                  
                  {/* Bilateral grid of 8 reformer beds */}
                  <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto p-4 border border-[#1a1a1a] bg-[#e5e2d9]">
                    {/* Left Column (Carriages 1, 3, 5, 7) */}
                    <div className="space-y-3">
                      <div className="text-center text-[10px] text-[#5a5a5a] tracking-widest uppercase border-b border-[#1a1a1a] pb-1 mb-2">
                        Left Column
                      </div>
                      {[1, 3, 5, 7].map((num) => {
                        const isBooked = bookedSpotsForThisSlot.includes(num);
                        const isSelected = selectedSpot === num;
                        return (
                          <button
                            type="button"
                            key={num}
                            disabled={isBooked}
                            onClick={() => setSelectedSpot(num)}
                            className={`w-full py-3 border text-xs tracking-wider uppercase transition-all flex flex-col items-center justify-center relative cursor-pointer
                              ${isBooked ? 'bg-[#cfcbc0] text-neutral-600 border-[#1a1a1a]/40 cursor-not-allowed' : ''}
                              ${isSelected ? 'bg-[#1a1a1a] text-[#f9f7f2] border-[#1a1a1a]' : 'bg-[#f9f7f2] text-[#1a1a1a] border-[#1a1a1a]/50 hover:border-[#1a1a1a]'}
                            `}
                          >
                            <span className="font-semibold">Reformer #{num}</span>
                            <span className="text-[9px] opacity-75">
                              {isBooked ? 'Reserved' : isSelected ? 'Selected' : 'Available'}
                            </span>
                            {isSelected && (
                              <span className="absolute right-2 top-2 w-1.5 h-1.5 rounded-full bg-[#f9f7f2]" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Right Column (Carriages 2, 4, 6, 8) */}
                    <div className="space-y-3">
                      <div className="text-center text-[10px] text-[#5a5a5a] tracking-widest uppercase border-b border-[#1a1a1a] pb-1 mb-2">
                        Right Column
                      </div>
                      {[2, 4, 6, 8].map((num) => {
                        const isBooked = bookedSpotsForThisSlot.includes(num);
                        const isSelected = selectedSpot === num;
                        return (
                          <button
                            type="button"
                            key={num}
                            disabled={isBooked}
                            onClick={() => setSelectedSpot(num)}
                            className={`w-full py-3 border text-xs tracking-wider uppercase transition-all flex flex-col items-center justify-center relative cursor-pointer
                              ${isBooked ? 'bg-[#cfcbc0] text-neutral-600 border-[#1a1a1a]/40 cursor-not-allowed' : ''}
                              ${isSelected ? 'bg-[#1a1a1a] text-[#f9f7f2] border-[#1a1a1a]' : 'bg-[#f9f7f2] text-[#1a1a1a] border-[#1a1a1a]/50 hover:border-[#1a1a1a]'}
                            `}
                          >
                            <span className="font-semibold">Reformer #{num}</span>
                            <span className="text-[9px] opacity-75">
                              {isBooked ? 'Reserved' : isSelected ? 'Selected' : 'Available'}
                            </span>
                            {isSelected && (
                              <span className="absolute right-2 top-2 w-1.5 h-1.5 rounded-full bg-[#f9f7f2]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-[#5a5a5a] leading-relaxed">
                    This practice uses general studio alignment mats. Space is allocated sequentially from the front columns for perfect visual clarity and instructor feedback.
                  </p>
                  <div className="p-4 border border-[#1a1a1a] bg-[#e5e2d9] text-center">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#1a1a1a] uppercase tracking-wider">
                      <Check className="w-4 h-4 text-[#1a1a1a]" /> First-Come, Structural Spot Assignment
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Additional Notes */}
            <div className="space-y-3 pt-2">
              <label className="block text-[11px] font-medium text-[#5a5a5a] uppercase tracking-wider mb-1">
                Medical Notes / Injury History / Special Focus
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Prior lower back injury L4/L5, shoulder instability on left side."
                rows={3}
                maxLength={500}
                className="w-full bg-[#e5e2d9] border-0 border-b border-[#1a1a1a] py-2.5 px-4 text-sm focus:ring-0 focus:border-[#1a1a1a] transition-all outline-hidden resize-none text-[#1a1a1a]"
              />
            </div>

            {/* Policies Acceptance Alert */}
            <div className="p-4 bg-[#e5e2d9] border border-[#1a1a1a] flex gap-3 text-xs text-[#1a1a1a] leading-relaxed">
              <Shield className="w-5 h-5 text-[#1a1a1a] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1a1a1a]">BABAYOGA Attendance Policy</p>
                <p className="mt-1">
                  Cancellations must be made at least 24 hours prior to class start. Doors lock exactly at the session start time to protect the practice.
                </p>
              </div>
            </div>
          </form>

          {/* Footer actions */}
          <div className="p-6 border-t border-[#1a1a1a] bg-[#e5e2d9] flex gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 py-4 border border-[#1a1a1a] font-sans text-xs font-semibold uppercase tracking-widest text-[#1a1a1a] hover:bg-[#f9f7f2] transition-all cursor-pointer text-center disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              onClick={handleSubmit}
              className="flex-[2] py-4 bg-[#1a1a1a] text-white font-sans text-xs font-semibold uppercase tracking-widest hover:bg-[#2e2e2e] active:opacity-80 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Processing...</span>
                </>
              ) : (
                <span>Confirm Reservation</span>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
