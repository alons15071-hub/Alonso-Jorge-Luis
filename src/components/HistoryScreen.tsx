/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Ship, Anchor, AlertCircle, FileText, ChevronRight, Check } from 'lucide-react';
import { ServiceRequest, StatusType } from '../types';

interface HistoryScreenProps {
  services: ServiceRequest[];
  onTrackService: (service: ServiceRequest) => void;
}

export default function HistoryScreen({ services, onTrackService }: HistoryScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | StatusType>('ALL');

  // Filter logic
  const filteredServices = services.filter((s) => {
    const matchesSearch = 
      s.vesselName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.serviceType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.port.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (statusFilter === 'ALL') return matchesSearch;
    return matchesSearch && s.status === statusFilter;
  });

  const getStatusBadge = (status: StatusType) => {
    switch (status) {
      case 'COMPLETED':
        return <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[9px] uppercase">Completed</span>;
      case 'IN PROGRESS':
        return <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full font-bold text-[9px] uppercase animate-pulse">In Progress</span>;
      case 'CANCELLED':
        return <span className="px-2 py-0.5 bg-rose-100 text-rose-800 rounded-full font-bold text-[9px] uppercase">Cancelled</span>;
      case 'PENDING':
        return <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full font-bold text-[9px] uppercase">Pending</span>;
      default:
        return null;
    }
  };

  const getRandomServiceIcon = (type: string) => {
    if (type.includes('Supply')) return <Anchor className="w-5 h-5 text-sky-500" />;
    if (type.includes('Crew')) return <Ship className="w-5 h-5 text-indigo-500" />;
    if (type.includes('Security')) return <Check className="w-5 h-5 text-emerald-500" />;
    return <FileText className="w-5 h-5 text-slate-500" />;
  };

  return (
    <div id="history-screen-view" className="bg-brand-surface p-4 text-brand-primary">
      <div className="mb-4">
        <h2 className="text-xl font-bold font-sans text-brand-primary">Service History</h2>
        <p className="text-xs text-gray-500">Manage and review past maritime launch operations.</p>
      </div>

      {/* Main card grouping for search and filter */}
      <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm space-y-3 mb-4">
        {/* Search bar exact copy */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            id="vessel-history-search"
            type="text"
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs text-brand-primary transition focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-secondary"
            placeholder="Search by vessel or service type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Filter segment control buttons (matching Image 7) */}
        <div className="flex items-center space-x-1 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setStatusFilter('ALL')}
            className={`px-3 py-1.5 rounded-full text-[10.5px] font-bold transition shrink-0 cursor-pointer ${
              statusFilter === 'ALL'
                ? 'bg-[#001736] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Services
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('COMPLETED')}
            className={`px-3 py-1.5 rounded-full text-[10.5px] font-bold transition shrink-0 cursor-pointer ${
              statusFilter === 'COMPLETED'
                ? 'bg-[#001736] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Completed
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('IN PROGRESS')}
            className={`px-3 py-1.5 rounded-full text-[10.5px] font-bold transition shrink-0 cursor-pointer ${
              statusFilter === 'IN PROGRESS'
                ? 'bg-[#001736] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            In Progress
          </button>
        </div>
      </div>

      {/* List items rendering */}
      <div className="space-y-3 mb-6">
        {filteredServices.length === 0 ? (
          <div className="bg-white p-8 text-center rounded-lg border border-slate-100 text-xs text-slate-400">
            No se encontraron servicios con los filtros actuales.
          </div>
        ) : (
          filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white p-3.5 rounded-lg border border-slate-100 shadow-sm flex items-center justify-between hover:border-brand-secondary transition duration-150"
            >
              <div className="flex items-start space-x-3.5">
                {/* Visual Icon Box */}
                <div className="p-2.5 bg-slate-50 rounded-lg flex items-center justify-center shrink-0 border border-slate-100">
                  {getRandomServiceIcon(service.serviceType)}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-xs font-bold text-[#001736] font-sans">{service.vesselName}</h3>
                    {getStatusBadge(service.status)}
                  </div>
                  
                  {/* Grid details */}
                  <div className="flex items-center space-x-3 text-[10.5px] text-gray-500">
                    <span className="font-mono">{service.date}</span>
                    <span>•</span>
                    <span className="font-bold">{service.serviceType}</span>
                    <span>•</span>
                    <span className="text-brand-secondary font-semibold">{service.port}</span>
                  </div>
                </div>
              </div>

              {/* Action Link exactly styled like Image 7 */}
              <div>
                {service.status === 'IN PROGRESS' ? (
                  <button
                    onClick={() => onTrackService(service)}
                    className="text-xs font-bold text-brand-sky hover:underline flex items-center space-x-0.5 bg-blue-50/70 p-1.5 rounded cursor-pointer"
                  >
                    <span>Track Live</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-sky animate-ping"></span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      alert(`Detalles de ${service.vesselName}:\nPuerto: ${service.port}\nServicio: ${service.serviceType}\nFecha: ${service.date}\nHora: ${service.time}\nDetalles: ${service.observations || 'Sin observaciones'}`);
                    }}
                    className="text-[11px] font-bold text-gray-500 hover:text-brand-primary flex items-center space-x-1 cursor-pointer"
                  >
                    <span>Detalles</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Load More Button */}
      {filteredServices.length > 3 && (
        <button
          onClick={() => alert('Cargando servicios anteriores de la base de datos...')}
          className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-4 rounded text-[11px] text-center transition tracking-wider uppercase cursor-pointer block"
        >
          Load Older Services
        </button>
      )}
    </div>
  );
}
