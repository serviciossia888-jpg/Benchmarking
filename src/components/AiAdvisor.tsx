import React, { useState, useEffect } from 'react';
import { Sparkles, Cpu, Send, Loader2, Key, ShieldCheck, Settings, Globe, Server, CheckCircle2 } from 'lucide-react';
import { BenchmarkResult } from '../types/benchmark';
import { MOJO_SOURCE_FILES } from '../data/mojoSourceCode';
import { GoogleGenAI } from '@google/genai';

interface AiAdvisorProps {
  latestResult: BenchmarkResult | null;
}

export const AiAdvisor: React.FC<AiAdvisorProps> = ({ latestResult }) => {
  const [question, setQuestion] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [adviceResponse, setAdviceResponse] = useState<string | null>(null);

  // Settings for API Key protection on GitHub Pages
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [apiKey, setApiKey] = useState<string>(() => localStorage.getItem('GEMINI_CLIENT_API_KEY') || '');
  const [proxyUrl, setProxyUrl] = useState<string>(() => localStorage.getItem('GEMINI_PROXY_URL') || '');
  const [keySavedMessage, setKeySavedMessage] = useState<boolean>(false);

  useEffect(() => {
    if (apiKey) {
      localStorage.setItem('GEMINI_CLIENT_API_KEY', apiKey);
    } else {
      localStorage.removeItem('GEMINI_CLIENT_API_KEY');
    }
  }, [apiKey]);

  useEffect(() => {
    if (proxyUrl) {
      localStorage.setItem('GEMINI_PROXY_URL', proxyUrl);
    } else {
      localStorage.removeItem('GEMINI_PROXY_URL');
    }
  }, [proxyUrl]);

  const handleSaveSettings = () => {
    setKeySavedMessage(true);
    setTimeout(() => setKeySavedMessage(false), 3000);
  };

  const handleAskAdvisor = async () => {
    setLoading(true);
    setAdviceResponse(null);

    const selectedCode = MOJO_SOURCE_FILES.find(f => f.filename === 'sicp_algorithms.mojo')?.code || '';
    const userPrompt = question || "Ofrece un diagnóstico cuantitativo del código y recomendaciones de optimización AOT LLVM.";

    // Strategy 1: Custom Proxy URL if set
    if (proxyUrl.trim()) {
      try {
        const res = await fetch(proxyUrl.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            benchmarkResult: latestResult,
            question: userPrompt,
            mojoCode: selectedCode
          })
        });
        if (res.ok) {
          const data = await res.json();
          setAdviceResponse(data.advice || data.candidates?.[0]?.content?.parts?.[0]?.text || "No se obtuvo respuesta del proxy.");
          setLoading(false);
          return;
        }
      } catch (e) {
        console.warn("Proxy URL failed, falling back...", e);
      }
    }

    // Strategy 2: Server-side proxy /api/ai/advisor (Full-Stack mode)
    try {
      const res = await fetch('/api/ai/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          benchmarkResult: latestResult,
          question: userPrompt,
          mojoCode: selectedCode
        })
      });

      if (res.ok) {
        const data = await res.json();
        setAdviceResponse(data.advice || "No se pudo obtener el análisis.");
        setLoading(false);
        return;
      }
    } catch (err) {
      console.warn("Server proxy endpoint /api/ai/advisor not available. Trying direct SDK call...", err);
    }

    // Strategy 3: Client-Side direct SDK call with Referrer Restricted API Key (GitHub Pages mode)
    const effectiveKey = apiKey.trim() || (import.meta.env.VITE_GEMINI_API_KEY as string) || '';
    if (effectiveKey) {
      try {
        const ai = new GoogleGenAI({ apiKey: effectiveKey });
        const systemInstruction = `Eres un Arquitecto de Compiladores AOT LLVM y experto en optimización de rendimiento cuantitativo para el lenguaje Mojo (Modular Inc.).
Analizas algoritmos matemáticos de SICP y CLRS. Tu objetivo es proporcionar un diagnóstico cuantitativo preciso del consumo de memoria de pila (Stack Depth), ciclos de reloj (P50 Execution Time), desbordamiento de enteros, prevención de Dead Code Elimination (DCE) y vectorización SIMD. Responde en español con un tono técnico riguroso.`;

        const promptText = `CÓDIGO FUENTE MOJO RELEVANTE:
\`\`\`mojo
${selectedCode}
\`\`\`

RESULTADO DE BENCHMARK ACTUAL:
${latestResult ? JSON.stringify(latestResult, null, 2) : "No hay resultados ejecutados recientemente en el arnés."}

PREGUNTA DEL USUARIO:
${userPrompt}`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: promptText,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.2,
          }
        });

        if (response.text) {
          setAdviceResponse(response.text);
          setLoading(false);
          return;
        }
      } catch (clientErr: any) {
        console.error("Client SDK call error:", clientErr);
        setAdviceResponse(`Error al invocar Google Gemini API desde el cliente: ${clientErr?.message || 'Error desconocido'}.\n\nasegúrate de que tu API Key esté correctamente restringida por HTTP Referrer para 'https://serviciossia888-jpg.github.io/*' en la Google Cloud Console.`);
        setLoading(false);
        return;
      }
    }

    // Fallback recommendation
    setAdviceResponse("Diagnóstico estándar del motor de optimización Mojo AOT:\n\n1. **Gestión de Memoria y Transferencia de Propiedad:**\n- Utiliza `inout` en estructuras como `MetricsTracker` para evitar copias profundas en la pila.\n- Usa semántica de préstamos (`borrowed`) para lectura sin sobrecarga de conteo de referencias.\n\n2. **Prevención de Dead Code Elimination (DCE):**\n- Asegúrate de que el resultado de los bucles se acumule en un registro de salida volatile o se retorne explícitamente.\n\n3. **Optimización de Pila (Stack Depth):**\n- Reemplaza llamadas recursivas lineales por bucles `while` con acumuladores en registros para permitir Tail Call Optimization (TCO) a nivel de LLVM IR.\n\n*(Sugerencia: Para consultas dinámicas con IA en GitHub Pages, abre la sección 'Configurar API Key / Proxy' más abajo y proporciona tu API Key restringida por HTTP Referrer).*");
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Intro Banner */}
      <div className="bg-[#F4F4F5] border border-[#E4E4E7] rounded-xl p-6 shadow-sm">
        <div className="flex items-start justify-between">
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

          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-1.5 text-xs font-bold font-mono uppercase bg-white border border-[#E4E4E7] hover:bg-[#F4F4F5] text-[#18181B] px-3 py-2 rounded-lg transition shrink-0 ml-2"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Seguridad / API Key</span>
          </button>
        </div>
      </div>

      {/* Security & API Key Protection Settings Section */}
      {showSettings && (
        <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-xl p-6 shadow-sm space-y-4 font-sans text-xs text-[#18181B]">
          <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
            <h3 className="font-bold font-mono text-xs uppercase tracking-wider flex items-center gap-2 text-black">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Protección y Restricción de la API Key (Google AI Studio / GCP)</span>
            </h3>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
              HTTP Referrer Protected
            </span>
          </div>

          <div className="space-y-3 leading-relaxed text-[#27272A]">
            <p>
              Para desplegar esta aplicación de forma segura en <strong>GitHub Pages</strong> (<code className="bg-white px-1.5 py-0.5 rounded border border-[#E4E4E7]">https://serviciossia888-jpg.github.io/</code>) o servidores estáticos:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
              <div className="bg-white p-3.5 rounded-lg border border-[#E4E4E7] space-y-1.5">
                <span className="font-bold text-black flex items-center gap-1.5 text-[11px] font-mono uppercase">
                  <Globe className="w-3.5 h-3.5 text-blue-600" /> Opción 1: Restricción por HTTP Referrer
                </span>
                <p className="text-[11px] text-[#52525B]">
                  En <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noreferrer" className="underline font-bold text-black">Google Cloud Console</a> o Google AI Studio, edita tu API Key, selecciona <strong>Restricciones de aplicación &gt; Sitios web (HTTP Referrers)</strong> y añade:
                </p>
                <code className="block bg-[#F4F4F5] p-1.5 rounded text-[10px] font-mono font-bold text-black border border-[#E4E4E7]">
                  https://serviciossia888-jpg.github.io/*
                </code>
              </div>

              <div className="bg-white p-3.5 rounded-lg border border-[#E4E4E7] space-y-1.5">
                <span className="font-bold text-black flex items-center gap-1.5 text-[11px] font-mono uppercase">
                  <Server className="w-3.5 h-3.5 text-purple-600" /> Opción 2: Proxy Serverless
                </span>
                <p className="text-[11px] text-[#52525B]">
                  Despliega el servidor Express o una Cloud Function / Vercel Serverless Function con la variable <code className="bg-[#F4F4F5] px-1 py-0.5 rounded">GEMINI_API_KEY</code> oculta en el backend.
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E4E4E7] space-y-3 font-mono">
              <div>
                <label className="block text-[10px] font-bold uppercase text-[#71717A] mb-1">
                  API Key con Restricción HTTP Referrer (Guardada localmente en tu navegador):
                </label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    placeholder="AIzaSy..."
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full bg-white border border-[#E4E4E7] text-[#18181B] text-xs rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-black font-mono"
                  />
                  <button
                    onClick={handleSaveSettings}
                    className="bg-black text-white hover:bg-[#27272A] px-4 py-2 rounded-lg text-xs font-bold uppercase transition shrink-0"
                  >
                    Guardar
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-[#71717A] mb-1">
                  O URL Personalizada de Proxy Serverless / Endpoint Backend (Opcional):
                </label>
                <input
                  type="text"
                  placeholder="https://mi-servidor-proxy.vercel.app/api/ai/advisor"
                  value={proxyUrl}
                  onChange={(e) => setProxyUrl(e.target.value)}
                  className="w-full bg-white border border-[#E4E4E7] text-[#18181B] text-xs rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-black font-mono"
                />
              </div>

              {keySavedMessage && (
                <div className="flex items-center gap-1.5 text-emerald-800 text-[11px] font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Configuración guardada exitosamente en el almacenamiento local.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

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

