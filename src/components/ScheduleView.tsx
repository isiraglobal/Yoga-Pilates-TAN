import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ClassSlot, StudioClass, ClassType, DayOfWeek } from '../types';
import { STUDIO_CLASSES, SCHEDULE_SLOTS } from '../data';
import { Calendar, Search, Users, AlertCircle, Clock, MapPin, User, ChevronRight } from 'lucide-react';
import { Booking } from '../types';

interface ScheduleViewProps {
  onSelectSlot: (slot: ClassSlot, classObj: StudioClass) => void;
  existingBookings: Booking[];
}

export default function ScheduleView({ onSelectSlot, existingBookings }: ScheduleViewProps) {
  const [searchCity, setSearchCity] = useState<'All' | 'New York' | 'Austin' | 'Los Angeles' | 'Miami'>('All');
  const [selectedStyle, setSelectedStyle] = useState<'All' | 'Mat' | 'Reformer' | 'Classical' | 'Contemporary' | 'Hybrid'>('All');

  // Filter slots based on state
  const filteredSlots = SCHEDULE_SLOTS.filter((slot) => {
    const classObj = STUDIO_CLASSES.find((c) => c.id === slot.classId);
    if (!classObj) return false;

    // 1. Filter by City
    if (searchCity !== 'All') {
      const cityLower = searchCity.toLowerCase();
      if (!classObj.room.toLowerCase().includes(cityLower)) return false;
    }

    // 2. Filter by Style
    if (selectedStyle !== 'All') {
      const descLower = classObj.description.toLowerCase() + ' ' + classObj.name.toLowerCase();
      const styleLower = selectedStyle.toLowerCase();
      if (!descLower.includes(styleLower)) return false;
    }

    return true;
  });

  // Helper to count remaining spots
  const getRemainingSpots = (slot: ClassSlot, totalCapacity: number) => {
    const bookedCount = existingBookings.filter((b) => b.slotId === slot.id).length;
    return Math.max(0, totalCapacity - bookedCount);
  };

  return (
    <div className="w-full bg-[#f9f7f2]">
      {/* Search Header */}
      <section className="py-20 md:py-32 border-b border-[#1a1a1a] bg-[#e5e2d9]">
        <div className="px-6 md:px-16 max-w-7xl mx-auto">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#5a5a5a] uppercase block mb-3">
            Client Directory
          </span>
          <h1 className="font-serif text-[44px] md:text-[68px] leading-tight text-[#1a1a1a]">
            FIND A CLASS.
          </h1>
          <p className="font-sans text-sm text-[#5a5a5a] max-w-2xl leading-relaxed mt-6 font-light">
            Search active listings of certified partner teachers in your city. Standard rates: $25 Drop-in or $180 for 10-Class Package.
          </p>
        </div>
      </section>

      {/* Interactive Controls & Filters */}
      <section className="py-8 border-b border-[#1a1a1a] bg-[#f9f7f2] sticky top-[72px] z-20 shadow-xs">
        <div className="px-6 md:px-16 max-w-7xl mx-auto flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
          {/* City Selector */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="font-sans text-[11px] font-bold text-[#5a5a5a] uppercase tracking-wider shrink-0">City:</span>
            <div className="flex flex-wrap border border-[#1a1a1a] bg-[#f9f7f2] text-xs divide-x divide-[#1a1a1a] w-full md:w-auto">
              {(['All', 'New York', 'Austin', 'Los Angeles', 'Miami'] as const).map((city) => {
                const isSelected = searchCity === city;
                return (
                  <button
                    key={city}
                    onClick={() => setSearchCity(city)}
                    className={`flex-1 md:flex-initial px-4 py-2.5 font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center ${
                      isSelected ? 'bg-[#1a1a1a] text-[#f9f7f2]' : 'text-[#5a5a5a] hover:text-[#1a1a1a] hover:bg-[#e5e2d9]'
                    }`}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Style Selector */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="font-sans text-[11px] font-bold text-[#5a5a5a] uppercase tracking-wider shrink-0">Style:</span>
            <div className="flex flex-wrap border border-[#1a1a1a] bg-[#f9f7f2] text-xs divide-x divide-[#1a1a1a] w-full md:w-auto">
              {(['All', 'Mat', 'Reformer', 'Classical', 'Contemporary', 'Hybrid'] as const).map((style) => {
                const isSelected = selectedStyle === style;
                return (
                  <button
                    key={style}
                    onClick={() => setSelectedStyle(style)}
                    className={`flex-1 md:flex-initial px-3.5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center ${
                      isSelected ? 'bg-[#1a1a1a] text-[#f9f7f2]' : 'text-[#5a5a5a] hover:text-[#1a1a1a] hover:bg-[#e5e2d9]'
                    }`}
                  >
                    {style}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Directory Timeline Grid */}
      <section className="py-16 px-6 md:px-16 max-w-7xl mx-auto min-h-[400px]">
        {filteredSlots.length === 0 ? (
          <div className="p-12 border border-[#1a1a1a] text-center bg-[#e5e2d9]/25 space-y-4">
            <AlertCircle className="w-8 h-8 text-[#5a5a5a] mx-auto" />
            <h3 className="font-serif text-xl text-[#1a1a1a]">No classes found</h3>
            <p className="font-sans text-xs text-[#5a5a5a] max-w-sm mx-auto leading-relaxed font-light">
              We could not find active schedules matching your filter selection. Try changing the target city or styling criteria.
            </p>
            <button
              onClick={() => {
                setSearchCity('All');
                setSelectedStyle('All');
              }}
              className="px-6 py-3 border border-[#1a1a1a] text-[#1a1a1a] font-sans text-xs font-semibold uppercase tracking-widest hover:bg-[#e5e2d9] transition-all cursor-pointer bg-[#f9f7f2]"
            >
              Reset Search Parameters
            </button>
          </div>
        ) : (
          <div className="border border-[#1a1a1a] bg-[#f9f7f2] divide-y divide-[#1a1a1a]">
            {filteredSlots.map((slot) => {
              const classObj = STUDIO_CLASSES.find((c) => c.id === slot.classId);
              if (!classObj) return null;

              const remainingSpots = getRemainingSpots(slot, classObj.capacity);
              const isFull = remainingSpots === 0;

              return (
                <div
                  key={slot.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 md:p-8 items-center transition-all duration-300 hover:bg-[#e5e2d9]/25"
                >
                  {/* Left: Time & Space details */}
                  <div className="md:col-span-3 space-y-2">
                    <div className="flex items-center gap-2 text-[#1a1a1a]">
                      <Clock className="w-4 h-4 text-[#5a5a5a]" />
                      <span className="font-sans text-sm md:text-base font-semibold tracking-wide">
                        {slot.time} ({slot.day})
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#5a5a5a]">
                      <MapPin className="w-3.5 h-3.5 text-[#5a5a5a]" />
                      <span>{classObj.room}</span>
                    </div>
                    <div className="text-[10px] text-[#5a5a5a] font-semibold tracking-wider uppercase">
                      {classObj.duration} CLASS
                    </div>
                  </div>

                  {/* Center: Class info, teacher, and description */}
                  <div className="md:col-span-6 space-y-3">
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-[9px] font-bold tracking-widest uppercase bg-[#1a1a1a] text-[#f9f7f2] px-2 py-0.5">
                        {classObj.type}
                      </span>
                      <span className="text-[9px] font-bold tracking-widest uppercase border border-[#1a1a1a] text-[#1a1a1a] px-2 py-0.5">
                        {classObj.level}
                      </span>
                    </div>
                    
                    <h3 className="font-serif text-2xl text-[#1a1a1a] font-medium">
                      {classObj.name}
                    </h3>

                    <p className="font-sans text-xs md:text-sm text-[#5a5a5a] leading-relaxed max-w-xl font-light">
                      {classObj.description}
                    </p>

                    <div className="flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-1.5 text-[#1a1a1a]">
                        <User className="w-3.5 h-3.5 text-[#5a5a5a]" />
                        <span>Teacher: <strong className="font-semibold text-[#1a1a1a]">{classObj.instructor}</strong></span>
                      </div>
                      <div className="text-[11px] text-[#5a5a5a] italic font-light">
                        Focus: {classObj.anatomicalFocus}
                      </div>
                    </div>
                  </div>

                  {/* Right: Spots availability & booking call to action */}
                  <div className="md:col-span-3 flex flex-col md:items-end justify-center space-y-3 pt-4 md:pt-0 border-t border-[#e5e2d9] md:border-t-0">
                    <div className="flex items-center gap-2 md:text-right">
                      <Users className="w-4 h-4 text-[#5a5a5a]" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#1a1a1a]">
                        {isFull ? (
                          <span className="text-red-700">Class Full</span>
                        ) : (
                          <span>{remainingSpots} of {classObj.capacity} Mats Left</span>
                        )}
                      </span>
                    </div>

                    <button
                      disabled={isFull}
                      onClick={() => onSelectSlot(slot, classObj)}
                      className={`w-full py-3.5 px-6 font-sans text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer text-center flex items-center justify-center gap-2 border
                        ${isFull 
                          ? 'bg-[#cfcbc0] text-neutral-600 border-[#1a1a1a]/40 cursor-not-allowed' 
                          : 'bg-[#1a1a1a] text-white border-[#1a1a1a] hover:bg-[#2e2e2e]'
                        }
                      `}
                    >
                      <span>{isFull ? 'Reserved' : 'Book Session'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Cohort Showcase */}
      <section className="bg-[#e5e2d9] py-20 border-t border-[#1a1a1a]">
        <div className="px-6 md:px-16 max-w-7xl mx-auto">
          <div className="max-w-xl mb-12">
            <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#5a5a5a] uppercase">PARTNER COHORT</span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#1a1a1a] mt-2 mb-4">OUR INSTRUCTORS</h2>
            <p className="font-sans text-xs md:text-sm text-[#5a5a5a] font-light leading-relaxed">
              Every instructor is vetted against strict brand quality standards (15-min early arrival, Spotify curation, clean space guarantee).
            </p>
          </div>

          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 border border-[#1a1a1a] bg-[#f9f7f2] space-y-4 md:mt-0">
                <h4 className="font-serif text-xl text-[#1a1a1a]">Maya Lin</h4>
                <p className="font-sans text-[10px] text-[#5a5a5a] uppercase tracking-wider font-semibold border-b border-[#e5e2d9] pb-2">
                  SoHo Reformer Specialist • NYC
                </p>
                <p className="font-sans text-xs text-[#5a5a5a] leading-relaxed font-light">
                  Maya emphasizes dynamic joint loading and pelvis stabilization to help city clients undo the stress of office jobs.
                </p>
              </div>

              <div className="p-6 border border-[#1a1a1a] bg-[#f9f7f2] space-y-4 md:mt-8">
                <h4 className="font-serif text-xl text-[#1a1a1a]">Marcus Chen</h4>
                <p className="font-sans text-[10px] text-[#5a5a5a] uppercase tracking-wider font-semibold border-b border-[#e5e2d9] pb-2">
                  Athletic Trainer • Austin
                </p>
                <p className="font-sans text-xs text-[#5a5a5a] leading-relaxed font-light">
                  Marcus coordinates high-energy mat and reformer sessions that push mechanical limits safely for athletes.
                </p>
              </div>

              <div className="p-6 border border-[#1a1a1a] bg-[#f9f7f2] space-y-4 md:mt-0">
                <h4 className="font-serif text-xl text-[#1a1a1a]">Zoe Brooks</h4>
                <p className="font-sans text-[10px] text-[#5a5a5a] uppercase tracking-wider font-semibold border-b border-[#e5e2d9] pb-2">
                  Contemporary Lead • Miami
                </p>
                <p className="font-sans text-xs text-[#5a5a5a] leading-relaxed font-light">
                  Zoe blends contemporary flow templates with high-intensity intervals to deliver fun, challenging core sequences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
