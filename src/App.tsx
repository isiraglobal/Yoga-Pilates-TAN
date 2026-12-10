import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import { Booking, ClassSlot, StudioClass } from './types';

// Component imports
import HomeView from './components/HomeView';
import ScheduleView from './components/ScheduleView';
import InstructorOnboarding from './components/InstructorOnboarding';
import PartnerForms from './components/PartnerForms';
import PricingRevenue from './components/PricingRevenue';
import MyBookingsView from './components/MyBookingsView';
import BookingModal from './components/BookingModal';

import { 
  Menu, 
  X, 
  Calendar, 
  Info, 
  MapPin, 
  Clock, 
  Award, 
  Phone, 
  Mail, 
  CheckCircle,
  AlertCircle,
  Instagram
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<ClassSlot | null>(null);
  const [selectedClass, setSelectedClass] = useState<StudioClass | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  
  // Custom notifications state
  const [notification, setNotification] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  // Load bookings from local storage on component mount.
  // Stored data is untrusted (any script on this origin can write it), so
  // validate the shape before it reaches state/rendering.
  useEffect(() => {
    try {
      const saved = localStorage.getItem('babayoga_platform_bookings');
      if (!saved) return;
      const parsed: unknown = JSON.parse(saved);
      if (!Array.isArray(parsed)) return;
      const valid = parsed.filter((b): b is Booking =>
        typeof b === 'object' && b !== null &&
        typeof (b as Booking).id === 'string' &&
        typeof (b as Booking).className === 'string' &&
        typeof (b as Booking).instructor === 'string' &&
        typeof (b as Booking).day === 'string' &&
        typeof (b as Booking).time === 'string' &&
        typeof (b as Booking).room === 'string'
      ).map((b) => ({
        ...b,
        userName: typeof b.userName === 'string' ? b.userName : '',
        userEmail: typeof b.userEmail === 'string' ? b.userEmail : '',
        userPhone: typeof b.userPhone === 'string' ? b.userPhone : '',
        type: b.type === 'Yoga' || b.type === 'Pilates' || b.type === 'Intensive' ? b.type : 'Yoga',
        createdAt: typeof b.createdAt === 'string' ? b.createdAt : '',
        spotNumber: typeof b.spotNumber === 'number' ? b.spotNumber : undefined,
        notes: typeof b.notes === 'string' ? b.notes : undefined,
      }));
      setBookings(valid);
    } catch (err) {
      console.error('Failed to parse saved bookings', err);
    }
  }, []);

  // Sync bookings to local storage on change.
  // Persist only the fields the UI renders — name/email/phone/medical notes
  // stay in memory only and are never written to localStorage.
  const saveBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    try {
      const persistable = newBookings.map(({ userName: _n, userEmail: _e, userPhone: _p, notes: _notes, ...rest }) => ({
        ...rest,
        userName: '',
        userEmail: '',
        userPhone: '',
      }));
      localStorage.setItem('babayoga_platform_bookings', JSON.stringify(persistable));
    } catch (err) {
      console.error('Failed to save bookings', err);
    }
  };

  const handleBookingSuccess = (newBooking: Booking) => {
    const updatedBookings = [...bookings, newBooking];
    saveBookings(updatedBookings);
    setNotification({
      type: 'success',
      message: `Confirmed. Booking Ref: ${newBooking.id}. Details added to 'My Practice'.`
    });
    
    // Auto-dismiss notification after 6 seconds
    setTimeout(() => {
      setNotification(null);
    }, 6000);
  };

  const handleCancelBooking = (bookingId: string) => {
    const updated = bookings.filter((b) => b.id !== bookingId);
    saveBookings(updated);
    setNotification({
      type: 'success',
      message: 'Your slot reservation has been cancelled.'
    });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const handleSelectSlot = (slot: ClassSlot, classObj: StudioClass) => {
    setSelectedSlot(slot);
    setSelectedClass(classObj);
    setIsBookingModalOpen(true);
  };

  const handleNavigation = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f9f7f2] text-[#1a1a1a] font-sans flex flex-col relative select-none">
      
      {/* Dynamic Success/Alert Notification Banner */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-0 inset-x-0 z-50 p-4 bg-[#1a1a1a] border-b border-[#dad7ce] text-[#f9f7f2] shadow-xl"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {notification.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 text-[#dad7ce] shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                )}
                <span className="font-sans text-xs md:text-sm font-semibold uppercase tracking-wider">
                  {notification.message}
                </span>
              </div>
              <button
                onClick={() => setNotification(null)}
                className="text-[#dad7ce] hover:text-[#f9f7f2] transition-colors p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#f9f7f2]/90 backdrop-blur-md border-b border-[#1a1a1a] h-[72px] flex items-center">
        <div className="px-6 md:px-16 max-w-7xl mx-auto w-full flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <button 
            onClick={() => handleNavigation('home')}
            className="flex flex-col items-start hover:opacity-85 transition-opacity cursor-pointer group text-left"
          >
            <span className="font-serif text-2xl font-bold tracking-[0.1em] text-[#1a1a1a] leading-none uppercase">
              BABAYOGA
            </span>
            <span className="font-sans text-[9px] font-bold tracking-[0.25em] text-[#5a5a5a] uppercase leading-none mt-1 group-hover:text-[#1a1a1a] transition-colors">
              PILATES PARTNER PLATFORM
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-8">
            {[
              { id: 'home', label: 'Overview' },
              { id: 'classes', label: 'Find a Class' },
              { id: 'onboarding', label: 'Become an Instructor' },
              { id: 'partner', label: 'Partner with Us' },
              { id: 'pricing', label: 'Pricing & Stack' }
            ].map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleNavigation(tab.id)}
                  className={`font-sans text-[11px] font-bold uppercase tracking-[0.18em] py-2 border-b-2 transition-all cursor-pointer
                    ${isSelected 
                      ? 'border-[#1a1a1a] text-[#1a1a1a]' 
                      : 'border-transparent text-[#5a5a5a] hover:text-[#1a1a1a] hover:border-[#1a1a1a]'
                    }
                  `}
                >
                  {tab.label}
                </button>
              );
            })}

            {/* My Bookings link with dynamic badge count */}
            <button
              onClick={() => handleNavigation('bookings')}
              className={`font-sans text-[11px] font-bold uppercase tracking-[0.18em] py-2 px-4 border border-[#1a1a1a] transition-all cursor-pointer flex items-center gap-2
                ${activeTab === 'bookings'
                  ? 'bg-[#1a1a1a] text-white'
                  : 'bg-transparent text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white'
                }
              `}
            >
              <span>My Practice</span>
              {bookings.length > 0 && (
                <span className={`inline-flex items-center justify-center w-4 h-4 text-[9px] font-bold rounded-full
                  ${activeTab === 'bookings' ? 'bg-[#f9f7f2] text-[#1a1a1a]' : 'bg-[#1a1a1a] text-[#f9f7f2]'}
                `}>
                  {bookings.length}
                </span>
              )}
            </button>
          </nav>

          {/* Mobile Hamburger trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="xl:hidden p-2 text-[#1a1a1a] hover:bg-[#e5e2d9] transition-colors cursor-pointer"
            aria-label="Open menu navigation"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden fixed top-[72px] inset-x-0 z-30 bg-[#f9f7f2] border-b border-[#1a1a1a] shadow-xl overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-5 bg-[#e5e2d9]">
              {[
                { id: 'home', label: 'Overview' },
                { id: 'classes', label: 'Find a Class' },
                { id: 'onboarding', label: 'Become an Instructor' },
                { id: 'partner', label: 'Partner with Us' },
                { id: 'pricing', label: 'Pricing & Stack' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleNavigation(tab.id)}
                  className={`text-left font-sans text-xs font-bold uppercase tracking-widest py-2 border-b border-[#1a1a1a]/20
                    ${activeTab === tab.id ? 'text-[#1a1a1a] pl-2 font-black border-b-[#1a1a1a]' : 'text-[#5a5a5a]'}
                  `}
                >
                  {tab.label}
                </button>
              ))}

              <button
                onClick={() => handleNavigation('bookings')}
                className={`text-left font-sans text-xs font-bold uppercase tracking-widest py-3 px-4 border border-[#1a1a1a] flex items-center justify-between
                  ${activeTab === 'bookings' ? 'bg-[#1a1a1a] text-white' : 'bg-transparent text-[#1a1a1a]'}
                `}
              >
                <span>My Practice Dashboard</span>
                {bookings.length > 0 && (
                  <span className={`inline-flex items-center justify-center px-2 py-0.5 text-[10px] font-bold rounded-full
                    ${activeTab === 'bookings' ? 'bg-[#f9f7f2] text-[#1a1a1a]' : 'bg-[#1a1a1a] text-white'}
                  `}>
                    {bookings.length} reservations
                  </span>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen Views Wrapper with fade-in animations */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === 'home' && <HomeView onNavigate={handleNavigation} />}
            {activeTab === 'classes' && (
              <ScheduleView onSelectSlot={handleSelectSlot} existingBookings={bookings} />
            )}
            {activeTab === 'onboarding' && (
              <InstructorOnboarding />
            )}
            {activeTab === 'partner' && (
              <PartnerForms />
            )}
            {activeTab === 'pricing' && (
              <PricingRevenue />
            )}
            {activeTab === 'bookings' && (
              <MyBookingsView 
                bookings={bookings} 
                onCancelBooking={handleCancelBooking} 
                onNavigate={handleNavigation} 
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Site Footer */}
      <footer className="bg-[#1a1a1a] text-[#f9f7f2] py-16 md:py-24 border-t border-[#1a1a1a]">
        <div className="px-6 md:px-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="font-serif text-3xl tracking-wide uppercase">BABAYOGA</h4>
            <div className="space-y-3">
              <p className="font-sans text-[10px] text-[#dad7ce] font-semibold tracking-widest uppercase">
                WEEKLY STUDIO BRIEF
              </p>
              <p className="font-sans text-[11px] text-[#dad7ce] leading-relaxed font-light">
                New venue drops, instructor spotlights, and class openings. One email, every Friday.
              </p>
              <div className="flex border border-[#dad7ce]/30">
                <input
                  type="email"
                  placeholder="your@email.com"
                  maxLength={254}
                  autoComplete="email"
                  inputMode="email"
                  className="bg-transparent text-[#f9f7f2] text-[10px] px-3 py-2.5 flex-1 border-0 outline-hidden font-sans uppercase tracking-wider placeholder:text-[#dad7ce]/50"
                  aria-label="Email address for newsletter"
                />
                <button className="bg-[#f9f7f2] text-[#1a1a1a] text-[9px] font-bold uppercase tracking-widest px-4 py-2.5 hover:bg-[#dad7ce] transition-colors cursor-pointer shrink-0">
                  Subscribe
                </button>
              </div>
            </div>
            <p className="font-sans text-[10px] text-[#dad7ce] font-semibold tracking-widest uppercase">
              © 2026 BABAYOGA • ALL RIGHTS RESERVED
            </p>
          </div>

          {/* Directory Col */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="font-sans text-[11px] font-bold tracking-widest text-[#dad7ce] uppercase">PARTNER LINKS</h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNavigation('onboarding')} className="hover:text-[#dad7ce] transition-colors cursor-pointer font-light text-left">
                  Become an Instructor ( Intake Form )
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigation('classes')} className="hover:text-[#dad7ce] transition-colors cursor-pointer font-light text-left">
                  Find a Class ( Client Booking Directory )
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigation('partner')} className="hover:text-[#dad7ce] transition-colors cursor-pointer font-light text-left">
                  Refer a Venue ( $50 Incentive Form )
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigation('partner')} className="hover:text-[#dad7ce] transition-colors cursor-pointer font-light text-left">
                  Join Event Crew ( $20/hr Application )
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigation('pricing')} className="hover:text-[#dad7ce] transition-colors cursor-pointer font-light text-left">
                  Services Menu & Revenue Splits
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="font-sans text-[11px] font-bold tracking-widest text-[#dad7ce] uppercase">CONTACT & SUPPORT</h5>
            <div className="space-y-2 text-xs font-light leading-relaxed">
              <p>Guaranteed response in 4 business hours.</p>
              <div className="pt-2 space-y-2 text-[11px] text-[#dad7ce]">
                <p className="flex items-center gap-1.5 hover:text-[#f9f7f2] cursor-pointer">
                  <Mail className="w-3.5 h-3.5" /> partners@babayoga.co
                </p>
                <p className="flex items-center gap-1.5 hover:text-[#f9f7f2]">
                  <Instagram className="w-3.5 h-3.5" /> @babayoga
                </p>
              </div>
            </div>
          </div>

        </div>
      </footer>

      {/* Reservation Portal / Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        selectedSlot={selectedSlot}
        selectedClass={selectedClass}
        onBookingSuccess={handleBookingSuccess}
        existingBookings={bookings}
      />
      <Analytics />
    </div>
  );
}
