/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header, TabType } from './components/Header';
import { BenchmarkRunner } from './components/BenchmarkRunner';
import { AlgorithmComparator } from './components/AlgorithmComparator';
import { TheoreticalAnalysis } from './components/TheoreticalAnalysis';
import { MojoCodeViewer } from './components/MojoCodeViewer';
import { AiAdvisor } from './components/AiAdvisor';
import { UserManual } from './components/UserManual';
import { ExportModal } from './components/ExportModal';
import { BenchmarkResult } from './types/benchmark';
import { MojoEngine } from './engine/mojoEngine';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('runner');
  const [historicalResults, setHistoricalResults] = useState<BenchmarkResult[]>([]);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);

  // Seed baseline benchmark data on initial mount
  useEffect(() => {
    try {
      const initRec = MojoEngine.runBenchmark('sicp_1_9', 'sicp_1_9_recursive', 1000, 3, 15);
      const initIter = MojoEngine.runBenchmark('sicp_1_9', 'sicp_1_9_iterative', 1000, 3, 15);
      const initMerge = MojoEngine.runBenchmark('clrs_2_3_2', 'clrs_2_3_2_no_sentinels', 512, 3, 15);
      setHistoricalResults([initRec, initIter, initMerge]);
    } catch (e) {
      console.error("Failed to run initial baseline benchmarks:", e);
    }
  }, []);

  const handleNewResult = (result: BenchmarkResult) => {
    setHistoricalResults(prev => [result, ...prev]);
  };

  const latestResult = historicalResults.length > 0 ? historicalResults[0] : null;

  return (
    <div className="min-h-screen bg-[#F4F4F5] text-[#18181B] font-sans selection:bg-black selection:text-white flex flex-col">
      {/* Navigation Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onExportClick={() => setIsExportOpen(true)}
        totalRunCount={historicalResults.length}
      />

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'runner' && (
          <BenchmarkRunner
            onNewResult={handleNewResult}
            historicalResults={historicalResults}
          />
        )}

        {activeTab === 'comparator' && (
          <AlgorithmComparator />
        )}

        {activeTab === 'theory' && (
          <TheoreticalAnalysis />
        )}

        {activeTab === 'mojo_code' && (
          <MojoCodeViewer />
        )}

        {activeTab === 'ai_advisor' && (
          <AiAdvisor latestResult={latestResult} />
        )}

        {activeTab === 'manual' && (
          <UserManual />
        )}
      </main>

      {/* Export Dataset Modal */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        results={historicalResults}
      />

      {/* Footer */}
      <footer className="border-t border-[#E4E4E7] bg-white py-4 text-center text-[10px] text-[#A1A1AA] font-mono uppercase tracking-widest">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#18181B]">QBF v0.8.2</span>
            <span>•</span>
            <span>AOT LLVM Target (Apple M2 Max)</span>
          </div>
          <span>SICP Cap. 1 & CLRS Cap. 2.3 Verification Protocol</span>
        </div>
      </footer>
    </div>
  );
}
