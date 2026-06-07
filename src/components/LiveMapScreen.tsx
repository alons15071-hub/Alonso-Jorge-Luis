/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Compass, Ship, Anchor, Send, CheckCircle2, AlertTriangle, Play, ZoomIn, ZoomOut, Target, MessageSquare, Eye, X } from 'lucide-react';

interface LiveMapScreenProps {
  initialVesselName?: string;
  onBack?: () => void;
}

interface MapVessel {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: 'Docked' | 'In Transit' | 'Anchored' | 'Delayed';
  eta: string;
  speed: string;
  terminal: string;
  berth: string;
  dischargeProgress: number;
  type: string;
  route: Array<{ x: number; y: number }>;
}

const MOCK_MAP_VESSELS: MapVessel[] = [
  {
    id: 'VES-101',
    name: 'MS MARINER',
    lat: -12.043,
    lng: -77.152,
    status: 'Docked',
    eta: '14:45',
    speed: '0.2 kn',
    terminal: 'Terminal North',
    berth: 'Berth 4C',
    dischargeProgress: 80,
    type: 'Bulk Carrier',
    route: [
      { x: 30, y: 75 },
      { x: 45, y: 65 },
      { x: 55, y: 55 },
      { x: 62, y: 50 },
      { x: 64, y: 46 }
    ]
  },
  {
    id: 'VES-102',
    name: 'PACIFIC MARINER',
    lat: -12.052,
    lng: -77.145,
    status: 'Anchored',
    eta: 'Completado',
    speed: '0.0 kn',
    terminal: 'Anchorage Area B',
    berth: 'Sector 2',
    dischargeProgress: 100,
    type: 'Tanker',
    route: [
      { x: 10, y: 80 },
      { x: 25, y: 70 },
      { x: 32, y: 68 }
    ]
  },
  {
    id: 'VES-103',
    name: 'OCEANIC EXPLORER',
    lat: -12.025,
    lng: -77.132,
    status: 'In Transit',
    eta: '18:30',
    speed: '12.4 kn',
    terminal: 'South Terminal',
    berth: 'A-1 Pier',
    dischargeProgress: 35,
    type: 'Container Container',
    route: [
      { x: 80, y: 20 },
      { x: 74, y: 32 },
      { x: 68, y: 44 }
    ]
  },
  {
    id: 'VES-104',
    name: 'STAR CARRIER',
    lat: -12.01,
    lng: -77.18,
    status: 'Delayed',
    eta: 'Atrasado - 20:30',
    speed: '4.8 kn',
    terminal: 'Muelle Chancay',
    berth: 'Muelle Oeste',
    dischargeProgress: 10,
    type: 'LNG Tanker',
    route: [
      { x: 90, y: 15 },
      { x: 82, y: 20 }
    ]
  }
];

export default function LiveMapScreen({ initialVesselName, onBack }: LiveMapScreenProps) {
  const [vessels, setVessels] = useState<MapVessel[]>(MOCK_MAP_VESSELS);
  const [selectedVessel, setSelectedVessel] = useState<MapVessel>(
    MOCK_MAP_VESSELS.find((v) => v.name.toUpperCase() === initialVesselName?.toUpperCase()) || MOCK_MAP_VESSELS[0]
  );
  const [zoomLevel, setZoomLevel] = useState(1);
  const [pulseTime, setPulseTime] = useState(new Date().toLocaleTimeString());
  const [chatOpen, setChatOpen] = useState(false);
  const [chatText, setChatText] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: string; text: string; time: string }>>([
    { sender: 'Control Portuario', text: 'Confirmar llegada de lancha piloto.', time: '11:02 AM' },
    { sender: 'MS Mariner', text: 'Lancha avistada. Preparando escala de gato.', time: '11:03 AM' }
  ]);

  // Update real-time clock indicator matched to UI screenshot
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    const newMsg = {
      sender: 'Yo (Ops Callao)',
      text: chatText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages([...chatMessages, newMsg]);
    setChatText('');
    
    // Simulate vessel answer back
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        sender: selectedVessel.name,
        text: `Entendido e iniciando maniobras. Mensaje recibido en ${selectedVessel.berth}.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Docked': return 'bg-sky-500';
      case 'In Transit': return 'bg-indigo-500';
      case 'Anchored': return 'bg-emerald-500';
      case 'Delayed': return 'bg-rose-500';
      default: return 'bg-slate-400';
    }
  };

  return (
    <div id="live-map-screen-view" className="bg-[#0b0f19] text-white flex flex-col min-h-full font-sans">
      {/* Sub Header matches top title bar */}
      <div className="bg-[#0f172a] px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Compass className="w-5 h-5 text-brand-sky animate-spin-slow" />
          <div>
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold font-mono">Real-time Radar</span>
            <h2 className="text-sm font-bold text-white leading-tight">Maritime Operations</h2>
          </div>
        </div>

        {onBack && (
          <button
            onClick={onBack}
            className="text-xs bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 font-bold px-2.5 py-1 rounded cursor-pointer transition text-brand-accent h-[28px]"
          >
            ← Dashboard
          </button>
        )}
      </div>

      {/* Main tracker frame */}
      <div className="relative flex-1 bg-[#090d16] overflow-hidden min-h-[350px]">
        {/* Live indicator matches Image 8 exactly */}
        <div className="absolute top-3 left-3 z-10 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-md border border-slate-800/80 text-[10.5px] font-bold text-slate-300 flex items-center space-x-2 font-mono shadow-md">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
          <span className="text-rose-400 font-extrabold text-[10px] tracking-wider">● LIVE OPERATIONS</span>
          <span className="text-slate-500">|</span>
          <span>{pulseTime}</span>
        </div>

        {/* Zoom and Target Controls styled like Image 8 right side */}
        <div className="absolute top-3 right-3 z-10 flex flex-col space-y-1.5 shadow-lg">
          <button
            onClick={() => setZoomLevel((z) => Math.min(z + 0.2, 1.8))}
            className="p-2 bg-slate-900/90 border border-slate-800 hover:bg-slate-800 rounded transition text-white active:scale-95 cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoomLevel((z) => Math.max(z - 0.2, 0.6))}
            className="p-2 bg-slate-900/90 border border-slate-800 hover:bg-slate-800 rounded transition text-white active:scale-95 cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => { setZoomLevel(1); }}
            className="p-2 bg-slate-900/90 border border-slate-800 hover:bg-slate-800 rounded transition text-brand-accent active:scale-95 cursor-pointer"
          >
            <Target className="w-4 h-4" />
          </button>
        </div>

        {/* Interactive Map Canvas drawing of coastal docks */}
        <div 
          className="absolute inset-0 select-none transition-transform duration-300 origin-center"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* Custom drawing matching radar and coastal harbor contours using SVGs */}
          <svg className="w-full h-full absolute inset-0 pointer-events-none opacity-40" xmlns="http://www.w3.org/2000/svg">
            {/* Grid overlay */}
            <defs>
              <pattern id="grid" width="40" width-height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Simulated Coastal line Callao */}
            <path 
              d="M0 50 Q 80 120, 180 150 T 320 300 T 420 450 T 550 500" 
              fill="none" 
              stroke="#475569" 
              strokeWidth="3" 
              strokeDasharray="4 2" 
            />
            {/* Breakwaters and docks representation */}
            <line x1="180" y1="150" x2="210" y2="120" stroke="#0284c7" strokeWidth="5" />
            <line x1="210" y1="120" x2="250" y2="150" stroke="#0284c7" strokeWidth="4" />
            <line x1="320" y1="300" x2="355" y2="280" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />

            {/* Depth circles / radar concentric guidelines */}
            <circle cx="200" cy="200" r="100" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="5 5" />
            <circle cx="200" cy="200" r="180" fill="none" stroke="#1e293b" strokeWidth="1" />

            {/* Labels */}
            <text x="220" y="110" fill="#64748b" fontSize="8" fontWeight="bold">CONCESIÓN CALLAO</text>
            <text x="365" y="275" fill="#64748b" fontSize="8" fontWeight="bold">MUELLE CHANCAY SECTOR 4</text>
            <text x="40" y="32" fill="#334155" fontSize="10" fontFamily="monospace">ZONA DE FONDEO SEGURO</text>

            {/* Render route path for selected ship */}
            {selectedVessel && (
              <polyline
                points={selectedVessel.name === 'MS MARINER' ? "100,280 150,220 185,160 210,120" : "320,80 280,140 250,150"}
                fill="none"
                stroke="#00befd"
                strokeWidth="2"
                strokeDasharray="5 3"
                className="animate-pulse"
              />
            )}
          </svg>

          {/* Render vessel markers with coordinate locations */}
          <div className="absolute inset-0">
            {vessels.map((v) => {
              // Map some rough coordinates corresponding to their coordinates
              let posX = '35%';
              let posY = '45%';
              if (v.id === 'VES-101') { posX = '45%'; posY = '35%'; }
              if (v.id === 'VES-102') { posX = '65%'; posY = '62%'; }
              if (v.id === 'VES-103') { posX = '22%'; posY = '75%'; }
              if (v.id === 'VES-104') { posX = '75%'; posY = '20%'; }

              const isSelected = selectedVessel.id === v.id;

              return (
                <button
                  key={v.id}
                  onClick={() => setSelectedVessel(v)}
                  className="absolute group -translate-x-1/2 -translate-y-1/2 transition-transform duration-200"
                  style={{ left: posX, top: posY }}
                >
                  <div className="relative">
                    {/* Flashing sonar circle */}
                    <span className={`absolute -inset-2.5 rounded-full opacity-65 ${getStatusColor(v.status)} animate-ping`}></span>
                    
                    {/* Vessel icon wrapper */}
                    <div className={`relative px-1.5 py-1.5 rounded-full ${isSelected ? 'bg-brand-sky border-2 border-white scale-125' : 'bg-slate-900 border border-slate-700'} transition shadow-md`}>
                      <Ship className={`w-3.5 h-3.5 ${isSelected ? 'text-[#001736]' : 'text-white'}`} />
                    </div>

                    {/* Simple flag label */}
                    <div className="absolute top-1/2 left-7 -translate-y-1/2 bg-black/85 border border-slate-700 py-0.5 px-2 rounded backdrop-blur-sm whitespace-nowrap text-[8.5px] font-mono tracking-tight font-bold group-hover:block pointer-events-none">
                      {v.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Vessel Popup matching the bottom detail display panel from Image 8 */}
        {selectedVessel && (
          <div className="absolute bottom-4 inset-x-4 z-10 mx-auto max-w-sm">
            <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden text-slate-800 p-4 space-y-3.5 transition duration-150">
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold text-[#001736] font-sans tracking-wide">{selectedVessel.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`w-2 h-2 rounded-full ${getStatusColor(selectedVessel.status)}`}></span>
                    <span className="text-[10px] text-slate-600 font-bold uppercase">{selectedVessel.status}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-[10px] text-slate-500 font-mono">{selectedVessel.type}</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    alert('Operaciones de telemetría seguras activadas con puerto Callao.');
                  }}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-slate-100"
                >
                  <Eye className="w-4 h-4 text-brand-secondary" />
                </button>
              </div>

              {/* ETA & SPEED info boxes exactly styled */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="bg-slate-50 p-2.5 rounded border border-slate-100">
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold font-sans">ETA</span>
                  <div className="text-sm font-black text-[#001736] font-mono mt-0.5">{selectedVessel.eta}</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded border border-slate-100">
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold font-sans">SPEED</span>
                  <div className="text-sm font-black text-[#001736] font-mono mt-0.5">{selectedVessel.speed}</div>
                </div>
              </div>

              {/* Dock status bar progress bar */}
              <div className="space-y-1 bg-slate-50/50 px-2.5 py-1.5 rounded border border-slate-100">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-600">{selectedVessel.terminal}</span>
                  <span className="font-bold text-slate-700 font-sans">{selectedVessel.berth}</span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-brand-secondary h-full rounded-full transition-all duration-300"
                    style={{ width: `${selectedVessel.dischargeProgress}%` }}
                  ></div>
                </div>
                <div className="text-[9.5px] text-slate-500 font-mono text-right font-medium">
                  {selectedVessel.dischargeProgress}% Discharged
                </div>
              </div>

              {/* Actions row: Communicate */}
              <div className="flex gap-2">
                <button
                  onClick={() => setChatOpen(!chatOpen)}
                  className="flex-1 bg-[#001736] hover:bg-slate-800 text-white font-bold py-2 px-3 rounded text-[11px] tracking-wider uppercase transition flex items-center justify-center space-x-1.5 shadow-sm cursor-pointer"
                >
                  <MessageSquare className="w-4.5 h-4.5" />
                  <span>COMMUNICATE</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const statusMsg = `Ubicación telemetry: Lat ${selectedVessel.lat}, Lng ${selectedVessel.lng}. Conectado a antena Callao-Sector 5. Signal: 100% OK.`;
                    alert(statusMsg);
                  }}
                  className="p-2 border border-slate-200 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-800 transition active:scale-95 cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-brand-secondary" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Slide-out quick communicator chat wrapper */}
      {chatOpen && (
        <div className="absolute inset-y-0 right-0 z-30 w-full max-w-sm bg-[#0e1423] shadow-2xl border-l border-slate-800 flex flex-col">
          {/* Box Header */}
          <div className="p-4 bg-[#090d19] border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <h4 className="text-xs font-bold font-mono text-white">CH-16: {selectedVessel?.name}</h4>
            </div>
            <button 
              onClick={() => setChatOpen(false)}
              className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Message log */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar">
            <span className="block text-center text-[9px] uppercase tracking-wider text-slate-500 font-mono py-1 border-b border-slate-800">Canal de auxilio y coordinación</span>
            {chatMessages.map((msg, idx) => {
              const isMine = msg.sender.startsWith('Yo');
              return (
                <div key={idx} className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
                  <span className="text-[9px] text-slate-400 font-mono mb-1">{msg.sender}</span>
                  <div className={`p-2.5 rounded-lg text-xs leading-normal max-w-[85%] ${isMine ? 'bg-[#003c73] text-white' : 'bg-slate-800 text-slate-200'}`}>
                    <p>{msg.text}</p>
                    <span className="block text-[8px] text-slate-400 text-right mt-1 font-mono">{msg.time}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Form input messaging */}
          <form onSubmit={handleSendMessage} className="p-3 bg-[#090d19] border-t border-slate-800 flex gap-2">
            <input
              type="text"
              placeholder="Escriba respuesta VHF..."
              className="flex-1 bg-slate-800/80 border border-slate-700/70 text-xs rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-brand-sky"
              value={chatText}
              onChange={(e) => setChatText(e.target.value)}
            />
            <button 
              type="submit"
              className="bg-brand-sky hover:bg-sky-500 text-white font-bold text-xs p-2 rounded shrink-0 flex items-center justify-center cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
