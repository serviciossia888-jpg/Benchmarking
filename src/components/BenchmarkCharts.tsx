import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { BenchmarkResult } from '../types/benchmark';
import { Activity, Layers, Zap, BarChart2 } from 'lucide-react';

interface BenchmarkChartsProps {
  currentResult: BenchmarkResult;
  history: BenchmarkResult[];
}

export const BenchmarkCharts: React.FC<BenchmarkChartsProps> = ({
  currentResult,
  history
}) => {
  // Prepare iteration latency profile
  const iterationData = currentResult.iterations.map(it => ({
    run: `Run #${it.runIndex}`,
    latencyMs: Number(it.latencyMs.toFixed(4)),
    latencyNs: it.latencyNs,
    stackDepth: it.metrics.maxStackDepth,
    comparisons: it.metrics.comparisons,
    swaps: it.metrics.swapsAndMutations
  }));

  // Percentiles Bar Data
  const percentileData = [
    { metric: 'Min', latencyMs: currentResult.summary.minMs },
    { metric: 'Mediana (P50)', latencyMs: currentResult.summary.medianMs },
    { metric: 'Media Prom.', latencyMs: currentResult.summary.meanMs },
    { metric: 'P90', latencyMs: currentResult.summary.p90Ms },
    { metric: 'P99', latencyMs: currentResult.summary.p99Ms },
    { metric: 'Max', latencyMs: currentResult.summary.maxMs }
  ];

  // Primitive Operations Comparison
  const operationsData = [
    {
      name: 'Métricas Primitivas',
      'Llamadas Recursivas': currentResult.avgMetrics.recursiveCalls,
      'Comparaciones (<, >, ==)': currentResult.avgMetrics.comparisons,
      'Intercambios / Mutaciones': currentResult.avgMetrics.swapsAndMutations,
      'Stack Depth Máx.': currentResult.avgMetrics.maxStackDepth
    }
  ];

  // History comparison across input sizes for the same algorithm variant
  const matchingHistory = history.filter(
    h => h.algorithmId === currentResult.algorithmId && h.variantName === currentResult.variantName
  );
  
  const scalingData = matchingHistory.map(h => ({
    N: h.inputSize,
    'Latencia (ms)': Number(h.summary.medianMs.toFixed(4)),
    'Stack Depth': h.avgMetrics.maxStackDepth,
    'Comparaciones': h.avgMetrics.comparisons
  })).sort((a, b) => a.N - b.N);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Latency Profile per Run Iteration */}
        <div className="bg-white border border-[#E4E4E7] rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-bold text-[#18181B] uppercase font-mono tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-black" />
              <span>Perfil de Latencia por Repetición (M = {currentResult.totalRuns})</span>
            </h4>
            <span className="text-[11px] font-mono text-[#71717A]">ms / run</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={iterationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#18181B" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#18181B" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" />
                <XAxis dataKey="run" stroke="#71717A" tick={{ fontSize: 10 }} />
                <YAxis stroke="#71717A" tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E4E4E7', borderRadius: '8px', fontSize: '12px', color: '#18181B' }}
                  labelStyle={{ color: '#18181B', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="latencyMs" name="Latencia (ms)" stroke="#18181B" fillOpacity={1} fill="url(#colorLatency)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Latency Percentile Distribution */}
        <div className="bg-white border border-[#E4E4E7] rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-bold text-[#18181B] uppercase font-mono tracking-wider flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-black" />
              <span>Distribución de Percentiles y Cola (P50 - P99)</span>
            </h4>
            <span className="text-[11px] font-mono text-[#71717A]">ms</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={percentileData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" />
                <XAxis dataKey="metric" stroke="#71717A" tick={{ fontSize: 10 }} />
                <YAxis stroke="#71717A" tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E4E4E7', borderRadius: '8px', fontSize: '12px', color: '#18181B' }}
                />
                <Bar dataKey="latencyMs" name="Latencia (ms)" fill="#18181B" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Primitive Operations Breakdown */}
        <div className="bg-white border border-[#E4E4E7] rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-bold text-[#18181B] uppercase font-mono tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-black" />
              <span>Desglose de Operaciones Primitivas</span>
            </h4>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={operationsData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" />
                <XAxis dataKey="name" stroke="#71717A" tick={{ fontSize: 10 }} />
                <YAxis stroke="#71717A" tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E4E4E7', borderRadius: '8px', fontSize: '12px', color: '#18181B' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="Llamadas Recursivas" fill="#18181B" radius={[2, 2, 0, 0]} />
                <Bar dataKey="Comparaciones (<, >, ==)" fill="#52525B" radius={[2, 2, 0, 0]} />
                <Bar dataKey="Intercambios / Mutaciones" fill="#71717A" radius={[2, 2, 0, 0]} />
                <Bar dataKey="Stack Depth Máx." fill="#A1A1AA" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Scalability across N if history available */}
        <div className="bg-white border border-[#E4E4E7] rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-bold text-[#18181B] uppercase font-mono tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-black" />
              <span>Escalabilidad por Tamaño de Entrada N ({scalingData.length} Muestras)</span>
            </h4>
          </div>
          <div className="h-64 w-full">
            {scalingData.length > 1 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={scalingData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" />
                  <XAxis dataKey="N" stroke="#71717A" tick={{ fontSize: 10 }} />
                  <YAxis stroke="#71717A" tick={{ fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E4E4E7', borderRadius: '8px', fontSize: '12px', color: '#18181B' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Line type="monotone" dataKey="Latencia (ms)" stroke="#18181B" strokeWidth={2} dot={{ r: 4, fill: '#18181B' }} />
                  <Line type="monotone" dataKey="Stack Depth" stroke="#71717A" strokeWidth={2} dot={{ r: 4, fill: '#71717A' }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-[#71717A] font-mono text-center">
                Ejecuta el benchmark con diferentes valores de N para visualizar la curva de crecimiento O(N).
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
