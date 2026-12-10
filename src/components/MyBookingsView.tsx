import React from 'react';
import { motion } from 'motion/react';
import { Booking } from '../types';
import { Calendar, Clock, MapPin, User, Trash2, CalendarPlus, Check, Compass, Info } from 'lucide-react';

interface MyBookingsViewProps {
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onNavigate: (tab: string) => void;
}

export default function MyBookingsView({ bookings, onCancelBooking, onNavigate }: MyBookingsViewProps) {
  
  const generateICSFile = (booking: Booking) => {
    // Escape ICS text values (RFC 5545) so booking fields cannot inject
    // extra properties via CR/LF, semicolons, or commas.
    const esc = (v: string) => v.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r\n|\r|\n/g, '\\n');
    const title = esc(`Estrella Studio - ${booking.className}`);
    const description = esc(`Practice with instructor ${booking.instructor} at Estrella Studio. ${booking.room}.`);
    const location = esc(`Estrella Studio, 100 Main Archway Boulevard`);
    
    // Simple mock start/end date generation for calendar
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Estrella Studio//Calendar Booking//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      'DTSTART:20260720T080000Z', // generic placeholder
      'DTEND:20260720T091500Z',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${booking.className.replace(/[^\w-]+/g, '_')}_Booking.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full bg-background">
      {/* Dashboard Header */}
      <section className="py-20 md:py-32 border-b border-[#1a1a1a] bg-[#e5e2d9]">
        <div className="px-6 md:px-16 max-w-7xl mx-auto">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            Your Personal Calendar
          </span>
          <h1 className="font-serif text-[44px] md:text-[68px] leading-tight text-[#1a1a1a]">
            MY PRACTICE.
          </h1>
          <p className="font-sans text-sm md:text-base text-[#5a5a5a] max-w-2xl leading-relaxed mt-6 font-light">
            Manage your scheduled practices, print structural calendar attachments, and review preparation guidelines for your upcoming sessions.
          </p>
        </div>
      </section>

      {/* Bookings List Section */}
      <section className="py-16 px-6 md:px-16 max-w-7xl mx-auto">
        {bookings.length === 0 ? (
          <div className="p-16 border border-[#1a1a1a] bg-[#f9f7f2] text-center space-y-6 max-w-2xl mx-auto">
            <Compass className="w-12 h-12 text-[#5a5a5a] mx-auto animate-pulse" />
            <div>
              <h3 className="font-serif text-2xl text-[#1a1a1a] mb-2">No Active Reservations</h3>
              <p className="font-sans text-xs md:text-sm text-[#5a5a5a] leading-relaxed max-w-sm mx-auto font-light">
                Your practice grid is currently clear. To book an alignment or reformer session, visit our active weekly schedule.
              </p>
            </div>
            <div>
              <button
                onClick={() => onNavigate('classes')}
                className="bg-[#1a1a1a] hover:bg-[#2e2e2e] text-[#f9f7f2] px-8 py-4 font-sans text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer inline-block"
              >
                Schedule First Class
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Bookings Feed */}
            <div className="lg:col-span-8 space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a] border-b border-[#1a1a1a] pb-2 mb-4">
                Upcoming Registered Classes ({bookings.length})
              </h3>
              
              {bookings.map((booking) => (
                <div 
                  key={booking.id}
                  className="border border-[#1a1a1a] bg-[#f9f7f2] p-6 md:p-8 flex flex-col md:flex-row justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex gap-2 items-center">
                      <span className="text-[9px] font-bold tracking-widest uppercase bg-[#1a1a1a] text-[#f9f7f2] px-2 py-0.5">
                        {booking.type}
                      </span>
                      <span className="text-[9px] font-bold tracking-widest uppercase border border-[#1a1a1a] text-[#1a1a1a] px-2 py-0.5">
                        REF: {booking.id}
                      </span>
                    </div>

                    <h4 className="font-serif text-2xl text-[#1a1a1a]">
                      {booking.className}
                    </h4>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-[#5a5a5a] pt-2 border-t border-[#e5e2d9]">
                      <div>
                        <span className="block text-[10px] font-bold text-[#5a5a5a] uppercase tracking-wider">Day</span>
                        <div className="flex items-center gap-1.5 mt-1 font-semibold text-[#1a1a1a]">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{booking.day}</span>
                        </div>
                      </div>

                      <div>
                        <span className="block text-[10px] font-bold text-[#5a5a5a] uppercase tracking-wider">Time</span>
                        <div className="flex items-center gap-1.5 mt-1 font-semibold text-[#1a1a1a]">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{booking.time}</span>
                        </div>
                      </div>

                      <div>
                        <span className="block text-[10px] font-bold text-[#5a5a5a] uppercase tracking-wider">Space</span>
                        <div className="flex items-center gap-1.5 mt-1 text-[#1a1a1a]">
                          <MapPin className="w-3.5 h-3.5 text-[#5a5a5a]" />
                          <span>{booking.room}</span>
                        </div>
                      </div>

                      <div>
                        <span className="block text-[10px] font-bold text-[#5a5a5a] uppercase tracking-wider">Guide</span>
                        <div className="flex items-center gap-1.5 mt-1 text-[#1a1a1a]">
                          <User className="w-3.5 h-3.5 text-[#5a5a5a]" />
                          <span>{booking.instructor}</span>
                        </div>
                      </div>
                    </div>

                    {booking.spotNumber && (
                      <div className="p-3 bg-[#e5e2d9] text-[11px] font-semibold text-[#1a1a1a] uppercase tracking-wider border border-[#1a1a1a] inline-block">
                        Assigned Spot: Reformer Station #{booking.spotNumber}
                      </div>
                    )}
                  </div>

                  <div className="flex md:flex-col justify-end gap-3 pt-4 md:pt-0 border-t border-[#e5e2d9] md:border-t-0 md:pl-6 md:border-l md:border-l-[#e5e2d9] shrink-0">
                    <button
                      onClick={() => generateICSFile(booking)}
                      className="flex-1 md:flex-none py-3 px-5 border border-[#1a1a1a] font-sans text-[10px] font-semibold uppercase tracking-widest text-[#1a1a1a] hover:bg-[#e5e2d9] transition-all cursor-pointer flex items-center justify-center gap-2"
                      title="Add to personal Apple, Google, or Outlook calendar"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      <span>Sync Calendar</span>
                    </button>

                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to cancel this reservation? This action is immediate.')) {
                          onCancelBooking(booking.id);
                        }
                      }}
                      className="flex-1 md:flex-none py-3 px-5 border border-red-300 font-sans text-[10px] font-semibold uppercase tracking-widest text-red-700 hover:bg-red-100/30 transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Cancel Spot</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Preparation / Check-In Instructions */}
            <div className="lg:col-span-4 space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a] border-b border-[#1a1a1a] pb-2 mb-4">
                Practice Preparation
              </h3>

              <div className="p-6 border border-[#1a1a1a] bg-[#e5e2d9] space-y-6">
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <Check className="w-4 h-4 text-[#1a1a1a] shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-serif text-sm font-semibold text-[#1a1a1a] uppercase tracking-wide">Punctual Arrival</h5>
                      <p className="font-sans text-xs text-[#5a5a5a] leading-relaxed mt-1 font-light">
                        Arrive exactly 10 minutes prior to session initialization. The doors seal precisely at the scheduled class start to preserve meditation focus.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Check className="w-4 h-4 text-[#1a1a1a] shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-serif text-sm font-semibold text-[#1a1a1a] uppercase tracking-wide">Required Attire</h5>
                      <p className="font-sans text-xs text-[#5a5a5a] leading-relaxed mt-1 font-light">
                        Grip socks are strictly required in the Reformer Room for hygienic and grip security. High-grip mats are provided complimentary for all Yoga sessions.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Check className="w-4 h-4 text-[#1a1a1a] shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-serif text-sm font-semibold text-[#1a1a1a] uppercase tracking-wide">Noised Abatement</h5>
                      <p className="font-sans text-xs text-[#5a5a5a] leading-relaxed mt-1 font-light">
                        Estrella operates as a silent sanctuary. Kindly power down cellular devices or activate silent mode and deposit them inside your locker.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#f9f7f2] border border-[#1a1a1a] flex gap-3 text-xs text-[#5a5a5a] leading-relaxed">
                  <Info className="w-4 h-4 text-[#1a1a1a] shrink-0 mt-0.5" />
                  <p className="font-light">
                    Need to modify practitioner information or transfer slots? Contact the Estrella intake coordinator desk directly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
