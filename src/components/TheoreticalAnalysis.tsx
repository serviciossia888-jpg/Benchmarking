import React, { useState } from 'react';
import { BookOpen, ChevronRight, CheckCircle, Code, Layers, FileText, Compass, Sparkles } from 'lucide-react';
import { THEORETICAL_SECTIONS } from '../data/sicpClrsData';

export const TheoreticalAnalysis: React.FC = () => {
  const [selectedSectionId, setSelectedSectionId] = useState<string>('sec-1');
  const [selectedItemId, setSelectedItemId] = useState<string>('Ejercicio 1.9');

  const activeSection = THEORETICAL_SECTIONS.find(s => s.id === selectedSectionId) || THEORETICAL_SECTIONS[0];
  const activeItem = activeSection.items.find(i => i.id === selectedItemId) || activeSection.items[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Sidebar Item Picker */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-white border border-[#E4E4E7] rounded-xl p-4 shadow-sm">
          <h3 className="text-xs font-bold uppercase font-mono text-[#18181B] tracking-wider mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-black" />
            <span>Índice de Ejercicios y Demostraciones</span>
          </h3>

          <div className="space-y-4">
            {THEORETICAL_SECTIONS.map(section => (
              <div key={section.id} className="space-y-1.5">
                <div className="text-[11px] font-bold text-[#18181B] font-mono px-2.5 py-1 bg-[#F4F4F5] rounded border border-[#E4E4E7]">
                  {section.title}
                </div>
                <div className="space-y-1 pl-1">
                  {section.items.map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSelectedSectionId(section.id);
                        setSelectedItemId(item.id);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition flex items-center justify-between ${
                        selectedItemId === item.id && selectedSectionId === section.id
                          ? 'bg-black text-white font-bold shadow-sm'
                          : 'text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5]'
                      }`}
                    >
                      <span className="truncate">{item.id}: {item.title}</span>
                      <ChevronRight className={`w-3.5 h-3.5 shrink-0 ml-1 ${
                        selectedItemId === item.id && selectedSectionId === section.id ? 'text-white' : 'text-[#A1A1AA]'
                      }`} />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Detail Area */}
      <div className="lg:col-span-8 space-y-6">
        {activeItem && (
          <div className="bg-white border border-[#E4E4E7] rounded-xl p-6 shadow-sm space-y-6">
            {/* Header */}
            <div className="border-b border-[#E4E4E7] pb-4">
              <div className="flex items-center space-x-2 text-xs font-mono text-[#71717A]">
                <span className="font-bold text-black">{activeSection.bookSection}</span>
                <span>•</span>
                <span>{activeItem.id}</span>
              </div>
              <h2 className="text-lg font-bold text-[#18181B] mt-1">
                {activeItem.title}
              </h2>
              <p className="text-xs text-[#71717A] mt-2 leading-relaxed">
                {activeItem.objective}
              </p>
            </div>

            {/* Item Details if present */}
            {activeItem.details && (
              <div className="bg-[#F4F4F5] border border-[#E4E4E7] rounded-lg p-4 text-xs text-[#18181B] leading-relaxed font-sans">
                <div className="text-black font-bold uppercase font-mono text-[11px] mb-1">Análisis Detallado</div>
                {activeItem.details}
              </div>
            )}

            {/* SICP 1.9 Processes Comparison (Trace Walkthrough) */}
            {activeItem.processes && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-[#18181B] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-black" />
                  <span>Traza Explicita de Expansión de Pila y Evolución del Proceso</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeItem.processes.map((proc, idx) => (
                    <div
                      key={idx}
                      className="bg-[#F4F4F5] border border-[#E4E4E7] rounded-xl p-4 font-mono text-xs space-y-3"
                    >
                      <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-2">
                        <span className="font-bold text-black">
                          {proc.name}
                        </span>
                        <span className="text-[10px] bg-white border border-[#E4E4E7] px-2 py-0.5 rounded text-[#18181B] font-bold">
                          {proc.spaceComplexity}
                        </span>
                      </div>

                      {/* Code Snippet */}
                      <div>
                        <div className="text-[10px] text-[#A1A1AA] uppercase mb-1 font-bold">Código</div>
                        <pre className="bg-white p-2.5 rounded text-[11px] text-[#18181B] overflow-x-auto border border-[#E4E4E7]">
                          {proc.code}
                        </pre>
                      </div>

                      {/* Trace */}
                      <div>
                        <div className="text-[10px] text-[#A1A1AA] uppercase mb-1 font-bold">Traza de Ejecución</div>
                        <div className="bg-white p-2.5 rounded text-[11px] text-black font-bold overflow-x-auto border border-[#E4E4E7]">
                          {proc.trace}
                        </div>
                      </div>

                      <p className="text-[11px] text-[#71717A] font-sans leading-relaxed">
                        {proc.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pseudocode Walkthrough */}
            {activeItem.pseudocode && (
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#18181B] flex items-center gap-2">
                  <Code className="w-4 h-4 text-black" />
                  <span>Pseudocódigo del Algoritmo (CLRS 2.3-2)</span>
                </h3>
                <div className="bg-[#18181B] border border-[#27272A] rounded-xl p-4 font-mono text-xs text-[#F4F4F5] space-y-1">
                  {activeItem.pseudocode.map((line, lIdx) => (
                    <div key={lIdx} className="hover:bg-[#27272A] px-2 py-0.5 rounded">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Mathematical Proof Walkthrough */}
            {activeItem.proof && (
              <div className="bg-[#F4F4F5] border border-[#E4E4E7] rounded-xl p-5 space-y-4">
                <h3 className="text-sm font-bold text-[#18181B] flex items-center gap-2 font-mono">
                  <Sparkles className="w-4 h-4 text-black" />
                  <span>Demostración por Inducción Matemática</span>
                </h3>

                {activeItem.formula && (
                  <div className="bg-white border border-[#E4E4E7] p-3 rounded-lg text-center font-mono text-xs text-black font-bold">
                    {activeItem.formula}
                  </div>
                )}

                <div className="space-y-3 text-xs font-sans text-[#18181B]">
                  <div className="bg-white border border-[#E4E4E7] p-3 rounded-lg space-y-1">
                    <span className="font-bold text-black font-mono text-[11px] block uppercase">1. Caso Base:</span>
                    <p className="font-mono text-[#18181B] text-[11px]">{activeItem.proof.baseCase}</p>
                  </div>

                  <div className="bg-white border border-[#E4E4E7] p-3 rounded-lg space-y-1">
                    <span className="font-bold text-black font-mono text-[11px] block uppercase">2. Paso Inductivo:</span>
                    <p className="font-mono text-[#18181B] text-[11px] whitespace-pre-line">{activeItem.proof.inductiveStep}</p>
                  </div>

                  <div className="bg-white border border-[#E4E4E7] p-3 rounded-lg space-y-1">
                    <span className="font-bold text-black font-mono text-[11px] block uppercase">3. Conclusión Teórica:</span>
                    <p className="text-[#71717A] text-[11px] leading-relaxed">{activeItem.proof.conclusion}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
