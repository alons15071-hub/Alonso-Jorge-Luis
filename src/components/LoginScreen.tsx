/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (email: string) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState('ejemplo@smartlaunch.com');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Por favor, ingrese su correo corporativo');
      return;
    }
    onLogin(email);
  };

  // Quick helper to fill credentials of a specific corporate role
  const fillRole = (roleEmail: string) => {
    setEmail(roleEmail);
    setPassword('puertoseguro2026');
    setError('');
  };

  return (
    <div id="login-screen-view" className="flex flex-col min-h-full bg-brand-surface text-brand-primary p-6 selection:bg-brand-sky selection:text-white">
      {/* Container for logo */}
      <div className="flex flex-col items-center mt-6 mb-8 text-center">
        {/* Modern Double Chevron Circular Logo representation */}
        <div className="relative w-24 h-24 bg-[#001736] rounded-full flex flex-col items-center justify-center p-3 shadow-md mb-4 border border-brand-secondary/20">
          <div className="flex flex-col items-center justify-center space-y-0.5 mt-2">
            {/* White Double Chevrons */}
            <svg viewBox="0 0 100 100" className="w-12 h-12 text-white fill-none stroke-current" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 55 L50 25 L80 55" />
            </svg>
            <svg viewBox="0 0 100 100" className="w-9 h-9 text-brand-accent fill-none stroke-current" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '-14px' }}>
              <path d="M25 60 L50 35 L75 60" />
            </svg>
            {/* Small line at the bottom */}
            <div className="w-6 h-2 bg-brand-accent rounded-full mb-1" style={{ marginTop: '2px' }}></div>
          </div>
          <span className="text-[7.5px] font-bold text-white tracking-widest absolute bottom-2 font-sans">SMART LAUNCH</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-[#001736] font-sans">Acceso Operativo</h1>
        <p className="text-sm text-gray-500 font-sans mt-1">Gestión Portuaria Estratégica</p>
      </div>

      <div className="flex-1 max-w-sm mx-auto w-full">
        {/* Main form */}
        <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-xs rounded border border-red-100">
              {error}
            </div>
          )}

          {/* Email input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-600 uppercase tracking-wider block font-sans">
              Correo Corporativo
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                id="login-email-input"
                type="email"
                className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm text-[#001736] transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-secondary/20 focus:border-brand-secondary"
                placeholder="ejemplo@smartlaunch.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-600 uppercase tracking-wider block font-sans">
              Contraseña
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="login-password-input"
                type={showPassword ? 'text' : 'password'}
                className="w-full pl-9 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm text-[#001736] transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-secondary/20 focus:border-brand-secondary"
                placeholder="Ingrese su contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember and Forgot password row */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center space-x-2 text-gray-500 cursor-pointer select-none">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-brand-secondary focus:ring-brand-secondary"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
              />
              <span>Recordarme</span>
            </label>
            <a href="#reset" onClick={(e) => { e.preventDefault(); alert('Instrucciones enviadas a su correo corporativo.'); }} className="text-brand-secondary hover:underline">
              Olvidé mi contraseña
            </a>
          </div>

          {/* Sign In Button */}
          <button
            id="login-submit-button"
            type="submit"
            className="w-full bg-[#001736] hover:bg-[#002b5c] text-white py-3 px-4 rounded font-bold text-sm transition-all shadow-md active:scale-[0.98] flex items-center justify-center space-x-2 mt-4 cursor-pointer"
          >
            <span>Iniciar Sesión</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <hr className="border-gray-100" />

          {/* Quick roles selector */}
          <div className="text-center">
            <span className="text-[11px] text-gray-400 uppercase tracking-widest block mb-2">Accesos directos de demostración</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => fillRole('ricardo.castillo@smartlaunch.com')}
                className="px-2 py-1 bg-gray-50 hover:bg-gray-100 rounded text-[11px] font-medium text-brand-secondary border border-gray-200 transition text-left truncate"
              >
                RC - Fleet Manager
              </button>
              <button
                type="button"
                onClick={() => fillRole('ana.martinez@smartlaunch.com')}
                className="px-2 py-1 bg-gray-50 hover:bg-gray-100 rounded text-[11px] font-medium text-brand-secondary border border-gray-200 transition text-left truncate"
              >
                AM - Coordinator
              </button>
            </div>
          </div>
        </form>

        {/* Corporate request banner */}
        <div className="mt-8 text-center space-y-2">
          <p className="text-xs text-gray-500">¿No tienes credenciales?</p>
          <button
            type="button"
            onClick={() => alert('Su solicitud ha sido enviada al administrador del puerto. Se contactarán a la brevedad.')}
            className="inline-flex items-center space-x-1.5 text-sm font-bold text-[#001736] hover:underline"
          >
            <span>Solicitar Acceso Corporativo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Tech Support Footer */}
      <div className="mt-auto pt-8 pb-3 text-center text-xs text-gray-400 space-y-1">
        <p className="font-sans">Soporte Técnico: <span className="font-semibold text-gray-600">+51 1 555-0199</span> | Callao - Chancay</p>
        <p className="text-[9px] font-mono uppercase tracking-wider">VER: 2.4.1-STABLE</p>
      </div>
    </div>
  );
}
