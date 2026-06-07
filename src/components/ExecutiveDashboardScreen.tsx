/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Ship, Clock, TrendingUp, Sparkles, Filter, ChevronRight } from 'lucide-react';

export default function ExecutiveDashboardScreen() {
  const trends = [
    { m: 'JAN', val: 15 },
    { m: 'FEB', val: 18 },
    { m: 'MAR', val: 32, active: true },
    { m: 'APR', val: 20 },
    { m: 'MAY', val: 22 },
    { m: 'JUN', val: 25 }
  ];

  const distribution = [
    { label: 'Bulk Cargo', pct: 42, color: 'bg-[#001736]' },
    { label: 'Container Logistics', pct: 35, color: 'bg-brand-sky' },
    { label: 'Tanker Ops', pct: 23, color: 'bg-slate-350 bg-slate-400' }
  ];

  return (
    <div id="executive-dashboard-view" className="bg-brand-surface p-4 text-brand-primary">
      {/* Upper header */}
      <div className="mb-4">
        <h2 className="text-xl font-bold font-sans text-brand-primary">Executive Dashboard</h2>
        <p className="text-xs text-gray-400 mt-1">Real-time operational overview for Premium fleet management.</p>
      </div>

      <div className="space-y-4">
        {/* KPI Row 1: TOTAL OPERATIONS matches Image 13 */}
        <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">TOTAL OPERATIONS</span>
            <div className="text-2xl font-black text-[#001736] font-mono leading-none">1,284</div>
            <div className="text-[10px] text-emerald-600 font-bold flex items-center space-x-0.5 mt-0.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+12% vs last month</span>
            </div>
          </div>
          <div className="p-3 bg-blue-50 text-brand-secondary rounded-lg font-bold">
            <Ship className="w-6 h-6 text-brand-secondary" />
          </div>
        </div>

        {/* KPI Row 2: AVG. ETA PERFORMANCE */}
        <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">AVG. ETA PERFORMANCE</span>
            <div className="text-2xl font-black text-[#001736] font-mono leading-none">94.2%</div>
            <div className="text-[10px] text-rose-600 font-bold mt-0.5">
              <span>↘ -0.8% variance</span>
            </div>
          </div>
          <div className="p-3 bg-blue-50 text-brand-secondary rounded-lg font-bold">
            <Clock className="w-6 h-6 text-brand-secondary" />
          </div>
        </div>

        {/* KPI Row 3: OPERATIONAL EFFICIENCY */}
        <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">OPERATIONAL EFFICIENCY</span>
              <div className="text-2xl font-black text-[#001736] font-mono leading-none">88.5%</div>
            </div>
            {/* Simple spark circle icon representation */}
            <div className="p-2.5 bg-blue-50 text-[#001736] rounded-lg">
              <Sparkles className="w-5 h-5 text-brand-sky" />
            </div>
          </div>
          {/* Progress bar matching Image 13 layout */}
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div className="bg-[#00658d] h-full rounded-full transition-all duration-300" style={{ width: '88.5%' }}></div>
          </div>
        </div>

        {/* Visual Trend Box: Monthly Service Trends matches Image 13 dark themed design */}
        <div className="bg-[#001736] text-white p-4 rounded-lg border border-slate-800 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold font-sans">Monthly Service Trends</h3>
              <p className="text-[9.5px] text-slate-350 mt-0.5 font-normal">Operational volume across main hubs</p>
            </div>
            <button className="p-1.5 bg-slate-800/80 hover:bg-slate-700/85 text-white/90 rounded border border-slate-750/50">
              <Filter className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Elegant SVG/Flex Bar Drawing with overlay chart spline lines for custom modern SaaS design */}
          <div className="h-28 flex items-end justify-between px-1 relative">
            <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              {/* Spline waves */}
              <path d="M10 80 Q 50 20, 100, 50 T 200 10 T 300 60" fill="none" stroke="#ffffff" strokeWidth="2" />
            </svg>

            {trends.map((t) => (
              <div key={t.m} className="flex flex-col items-center flex-1 space-y-2 z-10">
                <div className="w-6 bg-slate-800/80 rounded-t overflow-hidden h-16 flex items-end shadow-inner border border-slate-750/30">
                  <div 
                    className={`w-full ${t.active ? 'bg-brand-sky' : 'bg-brand-secondary/70'} rounded-t`}
                    style={{ height: `${(t.val / 35) * 100}%` }}
                  ></div>
                </div>
                <span className="text-[8.5px] font-mono font-bold text-slate-300">{t.m}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Doughnut distribution representation box exactly matches Image 13 style */}
        <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm space-y-4">
          <div>
            <h3 className="text-xs font-bold text-[#001736] font-sans">Service Distribution</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Fleet usage by mission type</p>
          </div>

          <div className="flex items-center justify-around gap-2 pt-2 pb-2">
            {/* Doughnut design using plain css concentric circles */}
            <div className="relative w-24 h-24 rounded-full border-4 border-brand-sky flex items-center justify-center scale-105 shadow-inner">
              {/* Nested offset colors representing bulk, containers and tanker */}
              <div className="absolute inset-1 rounded-full border-4 border-slate-200"></div>
              <div className="absolute inset-2.5 rounded-full border-4 border-[#001736] animate-pulse"></div>
              
              <div className="text-center">
                <span className="text-[9.5px] font-mono font-bold text-slate-400 uppercase tracking-widest leading-none block">Active</span>
                <span className="text-sm font-black text-[#001736] leading-tight block">4 Types</span>
              </div>
            </div>

            {/* List labels */}
            <div className="space-y-1.5 text-xs text-slate-600 font-sans">
              {distribution.map((d) => (
                <div key={d.label} className="flex items-center space-x-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${d.color} shrink-0`}></span>
                  <span className="w-24 truncate font-medium text-slate-500">{d.label}</span>
                  <span className="font-mono font-bold text-[#001736]">{d.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live Vessel Feed rows matches the bottom of Image 13 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold text-[#001736] uppercase tracking-wider block font-sans">
              Live Vessel Feed
            </h3>
            <span className="text-[11px] font-bold text-brand-secondary cursor-pointer flex items-center space-x-0.5 hover:underline">
              <span>View All Tasks</span>
              <ChevronRight className="w-4 h-4" />
            </span>
          </div>

          <div className="bg-white rounded-lg border border-slate-100 overflow-hidden shadow-sm divide-y divide-slate-100">
            {/* Feed Row 1 */}
            <div className="p-3.5 flex items-center justify-between hover:bg-slate-55/40 transition">
              <div className="flex items-center space-x-3">
                {/* Visual ship representation thumbnail placeholder */}
                <div className="w-10 h-10 bg-[#001736] rounded flex items-center justify-center font-bold text-white shadow-sm border border-slate-50 relative">
                  <span className="text-[8.5px] font-black uppercase text-brand-sky leading-none">MVP</span>
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-xs font-bold text-[#001736] font-sans">MV PACIFIC STAR</h4>
                    <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-800 rounded font-black text-[8px] uppercase">DOCKET</span>
                  </div>
                  <div className="text-[9.5px] text-slate-400 font-mono mt-0.5 flex items-center space-x-2 font-medium">
                    <span>📍 Callao Hub</span>
                    <span>•</span>
                    <span>⛵ 0.0 kn</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <button 
                onClick={() => alert('Abriendo feed de telemetría segura del buque MV PACIFIC STAR...')}
                className="text-slate-350 hover:text-slate-600 font-black p-1 select-none text-sm shrink-0 cursor-pointer"
              >
                •••
              </button>
            </div>

            {/* Feed Row 2 */}
            <div className="p-3.5 flex items-center justify-between hover:bg-slate-55/40 transition">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[#001736] rounded flex items-center justify-center font-bold text-white shadow-sm border border-slate-50 relative">
                  <span className="text-[8.5px] font-black uppercase text-brand-sky leading-none">AND</span>
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-xs font-bold text-[#001736] font-sans">ANDES FREIGHTER</h4>
                    <span className="px-1.5 py-0.5 bg-indigo-100 text-indigo-800 rounded font-black text-[8px] uppercase">TRANSIT</span>
                  </div>
                  <div className="text-[9.5px] text-slate-400 font-mono mt-0.5 flex items-center space-x-2 font-medium">
                    <span>📍 Chancay Port</span>
                    <span>•</span>
                    <span>⛵ 14.5 kn</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => alert('Abriendo feed de telemetría del buque ANDES FREIGHTER...')}
                className="text-slate-350 hover:text-slate-600 font-black p-1 select-none text-sm shrink-0 cursor-pointer"
              >
                •••
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
