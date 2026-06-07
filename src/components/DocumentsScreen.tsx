/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, FolderOpen, Download, Upload, Plus, FileText, CheckCircle2, RefreshCw, Anchor } from 'lucide-react';
import { DocumentRecord } from '../types';
import { INITIAL_DOCUMENTS } from '../mockData';

interface DocumentsScreenProps {
  documents: DocumentRecord[];
  onAddDocument: (doc: Omit<DocumentRecord, 'id'>) => void;
}

export default function DocumentsScreen({ documents, onAddDocument }: DocumentsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'Operational' | 'Legal' | 'Financial'>('ALL');

  // Filtering documents
  const filteredDocs = documents.filter((doc) => {
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      doc.code.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedCategory === 'ALL') return matchesSearch;
    return matchesSearch && doc.category === selectedCategory;
  });

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      addNewMockFile(file.name);
    }
  };

  const handleManualUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      addNewMockFile(e.target.files[0].name);
    }
  };

  const addNewMockFile = (filename: string) => {
    // Determine target category based on typical names
    let category: 'Operational' | 'Legal' | 'Financial' = 'Operational';
    if (filename.toLowerCase().includes('contract') || filename.toLowerCase().includes('clearance') || filename.toLowerCase().includes('lease')) {
      category = 'Legal';
    } else if (filename.toLowerCase().includes('invoice') || filename.toLowerCase().includes('fee') || filename.toLowerCase().includes('receipt') || filename.toLowerCase().includes('surcharge')) {
      category = 'Financial';
    }

    // Clean suffix
    const cleanName = filename.replace(/\.[^/.]+$/, "");

    onAddDocument({
      name: cleanName,
      code: `OP-${Math.floor(1000 + Math.random() * 9000)}-2026`,
      category,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending'
    });

    alert(`¡Archivo "${filename}" subido con éxito y sumado a la categoría ${category}!`);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-sky-100 text-sky-800';
      case 'Verified': return 'bg-teal-100 text-teal-800';
      case 'Paid': return 'bg-emerald-100 text-emerald-800';
      case 'Pending': return 'bg-slate-100 text-slate-800';
      case 'Expiring': return 'bg-amber-100 text-amber-800';
      case 'In Review': return 'bg-slate-100 text-slate-800';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div id="documents-screen-view" className="bg-brand-surface p-4 text-brand-primary">
      {/* Title */}
      <div className="mb-4">
        <h2 className="text-xl font-bold font-sans text-brand-primary">Document Management</h2>
        <p className="text-xs text-gray-400">Centralized repository for certificates, permits, and financial records.</p>
      </div>

      {/* Search repository */}
      <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm space-y-3 mb-4">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            id="doc-repo-search"
            type="text"
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs text-brand-primary transition focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-secondary"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Categories togglers */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
          {(['ALL', 'Operational', 'Legal', 'Financial'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-[10.5px] font-bold transition shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#001736] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'ALL' ? 'Todos' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Drag & Drop interactive workspace */}
      <div 
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-5 text-center transition ${
          dragActive 
            ? 'border-brand-sky bg-blue-50/50' 
            : 'border-slate-200 bg-white'
        } mb-4`}
      >
        <FolderOpen className="w-7 h-7 text-brand-secondary mx-auto mb-2 animate-pulse" />
        <h4 className="text-xs font-bold text-slate-800">Arrastre y Suelte Documentos</h4>
        <p className="text-[10px] text-slate-400 mt-1">Soporta PDF, EXCEL, PNG de manifiestos y permisos</p>
        
        <div className="mt-3 relative inline-block">
          <label className="bg-slate-50 border border-slate-250 hover:bg-slate-100 text-[#001736] font-bold py-1.5 px-3 rounded text-[10.5px] cursor-pointer inline-flex items-center space-x-1.5 shadow-sm">
            <Upload className="w-3.5 h-3.5 text-brand-secondary" />
            <span>O seleccione desde el equipo</span>
            <input 
              type="file" 
              className="hidden" 
              onChange={handleManualUpload} 
              accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
            />
          </label>
        </div>
      </div>

      {/* Render Document Sections (Categorized like Image 9) */}
      <div className="space-y-4 mb-6">
        {(['Operational', 'Legal', 'Financial'] as const).map((cat) => {
          const catDocs = filteredDocs.filter((d) => d.category === cat);
          if (catDocs.length === 0 && selectedCategory !== 'ALL' && selectedCategory !== cat) return null;

          return (
            <div key={cat} className="space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-500 uppercase tracking-widest px-1">
                <FileText className="w-3.5 h-3.5" />
                <span>{cat}</span>
                <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full lowercase font-mono">
                  {catDocs.length} docs
                </span>
              </div>

              {catDocs.length === 0 ? (
                <div className="bg-white p-3 rounded-lg border border-slate-100 text-center text-xs text-slate-400">
                  Sin registros cargados
                </div>
              ) : (
                <div className="space-y-2">
                  {catDocs.map((doc) => (
                    <div 
                      key={doc.id}
                      className="bg-white p-3.5 rounded-lg border border-slate-100 hover:border-brand-secondary transition shadow-sm flex items-center justify-between"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="text-xs font-bold text-[#001736] font-sans">{doc.name}</h4>
                          <span className={`px-2 py-0.5 rounded-full font-bold text-[8.5px] uppercase ${getStatusStyle(doc.status)}`}>
                            {doc.status}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2.5 text-[10px] text-slate-400">
                          <span className="font-mono">{doc.code}</span>
                          <span>•</span>
                          <span>{doc.date}</span>
                        </div>
                      </div>

                      {/* Download link triggers simulation */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => alert(`Iniciando descarga segura de: ${doc.name} (${doc.code}).pdf`)}
                          className="p-1.5 text-gray-400 hover:text-brand-secondary hover:bg-slate-100 rounded transition cursor-pointer"
                          title="Download document"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => alert(`Subir nueva versión de revisión para el código ${doc.code}`)}
                          className="p-1.5 text-gray-400 hover:text-brand-secondary hover:bg-slate-100 rounded transition cursor-pointer"
                          title="Re-upload"
                        >
                          <Upload className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Callao Harbor Image Background Banner exactly styled like Image 9 */}
      <div className="relative rounded-lg overflow-hidden h-28 border border-slate-200">
        <div className="absolute inset-0 bg-[#0e1e38]/70 z-10"></div>
        <div className="absolute inset-0 flex flex-col justify-end p-3 z-20 text-white">
          <p className="text-[12px] font-bold uppercase tracking-wider text-slate-300">Operational Transparency</p>
          <h4 className="text-xs font-semibold text-slate-200 mt-1">12 New Documents Archived Today in Callao Central Bay</h4>
        </div>
        {/* Abstract ship cranes image simulation using gradients and icons */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary to-slate-900 opacity-90 flex items-center justify-end pr-8">
          <Anchor className="w-16 h-16 text-[#005273] opacity-20" strokeWidth={1} />
        </div>
      </div>
    </div>
  );
}
