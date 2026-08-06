import React, { useState } from 'react';
import { Play, RotateCcw, Cpu, Zap, Layers, GitCommit, Database, BarChart, ChevronRight, FileText } from 'lucide-react';
import { AlgorithmType, BenchmarkResult } from '../types/benchmark';
import { ALGORITHM_DEFINITIONS } from '../data/sicpClrsData';
import { MojoEngine } from '../engine/mojoEngine';
import { BenchmarkCharts } from './BenchmarkCharts';

interface BenchmarkRunnerProps {
  onNewResult: (result: BenchmarkResult) => void;
  historicalResults: BenchmarkResult[];
}

export const BenchmarkRunner: React.FC<BenchmarkRunnerProps> = ({
  onNewResult,
  historicalResults
}) => {
  const [selectedAlgoId, setSelectedAlgoId] = useState<AlgorithmType>('sicp_1_9');
  const [selectedVariantId, setSelectedVariantId] = useState<string>('sicp_1_9_recursive');
  const [inputSize, setInputSize] = useState<number>(1000);
  const [warmupRuns, setWarmupRuns] = useState<number>(5);
  const [totalRuns, setTotalRuns] = useState<number>(25);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [latestResult, setLatestResult] = useState<BenchmarkResult | null>(null);

  const activeAlgo = ALGORITHM_DEFINITIONS.find(a => a.id === selectedAlgoId) || ALGORITHM_DEFINITIONS[0];

  const handleAlgoChange = (id: AlgorithmType) => {
    setSelectedAlgoId(id);
    const algo = ALGORITHM_DEFINITIONS.find(a => a.id === id);
    if (algo && algo.variants.length > 0) {
      setSelectedVariantId(algo.variants[0].id);
      setInputSize(algo.defaultInputSizes[Math.floor(algo.defaultInputSizes.length / 2)] || 100);
    }
  };

  const runBenchmark = () => {
    setIsRunning(true);
    setTimeout(() => {
      try {
        const result = MojoEngine.runBenchmark(
          selectedAlgoId,
          selectedVariantId,
          inputSize,
          warmupRuns,
          totalRuns
        );
        setLatestResult(result);
        onNewResult(result);
      } catch (e) {
        console.error("Error executing Mojo benchmark:", e);
      } finally {
        setIsRunning(false);
      }
    }, 150);
  };

  const selectedVariant = activeAlgo.variants.find(v => v.id === selectedVariantId) || activeAlgo.variants[0];

  return (
    <div className="space-y-6">
      {/* Configuration Header Panel */}
      <div className="bg-white border border-[#E4E4E7] rounded-xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E4E4E7] pb-4 mb-5">
          <div>
            <h2 className="text-base font-bold text-[#18181B] flex items-center gap-2">
              <Cpu className="w-5 h-5 text-black" />
              <span>Arnés de Evaluación Cuantitativa AOT</span>
            </h2>
            <p className="text-xs text-[#71717A] mt-1">
              Selecciona un algoritmo de SICP o CLRS y configura la carga de trabajo para medir latencia, pila y métricas primitivas.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={runBenchmark}
              disabled={isRunning}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                isRunning
                  ? 'bg-[#F4F4F5] text-[#A1A1AA] cursor-not-allowed border border-[#E4E4E7]'
                  : 'bg-black hover:bg-[#27272A] text-white active:scale-98 shadow-sm'
              }`}
            >
              {isRunning ? (
                <>
                  <RotateCcw className="w-4 h-4 animate-spin text-white" />
                  <span>Compilando...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Ejecutar Benchmark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Form Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Algorithm Selector */}
          <div>
            <label className="block text-xs font-semibold text-[#71717A] mb-1.5 uppercase font-mono">
              1. Algoritmo (SICP / CLRS)
            </label>
            <select
              value={selectedAlgoId}
              onChange={(e) => handleAlgoChange(e.target.value as AlgorithmType)}
              className="w-full bg-white border border-[#E4E4E7] text-[#18181B] text-xs rounded-lg px-3 py-2 focus:ring-1 focus:ring-black focus:border-black outline-none font-medium"
            >
              {ALGORITHM_DEFINITIONS.map(algo => (
                <option key={algo.id} value={algo.id}>
                  [{algo.source.split(' ')[0]}] {algo.title}
                </option>
              ))}
            </select>
          </div>

          {/* Variant Selector */}
          <div>
            <label className="block text-xs font-semibold text-[#71717A] mb-1.5 uppercase font-mono">
              2. Variante de Proceso
            </label>
            <select
              value={selectedVariantId}
              onChange={(e) => setSelectedVariantId(e.target.value)}
              className="w-full bg-white border border-[#E4E4E7] text-[#18181B] text-xs rounded-lg px-3 py-2 focus:ring-1 focus:ring-black focus:border-black outline-none font-medium"
            >
              {activeAlgo.variants.map(v => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.spaceComplexity})
                </option>
              ))}
            </select>
          </div>

          {/* Input Size N */}
          <div>
            <label className="block text-xs font-semibold text-[#71717A] mb-1.5 flex justify-between uppercase font-mono">
              <span>3. Entrada (N)</span>
              <span className="font-mono text-black font-bold">{inputSize}</span>
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="range"
                min={activeAlgo.defaultInputSizes[0] || 1}
                max={activeAlgo.defaultInputSizes[activeAlgo.defaultInputSizes.length - 1] * 2 || 10000}
                value={inputSize}
                onChange={(e) => setInputSize(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
              <input
                type="number"
                value={inputSize}
                onChange={(e) => setInputSize(Math.max(1, Number(e.target.value)))}
                className="w-20 bg-white border border-[#E4E4E7] text-[#18181B] text-xs font-mono font-bold rounded px-2 py-1 text-right outline-none"
              />
            </div>
          </div>

          {/* Warmup & Repetitions */}
          <div>
            <label className="block text-xs font-semibold text-[#71717A] mb-1.5 uppercase font-mono">
              4. Warmup (W) & Corridas (M)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center bg-[#F4F4F5] border border-[#E4E4E7] rounded px-2 py-1">
                <span className="text-[10px] text-[#A1A1AA] font-mono uppercase mr-1">W:</span>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={warmupRuns}
                  onChange={(e) => setWarmupRuns(Number(e.target.value))}
                  className="w-full bg-transparent text-[#18181B] text-xs font-mono font-bold outline-none text-right"
                />
              </div>
              <div className="flex items-center bg-[#F4F4F5] border border-[#E4E4E7] rounded px-2 py-1">
                <span className="text-[10px] text-[#A1A1AA] font-mono uppercase mr-1">M:</span>
                <input
                  type="number"
                  min={5}
                  max={100}
                  value={totalRuns}
                  onChange={(e) => setTotalRuns(Number(e.target.value))}
                  className="w-full bg-transparent text-[#18181B] text-xs font-mono font-bold outline-none text-right"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Selected Variant Spec Badge */}
        {selectedVariant && (
          <div className="mt-4 bg-[#F4F4F5] border border-[#E4E4E7] rounded-lg p-3 text-xs flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-black shrink-0" />
              <span className="text-[#18181B] font-medium">{selectedVariant.description}</span>
            </div>
            <div className="flex items-center space-x-2 text-[11px] font-mono">
              <span className="bg-white border border-[#E4E4E7] px-2 py-0.5 rounded text-[#18181B] font-semibold">
                Tiempo: {selectedVariant.timeComplexity}
              </span>
              <span className="bg-white border border-[#E4E4E7] px-2 py-0.5 rounded text-[#18181B] font-semibold">
                Espacio: {selectedVariant.spaceComplexity}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Latest Benchmark Output Section */}
      {latestResult && (
        <div className="space-y-6">
          {/* Key Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Call Stack Depth */}
            <div className="bg-white border border-[#E4E4E7] rounded-xl p-5 flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A1A1AA]">Profundidad Pila</span>
                <Layers className="w-4 h-4 text-[#71717A]" />
              </div>
              <div className="mt-3">
                <div className="text-3xl font-mono font-light tracking-tighter text-[#18181B]">
                  {latestResult.avgMetrics.maxStackDepth.toLocaleString()}
                </div>
                <p className="text-[10px] text-[#71717A] mt-1 font-mono">
                  {latestResult.avgMetrics.maxStackDepth <= 2 ? 'Iterativo O(1)' : `Recursivo O(${latestResult.inputSize})`}
                </p>
              </div>
            </div>

            {/* Recursive Calls */}
            <div className="bg-white border border-[#E4E4E7] rounded-xl p-5 flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A1A1AA]">Llamadas Rec.</span>
                <GitCommit className="w-4 h-4 text-[#71717A]" />
              </div>
              <div className="mt-3">
                <div className="text-3xl font-mono font-light tracking-tighter text-[#18181B]">
                  {latestResult.avgMetrics.recursiveCalls.toLocaleString()}
                </div>
                <p className="text-[10px] text-[#71717A] mt-1 font-mono">
                  Ingresos a marcos 'fn'
                </p>
              </div>
            </div>

            {/* Comparisons Count */}
            <div className="bg-white border border-[#E4E4E7] rounded-xl p-5 flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A1A1AA]">Comparaciones</span>
                <BarChart className="w-4 h-4 text-[#71717A]" />
              </div>
              <div className="mt-3">
                <div className="text-3xl font-mono font-light tracking-tighter text-[#18181B]">
                  {latestResult.avgMetrics.comparisons.toLocaleString()}
                </div>
                <p className="text-[10px] text-[#71717A] mt-1 font-mono">
                  Operaciones (&lt;, &gt;, ==)
                </p>
              </div>
            </div>

            {/* Swaps & Mutations */}
            <div className="bg-white border border-[#E4E4E7] rounded-xl p-5 flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A1A1AA]">Intercambios / Swaps</span>
                <Zap className="w-4 h-4 text-[#71717A]" />
              </div>
              <div className="mt-3">
                <div className="text-3xl font-mono font-light tracking-tighter text-[#18181B]">
                  {latestResult.avgMetrics.swapsAndMutations.toLocaleString()}
                </div>
                <p className="text-[10px] text-[#71717A] mt-1 font-mono">
                  Mutaciones en memoria
                </p>
              </div>
            </div>

            {/* Heap Allocations */}
            <div className="bg-white border border-[#E4E4E7] rounded-xl p-5 flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A1A1AA]">Heap Allocations</span>
                <Database className="w-4 h-4 text-[#71717A]" />
              </div>
              <div className="mt-3">
                <div className="text-3xl font-mono font-light tracking-tighter text-[#18181B]">
                  {latestResult.avgMetrics.heapBytesAllocated} <span className="text-xs text-[#71717A]">B</span>
                </div>
                <p className="text-[10px] text-[#71717A] mt-1 font-mono">
                  {latestResult.avgMetrics.heapAllocationsCount} asignaciones 'owned'
                </p>
              </div>
            </div>
          </div>

          {/* Statistical Summary Table */}
          <div className="bg-white border border-[#E4E4E7] rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-[#18181B] mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4 text-black" />
              <span>Resumen Estadístico de Latencia (M = {latestResult.totalRuns} corridas, W = {latestResult.warmupIterations} warmup)</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-black text-[10px] uppercase font-bold text-[#71717A] bg-[#FAFAFA]">
                    <th className="py-2.5 px-3">Métrica de Tiempo</th>
                    <th className="py-2.5 px-3 text-right">Milisegundos (ms)</th>
                    <th className="py-2.5 px-3 text-right">Nanosegundos (ns)</th>
                    <th className="py-2.5 px-3">Significado Físico / Profiling</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4F4F5] text-[#18181B] font-mono">
                  <tr className="bg-white">
                    <td className="py-3 px-3 font-bold text-black">Mediana (P50)</td>
                    <td className="py-3 px-3 text-right font-bold">{latestResult.summary.medianMs.toFixed(4)} ms</td>
                    <td className="py-3 px-3 text-right text-[#71717A]">
                      {Math.round(latestResult.summary.medianMs * 1_000_000).toLocaleString()} ns
                    </td>
                    <td className="py-3 px-3 text-[#71717A] font-sans text-[11px]">
                      Valor representativo no afectado por picos de Garbage Collector o SO context switches.
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="py-3 px-3 font-semibold text-[#18181B]">Media Promedio</td>
                    <td className="py-3 px-3 text-right">{latestResult.summary.meanMs.toFixed(4)} ms</td>
                    <td className="py-3 px-3 text-right text-[#71717A]">
                      {Math.round(latestResult.summary.meanMs * 1_000_000).toLocaleString()} ns
                    </td>
                    <td className="py-3 px-3 text-[#71717A] font-sans text-[11px]">
                      Promedio aritmético de las {latestResult.totalRuns} repeticiones registradas.
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="py-3 px-3 font-semibold text-[#18181B]">Desviación Estándar (σ)</td>
                    <td className="py-3 px-3 text-right">{latestResult.summary.stdDevMs.toFixed(4)} ms</td>
                    <td className="py-3 px-3 text-right text-[#71717A]">
                      {Math.round(latestResult.summary.stdDevMs * 1_000_000).toLocaleString()} ns
                    </td>
                    <td className="py-3 px-3 text-[#71717A] font-sans text-[11px]">
                      Dispersión y estabilidad del código LLVM generado.
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="py-3 px-3 font-semibold text-[#18181B]">Percentil 90 (P90)</td>
                    <td className="py-3 px-3 text-right">{latestResult.summary.p90Ms.toFixed(4)} ms</td>
                    <td className="py-3 px-3 text-right text-[#71717A]">
                      {Math.round(latestResult.summary.p90Ms * 1_000_000).toLocaleString()} ns
                    </td>
                    <td className="py-3 px-3 text-[#71717A] font-sans text-[11px]">
                      Cota superior para el 90% de las ejecuciones.
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="py-3 px-3 font-semibold text-[#18181B]">Percentil 99 (P99)</td>
                    <td className="py-3 px-3 text-right font-bold text-amber-700">{latestResult.summary.p99Ms.toFixed(4)} ms</td>
                    <td className="py-3 px-3 text-right text-[#71717A]">
                      {Math.round(latestResult.summary.p99Ms * 1_000_000).toLocaleString()} ns
                    </td>
                    <td className="py-3 px-3 text-[#71717A] font-sans text-[11px]">
                      Latencia de cola en el peor caso.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Charts Integration Component */}
          <BenchmarkCharts currentResult={latestResult} history={historicalResults} />
        </div>
      )}

      {/* Default State Instructions if no execution yet */}
      {!latestResult && (
        <div className="bg-white border border-[#E4E4E7] rounded-xl p-12 text-center text-[#71717A]">
          <Cpu className="w-12 h-12 text-[#A1A1AA] mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#18181B]">Sin evaluación en ejecución</h3>
          <p className="text-xs text-[#71717A] max-w-md mx-auto mt-1">
            Haz clic en <strong className="text-black">"Ejecutar Benchmark"</strong> arriba para comenzar el profiling AOT en nanosegundos.
          </p>
        </div>
      )}
    </div>
  );
};
