import React, { useState } from 'react';
import { Sparkles, Cpu, Send, Loader2, Zap, CheckCircle2, AlertTriangle } from 'lucide-react';
import { BenchmarkResult } from '../types/benchmark';
import { MOJO_SOURCE_FILES } from '../data/mojoSourceCode';

interface AiAdvisorProps {
  latestResult: BenchmarkResult | null;
}

export const AiAdvisor: React.FC<AiAdvisorProps> = ({ latestResult }) => {
  const [question, setQuestion] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [adviceResponse, setAdviceResponse] = useState<string | null>(null);

  const handleAskAdvisor = async () => {
    setLoading(true);
    setAdviceResponse(null);

    try {
      const selectedCode = MOJO_SOURCE_FILES.find(f => f.filename === 'sicp_algorithms.mojo')?.code || '';

      const res = await fetch('/api/ai/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          benchmarkResult: latestResult,
          question: question || "Ofrece un diagnóstico cuantitativo del código y recomendaciones de optimización AOT LLVM.",
          mojoCode: selectedCode
        })
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      setAdviceResponse(data.advice || "No se pudo obtener el análisis.");
    } catch (err) {
      console.error("AI Advisor error:", err);
      setAdviceResponse("Error de conexión al servicio de IA. Recomendación estándar:\n- Utiliza `inout` para estructuras como `MetricsTracker` para evitar copias.\n- En funciones recursivas profundas, reestructura a bucles `while` con acumuladores en registros para habilitar Tail Call Optimization.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro Banner */}
      <div className="bg-[#F4F4F5] border border-[#E4E4E7] rounded-xl p-6 shadow-sm">
        <div className="flex items-start space-x-4">
          <div className="bg-black p-3 rounded-lg text-white shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#18181B] flex items-center gap-2">
              <span>Asistente de Optimización LLVM AOT</span>
            </h2>
            <p className="text-xs text-[#71717A] mt-1 leading-relaxed">
              Consulta con el motor de IA sobre diagnósticos de consumo de pila, prevención de dead code elimination (DCE), vectorización SIMD y transferencia de propiedad (`owned`, `borrowed`, `inout`).
            </p>
          </div>
        </div>
      </div>

      {/* Query Input Box */}
      <div className="bg-white border border-[#E4E4E7] rounded-xl p-6 shadow-sm space-y-4">
        <label className="block text-xs font-bold uppercase font-mono text-[#71717A]">
          Consulta para el Arquitecto de Rendimiento
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Ej: ¿Cómo optimizar el consumo de stack depth en el algoritmo de Fibonacci recursivo usando SIMD?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full bg-white border border-[#E4E4E7] text-[#18181B] text-xs rounded-lg px-4 py-3 outline-none focus:ring-1 focus:ring-black font-medium"
          />
          <button
            onClick={handleAskAdvisor}
            disabled={loading}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition shrink-0 ${
              loading
                ? 'bg-[#F4F4F5] text-[#A1A1AA] cursor-not-allowed border border-[#E4E4E7]'
                : 'bg-black hover:bg-[#27272A] text-white shadow-sm active:scale-98'
            }`}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : <Send className="w-4 h-4" />}
            <span>Analizar</span>
          </button>
        </div>
      </div>

      {/* Advice Output View */}
      {adviceResponse && (
        <div className="bg-white border border-[#E4E4E7] rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="text-xs font-bold uppercase font-mono text-[#18181B] flex items-center gap-2">
            <Cpu className="w-4 h-4 text-black" />
            <span>Diagnóstico de Optimización Cuantitativa</span>
          </h3>

          <div className="bg-[#F4F4F5] border border-[#E4E4E7] p-5 rounded-lg text-xs text-[#18181B] font-mono whitespace-pre-line leading-relaxed">
            {adviceResponse}
          </div>
        </div>
      )}
    </div>
  );
};
