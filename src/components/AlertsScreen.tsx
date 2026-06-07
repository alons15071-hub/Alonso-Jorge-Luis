/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AlertTriangle, Clock, CheckCircle, CheckCircle2, CloudLightning, Ship, ShieldAlert } from 'lucide-react';
import { OperationalAlert } from '../types';

interface AlertsScreenProps {
  alerts: OperationalAlert[];
  onMarkAllRead: () => void;
  onMarkSingleRead: (id: string) => void;
}

export default function AlertsScreen({ alerts, onMarkAllRead, onMarkSingleRead }: AlertsScreenProps) {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'URGENT ACTION':
        return (
          <div className="p-2.5 bg-red-100 text-red-700 rounded-lg shrink-0">
            <AlertTriangle className="w-5 h-5 animate-pulse" />
          </div>
        );
      case 'BOAT ARRIVAL':
        return (
          <div className="p-2.5 bg-sky-100 text-brand-sky rounded-lg shrink-0">
            <Ship className="w-5 h-5" />
          </div>
        );
      case 'STATUS UPDATE':
        return (
          <div className="p-2.5 bg-slate-100 text-slate-700 rounded-lg shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        );
      case 'WEATHER ALERT':
        return (
          <div className="p-2.5 bg-amber-100 text-amber-700 rounded-lg shrink-0">
            <CloudLightning className="w-5 h-5" />
          </div>
        );
      default:
        return (
          <div className="p-2.5 bg-slate-100 text-slate-600 rounded-lg shrink-0">
            <Clock className="w-5 h-5" />
          </div>
        );
    }
  };

  const getAlertBorder = (type: string) => {
    switch (type) {
      case 'URGENT ACTION': return 'border-l-4 border-l-red-600';
      case 'BOAT ARRIVAL': return 'border-l-4 border-l-sky-500';
      case 'STATUS UPDATE': return 'border-l-4 border-l-slate-400';
      case 'WEATHER ALERT': return 'border-l-4 border-l-amber-500';
      default: return 'border-l-4 border-l-slate-300';
    }
  };

  return (
    <div id="alerts-screen-view" className="bg-brand-surface p-4 text-brand-primary">
      {/* Title block with Mark all as read */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold font-sans text-brand-primary">Notifications</h2>
          <p className="text-xs text-gray-400 mt-0.5">Stay updated with operational events.</p>
        </div>
        
        <button
          onClick={() => {
            onMarkAllRead();
            alert('¡Todas las notificaciones marcadas como leídas!');
          }}
          className="text-[11px] font-bold text-slate-500 hover:text-brand-secondary flex items-center space-x-1 underline cursor-pointer hover:no-underline px-2 py-1 bg-white rounded border border-slate-200"
        >
          <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
          <span>Mark all as read</span>
        </button>
      </div>

      {/* Main notifications container matching Image 11 */}
      <div className="space-y-3.5 mb-6">
        {alerts.map((al) => (
          <div
            key={al.id}
            onClick={() => onMarkSingleRead(al.id)}
            className={`bg-white p-4 rounded-lg border border-slate-100 shadow-sm flex items-start space-x-3.5 cursor-pointer hover:shadow transition relative ${
              !al.isRead ? 'ring-1 ring-brand-sky/20' : 'opacity-85'
            } ${getAlertBorder(al.type)}`}
          >
            {/* Left type banner and icon */}
            {getAlertIcon(al.type)}

            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <span className={`text-[9.5px] font-mono font-extrabold tracking-wider ${
                  al.type === 'URGENT ACTION' ? 'text-red-600' :
                  al.type === 'BOAT ARRIVAL' ? 'text-brand-sky' :
                  al.type === 'STATUS UPDATE' ? 'text-slate-500' : 'text-amber-700'
                }`}>
                  {al.type}
                </span>
                <span className="text-[9px] text-slate-400 font-mono font-medium">{al.time}</span>
              </div>

              <h3 className="text-xs font-bold text-[#001736] font-sans">{al.title}</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">{al.description}</p>
            </div>

            {/* Unread dot indicator */}
            {!al.isRead && (
              <span className="absolute top-3.5 right-3.5 w-2 h-2 rounded-full bg-brand-sky animate-pulse"></span>
            )}
          </div>
        ))}
      </div>

      {/* Embedded Radar Graphic Cards matching bottom of Image 11 */}
      <div className="grid grid-cols-2 gap-3.5">
        {/* Card 1: Callao Port Sector 4 */}
        <div className="relative rounded-lg overflow-hidden h-28 border border-slate-200 shadow-sm">
          <div className="absolute inset-0 bg-slate-950/60 z-10"></div>
          {/* Mock photo design overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-15"></div>
          <div className="absolute bottom-2 left-2 z-20">
            <span className="text-[9px] font-bold text-white uppercase tracking-wider block font-sans">Sector 4</span>
            <span className="text-[10px] font-bold text-slate-300">Callao Port Sector 4</span>
          </div>
          {/* Abstract background vector illustrating terminal */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-indigo-950 flex items-center justify-center opacity-90">
            <AlertTriangle className="w-14 h-14 text-white/5" />
          </div>
        </div>

        {/* Card 2: Real-time Radar */}
        <div className="relative rounded-lg overflow-hidden h-28 border border-slate-200 shadow-sm">
          <div className="absolute inset-0 bg-slate-950/65 z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-15"></div>
          <div className="absolute bottom-2 left-2 z-20">
            <span className="text-[9px] font-bold text-white uppercase tracking-wider block font-sans">Active feeds</span>
            <span className="text-[10px] font-bold text-slate-300">Real-time Radar</span>
          </div>
          {/* Abstract green concentric radar vector */}
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-[#102a1b] flex items-center justify-center opacity-90">
            <div className="relative w-14 h-14 rounded-full border border-emerald-500/10 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full border border-emerald-500/20 flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-emerald-400"></div>
              </div>
              {/* Radar sweep */}
              <div className="absolute inset-0 border-l border-emerald-500/40 rounded-full animate-spin"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
