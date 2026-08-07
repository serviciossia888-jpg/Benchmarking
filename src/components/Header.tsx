import React from 'react';
import { Cpu, Play, BarChart2, BookOpen, Code2, Sparkles, Download, Activity, HelpCircle } from 'lucide-react';
import udoLogo from '../assets/images/udo_logo.jpg';

export type TabType = 'runner' | 'comparator' | 'theory' | 'mojo_code' | 'ai_advisor' | 'manual';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onExportClick: () => void;
  totalRunCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onExportClick,
  totalRunCount
}) => {
  return (
    <header className="bg-white border-b border-[#E4E4E7] text-[#18181B] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <img 
              src={udoLogo} 
              alt="Universidad de Oriente" 
              className="h-11 w-11 object-contain drop-shadow-sm rounded-full transition-transform duration-200 shrink-0" 
              style={{ transform: 'scale(0.95)' }}
              referrerPolicy="no-referrer"
            />
            <div className="bg-black text-white px-2.5 py-1 text-[11px] font-bold tracking-tighter rounded-sm font-mono">
              QBF
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-sm tracking-tight text-[#18181B] uppercase">
                  Benchmarking Framework
                </span>
                <span className="text-[#71717A] text-xs font-normal font-mono hidden sm:inline">
                  / Core Engine v0.8.2
                </span>
              </div>
              <p className="text-[10px] text-[#A1A1AA] uppercase tracking-wider hidden md:block font-mono">
                SICP & CLRS Quantitative Verification
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex space-x-1 bg-[#F4F4F5] p-1 rounded-lg border border-[#E4E4E7]">
            <button
              onClick={() => setActiveTab('runner')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === 'runner'
                  ? 'bg-black text-white font-bold shadow-sm'
                  : 'text-[#71717A] hover:text-[#18181B] hover:bg-white/80'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>Ejecución</span>
            </button>

            <button
              onClick={() => setActiveTab('comparator')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === 'comparator'
                  ? 'bg-black text-white font-bold shadow-sm'
                  : 'text-[#71717A] hover:text-[#18181B] hover:bg-white/80'
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span>Comparador</span>
            </button>

            <button
              onClick={() => setActiveTab('theory')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === 'theory'
                  ? 'bg-black text-white font-bold shadow-sm'
                  : 'text-[#71717A] hover:text-[#18181B] hover:bg-white/80'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Análisis Teórico</span>
            </button>

            <button
              onClick={() => setActiveTab('mojo_code')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === 'mojo_code'
                  ? 'bg-black text-white font-bold shadow-sm'
                  : 'text-[#71717A] hover:text-[#18181B] hover:bg-white/80'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Código Nativo</span>
            </button>

            <button
              onClick={() => setActiveTab('ai_advisor')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === 'ai_advisor'
                  ? 'bg-black text-white font-bold shadow-sm'
                  : 'text-[#71717A] hover:text-[#18181B] hover:bg-white/80'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Advisor</span>
            </button>

            <button
              onClick={() => setActiveTab('manual')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === 'manual'
                  ? 'bg-black text-white font-bold shadow-sm'
                  : 'text-[#71717A] hover:text-[#18181B] hover:bg-white/80'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Manual</span>
            </button>
          </nav>

          {/* Right Action Items */}
          <div className="flex items-center space-x-3">
            <div className="hidden lg:flex items-center space-x-2 bg-[#F4F4F5] border border-[#E4E4E7] px-2.5 py-1 rounded-md text-xs text-[#71717A]">
              <Activity className="w-3.5 h-3.5 text-emerald-600" />
              <span>Runs: <strong className="text-[#18181B] font-mono">{totalRunCount}</strong></span>
            </div>

            <button
              onClick={onExportClick}
              className="flex items-center space-x-1.5 bg-black hover:bg-[#27272A] text-white px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition"
              title="Exportar datos CSV/JSON"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exportar</span>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="flex md:hidden border-t border-[#E4E4E7] py-2 overflow-x-auto space-x-2 no-scrollbar">
          <button
            onClick={() => setActiveTab('runner')}
            className={`px-3 py-1 rounded-md text-xs whitespace-nowrap font-medium ${
              activeTab === 'runner' ? 'bg-black text-white' : 'text-[#71717A] bg-[#F4F4F5]'
            }`}
          >
            Ejecución
          </button>
          <button
            onClick={() => setActiveTab('comparator')}
            className={`px-3 py-1 rounded-md text-xs whitespace-nowrap font-medium ${
              activeTab === 'comparator' ? 'bg-black text-white' : 'text-[#71717A] bg-[#F4F4F5]'
            }`}
          >
            Comparador
          </button>
          <button
            onClick={() => setActiveTab('theory')}
            className={`px-3 py-1 rounded-md text-xs whitespace-nowrap font-medium ${
              activeTab === 'theory' ? 'bg-black text-white' : 'text-[#71717A] bg-[#F4F4F5]'
            }`}
          >
            Teoría
          </button>
          <button
            onClick={() => setActiveTab('mojo_code')}
            className={`px-3 py-1 rounded-md text-xs whitespace-nowrap font-medium ${
              activeTab === 'mojo_code' ? 'bg-black text-white' : 'text-[#71717A] bg-[#F4F4F5]'
            }`}
          >
            Código Nativo
          </button>
          <button
            onClick={() => setActiveTab('ai_advisor')}
            className={`px-3 py-1 rounded-md text-xs whitespace-nowrap font-medium ${
              activeTab === 'ai_advisor' ? 'bg-black text-white' : 'text-[#71717A] bg-[#F4F4F5]'
            }`}
          >
            AI Advisor
          </button>
          <button
            onClick={() => setActiveTab('manual')}
            className={`px-3 py-1 rounded-md text-xs whitespace-nowrap font-medium ${
              activeTab === 'manual' ? 'bg-black text-white' : 'text-[#71717A] bg-[#F4F4F5]'
            }`}
          >
            Manual
          </button>
        </div>
      </div>
    </header>
  );
};
