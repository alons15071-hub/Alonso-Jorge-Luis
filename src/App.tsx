/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Anchor, Ship, Bell, User, Clock, CheckSquare, 
  LayoutDashboard, LogOut, Smartphone, AlertTriangle, 
  HelpCircle, Sparkles, Navigation, Globe, Check, Settings2, FileText, Menu
} from 'lucide-react';

// Core imports
import { ServiceRequest, DocumentRecord, OperationalAlert, CompanyProfile } from './types';
import { INITIAL_SERVICES, INITIAL_ALERTS, INITIAL_PROFILE, INITIAL_DOCUMENTS } from './mockData';

// Component imports
import LoginScreen from './components/LoginScreen';
import PricingScreen from './components/PricingScreen';
import RequestFormScreen from './components/RequestFormScreen';
import HistoryScreen from './components/HistoryScreen';
import LiveMapScreen from './components/LiveMapScreen';
import DocumentsScreen from './components/DocumentsScreen';
import ReportsScreen from './components/ReportsScreen';
import AlertsScreen from './components/AlertsScreen';
import ProfileScreen from './components/ProfileScreen';
import ExecutiveDashboardScreen from './components/ExecutiveDashboardScreen';

type ActiveView = 
  | 'Home' 
  | 'History' 
  | 'Alerts' 
  | 'Profile' 
  | 'RequestService' 
  | 'LiveTracking' 
  | 'Documents' 
  | 'Reports' 
  | 'Pricing' 
  | 'ExecutiveDashboard';

export default function App() {
  // Authentication & session variables
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Default logged in for interactive sandbox demo
  const [userEmail, setUserEmail] = useState('ejemplo@smartlaunch.com');
  const [deviceWrapper, setDeviceWrapper] = useState(true); // Toggle between mobile frame container or expanded look of active tab

  // Master State variables initialized from pre-pop mock structures
  const [services, setServices] = useState<ServiceRequest[]>(INITIAL_SERVICES);
  const [documents, setDocuments] = useState<DocumentRecord[]>(INITIAL_DOCUMENTS);
  const [alerts, setAlerts] = useState<OperationalAlert[]>(INITIAL_ALERTS);
  const [profile, setProfile] = useState<CompanyProfile>(INITIAL_PROFILE);

  // Active navigation selection
  const [activeView, setActiveView] = useState<ActiveView>('Home');
  const [lastSelectedVessel, setLastSelectedVessel] = useState<string>('MS MARINER');

  // Real clock state mimicking mobile network sync
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Handler helpers
  const handleLogin = (email: string) => {
    setUserEmail(email);
    setIsLoggedIn(true);
    
    // Change profile email & initials dynamically
    const namePart = email.split('@')[0];
    const cleanName = namePart.split('.').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const initials = namePart.split('.').map(w => w[0].toUpperCase()).join('').substring(0, 2);

    setProfile(prev => ({
      ...prev,
      email: email,
      users: [
        { name: cleanName, role: 'Fleet Manager • Admin', initials: initials || 'PE' },
        ...prev.users.filter(u => u.name !== cleanName).slice(0, 2)
      ]
    }));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveView('Home');
  };

  const handleAddServiceRequest = (newReq: Omit<ServiceRequest, 'id' | 'status'>) => {
    const freshRecord: ServiceRequest = {
      ...newReq,
      id: `SR-${100 + services.length + 1}`,
      status: 'PENDING',
      eta: 'Pendiente',
      speed: '0.0 kn'
    };

    setServices([freshRecord, ...services]);
    
    // Append a simulated operational alert for immediate feedback block
    const freshAlert: OperationalAlert = {
      id: `ALT-${500 + alerts.length + 1}`,
      type: 'STATUS UPDATE',
      title: 'Nueva Solicitud Recibida',
      description: `El servicio de ${newReq.serviceType} para la embarcación "${newReq.vesselName}" ha sido registrado en el terminal de ${newReq.port}.`,
      time: 'Hace un momento',
      isRead: false,
      portName: newReq.port
    };
    setAlerts([freshAlert, ...alerts]);
  };

  const handleAddDocument = (newDoc: Omit<DocumentRecord, 'id'>) => {
    const record: DocumentRecord = {
      ...newDoc,
      id: `DOC-${200 + documents.length + 1}`
    };
    setDocuments([record, ...documents]);
  };

  const handleMarkAllAlertsRead = () => {
    setAlerts(alerts.map(a => ({ ...a, isRead: true })));
  };

  const handleMarkSingleAlertRead = (id: string) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, isRead: true } : a));
  };

  const handleAddUser = (user: { name: string; role: string; initials: string }) => {
    setProfile(prev => ({
      ...prev,
      users: [...prev.users, user],
      apiCallsUsed: Math.min(prev.apiCallsUsed + 25, prev.apiCallsLimit) // simulate some call allocations
    }));
  };

  const handleUpdatePreferences = (prefs: CompanyProfile['preferences']) => {
    setProfile(prev => ({
      ...prev,
      preferences: prefs
    }));
  };

  const handleTrackServiceLive = (service: ServiceRequest) => {
    setLastSelectedVessel(service.vesselName);
    setActiveView('LiveTracking');
  };

  // Helper counting indicators
  const unreadAlertsCount = alerts.filter(a => !a.isRead).length;
  const activeServicesCount = services.filter(s => s.status === 'IN PROGRESS').length;

  // Active view visual component router
  const renderRouterContent = () => {
    switch (activeView) {
      case 'Home':
        return (
          <div id="home-dashboard-view" className="bg-brand-surface p-4 text-brand-primary">
            {/* Top Quick Profile header matches screenshot metadata */}
            <div className="bg-gradient-to-r from-brand-primary to-brand-secondary text-white p-5 rounded-lg border border-brand-primary/40 shadow-sm space-y-3 mb-5 hover:to-[#002f5c] transition duration-150 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-sky via-indigo-400 to-amber-300"></div>
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#aac7ff] font-extrabold font-mono block">PORTUARIO AUTORIZADO</span>
                <h2 className="text-base font-black font-sans leading-snug">Gestión Operatividad Portuaria</h2>
                <p className="text-[11.5px] text-slate-200 mt-1 leading-normal">
                  Optimice sus procesos logísticos en Callao y Chancay con soluciones inteligentes de alta precisión.
                </p>
              </div>
            </div>

            {/* Quick action grid buttons exactly styled like Image 5 */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <button
                id="quick-action-request"
                onClick={() => setActiveView('RequestService')}
                className="bg-white hover:bg-slate-50 border border-slate-100 p-3.5 rounded-lg text-center font-bold text-xs flex flex-col items-center justify-center space-y-1.5 transition active:scale-[0.98] shadow-sm select-none cursor-pointer"
              >
                <div className="p-2 bg-sky-50 text-[#00658d] rounded-lg">
                  <Anchor className="w-5 h-5 text-brand-secondary" />
                </div>
                <span className="text-[#001736] font-extrabold font-sans">Solicitud de Servicio</span>
              </button>

              <button
                id="quick-action-track"
                onClick={() => { setLastSelectedVessel('MS MARINER'); setActiveView('LiveTracking'); }}
                className="bg-white hover:bg-slate-50 border border-slate-100 p-3.5 rounded-lg text-center font-bold text-xs flex flex-col items-center justify-center space-y-1.5 transition active:scale-[0.98] shadow-sm select-none cursor-pointer"
              >
                <div className="p-2 bg-indigo-50 text-indigo-650 rounded-lg">
                  <Navigation className="w-5 h-5 text-indigo-500" />
                </div>
                <span className="text-[#001736] font-extrabold font-sans">Seguimiento</span>
              </button>

              <button
                id="quick-action-history"
                onClick={() => setActiveView('History')}
                className="bg-white hover:bg-slate-50 border border-slate-100 p-3.5 rounded-lg text-center font-bold text-xs flex flex-col items-center justify-center space-y-1.5 transition active:scale-[0.98] shadow-sm select-none cursor-pointer"
              >
                <div className="p-2 bg-emerald-50 text-emerald-650 rounded-lg">
                  <Clock className="w-5 h-5 text-emerald-500" />
                </div>
                <span className="text-[#001736] font-extrabold font-sans">Historial</span>
                {activeServicesCount > 0 && (
                  <span className="text-[9px] bg-brand-sky text-white font-mono px-1.5 py-0.5 rounded-full mt-0.5 font-bold">
                    {activeServicesCount} activos
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveView('Documents')}
                className="bg-white hover:bg-slate-50 border border-slate-100 p-3.5 rounded-lg text-center font-bold text-xs flex flex-col items-center justify-center space-y-1.5 transition active:scale-[0.98] shadow-sm select-none cursor-pointer"
              >
                <div className="p-2 bg-amber-50 text-amber-650 rounded-lg">
                  <FileText className="w-5 h-5 text-amber-500" />
                </div>
                <span className="text-[#001736] font-extrabold font-sans">Documentos</span>
              </button>

              <button
                onClick={() => setActiveView('Reports')}
                className="bg-white hover:bg-slate-50 border border-slate-100 p-3 rounded-lg text-center font-bold text-xs flex flex-col items-center justify-center space-y-1.5 transition active:scale-[0.98] shadow-sm select-none cursor-pointer col-span-2"
              >
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 bg-blue-50 text-brand-secondary rounded-lg">
                    <Globe className="w-4 h-4 text-brand-secondary" />
                  </div>
                  <span className="text-[#001736] font-extrabold font-sans">Reportes Analíticos de Eficiencia</span>
                </div>
              </button>
            </div>

            {/* Quick launch slider overview matches Service Planes in Image 5 */}
            <div className="space-y-3 mb-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#001736] uppercase tracking-wider font-sans ml-1">Planes de Servicio</h3>
                <button 
                  onClick={() => setActiveView('Pricing')}
                  className="text-[11px] font-bold text-brand-secondary hover:underline cursor-pointer"
                >
                  Comparar Todos →
                </button>
              </div>

              {/* Basic and Control cards layout */}
              <div className="space-y-3">
                {/* Basic Plan banner */}
                <div className="bg-white p-4 rounded-lg border-2 border-sky-100 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#001736] font-sans">Smart Basic</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 leading-none">Para operaciones locales y transportes de baja frecuencia</p>
                    </div>
                    <span className="px-2 py-0.5 bg-sky-50 text-brand-secondary rounded-full font-black text-[8px] uppercase">Light Blue</span>
                  </div>
                  <div className="space-y-1.5 text-[11px] text-slate-600 font-sans">
                    <p className="flex items-center gap-1.5 font-medium"><Check className="w-4 h-4 text-emerald-500" /> Seguimiento en Tiempo Real</p>
                    <p className="flex items-center gap-1.5 font-medium"><Check className="w-4 h-4 text-emerald-500" /> Alertas de Atraque</p>
                    <p className="flex items-center gap-1.5 font-medium"><Check className="w-4 h-4 text-emerald-500" /> Soporte 12/7</p>
                  </div>
                  <button 
                    onClick={() => setActiveView('Pricing')}
                    className="w-full py-1.5 px-3 bg-sky-100 hover:bg-sky-200 text-[#001736] font-bold rounded text-[10.5px] transition cursor-pointer"
                  >
                    Seleccionar Plan
                  </button>
                </div>

                {/* Control Plan banner */}
                <div className="bg-[#001736] text-white p-4 rounded-lg border border-slate-800 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold font-sans">Smart Control</h4>
                      <p className="text-[10px] text-slate-300 mt-0.5 leading-none">Control total para flotas medianas con análisis avanzados</p>
                    </div>
                    <span className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded-full font-black text-[8px] uppercase">Navy Blue</span>
                  </div>
                  <div className="space-y-1.5 text-[11px] text-slate-200 font-sans">
                    <p className="flex items-center gap-1.5 font-medium"><Check className="w-4 h-4 text-brand-sky" /> Análisis de Desempeño</p>
                    <p className="flex items-center gap-1.5 font-medium"><Check className="w-4 h-4 text-brand-sky" /> Gestión Documentaria Pro</p>
                    <p className="flex items-center gap-1.5 font-medium"><Check className="w-4 h-4 text-brand-sky" /> Notificaciones Push Premium</p>
                  </div>
                  <button 
                    onClick={() => setActiveView('Pricing')}
                    className="w-full py-1.5 px-3 bg-white hover:bg-slate-100 text-[#001736] font-bold rounded text-[10.5px] transition cursor-pointer"
                  >
                    Seleccionar Plan
                  </button>
                </div>
              </div>
            </div>

            {/* Tráfico en puerto Callao Map Snippet exactly matches layout in Image 5 */}
            <div className="bg-white p-3.5 rounded-lg border border-slate-100 shadow-sm space-y-3 mb-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#001736] font-sans">Tráfico en Puerto Callao</h3>
                <span className="text-[9.5px] bg-emerald-50 text-emerald-700 font-extrabold uppercase px-1.5 py-0.5 rounded-md flex items-center gap-1 font-mono tracking-wide">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  En Vivo
                </span>
              </div>

              {/* Map Illustration with floating label */}
              <div 
                className="h-28 bg-[#090d16] rounded border border-slate-200 relative overflow-hidden flex items-center justify-center cursor-pointer hover:opacity-95 transition"
                onClick={() => { setLastSelectedVessel('STAR CARRIER'); setActiveView('LiveTracking'); }}
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/20 to-transparent"></div>
                {/* Abstract grid coastline lines */}
                <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0 50 Q 150 90, 300 110" fill="none" stroke="#64748b" strokeWidth="2.5" />
                  <circle cx="150" cy="72" r="4" fill="#00befd" className="animate-ping" />
                  <circle cx="150" cy="72" r="2.5" fill="#ffffff" />
                </svg>

                {/* Floating box exactly styled like Image 5 */}
                <div className="bg-white text-slate-800 p-2 rounded-lg border border-slate-200 shadow-md text-[10px] space-y-0.5 text-center absolute bottom-2 shrink-0 max-w-[200px]">
                  <p className="font-bold text-slate-500 font-mono">Vessel: STAR CARRIER</p>
                  <p className="font-extrabold text-[#001736]">Status: Docking in 15min</p>
                </div>
              </div>
            </div>

            {/* Métricas del día matches Image 5 */}
            <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm space-y-3.5 mb-5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-sans">
                Métricas del Día
              </span>
              <div className="divide-y divide-slate-100 text-xs text-slate-600 font-sans">
                <div className="flex items-center justify-between py-2">
                  <span className="font-medium text-slate-500">Tareas Completadas</span>
                  <span className="font-black text-[#001736] font-mono text-sm">12</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="font-medium text-slate-500">Alertas Pendientes</span>
                  <span className="font-black text-rose-600 font-mono text-sm">{unreadAlertsCount}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="font-medium text-slate-500">Nivel de Eficiencia</span>
                  <span className="font-black text-brand-secondary font-mono text-sm">94%</span>
                </div>
              </div>
            </div>

            {/* Support query box exactly like Image 5 */}
            <div 
              onClick={() => setActiveView('ExecutiveDashboard')}
              className="bg-blue-50/70 p-4 border border-blue-100 rounded-lg flex items-start space-x-3.5 shadow-sm cursor-pointer hover:bg-blue-50 transition"
            >
              <div className="p-2 bg-brand-sky text-white rounded-full">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#001736]">¿Desea reportes ejecutivos avanzados?</h4>
                <p className="text-[10.5px] text-slate-500 mt-1 leading-relaxed">
                  Visite nuestro panel ejecutivo de demostración con distribución de carga y tendencias.
                </p>
              </div>
            </div>
          </div>
        );

      case 'History':
        return <HistoryScreen services={services} onTrackService={handleTrackServiceLive} />;

      case 'Alerts':
        return (
          <AlertsScreen 
            alerts={alerts} 
            onMarkAllRead={handleMarkAllAlertsRead} 
            onMarkSingleRead={handleMarkSingleAlertRead} 
          />
        );

      case 'Profile':
        return (
          <ProfileScreen 
            profile={profile} 
            onUpdatePreferences={handleUpdatePreferences} 
            onAddUser={handleAddUser} 
          />
        );

      case 'RequestService':
        return (
          <RequestFormScreen 
            onSubmit={handleAddServiceRequest} 
            onBack={() => setActiveView('Home')} 
          />
        );

      case 'LiveTracking':
        return (
          <LiveMapScreen 
            initialVesselName={lastSelectedVessel} 
            onBack={() => setActiveView('Home')} 
          />
        );

      case 'Documents':
        return (
          <DocumentsScreen 
            documents={documents} 
            onAddDocument={handleAddDocument} 
          />
        );

      case 'Reports':
        return <ReportsScreen />;

      case 'Pricing':
        return (
          <PricingScreen 
            currentTier={profile.tier} 
            onSelectTier={(tier) => setProfile(prev => ({ ...prev, tier: tier }))} 
            onBack={() => setActiveView('Home')} 
          />
        );

      case 'ExecutiveDashboard':
        return <ExecutiveDashboardScreen />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-105 flex flex-col items-center justify-center p-4 md:p-6 lg:p-8 font-sans transition selection:bg-brand-sky selection:text-white">
      
      {/* Upper Global control panel wrapper frame */}
      <div className="w-full max-w-5xl mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Title branding text */}
        <div className="text-center md:text-left space-y-1">
          <div className="flex items-center justify-center md:justify-start space-x-2 text-brand-sky">
            <Anchor className="w-7 h-7 text-brand-sky p-1 bg-white/10 rounded-lg shrink-0" />
            <h1 className="text-xl md:text-2xl font-black text-white font-sans tracking-tight">
              Smart Launch Services <span className="text-brand-accent text-sm font-bold font-mono ml-1">v2.4</span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 max-w-md">
            Consola administrativa y lancha piloto para coordinar operaciones de transporte en terminales del Callao y Chancay, Perú.
          </p>
        </div>

        {/* Global toggles */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {/* Simulator layout switch button list */}
          <button
            onClick={() => setDeviceWrapper(!deviceWrapper)}
            className={`px-3.5 py-1.5 rounded text-xs font-bold transition flex items-center space-x-1.5 shadow-sm border cursor-pointer ${
              deviceWrapper 
                ? 'bg-[#002b5c] text-white border-slate-700 hover:bg-slate-800' 
                : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Smartphone className="w-4 h-4 shrink-0" />
            <span>{deviceWrapper ? 'Vista Expandida Full-Web' : 'Vista Emulador Móvil'}</span>
          </button>

          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 bg-red-950/40 hover:bg-red-900/60 border border-red-900/40 text-red-300 rounded text-xs font-bold transition flex items-center space-x-1 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Cerrar Sesión</span>
            </button>
          )}
        </div>
      </div>

      {/* Main core layout simulator */}
      <div className="w-full max-w-5xl flex flex-col lg:flex-row items-stretch gap-6">
        
        {/* Center application simulation core */}
        <div className={`flex-1 flex justify-center ${deviceWrapper ? 'py-4' : 'w-full'}`}>
          {deviceWrapper ? (
            
            /* Realistic Smartphone Mockup frame container matched to screenshots */
            <div className="w-[375px] h-[780px] bg-slate-900 rounded-[44px] p-3.5 shadow-2xl border-[11px] border-slate-850 flex flex-col relative shrink-0 transition-all duration-300">
              
              {/* Dynamic device camera Notch */}
              <div className="absolute top-0 inset-x-0 mx-auto w-36 h-6 bg-slate-900 rounded-b-2xl z-50 flex items-center justify-around px-4">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-700"></div>
                <div className="w-10 h-1 bg-slate-800 rounded"></div>
              </div>

              {/* Real-time Status bar overlay */}
              <div className="h-6 bg-brand-surface text-[#001736] px-5 pl-7 pr-7 flex items-center justify-between text-[11px] font-sans font-bold select-none shrink-0 border-b border-gray-150 z-40 rounded-t-[30px]">
                <span>{currentTime}</span>
                <div className="flex items-center space-x-1">
                  <span className="text-[7.5px] uppercase bg-brand-secondary/15 text-brand-secondary px-1 rounded-sm tracking-wide font-extrabold flex items-center gap-0.5">
                    <span className="w-1 h-1 rounded-full bg-indigo-650 animate-ping"></span>
                    LTE
                  </span>
                  {/* Signal bars */}
                  <svg className="w-3 h-3 text-[#001736] fill-current opacity-85" viewBox="0 0 24 24">
                    <rect x="2" y="16" width="3" height="6" rx="0.5" />
                    <rect x="7" y="12" width="3" height="10" rx="0.5" />
                    <rect x="12" y="8" width="3" height="14" rx="0.5" />
                    <rect x="17" y="4" width="3" height="18" rx="0.5" />
                  </svg>
                </div>
              </div>

              {/* Screen viewport shell wrapper */}
              <div className="flex-1 bg-brand-surface overflow-y-auto relative flex flex-col rounded-b-[30px]">
                
                {/* Core conditional views router */}
                {!isLoggedIn ? (
                  <LoginScreen onLogin={handleLogin} />
                ) : (
                  <div className="flex-1 flex flex-col">
                    
                    {/* Top sub navigation header matching brand specs */}
                    <div className="bg-white px-4 py-3.5 border-b border-slate-100 flex items-center justify-between shrink-0 sticky top-0 z-40 shadow-sm flex items-center">
                      <div className="flex items-center space-x-1.5 cursor-pointer" onClick={() => setActiveView('Home')}>
                        {/* Two chevrons icon visual from branding Image 1 */}
                        <div className="flex flex-col items-center justify-center space-y-0.5 w-6 h-6 bg-[#001736] rounded-full shrink-0">
                          <svg viewBox="0 0 100 100" className="w-3 h-3 text-white fill-none stroke-current" strokeWidth="15">
                            <path d="M20 55 L50 25 L80 55" />
                          </svg>
                        </div>
                        <span className="text-xs font-black uppercase tracking-wider text-[#001736] font-sans">
                          MARITIME OPS
                        </span>
                      </div>

                      {/* Header quick badges */}
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => setActiveView('Alerts')}
                          className="relative p-1.5 rounded-full hover:bg-slate-50 text-[#001736] focus:outline-none transition shrink-0 cursor-pointer"
                        >
                          <Bell className="w-4 h-4 text-brand-secondary" />
                          {unreadAlertsCount > 0 && (
                            <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-rose-500"></span>
                          )}
                        </button>
                        <button
                          onClick={() => setActiveView('Profile')}
                          className="w-7 h-7 bg-blue-100 text-brand-secondary hover:bg-blue-200 text-[10.5px] font-black rounded-full flex items-center justify-center shadow-inner cursor-pointer"
                        >
                          {profile.users[0]?.initials || 'RC'}
                        </button>
                      </div>
                    </div>

                    {/* View content container scroll bar wrapper */}
                    <div className="flex-1 overflow-y-auto">
                      {renderRouterContent()}
                    </div>

                    {/* Navigation bottom shell sticky exact replication of Image 5 */}
                    <div className="sticky bottom-0 z-40 bg-white border-t border-slate-150 py-1.5 px-3 flex items-center justify-around shrink-0 select-none">
                      {[
                        { id: 'Home' as const, label: 'Inicio', icon: Anchor },
                        { id: 'History' as const, label: 'Historial', icon: Clock },
                        { id: 'Alerts' as const, label: 'Alertas', icon: Bell, count: unreadAlertsCount },
                        { id: 'Profile' as const, label: 'Mi Perfil', icon: User }
                      ].map((tab) => {
                        const isSelected = activeView === tab.id || 
                          (tab.id === 'Home' && ['RequestService', 'LiveTracking', 'Documents', 'Reports', 'Pricing', 'ExecutiveDashboard'].includes(activeView));
                        const TabIcon = tab.icon;

                        return (
                          <button
                            key={tab.id}
                            onClick={() => {
                              setActiveView(tab.id);
                            }}
                            className={`flex flex-col items-center justify-center space-y-0.5 transition active:scale-95 cursor-pointer relative py-0.5 px-3 rounded-lg ${
                              isSelected ? 'text-brand-secondary' : 'text-slate-400 hover:text-slate-600'
                            }`}
                          >
                            <div className="relative">
                              <TabIcon className="w-5 h-5" strokeWidth={isSelected ? 2.5 : 2} />
                              {tab.count !== undefined && tab.count > 0 && (
                                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full leading-none font-mono">
                                  {tab.count}
                                </span>
                              )}
                            </div>
                            <span className="text-[9.5px] font-black tracking-wide font-sans">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            
            /* Full web expanded screen layout container alternative */
            <div className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden shadow-lg flex flex-col md:flex-row min-h-[640px] transition-all duration-300">
              
              {/* Left sidebar nav panel */}
              <div className="w-full md:w-56 bg-[#001736] text-white p-4 space-y-6 flex flex-col justify-between shrink-0">
                <div className="space-y-6">
                  {/* Branding heading info */}
                  <div className="flex items-center space-x-2 border-b border-white/10 pb-4">
                    <div className="flex flex-col items-center justify-center space-y-0.5 w-7 h-7 bg-brand-sky rounded-full">
                      <svg viewBox="0 0 100 100" className="w-3.5 h-3.5 text-white fill-none stroke-current" strokeWidth="15">
                        <path d="M20 55 L50 25 L80 55" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-sm font-black tracking-wider leading-none">MARITIME OPS</h2>
                      <span className="text-[9px] font-semibold text-slate-300 mt-0.5 block">Callao - Chancay</span>
                    </div>
                  </div>

                  {/* Sidebar links */}
                  {!isLoggedIn ? (
                    <div className="text-xs text-slate-300 bg-slate-800 p-2.5 rounded text-center font-bold">
                      🔐 Acceso Requerido
                    </div>
                  ) : (
                    <nav className="space-y-1 text-xs">
                      {[
                        { id: 'Home' as const, label: 'Inicio Dashboard', icon: Anchor },
                        { id: 'History' as const, label: 'Historial Servicios', icon: Clock, extra: services.length },
                        { id: 'Alerts' as const, label: 'Alertas & Avisos', icon: Bell, extra: unreadAlertsCount },
                        { id: 'Profile' as const, label: 'Perfil de Empresa', icon: User },
                        { id: 'ExecutiveDashboard' as const, label: 'Panel Ejecutivo', icon: LayoutDashboard },
                        { id: 'Documents' as const, label: 'Documentación', icon: FileText },
                        { id: 'Reports' as const, label: 'Reportes y Gráficos', icon: Globe },
                        { id: 'RequestService' as const, label: 'Nueva Solicitud', icon: Anchor }
                      ].map((item) => {
                        const isSel = activeView === item.id;
                        const ItemIcon = item.icon;

                        return (
                          <button
                            key={item.id}
                            onClick={() => setActiveView(item.id)}
                            className={`w-full flex items-center justify-between p-2.5 rounded transition font-bold select-none cursor-pointer text-left ${
                              isSel 
                                ? 'bg-brand-sky text-[#001736]' 
                                : 'text-slate-300 hover:bg-white/5 hover:text-white'
                            }`}
                          >
                            <div className="flex items-center space-x-2">
                              <ItemIcon className="w-4 h-4 shrink-0" />
                              <span>{item.label}</span>
                            </div>
                            {item.extra !== undefined && item.extra > 0 && (
                              <span className="text-[9px] font-mono px-1.5 py-0.5 bg-white/10 rounded-full font-bold">
                                {item.extra}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </nav>
                  )}
                </div>

                {/* Footer and Session logs */}
                {isLoggedIn && (
                  <div className="border-t border-white/10 pt-4 space-y-2">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-full bg-blue-100 ring-1 ring-white/10 flex items-center justify-center text-[#003c73] text-xs font-black uppercase font-sans">
                        {profile.users[0]?.initials || 'RC'}
                      </div>
                      <div className="truncate flex-1">
                        <p className="text-xs font-bold leading-normal truncate">{profile.users[0]?.name || 'Ricardo Castilla'}</p>
                        <p className="text-[10px] text-slate-400 leading-none truncate">{profile.tier}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right main workspace viewport */}
              <div className="flex-1 bg-brand-surface overflow-y-auto max-h-[821px]">
                {!isLoggedIn ? (
                  <LoginScreen onLogin={handleLogin} />
                ) : (
                  <div className="p-4 md:p-6 lg:p-8">
                    {renderRouterContent()}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right instructions sidebar panel */}
        <div className="w-full lg:w-72 bg-slate-900 border border-slate-800 rounded-xl p-5 text-slate-300 shrink-0 space-y-5">
          <div className="space-y-1 border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-brand-sky" />
              <span>Soporte de Demostración</span>
            </h3>
            <p className="text-[11.5px] text-slate-400">Guía interactiva para probar el flujo completo:</p>
          </div>

          {/* Guidelines checklist */}
          <div className="space-y-3.5 text-xs text-slate-300">
            {/* Step 1 */}
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="w-4 h-4 rounded-full bg-[#001b3e] text-brand-sky flex items-center justify-center font-bold text-[10px] font-mono border border-brand-sky/20 shrink-0">1</span>
                <span className="font-bold text-slate-100">Iniciar Sesión</span>
              </div>
              <p className="text-slate-400 text-[10.5px] pl-6 leading-relaxed">
                Si cerró sesión, escoja uno de los **accesos corporativos de demostración** en la pantalla de ingreso.
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="w-4 h-4 rounded-full bg-[#001b3e] text-brand-sky flex items-center justify-center font-bold text-[10px] font-mono border border-brand-sky/20 shrink-0">2</span>
                <span className="font-bold text-slate-100">Crear Solicitud de Lancha</span>
              </div>
              <p className="text-slate-400 text-[10.5px] pl-6 leading-relaxed">
                Haga clic en **"Solicitud de Servicio"** en el inicio e ingrese un buque para que sea guardado en el historial.
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="w-4 h-4 rounded-full bg-[#001b3e] text-brand-sky flex items-center justify-center font-bold text-[10px] font-mono border border-brand-sky/20 shrink-0">3</span>
                <span className="font-bold text-slate-100">Interactuar en Radar</span>
              </div>
              <p className="text-slate-400 text-[10.5px] pl-6 leading-relaxed">
                Presione **"Seguimiento"** o el mapa de Callao y seleccione los buques para ver su telemetría e iniciar radiocomunicación CHF.
              </p>
            </div>

            {/* Step 4 */}
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="w-4 h-4 rounded-full bg-[#001b3e] text-brand-sky flex items-center justify-center font-bold text-[10px] font-mono border border-brand-sky/20 shrink-0">4</span>
                <span className="font-bold text-slate-100">Subir Manifiestos</span>
              </div>
              <p className="text-slate-400 text-[10.5px] pl-6 leading-relaxed">
                En **"Documentos"** puede simular arrastrar su propio archivo o cargarlo para sumarlo dinámicamente a la base.
              </p>
            </div>
          </div>

          {/* Quick presets selectors anchors */}
          <div className="bg-[#001736]/40 p-3.5 border border-slate-800 rounded-lg space-y-2.5">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Presets de Páginas Rápidas:</span>
            <div className="flex flex-col gap-1.5">
              {[
                { id: 'Home' as const, label: '🏠 Dashboard Inicio' },
                { id: 'ExecutiveDashboard' as const, label: '📊 Panel Ejecutivo' },
                { id: 'Reports' as const, label: '📈 Gráficos de Eficiencia' },
                { id: 'Pricing' as const, label: '💰 Planes de Control' }
              ].map((pres) => (
                <button
                  key={pres.id}
                  onClick={() => {
                    setIsLoggedIn(true);
                    setActiveView(pres.id);
                  }}
                  className="w-full text-left font-mono text-[10.5px] text-slate-300 hover:text-brand-sky hover:underline cursor-pointer transition truncate border-b border-slate-800/25 pb-1"
                >
                  {pres.label}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
