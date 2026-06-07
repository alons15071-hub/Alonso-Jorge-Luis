/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FileText, FileSpreadsheet, Calendar, TrendingUp, Sparkles, AlertCircle, BarChart2 } from 'lucide-react';

export default function ReportsScreen() {
  const [reportType, setReportType] = useState<'Daily' | 'Volume' | 'Provider'>('Daily');
  const [startDate, setStartDate] = useState('2023-10-24');
  const [endDate, setEndDate] = useState('2023-10-31');
  const [isGenerating, setIsGenerating] = useState(false);

  // Simulated metrics and data
  const chartData = [
    { day: 'Mon', val: 28, moves: 22 },
    { day: 'Tue', val: 32, moves: 25 },
    { day: 'Wed', val: 30, moves: 24 },
    { day: 'Thu', val: 35, moves: 29 },
    { day: 'Fri', val: 38, moves: 31 },
    { day: 'Sat', val: 18, moves: 12 },
    { day: 'Sun', val: 15, moves: 10 }
  ];

  const handleExport = (format: 'PDF' | 'EXCEL') => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      alert(`¡Archivo exportado con éxito!\nDescargado: Reporte_${reportType}_${startDate}_a_${endDate}.${format === 'PDF' ? 'pdf' : 'xlsx'}`);
    }, 1200);
  };

  return (
    <div id="reports-screen-view" className="bg-brand-surface p-4 text-brand-primary">
      {/* Upper header */}
      <div className="mb-4">
        <h2 className="text-xl font-bold font-sans text-brand-primary">Operational Reports</h2>
        <p className="text-xs text-gray-400">Analyze terminal throughput and provider performance metrics.</p>
      </div>

      <div className="space-y-4">
        {/* REPORT TYPE selector pills exactly like Image 10 */}
        <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm space-y-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-sans">
            Report Type
          </span>
          <div className="space-y-2">
            {[
              { id: 'Daily' as const, label: 'Daily Efficiency', desc: 'Container moves per hour & idle time' },
              { id: 'Volume' as const, label: 'Service Volume', desc: 'Total TEUs and vessel call frequency' },
              { id: 'Provider' as const, label: 'Provider Performance', desc: 'SLA compliance by logistics partner' }
            ].map((r) => (
              <label 
                key={r.id} 
                className={`flex items-start space-x-3 p-2.5 rounded-lg border transition cursor-pointer ${
                  reportType === r.id 
                    ? 'border-brand-secondary bg-blue-50/40 text-[#001736]' 
                    : 'border-slate-100 bg-slate-50/50 hover:bg-slate-100/50'
                }`}
              >
                <input
                  type="radio"
                  name="report-type"
                  checked={reportType === r.id}
                  onChange={() => setReportType(r.id)}
                  className="mt-1 border-slate-300 text-brand-secondary focus:ring-brand-secondary"
                />
                <div>
                  <h4 className="text-xs font-bold font-sans leading-tight">{r.label}</h4>
                  <p className="text-[9.5px] text-slate-400 font-normal leading-normal mt-0.5">{r.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* DATE RANGE pickers and quick filters exactly like Image 10 */}
        <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm space-y-3">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-sans">
            Date Range
          </span>
          <div className="grid grid-cols-2 gap-3 pb-1">
            <div className="space-y-1">
              <label className="text-[9.5px] font-bold text-slate-400 block font-sans">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-slate-55 border border-slate-200 rounded px-2 py-1.5 text-xs text-slate-700 transition"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9.5px] font-bold text-slate-400 block font-sans">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-slate-55 border border-slate-200 rounded px-2 py-1.5 text-xs text-slate-700 transition"
              />
            </div>
          </div>
          {/* Quick choices pills */}
          <div className="flex items-center space-x-1.5">
            <button
              onClick={() => { setStartDate('2023-10-24'); setEndDate('2023-10-31'); }}
              className="text-[9.5px] font-bold text-slate-600 bg-slate-100 py-1 px-2 rounded-full hover:bg-slate-250 cursor-pointer transition"
            >
              Last 7 Days
            </button>
            <button
              onClick={() => { setStartDate('2023-10-01'); setEndDate('2023-10-31'); }}
              className="text-[9.5px] font-bold text-slate-600 bg-slate-100 py-1 px-2 rounded-full hover:bg-slate-250 cursor-pointer transition"
            >
              This Month
            </button>
            <button
              onClick={() => { setStartDate('2023-07-01'); setEndDate('2023-10-31'); }}
              className="text-[9.5px] font-bold text-slate-600 bg-slate-100 py-1 px-2 rounded-full hover:bg-slate-250 cursor-pointer transition"
            >
              Quarterly
            </button>
          </div>
        </div>

        {/* Generate action buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleExport('PDF')}
            disabled={isGenerating}
            className="bg-[#001736] hover:bg-slate-800 text-white font-bold py-2 px-3 rounded text-[11px] tracking-wider uppercase transition shadow-sm flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50"
          >
            <FileText className="w-4 h-4 text-brand-sky" />
            <span>Generate PDF</span>
          </button>
          <button
            onClick={() => handleExport('EXCEL')}
            disabled={isGenerating}
            className="bg-white border border-slate-200 text-brand-secondary hover:bg-slate-50 font-bold py-2 px-3 rounded text-[11px] tracking-wider uppercase transition flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50 font-sans"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export Excel</span>
          </button>
        </div>

        {/* Dynamic High-Fidelity SVG Preview Card matches Image 10 */}
        <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-start justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-xs font-bold text-[#001736] font-sans">Daily Efficiency Preview</h3>
              <p className="text-[9px] text-slate-400 mt-0.5 leading-normal">
                Metric: Average TEU moves per hour per crane
              </p>
            </div>
            {/* Real metrics stats display */}
            <div className="text-right">
              <span className="text-xl font-black text-brand-secondary font-mono leading-none">32.4</span>
              <div className="text-[9px] text-emerald-600 font-bold flex items-center space-x-0.5 justify-end">
                <span>+4.2%</span>
                <span className="font-normal text-slate-400">vs prev. week</span>
              </div>
            </div>
          </div>

          {/* Core Custom SVG Bar Graph Chart representation (look and feel matches Image 10) */}
          <div className="h-28 flex items-end justify-between px-2 pt-2 pb-1 relative">
            {/* Background target helper guidelines */}
            <div className="absolute inset-x-0 bottom-1/2 border-b border-dashed border-slate-100 pointer-events-none"></div>
            <div className="absolute inset-x-0 bottom-3/4 border-b border-dashed border-slate-100 pointer-events-none"></div>

            {chartData.map((cd, index) => {
              // Highlighting the peak day Thu & Fri
              const isPeakVal = cd.day === 'Fri' || cd.day === 'Thu';
              const heightPct = `${(cd.val / 42) * 100}%`;

              return (
                <div key={cd.day} className="flex flex-col items-center flex-1 space-y-2 z-10 group cursor-pointer">
                  {/* Tooltip on hover simulation */}
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-4 bg-[#001736] text-white font-mono text-[8px] font-bold py-0.5 px-1.5 rounded transition shadow-md pointer-events-none">
                    {cd.val} TEUs/h
                  </div>

                  {/* Core bar */}
                  <div className="w-6 bg-slate-100 rounded-t-sm overflow-hidden h-16 flex items-end shadow-inner transition group-hover:bg-slate-200">
                    <div 
                      className={`w-full transition-all duration-500 rounded-t-sm ${
                        isPeakVal ? 'bg-brand-sky' : 'bg-brand-secondary'
                      }`}
                      style={{ height: heightPct }}
                    ></div>
                  </div>
                  {/* Label day */}
                  <span className="text-[9.5px] text-slate-400 font-bold font-sans">{cd.day}</span>
                </div>
              );
            })}
          </div>

          {/* Preview information rows exactly matches Image 10 */}
          <div className="space-y-2 pt-1 text-[11px] text-slate-600 font-sans">
            <div className="bg-slate-50 p-2.5 rounded border border-slate-100 flex items-center justify-between">
              <span className="font-semibold text-slate-500">PEAK HOURS</span>
              <span className="font-black text-[#001736] font-mono select-all">14:00 - 18:00</span>
            </div>
            <div className="bg-slate-50 p-2.5 rounded border border-slate-100 flex items-center justify-between">
              <span className="font-semibold text-slate-500">ACTIVE CRANES</span>
              <span className="font-black text-[#001736] font-mono">12 Units</span>
            </div>
            <div className="bg-slate-50 p-2.5 rounded border border-slate-100 flex items-center justify-between">
              <span className="font-semibold text-slate-500">FORECAST</span>
              <span className="font-bold text-[#001736]">Stable Trend</span>
            </div>
          </div>
        </div>

        {/* Recent Reports tables list matches bottom of Image 10 */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-[#001736] uppercase tracking-wider block font-sans px-1">
            Recent Reports
          </h3>
          <div className="bg-white rounded-lg border border-slate-100 overflow-hidden shadow-sm">
            <table className="w-full text-left text-[10.5px] border-collapse">
              <thead>
                <tr className="bg-slate-50 font-bold border-b border-slate-100 text-slate-400 text-[9px] uppercase tracking-wider">
                  <th className="p-2.5">Report Name</th>
                  <th className="p-2.5 text-right">Date Generated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr className="hover:bg-slate-50/50">
                  <td className="p-2.5 font-bold text-[#001736]">Weekly_Throughput_Oct_V4</td>
                  <td className="p-2.5 text-right font-mono text-slate-400 text-[10px]">2023-10-31 09:15</td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="p-2.5 font-bold text-[#001736]">Service_Volume_Q3_Final</td>
                  <td className="p-2.5 text-right font-mono text-slate-400 text-[10px]">2023-10-28 16:42</td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="p-2.5 font-bold text-[#001736]">Provider_SLA_LogiTrans_Oct</td>
                  <td className="p-2.5 text-right font-mono text-slate-400 text-[10px]">2023-10-25 11:30</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
