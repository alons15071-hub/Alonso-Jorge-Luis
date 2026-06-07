/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check, Shield, Zap, Activity } from 'lucide-react';

interface PricingScreenProps {
  currentTier: string;
  onSelectTier: (tier: 'Smart Basic' | 'Smart Control' | 'Smart Premium') => void;
  onBack?: () => void;
}

export default function PricingScreen({ currentTier, onSelectTier, onBack }: PricingScreenProps) {
  const plans = [
    {
      id: 'Smart Basic' as const,
      name: 'Smart Basic',
      desc: 'Operaciones Esenciales',
      price: '$199',
      freq: '/m',
      pop: false,
      color: 'bg-blue-50 border-blue-200 text-brand-secondary',
      btnText: 'Subscribirse'
    },
    {
      id: 'Smart Control' as const,
      name: 'Smart Control',
      desc: 'Gestión Avanzada',
      price: '$449',
      freq: '/mes',
      pop: true,
      color: 'bg-[#001736] border-slate-700 text-white',
      btnText: 'Mejorar Plan'
    },
    {
      id: 'Smart Premium' as const,
      name: 'Smart Premium',
      desc: 'Full Visibility & AI',
      price: '$899',
      freq: '/m',
      pop: false,
      color: 'bg-amber-50/50 border-amber-200 text-amber-950',
      btnText: 'Suscribirse'
    }
  ];

  return (
    <div id="pricing-screen-view" className="bg-brand-surface p-4 text-brand-primary">
      {/* Back button option if given */}
      {onBack && (
        <button 
          onClick={onBack}
          className="mb-4 text-xs font-semibold text-brand-secondary flex items-center space-x-1 cursor-pointer bg-white px-2.5 py-1.5 rounded border border-gray-200"
        >
          <span>← Volver al Dashboard</span>
        </button>
      )}

      {/* Header section */}
      <div className="text-center mb-6 max-w-lg mx-auto">
        <h2 className="text-2xl font-bold tracking-tight text-[#001736]">Optimice su Gestión Portuaria</h2>
        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
          Seleccione el nivel de control y visibilidad que su operación logística requiere en tiempo real.
        </p>
      </div>

      {/* Pricing comparison table matrix exactly styled like Image 4 */}
      <div className="bg-white rounded-lg border border-slate-100 overflow-hidden shadow-sm max-w-lg mx-auto">
        <table className="w-full text-left border-collapse table-fixed">
          <thead>
            {/* Plan headers */}
            <tr className="border-b border-slate-100 bg-slate-50/50">
              <th className="w-1/3 p-2.5 text-[10px] uppercase tracking-wider font-bold text-slate-400">
                Características
              </th>
              {plans.map((p) => (
                <th key={p.id} className={`p-2.5 text-center relative ${p.pop ? 'bg-slate-50 border-x border-slate-100' : ''}`}>
                  {p.pop && (
                    <div className="absolute top-0 inset-x-0 bg-brand-sky text-white text-[7px] font-extrabold uppercase py-0.5 tracking-wider">
                      MÁS POPULAR
                    </div>
                  )}
                  <div className="pt-2">
                    <div className="text-xs font-bold font-sans text-slate-900 leading-tight">{p.name}</div>
                    <div className="text-[8px] text-slate-400 leading-none mt-0.5 font-normal block">{p.desc}</div>
                    <div className="mt-2 text-sm font-extrabold text-[#001736] leading-none">
                      {p.price}<span className="text-[9px] font-normal text-slate-400">{p.freq}</span>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-xs text-slate-700 divide-y divide-slate-100">
            {/* Row 1: Registro digital */}
            <tr>
              <td className="p-2.5 font-medium text-[10.5px]">Registro digital</td>
              <td className="p-2.5 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" strokeWidth={2.5} /></td>
              <td className="p-2.5 text-center bg-slate-50/30 border-x border-slate-100"><Check className="w-4 h-4 text-emerald-500 mx-auto" strokeWidth={2.5} /></td>
              <td className="p-2.5 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" strokeWidth={2.5} /></td>
            </tr>
            {/* Row 2: Notificaciones */}
            <tr>
              <td className="p-2.5 font-medium text-[10px]">Notificaciones</td>
              <td className="p-2.5 text-center text-[9px] text-slate-500 leading-normal">Solo Email</td>
              <td className="p-2.5 text-center bg-slate-50/30 border-x border-slate-100 text-[9px] font-semibold text-[#001736] leading-normal">Push + SMS</td>
              <td className="p-2.5 text-center text-[9px] font-semibold text-brand-secondary leading-normal">Omnicanal ilimitado</td>
            </tr>
            {/* Row 3: Seguimiento real-time */}
            <tr>
              <td className="p-2.5 font-medium text-[10.5px]">Seguimiento real-time</td>
              <td className="p-2.5 text-center text-slate-400">—</td>
              <td className="p-2.5 text-center bg-slate-50/30 border-x border-slate-100"><Check className="w-4 h-4 text-brand-secondary mx-auto" strokeWidth={2.5} /></td>
              <td className="p-2.5 text-center"><Check className="w-4 h-4 text-brand-secondary mx-auto" strokeWidth={2.5} /></td>
            </tr>
            {/* Row 4: Reportes KPIs */}
            <tr>
              <td className="p-2.5 font-medium text-[10.5px]">Reportes de KPIs</td>
              <td className="p-2.5 text-center text-[9px] text-slate-400">Básicos (PDF)</td>
              <td className="p-2.5 text-center bg-slate-50/30 border-x border-slate-100 text-[9px] font-bold text-[#001736]">Avanzados (Dashboard)</td>
              <td className="p-2.5 text-center text-[9px] font-bold text-amber-700 bg-amber-50/35">Predictivos con AI</td>
            </tr>
            {/* Row 5: Soporte prioritario */}
            <tr>
              <td className="p-2.5 font-medium text-[10.5px]">Soporte prioritario</td>
              <td className="p-2.5 text-center text-slate-400">—</td>
              <td className="p-2.5 text-center bg-slate-50/30 border-x border-slate-100 text-[9px] text-slate-600">Horario Comercial</td>
              <td className="p-2.5 text-center text-[9px] font-bold text-slate-800">24/7 Dedicado</td>
            </tr>
            {/* Row 6: Actions row */}
            <tr className="bg-slate-50/20">
              <td className="p-2 ml-1 text-[9px] text-slate-400 font-medium">Suscribirse al plan</td>
              {plans.map((p) => {
                const isActive = currentTier === p.id;
                return (
                  <td key={p.id} className={`p-2 text-center ${p.pop ? 'bg-slate-50/50 border-x border-slate-100' : ''}`}>
                    <button
                      onClick={() => {
                        onSelectTier(p.id);
                        alert(`¡Suscripción actualizada a ${p.name}!`);
                      }}
                      className={`w-full py-1.5 px-1 rounded text-[9.5px] font-bold transition-all truncate border cursor-pointer ${
                        isActive
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : p.pop
                          ? 'bg-[#001736] hover:bg-slate-800 text-white border-[#001736]'
                          : 'bg-white hover:bg-slate-50 text-brand-secondary border-slate-200'
                      }`}
                    >
                      {isActive ? 'Activo' : p.btnText}
                    </button>
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Info Cards underneath list - exactly styled like description */}
      <div className="mt-6 space-y-3.5 max-w-lg mx-auto">
        {/* Card 1: Seguridad de Datos */}
        <div className="bg-white p-3.5 rounded-lg border border-slate-100 flex items-start space-x-3 shadow-sm">
          <div className="p-2 bg-blue-50 text-brand-secondary rounded-lg">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#001736] font-sans">Seguridad de Datos</h4>
            <p className="text-[11.5px] text-slate-500 mt-0.5 leading-snug">
              Encriptación de grado militar en todas sus transacciones portuarias y almacenamiento confidencial.
            </p>
          </div>
        </div>

        {/* Card 2: 99.9% Uptime */}
        <div className="bg-white p-3.5 rounded-lg border border-slate-100 flex items-start space-x-3 shadow-sm">
          <div className="p-2 bg-blue-50 text-brand-secondary rounded-lg">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#001736] font-sans">99.9% Uptime Garantizado</h4>
            <p className="text-[11.5px] text-slate-500 mt-0.5 leading-snug">
              Infraestructura en la nube totalmente redundante con tolerancia a fallas para operaciones críticas e ininterrumpidas.
            </p>
          </div>
        </div>

        {/* Card 3: Activación Instantánea */}
        <div className="bg-white p-3.5 rounded-lg border border-slate-100 flex items-start space-x-3 shadow-sm">
          <div className="p-2 bg-blue-50 text-[#001736] rounded-lg">
            <Zap className="w-5 h-5 text-brand-sky" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#001736] font-sans">Activación Instantánea</h4>
            <p className="text-[11.5px] text-slate-500 mt-0.5 leading-snug">
              Comience a coordinar las lanchas, tripulaciones y cargas de inmediato tras confirmar su nivel de servicio.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
