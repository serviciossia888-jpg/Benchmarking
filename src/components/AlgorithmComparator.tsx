import React, { useState } from 'react';
import { BarChart2, Play, Zap, ArrowRight, CheckCircle2, ShieldAlert, Cpu, Award } from 'lucide-react';
import { AlgorithmType, BenchmarkResult } from '../types/benchmark';
import { ALGORITHM_DEFINITIONS } from '../data/sicpClrsData';
import { MojoEngine } from '../engine/mojoEngine';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export const AlgorithmComparator: React.FC = () => {
  const [algoId, setAlgoId] = useState<AlgorithmType>('sicp_1_9');
  const [variantAId, setVariantAId] = useState<string>('sicp_1_9_recursive');
  const [variantBId, setVariantBId] = useState<string>('sicp_1_9_iterative');
  const [inputSize, setInputSize] = useState<number>(2000);
  const [isComparing, setIsComparing] = useState<boolean>(false);
  const [resultA, setResultA] = useState<BenchmarkResult | null>(null);
  const [resultB, setResultB] = useState<BenchmarkResult | null>(null);

  const activeAlgo = ALGORITHM_DEFINITIONS.find(a => a.id === algoId) || ALGORITHM_DEFINITIONS[0];

  const handleAlgoChange = (id: AlgorithmType) => {
    setAlgoId(id);
    const algo = ALGORITHM_DEFINITIONS.find(a => a.id === id);
    if (algo && algo.variants.length >= 2) {
      setVariantAId(algo.variants[0].id);
      setVariantBId(algo.variants[1].id);
    } else if (algo && algo.variants.length === 1) {
      setVariantAId(algo.variants[0].id);
      setVariantBId(algo.variants[0].id);
    }
  };

  const runComparison = () => {
    setIsComparing(true);
    setTimeout(() => {
      try {
        const resA = MojoEngine.runBenchmark(algoId, variantAId, inputSize, 5, 25);
        const resB = MojoEngine.runBenchmark(algoId, variantBId, inputSize, 5, 25);
        setResultA(resA);
        setResultB(resB);
      } catch (e) {
        console.error("Comparison error:", e);
      } finally {
        setIsComparing(false);
      }
    }, 200);
  };

  // Speedup Factor Calculations
  let latencyRatio = 1;
  let stackDepthRatio = 1;
  let recCallsDelta = 0;
  let winner = 'A';

  if (resultA && resultB) {
    const latA = resultA.summary.medianMs;
    const latB = resultB.summary.medianMs;
    if (latA < latB) {
      latencyRatio = latB / Math.max(latA, 0.0001);
      winner = 'A';
    } else {
      latencyRatio = latA / Math.max(latB, 0.0001);
      winner = 'B';
    }
    stackDepthRatio = resultA.avgMetrics.maxStackDepth / Math.max(resultB.avgMetrics.maxStackDepth, 1);
    recCallsDelta = Math.abs(resultA.avgMetrics.recursiveCalls - resultB.avgMetrics.recursiveCalls);
  }

  // Chart data format
  const chartData = (resultA && resultB) ? [
    {
      metric: 'Latencia Mediana (ms)',
      [resultA.variantName]: Number(resultA.summary.medianMs.toFixed(4)),
      [resultB.variantName]: Number(resultB.summary.medianMs.toFixed(4))
    },
    {
      metric: 'Max Stack Depth',
      [resultA.variantName]: resultA.avgMetrics.maxStackDepth,
      [resultB.variantName]: resultB.avgMetrics.maxStackDepth
    },
    {
      metric: 'Llamadas Recursivas',
      [resultA.variantName]: resultA.avgMetrics.recursiveCalls,
      [resultB.variantName]: resultB.avgMetrics.recursiveCalls
    },
    {
      metric: 'Comparaciones',
      [resultA.variantName]: resultA.avgMetrics.comparisons,
      [resultB.variantName]: resultB.avgMetrics.comparisons
    }
  ] : [];

  return (
    <div className="space-y-6">
      {/* Comparator Configuration Panel */}
      <div className="bg-white border border-[#E4E4E7] rounded-xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E4E4E7] pb-4 mb-5">
          <div>
            <h2 className="text-base font-bold text-[#18181B] flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-black" />
              <span>Comparador Lado a Lado de Procesos y Algoritmos</span>
            </h2>
            <p className="text-xs text-[#71717A] mt-1">
              Evalúa simultáneamente dos variantes de código para cuantificar la aceleración y la reducción del consumo de pila.
            </p>
          </div>

          <button
            onClick={runComparison}
            disabled={isComparing}
            className={`flex items-center space-x-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
              isComparing
                ? 'bg-[#F4F4F5] text-[#A1A1AA] cursor-not-allowed border border-[#E4E4E7]'
                : 'bg-black hover:bg-[#27272A] text-white active:scale-98 shadow-sm'
            }`}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Ejecutar Comparativa Cuantitativa</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#71717A] mb-1.5 uppercase font-mono">Algoritmo</label>
            <select
              value={algoId}
              onChange={(e) => handleAlgoChange(e.target.value as AlgorithmType)}
              className="w-full bg-white border border-[#E4E4E7] text-[#18181B] text-xs rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-black font-medium"
            >
              {ALGORITHM_DEFINITIONS.map(a => (
                <option key={a.id} value={a.id}>{a.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#71717A] mb-1.5 uppercase font-mono">Variante A (Baseline)</label>
            <select
              value={variantAId}
              onChange={(e) => setVariantAId(e.target.value)}
              className="w-full bg-white border border-[#E4E4E7] text-[#18181B] text-xs rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-black font-medium"
            >
              {activeAlgo.variants.map(v => (
                <option key={v.id} value={v.id}>{v.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#71717A] mb-1.5 uppercase font-mono">Variante B (Optimizado)</label>
            <select
              value={variantBId}
              onChange={(e) => setVariantBId(e.target.value)}
              className="w-full bg-white border border-[#E4E4E7] text-[#18181B] text-xs rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-black font-medium"
            >
              {activeAlgo.variants.map(v => (
                <option key={v.id} value={v.id}>{v.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#71717A] mb-1.5 flex justify-between uppercase font-mono">
              <span>Entrada (N)</span>
              <span className="font-mono text-black font-bold">{inputSize}</span>
            </label>
            <input
              type="range"
              min={10}
              max={10000}
              step={50}
              value={inputSize}
              onChange={(e) => setInputSize(Number(e.target.value))}
              className="w-full accent-black cursor-pointer mt-2"
            />
          </div>
        </div>
      </div>

      {/* Comparison Results Area */}
      {resultA && resultB && (
        <div className="space-y-6">
          {/* Executive Speedup Summary Card */}
          <div className="bg-[#F4F4F5] border border-[#E4E4E7] rounded-xl p-6 shadow-sm">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="bg-black p-3 rounded-lg text-white">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-[#71717A] font-bold">
                    Resultado del Análisis de Rendimiento
                  </div>
                  <h3 className="text-base font-bold text-[#18181B] mt-0.5">
                    {winner === 'A' ? resultA.variantName : resultB.variantName} es{' '}
                    <span className="text-black font-mono font-black underline decoration-black/30">
                      {latencyRatio.toFixed(1)}x más rápido
                    </span>{' '}
                    en ejecución nativa.
                  </h3>
                  <p className="text-xs text-[#71717A] mt-1 font-mono">
                    Reducción de consumo de pila de{' '}
                    <strong className="text-[#18181B]">{resultA.avgMetrics.maxStackDepth}</strong> a{' '}
                    <strong className="text-emerald-700">{resultB.avgMetrics.maxStackDepth}</strong> marcos.
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#E4E4E7] rounded-lg p-3 text-right font-mono shrink-0 shadow-sm">
                <span className="text-[10px] text-[#A1A1AA] uppercase block font-bold">Speedup Factor</span>
                <span className="text-2xl font-black text-black">{latencyRatio.toFixed(2)}x</span>
              </div>
            </div>
          </div>

          {/* Side by Side Detailed Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Variant A Card */}
            <div className="bg-white border border-[#E4E4E7] rounded-xl p-5 shadow-sm border-t-4 border-t-[#52525B]">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3 mb-4">
                <div>
                  <span className="text-[10px] uppercase font-mono text-[#71717A] font-bold">Variante A</span>
                  <h4 className="text-sm font-bold text-[#18181B]">{resultA.variantName}</h4>
                </div>
                <span className="text-xs font-mono bg-[#F4F4F5] text-[#18181B] border border-[#E4E4E7] px-2 py-0.5 rounded font-bold">
                  {resultA.summary.medianMs.toFixed(4)} ms
                </span>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div className="flex justify-between py-1.5 border-b border-[#F4F4F5]">
                  <span className="text-[#71717A]">Stack Depth Máx.:</span>
                  <span className="text-[#18181B] font-bold">{resultA.avgMetrics.maxStackDepth}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F4F4F5]">
                  <span className="text-[#71717A]">Llamadas Recursivas:</span>
                  <span className="text-[#18181B] font-bold">{resultA.avgMetrics.recursiveCalls.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F4F4F5]">
                  <span className="text-[#71717A]">Comparaciones:</span>
                  <span className="text-[#18181B] font-bold">{resultA.avgMetrics.comparisons.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F4F4F5]">
                  <span className="text-[#71717A]">Desviación Estándar (σ):</span>
                  <span className="text-[#18181B] font-bold">{resultA.summary.stdDevMs.toFixed(4)} ms</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-[#71717A]">Latencia P99:</span>
                  <span className="text-amber-700 font-bold">{resultA.summary.p99Ms.toFixed(4)} ms</span>
                </div>
              </div>
            </div>

            {/* Variant B Card */}
            <div className="bg-white border border-[#E4E4E7] rounded-xl p-5 shadow-sm border-t-4 border-t-black">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3 mb-4">
                <div>
                  <span className="text-[10px] uppercase font-mono text-black font-bold">Variante B</span>
                  <h4 className="text-sm font-bold text-[#18181B]">{resultB.variantName}</h4>
                </div>
                <span className="text-xs font-mono bg-black text-white border border-black px-2 py-0.5 rounded font-bold">
                  {resultB.summary.medianMs.toFixed(4)} ms
                </span>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div className="flex justify-between py-1.5 border-b border-[#F4F4F5]">
                  <span className="text-[#71717A]">Stack Depth Máx.:</span>
                  <span className="text-[#18181B] font-bold">{resultB.avgMetrics.maxStackDepth}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F4F4F5]">
                  <span className="text-[#71717A]">Llamadas Recursivas:</span>
                  <span className="text-[#18181B] font-bold">{resultB.avgMetrics.recursiveCalls.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F4F4F5]">
                  <span className="text-[#71717A]">Comparaciones:</span>
                  <span className="text-[#18181B] font-bold">{resultB.avgMetrics.comparisons.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F4F4F5]">
                  <span className="text-[#71717A]">Desviación Estándar (σ):</span>
                  <span className="text-[#18181B] font-bold">{resultB.summary.stdDevMs.toFixed(4)} ms</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-[#71717A]">Latencia P99:</span>
                  <span className="text-amber-700 font-bold">{resultB.summary.p99Ms.toFixed(4)} ms</span>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Bar Chart */}
          <div className="bg-white border border-[#E4E4E7] rounded-xl p-5 shadow-sm">
            <h4 className="text-xs font-bold text-[#18181B] uppercase font-mono tracking-wider mb-4">
              Gráfico Comparativo Directo (Métricas Cuantitativas)
            </h4>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" />
                  <XAxis dataKey="metric" stroke="#71717A" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#71717A" tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E4E4E7', borderRadius: '8px', fontSize: '12px', color: '#18181B' }} />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Bar dataKey={resultA.variantName} fill="#71717A" radius={[2, 2, 0, 0]} />
                  <Bar dataKey={resultB.variantName} fill="#18181B" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Initial Empty State */}
      {(!resultA || !resultB) && (
        <div className="bg-white border border-[#E4E4E7] rounded-xl p-12 text-center text-[#71717A]">
          <BarChart2 className="w-12 h-12 text-[#A1A1AA] mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#18181B]">Comparación Lado a Lado Pendiente</h3>
          <p className="text-xs text-[#71717A] max-w-md mx-auto mt-1">
            Haz clic en <strong className="text-black">"Ejecutar Comparativa Cuantitativa"</strong> para evaluar ambas variantes.
          </p>
        </div>
      )}
    </div>
  );
};
