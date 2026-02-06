"use client"; // Χρειαζόμαστε client για το state της ημερομηνίας

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Search,
} from "lucide-react";
import { format, addDays, startOfDay } from "date-fns";
import { el } from "date-fns/locale";

// Mock Data (Αργότερα θα έρχονται από το Prisma)
const mockUnits = [
  {
    id: "1",
    name: "Room 101",
    property: { name: "Seaside Resort" },
    bookings: [],
  },
  {
    id: "2",
    name: "Room 102",
    property: { name: "Seaside Resort" },
    bookings: [],
  },
];

export default function CalendarPage() {
  const [startDate, setStartDate] = useState(new Date());

  // Δημιουργία 30 ημερών για να φαίνεται το scrolling
  const days = Array.from({ length: 30 }, (_, i) =>
    addDays(startOfDay(startDate), i),
  );

  return (
    <div className="space-y-6">
      {/* HEADER & CONTROLS */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl border shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Πλάνο Κρατήσεων</h1>
          <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mt-1">
            {format(startDate, "MMMM yyyy", { locale: el })}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Date Search Input */}
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="date"
              className="pl-10 pr-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e) => setStartDate(new Date(e.target.value))}
            />
          </div>

          <div className="flex border rounded-lg overflow-hidden">
            <button
              onClick={() => setStartDate(addDays(startDate, -7))}
              className="p-2 bg-white hover:bg-gray-50 border-r"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setStartDate(new Date())}
              className="px-4 py-2 bg-white hover:bg-gray-50 text-sm font-medium"
            >
              Today
            </button>
            <button
              onClick={() => setStartDate(addDays(startDate, 7))}
              className="p-2 bg-white hover:bg-gray-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* CALENDAR GRID CONTAINER */}
      <div className="relative bg-white rounded-xl border shadow-md overflow-hidden">
        {/* Scrollable Area */}
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300">
          <table className="w-full border-collapse table-fixed">
            <thead>
              <tr className="bg-gray-50">
                {/* Sticky Column for Room Names */}
                <th className="sticky left-0 z-20 bg-gray-50 border-r border-b p-4 text-left w-48 shadow-[2px_0_5px_rgba(0,0,0,0.05)]">
                  <span className="text-xs font-black text-gray-400 uppercase">
                    Unit / Date
                  </span>
                </th>

                {days.map((day) => (
                  <th
                    key={day.toISOString()}
                    className="border-b border-r px-2 py-3 min-w-[100px] text-center"
                  >
                    <div className="text-sm font-bold text-gray-900">
                      {format(day, "dd")}
                    </div>
                    <div className="text-[10px] uppercase text-gray-400 font-bold">
                      {format(day, "EEE", { locale: el })}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {mockUnits.map((unit) => (
                <tr
                  key={unit.id}
                  className="group hover:bg-blue-50/30 transition-colors"
                >
                  <td className="sticky left-0 z-20 bg-white group-hover:bg-blue-50 border-r border-b p-4 shadow-[2px_0_5px_rgba(0,0,0,0.05)]">
                    <div className="font-bold text-sm text-gray-800">
                      {unit.name}
                    </div>
                    <div className="text-[10px] text-gray-400">
                      {unit.property.name}
                    </div>
                  </td>

                  {days.map((day) => (
                    <td
                      key={day.toISOString()}
                      className="border-r border-b p-1 h-16 relative hover:bg-blue-50/50 cursor-pointer transition-colors"
                      onClick={() =>
                        alert(
                          `Επιλογή: ${unit.name} για ${format(day, "dd/MM")}`,
                        )
                      }
                    >
                      {/* Εδώ θα μπαίνουν τα Booking Bars αργότερα */}
                      <div className="w-full h-full rounded-md border border-dashed border-gray-100" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
