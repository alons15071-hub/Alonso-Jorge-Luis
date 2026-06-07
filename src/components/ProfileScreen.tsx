/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, MapPin, Edit3, MessageSquare, Anchor, Users, Plus, Shield, ToggleLeft, ToggleRight, Settings } from 'lucide-react';
import { CompanyProfile } from '../types';

interface ProfileScreenProps {
  profile: CompanyProfile;
  onUpdatePreferences: (prefs: CompanyProfile['preferences']) => void;
  onAddUser: (user: { name: string; role: string; initials: string }) => void;
}

export default function ProfileScreen({ profile, onUpdatePreferences, onAddUser }: ProfileScreenProps) {
  const [editingProfile, setEditingProfile] = useState(false);
  const [companyName, setCompanyName] = useState(profile.name);
  const [companyDesc, setCompanyDesc] = useState(profile.description);
  const [newUserName, setNewUserName] = useState('');
  const [newUserRole, setNewUserRole] = useState('Vessel Dispatcher');
  const [addingUser, setAddingUser] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    profile.name = companyName;
    profile.description = companyDesc;
    setEditingProfile(false);
    alert('Información de la empresa guardada con éxito.');
  };

  const handleTogglePreference = (key: 'portArrivals' | 'hazardAlerts' | 'manifestUpdates') => {
    const updated = {
      ...profile.preferences,
      [key]: !profile.preferences[key]
    };
    onUpdatePreferences(updated);
  };

  const handleAddNewUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim()) return;

    // Generate neat initials
    const initials = newUserName
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);

    onAddUser({
      name: newUserName,
      role: newUserRole,
      initials
    });

    setNewUserName('');
    setAddingUser(false);
    alert(`Usuario "${newUserName}" agregado exitosamente.`);
  };

  return (
    <div id="profile-screen-view" className="bg-brand-surface p-4 text-brand-primary">
      {/* Upper Title block */}
      <div className="mb-4">
        <h2 className="text-xl font-bold font-sans text-brand-primary">Corporate Settings</h2>
        <p className="text-xs text-slate-400">Configure parameters, access users, and notification metrics.</p>
      </div>

      <div className="space-y-4">
        {/* Core Company Profile card matches Image 12 */}
        <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              {/* Profile logo visual exactly like Image 12 */}
              <div className="relative">
                <div className="w-12 h-12 rounded-lg bg-[#001736] flex items-center justify-center p-2.5 shadow border border-slate-100/50">
                  <Anchor className="w-6 h-6 text-brand-sky" />
                </div>
                {/* Premium tag style */}
                <span className="absolute -bottom-1 -right-1.5 bg-brand-sky text-white text-[7px] font-black uppercase px-1 py-0.5 rounded tracking-wide leading-none">
                  Smart Premium
                </span>
              </div>

              <div>
                <h3 className="text-sm font-black text-[#001736] font-sans leading-none">{profile.name}</h3>
                <p className="text-[11.5px] text-slate-500 font-sans mt-1 leading-tight">{profile.description}</p>
              </div>
            </div>

            <button
              onClick={() => setEditingProfile(!editingProfile)}
              className="p-1.5 text-slate-400 hover:text-[#001736] hover:bg-slate-100 rounded transition cursor-pointer"
            >
              <Edit3 className="w-4 h-4 text-brand-secondary" />
            </button>
          </div>

          {editingProfile ? (
            <form onSubmit={handleSaveProfile} className="bg-slate-50 p-3 rounded border border-slate-100 space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-widest text-[9.5px]">Nombre de Empresa</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded p-1.5"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-widest text-[9.5px]">Descripción</label>
                <input
                  type="text"
                  value={companyDesc}
                  onChange={(e) => setCompanyDesc(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded p-1.5"
                />
              </div>
              <button 
                type="submit" 
                className="bg-[#001736] text-white py-1 px-3 rounded font-bold cursor-pointer text-[10.5px]"
              >
                Guardar
              </button>
            </form>
          ) : (
            <div className="space-y-1.5 pt-1 text-[11px] text-slate-600 font-sans border-t border-slate-50">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{profile.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-mono">{profile.email}</span>
              </div>
            </div>
          )}
        </div>

        {/* Authorized Users list matches Image 12 */}
        <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-bold text-[#001736] flex items-center space-x-1 font-sans">
              <Users className="w-4 h-4 text-brand-secondary" />
              <span>Authorized Users</span>
            </h3>

            <button
              onClick={() => setAddingUser(!addingUser)}
              className="text-[10px] font-bold text-brand-secondary hover:underline flex items-center space-x-0.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Manage</span>
            </button>
          </div>

          {addingUser && (
            <form onSubmit={handleAddNewUserSubmit} className="bg-slate-50 p-3 rounded border border-slate-100 space-y-3.5 text-xs">
              <h4 className="font-bold text-[#001736]">Agregar Nuevo Operador</h4>
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Nombre Completo</label>
                <input
                  type="text"
                  placeholder="Ej. Manuel Benavides"
                  className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs text-slate-700 focus:outline-[#001736]"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Rol Operativo</label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded p-1.5 text-xs text-slate-750 focus:outline-[#001736]"
                >
                  <option value="Fleet Manager • Admin">Fleet Manager • Admin</option>
                  <option value="Logistics Coordinator">Logistics Coordinator</option>
                  <option value="Vessel Dispatcher">Vessel Dispatcher</option>
                  <option value="Port Operator">Port Operator</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="bg-[#001736] text-white px-3 py-1.5 rounded font-bold text-[10px]">
                  Guardar
                </button>
                <button type="button" onClick={() => setAddingUser(false)} className="bg-slate-200 text-slate-600 px-3 py-1.5 rounded font-bold text-[10px]">
                  Cancelar
                </button>
              </div>
            </form>
          )}

          {/* Users grid list */}
          <div className="space-y-3.5">
            {profile.users.map((u, idx) => (
              <div key={idx} className="flex items-center justify-between hover:bg-slate-50/50 p-1.5 rounded transition">
                <div className="flex items-center space-x-3">
                  {/* Initials circle */}
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[#003c73] text-xs font-black font-sans shadow-sm uppercase shrink-0">
                    {u.initials}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#001736] font-sans">{u.name}</h4>
                    <p className="text-[10px] text-slate-400 font-medium leading-none mt-0.5">{u.role}</p>
                  </div>
                </div>

                {/* More options placeholder */}
                <button 
                  onClick={() => alert(`Opciones para el usuario ${u.name}.`)}
                  className="text-slate-300 hover:text-slate-500 font-black p-1 text-sm shrink-0 cursor-pointer"
                >
                  •••
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* API Limit Usage metrics matches segment in Image 12 */}
        <div className="bg-[#001b3e] text-slate-100 p-4 rounded-lg border border-slate-800 shadow shadow-inner space-y-3">
          <div className="flex items-center space-x-1 p-0.5 bg-brand-sky/10 border border-brand-sky/20 rounded-md w-max">
            <Shield className="w-4 h-4 text-brand-sky shrink-0" />
            <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-[#82cfff] font-sans">Smart Premium</span>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11.5px] font-extrabold text-white leading-normal font-sans">
              Full maritime intelligence and automated manifesting enabled.
            </p>
            <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-medium">
              <span>• Unlimited real-time tracking</span>
              <span>• Advanced API integrations</span>
            </div>
          </div>

          {/* Progress gauge meter */}
          <div className="space-y-1.5 pt-1">
            <div className="w-full bg-[#102d53] rounded-full h-2 overflow-hidden border border-slate-900">
              <div 
                className="bg-brand-sky h-full rounded-full transition-all duration-300"
                style={{ width: `${(profile.apiCallsUsed / profile.apiCallsLimit) * 100}%` }}
              ></div>
            </div>
            <div className="flex items-center justify-between text-[10.5px] font-mono text-slate-300 font-medium">
              <span>{profile.apiCallsUsed} / {profile.apiCallsLimit} API Calls</span>
              <span>Renews in 12 days</span>
            </div>
          </div>
        </div>

        {/* Notification Preferences exactly matches Image 12 toggles */}
        <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm space-y-3.5">
          <h3 className="text-xs font-bold text-[#001736] flex items-center space-x-1 uppercase tracking-wider font-sans border-b border-slate-50 pb-2">
            <Settings className="w-4 h-4 text-brand-secondary" />
            <span>Notification Preferences</span>
          </h3>

          <div className="space-y-3 select-none">
            {/* Preference 1: Port Arrivals */}
            <div className="flex items-center justify-between pb-1 border-b border-slate-50">
              <div>
                <h4 className="text-xs font-bold text-[#001736] font-sans">⚓ Port Arrivals</h4>
                <p className="text-[10px] text-slate-400 mt-0.5 font-normal">Alert on vessel docking and mooring</p>
              </div>
              <button
                type="button"
                onClick={() => handleTogglePreference('portArrivals')}
                className="focus:outline-none transition active:scale-95 cursor-pointer"
              >
                {profile.preferences.portArrivals ? (
                  <ToggleRight className="w-10 h-10 text-brand-sky" strokeWidth={1} />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-slate-300" strokeWidth={1} />
                )}
              </button>
            </div>

            {/* Preference 2: Hazard Alerts */}
            <div className="flex items-center justify-between pb-1 border-b border-slate-50">
              <div>
                <h4 className="text-xs font-bold text-[#001736] font-sans">⚠️ Hazard Alerts</h4>
                <p className="text-[10px] text-slate-400 mt-0.5 font-normal">Weather conditions and safe harbor metrics</p>
              </div>
              <button
                type="button"
                onClick={() => handleTogglePreference('hazardAlerts')}
                className="focus:outline-none transition active:scale-95 cursor-pointer"
              >
                {profile.preferences.hazardAlerts ? (
                  <ToggleRight className="w-10 h-10 text-brand-sky" strokeWidth={1} />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-slate-300" strokeWidth={1} />
                )}
              </button>
            </div>

            {/* Preference 3: Manifest Updates */}
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-[#001736] font-sans">📄 Manifest Updates</h4>
                <p className="text-[10px] text-slate-400 mt-0.5 font-normal">Document revisions and cargo clearances</p>
              </div>
              <button
                type="button"
                onClick={() => handleTogglePreference('manifestUpdates')}
                className="focus:outline-none transition active:scale-95 cursor-pointer"
              >
                {profile.preferences.manifestUpdates ? (
                  <ToggleRight className="w-10 h-10 text-brand-sky" strokeWidth={1} />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-slate-300" strokeWidth={1} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Regional District outline exactly matches Image 12 */}
        <div className="relative rounded-lg overflow-hidden border border-slate-200 bg-slate-50 shadow-sm p-4 text-slate-800">
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-[#001736] font-sans leading-none">Regional Operations: Callao District</h4>
            <p className="text-[10px] text-slate-400 font-semibold">3 Active Vessels | 1 Pending Arrival</p>
          </div>

          {/* Regional Map mini representation */}
          <div className="h-28 mt-4.5 bg-slate-100 rounded border border-slate-200 flex items-center justify-center p-2 relative overflow-hidden">
            {/* Visual Vector Silhouette */}
            <svg viewBox="0 0 200 100" className="w-full h-full text-slate-200 fill-current opacity-75">
              <path d="M20,90 Q 60 70, 100, 80 T 150 40 T 190 20 L200,100 L0,100 Z" stroke="#cbd5e1" strokeWidth={1} />
              {/* Highlight callao dot */}
              <circle cx="100" cy="80" r="5" fill="#00befd" className="animate-ping" />
              <circle cx="100" cy="80" r="3.5" fill="#001736" />
            </svg>
            <div className="absolute bottom-2 right-2 bg-white/95 border border-slate-200 py-0.5 px-2 rounded backdrop-blur-sm text-[8.5px] font-mono tracking-tight font-extrabold text-[#001736]">
              Map Scale 1:24,000
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
