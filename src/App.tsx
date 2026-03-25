/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Info, 
  Sun, 
  Moon,
  Languages
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  toEthiopian, 
  ETHIOPIAN_MONTHS, 
  ETHIOPIAN_MONTHS_AMHARIC, 
  WEEKDAYS, 
  WEEKDAYS_AMHARIC, 
  getDaysInMonth, 
  getMonthStartDay,
  toGregorian
} from './lib/ethiopianCalendar';

export default function App() {
  const [today] = useState(new Date());
  const [ethToday] = useState(toEthiopian(new Date()));
  const [viewDate, setViewDate] = useState({ year: ethToday.year, month: ethToday.month });
  const [isAmharic, setIsAmharic] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(ethToday.day);

  // Update selected day when month changes if it's the current month
  useEffect(() => {
    if (viewDate.year === ethToday.year && viewDate.month === ethToday.month) {
      setSelectedDay(ethToday.day);
    } else {
      setSelectedDay(null);
    }
  }, [viewDate, ethToday]);

  const nextMonth = () => {
    if (viewDate.month === 13) {
      setViewDate({ year: viewDate.year + 1, month: 1 });
    } else {
      setViewDate({ ...viewDate, month: viewDate.month + 1 });
    }
  };

  const prevMonth = () => {
    if (viewDate.month === 1) {
      setViewDate({ year: viewDate.year - 1, month: 13 });
    } else {
      setViewDate({ ...viewDate, month: viewDate.month - 1 });
    }
  };

  const daysInMonth = getDaysInMonth(viewDate.year, viewDate.month);
  const startDay = getMonthStartDay(viewDate.year, viewDate.month);
  
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: startDay }, (_, i) => i);

  const currentMonthName = isAmharic 
    ? ETHIOPIAN_MONTHS_AMHARIC[viewDate.month - 1] 
    : ETHIOPIAN_MONTHS[viewDate.month - 1];

  const getGregorianEquivalent = (day: number) => {
    const greg = toGregorian(viewDate.year, viewDate.month, day);
    return greg.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0] text-[#1a1a1a] font-serif selection:bg-[#5A5A40] selection:text-white">
      {/* Header */}
      <header className="max-w-4xl mx-auto pt-12 px-6 flex justify-between items-end border-b border-[#1a1a1a]/10 pb-8">
        <div>
          <h1 className="text-5xl font-light tracking-tight mb-2">
            {isAmharic ? "የኢትዮጵያ ካላንደር" : "Ethiopian Calendar"}
          </h1>
          <p className="text-sm uppercase tracking-widest opacity-60 font-sans">
            {isAmharic ? "ዛሬ: " : "Today: "} 
            {isAmharic 
              ? `${ETHIOPIAN_MONTHS_AMHARIC[ethToday.month-1]} ${ethToday.day}, ${ethToday.year}`
              : `${ETHIOPIAN_MONTHS[ethToday.month-1]} ${ethToday.day}, ${ethToday.year}`}
          </p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsAmharic(!isAmharic)}
            className="p-3 rounded-full border border-[#1a1a1a]/10 hover:bg-[#5A5A40] hover:text-white transition-colors"
            title="Switch Language"
          >
            <Languages size={20} />
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Calendar Grid */}
        <div className="md:col-span-2">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-light">
              {currentMonthName} <span className="opacity-40">{viewDate.year}</span>
            </h2>
            <div className="flex gap-2">
              <button 
                onClick={prevMonth}
                className="p-2 hover:bg-[#1a1a1a]/5 rounded-full transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={() => setViewDate({ year: ethToday.year, month: ethToday.month })}
                className="px-4 py-2 text-sm uppercase tracking-widest hover:bg-[#1a1a1a]/5 rounded-full transition-colors font-sans"
              >
                {isAmharic ? "ዛሬ" : "Today"}
              </button>
              <button 
                onClick={nextMonth}
                className="p-2 hover:bg-[#1a1a1a]/5 rounded-full transition-colors"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-px bg-[#1a1a1a]/10 border border-[#1a1a1a]/10 rounded-2xl overflow-hidden shadow-sm">
            {/* Weekday Headers */}
            {(isAmharic ? WEEKDAYS_AMHARIC : WEEKDAYS).map((day) => (
              <div key={day} className="bg-white p-4 text-center text-xs uppercase tracking-widest opacity-40 font-sans font-bold">
                {day}
              </div>
            ))}

            {/* Empty cells for start of month */}
            {blanks.map((i) => (
              <div key={`blank-${i}`} className="bg-white/50 aspect-square" />
            ))}

            {/* Day cells */}
            {days.map((day) => {
              const isToday = viewDate.year === ethToday.year && 
                              viewDate.month === ethToday.month && 
                              day === ethToday.day;
              const isSelected = selectedDay === day;

              return (
                <motion.button
                  key={day}
                  whileHover={{ scale: 0.98 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedDay(day)}
                  className={`
                    relative aspect-square bg-white flex flex-col items-center justify-center transition-all
                    ${isToday ? 'text-[#5A5A40] font-bold' : ''}
                    ${isSelected ? 'bg-[#5A5A40] text-white z-10' : 'hover:bg-[#f5f5f0]'}
                  `}
                >
                  <span className="text-xl">{day}</span>
                  {isToday && !isSelected && (
                    <div className="absolute bottom-2 w-1 h-1 bg-[#5A5A40] rounded-full" />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Sidebar Info */}
        <aside className="space-y-8">
          <AnimatePresence mode="wait">
            {selectedDay ? (
              <motion.div
                key={selectedDay}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-[#1a1a1a]/5"
              >
                <h3 className="text-sm uppercase tracking-widest opacity-40 font-sans mb-4">
                  {isAmharic ? "የቀን ዝርዝር" : "Date Details"}
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-4xl mb-1">
                      {currentMonthName} {selectedDay}
                    </p>
                    <p className="text-lg opacity-60">
                      {viewDate.year}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#1a1a1a]/5">
                    <p className="text-xs uppercase tracking-widest opacity-40 font-sans mb-1">
                      {isAmharic ? "የፈረንጆች ቀን" : "Gregorian Equivalent"}
                    </p>
                    <p className="text-lg italic">
                      {getGregorianEquivalent(selectedDay)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white/50 p-8 rounded-3xl border border-dashed border-[#1a1a1a]/20 flex flex-col items-center justify-center text-center h-48">
                <CalendarIcon size={32} className="opacity-20 mb-4" />
                <p className="text-sm opacity-40 font-sans">
                  {isAmharic ? "ቀን ይምረጡ" : "Select a day to see details"}
                </p>
              </div>
            )}
          </AnimatePresence>

          <div className="bg-[#5A5A40] text-white p-8 rounded-3xl shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <Info size={20} />
              <h3 className="text-lg font-medium">
                {isAmharic ? "ስለ ኢትዮጵያ ካላንደር" : "About the Calendar"}
              </h3>
            </div>
            <p className="text-sm leading-relaxed opacity-90 font-sans">
              {isAmharic 
                ? "የኢትዮጵያ ካላንደር 13 ወራት አሉት። 12ቱ ወራት እያንዳንዳቸው 30 ቀናት ሲኖሯቸው 13ኛው ወር (ጳጉሜ) 5 ወይም 6 ቀናት አሉት።"
                : "The Ethiopian calendar has 13 months. 12 months have 30 days each, and the 13th month (Pagume) has 5 or 6 days depending on the leap year."}
            </p>
          </div>

          <div className="p-4 border border-[#1a1a1a]/10 rounded-2xl flex items-center gap-4 opacity-60">
            <div className="w-10 h-10 rounded-full bg-[#1a1a1a]/5 flex items-center justify-center">
              <Sun size={18} />
            </div>
            <div className="text-xs font-sans">
              <p className="font-bold uppercase tracking-widest mb-1">
                {isAmharic ? "የቀን አቆጣጠር" : "Time Keeping"}
              </p>
              <p>
                {isAmharic 
                  ? "ቀኑ የሚጀምረው በጠዋት 12 ሰዓት (6:00 AM) ነው።"
                  : "The day starts at dawn (6:00 AM Gregorian)."}
              </p>
            </div>
          </div>
        </aside>
      </main>

      <footer className="max-w-4xl mx-auto px-6 py-12 text-center opacity-30 text-xs uppercase tracking-[0.2em] font-sans">
        &copy; 2026 Ethiopian Calendar • {isAmharic ? "ኢትዮጵያ" : "Ethiopia"}
      </footer>
    </div>
  );
}
