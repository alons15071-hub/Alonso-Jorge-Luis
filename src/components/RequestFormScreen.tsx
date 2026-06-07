/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Anchor, RotateCcw, Send, Calendar, Clock, HelpCircle, AppWindow } from 'lucide-react';
import { PortType, ServiceType, ServiceRequest } from '../types';

interface RequestFormScreenProps {
  onSubmit: (request: Omit<ServiceRequest, 'id' | 'status'>) => void;
  onBack?: () => void;
}

export default function RequestFormScreen({ onSubmit, onBack }: RequestFormScreenProps) {
  const [port, setPort] = useState<PortType>('Callao');
  const [vesselName, setVesselName] = useState('');
  const [serviceType, setServiceType] = useState<ServiceType>('Crew Change');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [observations, setObservations] = useState('');
  const [success, setSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState<any>(null);

  const ports: PortType[] = ['Callao', 'Paita', 'Chancay', 'Pisco'];

  const serviceTypes: { value: ServiceType; label: string }[] = [
    { value: 'Crew Change', label: 'Cambio de Tripulación (Crew Change)' },
    { value: 'Supply Delivery', label: 'Entrega de Suministros (Supply)' },
    { value: 'Pilotage Support', label: 'Soporte de Practicaje (Pilotage)' },
    { value: 'Technical Survey', label: 'Inspección Técnica (Technical)' },
    { value: 'Emergency Part Delivery', label: 'Repuesto de Emergencia (Emergency)' },
    { value: 'Security Patrol', label: 'Patrullaje de Seguridad' },
    { value: 'Fuel Bunkering', label: 'Suministro de Combustible' }
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vesselName) {
      alert('Por favor ingrese el nombre de la embarcación');
      return;
    }
    if (!date || !time) {
      alert('Por favor seleccione la fecha y hora del servicio');
      return;
    }

    const payload = {
      vesselName,
      port,
      serviceType,
      date,
      time,
      observations
    };

    onSubmit(payload);
    setSubmittedData(payload);
    setSuccess(true);
    
    // Auto reset some fields
    setVesselName('');
    setObservations('');
  };

  return (
    <div id="request-form-screen-view" className="bg-brand-surface p-4 text-brand-primary">
      {/* Back button option */}
      {onBack && (
        <button 
          onClick={onBack}
          className="mb-4 text-xs font-semibold text-brand-secondary flex items-center space-x-1 cursor-pointer bg-white px-2.5 py-1.5 rounded border border-gray-200"
        >
          <span>← Volver</span>
        </button>
      )}

      {/* Header section with cover image simulation */}
      <div className="bg-white rounded-lg border border-slate-100 overflow-hidden shadow-sm mb-5">
        <div className="relative h-28 bg-[#1e293b]">
          {/* Simulated Image with nice overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-secondary opacity-75"></div>
          {/* Subtle port background style illustration */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25">
            <Anchor className="w-20 h-20 text-white" />
          </div>
          <div className="absolute bottom-3 left-4 text-white">
            <h2 className="text-base font-bold font-sans">Solicitud de Lancha</h2>
            <p className="text-[10.5px] text-slate-200">Gestión de servicios operativos</p>
          </div>
        </div>

        {success ? (
          <div className="p-4 bg-emerald-50 text-emerald-800 text-xs rounded-b border-t border-emerald-100 space-y-3">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <p className="font-bold">¡Solicitud Enviada con Éxito!</p>
            </div>
            <p className="text-slate-600">
              La lancha de traslado está siendo programada para el buque <strong>{submittedData?.vesselName}</strong> en el puerto de <strong>{submittedData?.port}</strong>. Recibirá una alerta inmediatamente al confirmarse la tripulación.
            </p>
            <div className="p-2.5 bg-white rounded border border-emerald-100 space-y-1 text-[11px] text-slate-700">
              <div>• <strong>Servicio:</strong> {submittedData?.serviceType}</div>
              <div>• <strong>Fecha/Hora:</strong> {submittedData?.date} a las {submittedData?.time}</div>
            </div>
            <button
              onClick={() => setSuccess(false)}
              className="text-[11px] font-bold text-brand-secondary hover:underline cursor-pointer"
            >
              Crear otra solicitud
            </button>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="p-4 space-y-4">
            {/* Puerto de Operación selector pills matching Image 6 */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest block font-sans">
                ⚓ Puerto de Operación
              </label>
              <div className="grid grid-cols-2 gap-2">
                {ports.map((p) => (
                  <button
                    type="button"
                    key={p}
                    onClick={() => setPort(p)}
                    className={`py-2 px-3 text-xs font-semibold rounded border text-center transition cursor-pointer ${
                      port === p
                        ? 'bg-blue-50 border-brand-secondary text-[#001736]'
                        : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Nombre de embarcación */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest block font-sans">
                ⛴️ Nombre de Embarcación
              </label>
              <input
                id="request-vessel-name"
                type="text"
                placeholder="Ej. MV Oceanic Star"
                value={vesselName}
                onChange={(e) => setVesselName(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded px-3 py-2 text-xs transition focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-secondary"
                required
              />
            </div>

            {/* Tipo de servicio */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest block font-sans">
                ⚙️ Tipo de Servicio
              </label>
              <select
                id="request-service-type"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value as ServiceType)}
                className="w-full bg-gray-50 border border-gray-200 rounded px-3 py-2 text-xs transition focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-secondary"
              >
                {serviceTypes.map((st) => (
                  <option key={st.value} value={st.value}>
                    {st.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Date and hour grid inline */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1 block font-sans">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" /> Fecha
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded px-2.5 py-2 text-xs transition focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-secondary"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1 block font-sans">
                  <Clock className="w-3.5 h-3.5 text-gray-400" /> Hora
                </label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded px-2.5 py-2 text-xs transition focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-secondary"
                  required
                />
              </div>
            </div>

            {/* Observaciones textarea */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest block font-sans">
                📝 Observaciones
              </label>
              <textarea
                id="request-observations"
                rows={3}
                placeholder="Detalles adicionales del servicio..."
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded px-3 py-2 text-xs transition focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-secondary"
              ></textarea>
            </div>

            {/* Submit button exact color layout */}
            <button
              id="submit-request-btn"
              type="submit"
              className="w-full bg-[#001736] hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded text-xs tracking-wider uppercase transition shadow-sm hover:shadow active:scale-[0.99] flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Enviar Solicitud</span>
            </button>
          </form>
        )}
      </div>

      {/* Blue Confirmation disclaimer exactly styled like Image 6 */}
      <div className="bg-blue-50/50 p-4 border border-blue-100 rounded-lg flex items-start space-x-3 shadow-inner">
        <HelpCircle className="w-5 h-5 text-brand-secondary shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold text-[#001736]">Confirmación en Tiempo Real</h4>
          <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
            Una vez enviada, recibirá una notificación con la confirmación de la lancha asignada, el práctico responsable y el tiempo estimado de arribo (ETA).
          </p>
        </div>
      </div>
    </div>
  );
}
