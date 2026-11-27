'use client';

import React, { useState } from 'react';
import { 
  CalendarDays, 
  Check, 
  MousePointerClick, 
  Globe, 
  History, 
  SlidersHorizontal 
} from 'lucide-react';

export default function PeriodEditingGuidePage() {
  // State to make the preview interactive while keeping default period days [11, 12, 13, 14]
  const [selectedDays, setSelectedDays] = useState([11, 12, 13, 14]);

  const toggleDay = (day) => {
    if (day > 24) return; // Future days disabled for demonstration
    setSelectedDays(prev => 
      prev.includes(day) 
        ? prev.filter(d => d !== day).sort((a, b) => a - b)
        : [...prev, day].sort((a, b) => a - b)
    );
  };

  const daysRow1 = [1, 2, 3, 4, 5, 6, 7];
  const daysRow2 = [8, 9, 10, 11, 12, 13, 14];
  const daysRow3 = [15, 16, 17, 18, 19, 20, 21];
  const daysRow4 = [22, 23, 24, 25, 26, 27, 28];

  const renderDayCell = (day) => {
    const isSelected = selectedDays.includes(day);
    const isToday = day === 24;
    const isFuture = day > 24;
    const periodIndex = isSelected ? selectedDays.indexOf(day) + 1 : null;

    return (
      <button
        key={day}
        type="button"
        disabled={isFuture}
        onClick={() => toggleDay(day)}
        className={`flex flex-col items-center gap-1 transition-all active:scale-95 group focus:outline-none ${
          isFuture ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
        }`}
      >
        {isToday ? (
          <span className="text-[8px] text-[#FF699C] font-bold uppercase tracking-wider leading-none mb-0.5">
            TODAY
          </span>
        ) : null}

        <span
          className={`text-[12px] font-medium leading-none ${
            isSelected || isToday ? 'text-[#FF699C] font-bold' : 'text-[#1b1c1c]'
          }`}
        >
          {day}
        </span>

        {isSelected ? (
          <div className="w-6 h-6 rounded-full bg-[#FF699C] text-white flex items-center justify-center shadow-[0_2px_8px_rgba(255,105,156,0.35)] relative">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-white text-[#212121] text-[8px] font-bold flex items-center justify-center shadow-sm">
              {periodIndex}
            </span>
          </div>
        ) : isToday ? (
          <div className="w-6 h-6 rounded-full border-2 border-[#FF699C] bg-[#f5dce6]/40 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-[#FF699C]"></span>
          </div>
        ) : (
          <div className="w-6 h-6 rounded-full border border-[#f5dce6] bg-white flex items-center justify-center group-hover:border-[#FF699C]/40 transition-colors"></div>
        )}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#fcf9f8] text-[#1b1c1c] font-sans flex flex-col items-center antialiased">
      {/* Container: optimized for mobile app view & centered on desktop */}
      <div className="w-full max-w-md min-h-screen flex flex-col bg-[#fcf9f8] relative pb-8">
        
        {/* Main Content Area */}
        <main className="flex-1 px-5 pt-6 sm:pt-8">
          
          {/* Top Intro Section */}
          <div className="flex flex-col items-center text-center px-1 mb-5">
            <h2 className="text-2xl font-bold text-[#1b1c1c] tracking-tight mb-2">
              How Period Editing Works
            </h2>
            <p className="text-sm text-[#594046] max-w-[330px] leading-relaxed">
              Understand how logging, cycle gaps, and duration rules keep your predictions clinically accurate.
            </p>
          </div>

          {/* Interactive Visual Hero Card */}
          <div className="w-full bg-white rounded-2xl p-5 shadow-[0_8px_24px_rgba(0,0,0,0.04)] mb-6 flex flex-col relative overflow-hidden border border-[#e0bec5]/40">
            {/* Ambient delicate tint accent */}
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#ffd9e0]/40 blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-[#FF699C]" />
                <span className="text-sm font-semibold text-[#1b1c1c]">Interactive Flow Preview</span>
              </div>
            </div>

            {/* Calendar Component */}
            <div className="w-full flex flex-col pt-1 pb-1">
              {/* Month Header */}
              <div className="flex items-center justify-center mb-3">
                <span className="text-lg text-[#FF699C] font-bold tracking-tight">November</span>
              </div>

              {/* Weekdays Header */}
              <div className="grid grid-cols-7 text-center mb-2.5">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                  <span key={d} className="text-[11px] text-[#6c5962] font-semibold">
                    {d}
                  </span>
                ))}
              </div>

              {/* Calendar Dates Grid */}
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-7 text-center items-end">{daysRow1.map(renderDayCell)}</div>
                <div className="grid grid-cols-7 text-center items-end">{daysRow2.map(renderDayCell)}</div>
                <div className="grid grid-cols-7 text-center items-end">{daysRow3.map(renderDayCell)}</div>
                <div className="grid grid-cols-7 text-center items-end">{daysRow4.map(renderDayCell)}</div>
              </div>
            </div>

            {/* Micro-caption */}
            <div className="flex items-start gap-1.5 mt-4 pt-3 border-t border-[#f5dce6]/50 text-[#594046]">
              <MousePointerClick className="w-4 h-4 text-[#FF699C] shrink-0 mt-0.5" />
              <span className="text-[11px] leading-snug text-[#6c5962]">
                Tapping dates easily connects or pauses your flow without losing past symptom logs.
              </span>
            </div>
          </div>

          {/* Clinical Explanatory Cards Grid */}
          <div className="flex flex-col gap-3.5 mb-6">
            
            {/* Card 1: One-Tap Fast Logging */}
            <div className="w-full bg-white rounded-2xl p-4 shadow-[0_4px_18px_rgba(0,0,0,0.03)] border border-[#e0bec5]/30 flex flex-col hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all">
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#f5dce6] flex items-center justify-center text-[#FF699C] shrink-0">
                    <MousePointerClick className="w-5 h-5 text-[#FF699C]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1b1c1c]">One-Tap Fast Logging</h3>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f5dce6] text-[#725f68] text-[11px] font-semibold shrink-0">
                  Quick Action
                </span>
              </div>
              <p className="text-sm text-[#594046] pl-[52px] leading-relaxed">
                Tap any past or today's date to automatically log your typical period duration. Tap any single date again to unselect or customize flow intensity.
              </p>
            </div>

            {/* Card 2: The 8-Day Clinical Gap Rule */}
            <div className="w-full bg-white rounded-2xl p-4 shadow-[0_4px_18px_rgba(0,0,0,0.03)] border border-[#e0bec5]/30 flex flex-col hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all">
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#f5dce6] flex items-center justify-center text-[#FF699C] shrink-0">
                    <Globe className="w-5 h-5 text-[#FF699C]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1b1c1c]">The 8-Day Clinical Gap Rule</h3>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f5dce6] text-[#725f68] text-[11px] font-semibold shrink-0">
                  Clinical Standard
                </span>
              </div>
              <p className="text-sm text-[#594046] pl-[52px] mb-3 leading-relaxed">
                Bleeding with less than an 8-day gap continues your current cycle count. If bleeding restarts after 8 or more bleed-free days, it scientifically marks the start of a brand new cycle (Day 1).
              </p>
              
              {/* Visual Rule Pill Callout */}
              <div className="ml-[52px] p-2.5 rounded-xl bg-[#eae7e7]/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 text-xs">
                <div className="flex items-center gap-1.5 text-[#FF699C] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF699C]"></span>
                  Gap &lt; 8 days = Day 5, 6, 7…
                </div>
                <div className="flex items-center gap-1.5 text-[#594046] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8c7076]"></span>
                  Gap ≥ 8 days = New Day 1
                </div>
              </div>
            </div>

            {/* Card 3: 12-Month Past Calibration */}
            <div className="w-full bg-white rounded-2xl p-4 shadow-[0_4px_18px_rgba(0,0,0,0.03)] border border-[#e0bec5]/30 flex flex-col hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all">
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#f5dce6] flex items-center justify-center text-[#FF699C] shrink-0">
                    <History className="w-5 h-5 text-[#FF699C]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1b1c1c]">12-Month Calibration</h3>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f5dce6] text-[#725f68] text-[11px] font-semibold shrink-0">
                  Smart Forecasts
                </span>
              </div>
              <p className="text-sm text-[#594046] pl-[52px] leading-relaxed">
                Easily scroll back and correct up to 12 past months. Your future fertile windows, ovulation forecasts, and cycle variations will instantly recalculate.
              </p>
            </div>

            {/* Card 4: Adjust Period Duration */}
            <div className="w-full bg-white rounded-2xl p-4 shadow-[0_4px_18px_rgba(0,0,0,0.03)] border border-[#e0bec5]/30 flex flex-col hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all">
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#f5dce6] flex items-center justify-center text-[#FF699C] shrink-0">
                    <SlidersHorizontal className="w-5 h-5 text-[#FF699C]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1b1c1c]">Adjust Period Duration</h3>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f5dce6] text-[#725f68] text-[11px] font-semibold shrink-0">
                  Personalized
                </span>
              </div>
              <p className="text-sm text-[#594046] pl-[52px] leading-relaxed">
                Change your standard flow length anytime using the cycle length toggle in the period calendar header to suit your body's evolving patterns.
              </p>
            </div>

          </div>

        </main>

      </div>
    </div>
  );
}
