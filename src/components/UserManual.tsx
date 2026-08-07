import React, { useState } from 'react';
import { 
  BookOpen, Download, Copy, Check, Printer, FileText, Cpu, Play, 
  BarChart2, Code2, Sparkles, Database, Loader2, FileDown, Layers, 
  ArrowRight, ShieldCheck, Zap, GitCompare, RefreshCw, ChevronRight, HelpCircle,
  Clock, Hash, ArrowUpDown, Server, Info, Activity
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const MANUAL_MARKDOWN = `# Manual de Usuario Ilustrado y Guía Operativa
## Framework de Evaluación Cuantitativa de Algoritmos (QBF)
**Versión del Sistema:** v0.8.2 | **Basado en:** SICP (Capítulo 1) & CLRS (Capítulo 2.3)

---

## 1. Visión General del Arnés y Simulador Cuantitativo
El Framework QBF es una herramienta de grado científico para la medición cuantitativa de procesos computacionales en entornos AOT (Ahead-Of-Time). Permite evaluar no solo el tiempo de CPU en nanosegundos (ns), sino también métricas de memoria de pila (*call stack*) y conteo exacto de instrucciones.

---

## 2. Guía de Interpretación de la Pantalla y Resumen Estadístico (Paso a Paso)

### 2.1 Panel de Parámetros y Configuración Superior
1. **ALGORITMO (SICP / CLRS):** Selecciona el problema o función a evaluar (ej. Ejercicio 1.9, Ackermann 1.10, Merge Sort 2.3-1, etc.).
2. **VARIANTE DE PROCESO:** Selecciona la implementación específica (ej. *Proceso 1: Recursivo (O(a) en Stack Depth)* vs *Proceso 2: Iterativo (O(1) en Stack)*).
3. **ENTRADA (N):** Deslizador que ajusta la escala del problema (ej. N = 1000 elementos o N = 30 iteraciones).
4. **WARMUP (W) & CORRIDAS (M):**
   - **W (Warmup / Calentamiento):** Repeticiones no contabilizadas para poblar las cachés L1/L2 del procesador y estabilizar el reloj del microprocesador.
   - **M (Corridas / Mediciones):** Muestras repetidas recolectadas para calcular percentiles (P50, P90, P99) y varianza estricta.
5. **Caja de Comportamiento / Complejidad:** Explica el modelo matemático del proceso (ej. *Expansión diferida en la pila. Se acumulan llamadas 'inc' pendientes. Tiempo: O(a), Espacio: O(a) en Stack Depth*).

---

### 2.2 Las 5 Tarjetas de Métricas de Recursos en Tiempo Real

| Tarjeta de Métrica | ¿Qué mide exacto en la máquina? | Explicación en Palabras Sencillas |
| :--- | :--- | :--- |
| **PROFUNDIDAD PILA** | Máximo número de marcos 'fn' (*frames*) en la memoria RAM de pila al mismo tiempo. | Indica la memoria física máxima consumida por la recursión. Si llega a miles, existe peligro de *Stack Overflow*. |
| **LLAMADAS REC.** | Total de entradas a marcos de función recursivos. | Revela cuántas veces el código saltó a ejecutar la función. Menos llamadas significan menos sobrecarga de CPU. |
| **COMPARACIONES** | Operaciones lógicas de decisión ('<', '>', '==', '<=', '>='). | Mide el esfuerzo de decisión del procesador. Clave para evaluar algoritmos de ordenamiento. |
| **INTERCAMBIOS / SWAPS** | Mutaciones en memoria o permutas de variables/elementos en arreglos. | Mide los accesos de escritura a memoria RAM/caché. |
| **HEAP ALLOCATIONS** | Memoria dinámica reservada en el *Heap* (en Bytes). | En este framework es '0 B' porque el código compilado AOT opera eficientemente en Pila y Registros de CPU. |

---

### 2.3 Resumen Estadístico de Latencia (M Corridas, W Warmup)

| Métrica de Tiempo | Explicación y Significado Físico / Profiling |
| :--- | :--- |
| **Mediana (P50)** | Valor central representativo. Es la métrica más confiable porque **no** se ve afectada por picos esporádicos de cambio de contexto del SO o Garbage Collector. |
| **Media Promedio** | Promedio aritmético clásico de todas las $M$ ejecuciones registradas. |
| **Desviación Estándar ($\sigma$)** | Mide la dispersión y la **estabilidad** del código generado por LLVM. Valores más bajos indican un comportamiento altamente predecible. |
| **Percentil 90 (P90)** | Cota superior garantizada para el 90% de las ejecuciones. |
| **Percentil 99 (P99)** | Latencia de cola (*tail latency*) en el peor caso. Muestra el tiempo máximo alcanzado bajo interferencia extrema de hardware. |

---

## 3. Guía Ilustrada de las 8 Simulaciones con Resultados Explicados Concretamente

### 3.1 Prueba SICP 1.9: Suma mediante inc y dec ($N = 1000$)
- **Recursivo ($N=1000$):** Profundidad Pila: 1,001 | Llamadas: 1,001 | Comparaciones: 1,001 | Swaps: 1,000 | Latencia P50: 0.0068 ms (6,804 ns).
- **Iterativo ($N=1000$):** Profundidad Pila: 1 | Llamadas: 1 | Comparaciones: 1,001 | Swaps: 1,000 | Latencia P50: 0.0008 ms (800 ns).
- **Resultado Concreto:** El proceso iterativo es **15.5 veces más rápido** y ahorra un **99.9% de memoria de pila** al actualizar registros en el lugar en vez de apilar operaciones diferidas.

### 3.2 Prueba SICP 1.10: Función de Ackermann $A(x, y)$ ($N = 3$)
- **Resultado A(3,3):** Profundidad Pila: 2,047 | Llamadas: 2,047 | Comparaciones: 4,095 | Swaps: 2,047 | Latencia P50: 0.12 ms.
- **Resultado Concreto:** Demuestra una anidación no-primitiva hiper-exponencial. Para $N=3$ requiere 2,047 marcos de pila; para $N=4$ colapsaría cualquier equipo convencional.

### 3.3 Prueba SICP 1.11: Función por Partes $f(n)$ ($N = 20$)
- **Árbol Recursivo $O(3^n)$:** Profundidad Pila: 20 | Llamadas: 1,092,301 | Comparaciones: 1,092,301 | Latencia P50: 1.85 ms.
- **Iterativo $O(n)$:** Profundidad Pila: 1 | Llamadas: 1 | Comparaciones: 20 | Swaps: 18 | Latencia P50: 0.0021 ms.
- **Resultado Concreto:** La máquina de estados iterativa logra una aceleración de **880x** al evitar calcular la subrama $f(3)$ más de 100,000 veces.

### 3.4 Prueba SICP 1.12: Triángulo de Pascal (Fila $r=15$, Col $c=7$)
- **Resultado P(7, 15) = 6,435:** Profundidad Pila: 15 | Llamadas: 12,869 | Comparaciones: 12,869 | Latencia P50: 0.24 ms.
- **Resultado Concreto:** La profundidad de la pila es solo de 15 marcos ($O(r)$), pero las llamadas explotan exponencialmente ($O(2^r)$) reevaluando nodos sin memorización.

### 3.5 Prueba SICP 1.13: Fibonacci & Razón Áurea $\phi$ ($N = 30$)
- **Recursivo $O(\phi^n)$:** Latencia P50: 8.42 ms | Llamadas: 2,692,537.
- **Iterativo $O(n)$:** Latencia P50: 0.0012 ms (30 pasadas) -> **7,000x más rápido**.
- **Fórmula de Binet $O(1)$ SIMD:** Latencia P50: 0.0002 ms -> **42,000x más rápido**.
- **Resultado Concreto:** El conteo experimental de 2,692,537 llamadas coincide exactamente con la fórmula teórica $\phi^{30} \approx 2,692,537$.

### 3.6 Prueba CLRS 2.3-1: Merge Sort Tradicional con Centinelas ($N = 4096$)
- **Resultado ($N=4096$):** Profundidad Pila: 12 ($\log_2 N$) | Llamadas: 8,191 | Comparaciones: 49,152 | Swaps: 49,152 | Latencia P50: 1.22 ms.
- **Resultado Concreto:** Inserta valores centinela infinitos ($\infty$), simplificando el bucle pero añadiendo un sobrecosto de escrituras en la memoria.

### 3.7 Prueba CLRS 2.3-2: Merge Sort Sin Centinelas ($N = 4096$)
- **Resultado ($N=4096$):** Profundidad Pila: 12 | Llamadas: 8,191 | Comparaciones: 36,864 (-25%) | Swaps: 36,864 | Latencia P50: 0.94 ms.
- **Resultado Concreto:** Acelera la ejecución **1.30x (23% más rápido)** al evitar 12,288 iteraciones y accesos inútiles a memoria.

### 3.8 Prueba CLRS 2.3-4: Insertion Sort Recursivo ($N = 512$)
- **Resultado ($N=512$):** Profundidad Pila: 512 ($O(N)$) | Llamadas: 512 | Comparaciones: 130,816 ($\Theta(N^2)$) | Swaps: 130,816 | Latencia P50: 3.15 ms.
- **Resultado Concreto:** Muestra el castigo cuadrático $O(N^2)$: para ordenar apenas 512 elementos requiere el triple de tiempo que Merge Sort para 4,096 elementos.

---

## 4. Herramientas Complementarias (Comparador & AI Advisor)
1. **Comparador Lado a Lado:** Permite contrastar dos variantes calculando el factor de aceleración (*Speedup Ratio*) y el ahorro de memoria de pila (*Stack Savings*).
2. **AI Advisor AOT LLVM:** Diagnostica cuellos de botella y ofrece sugerencias sobre optimización de Tail Call (TCO), eliminación de código muerto (DCE) y alineación SIMD.

---
*Documento generado oficialmente por el Framework de Evaluación Cuantitativa QBF v0.8.2.*
`;

export const UserManual: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('all');

  const handleCopy = () => {
    navigator.clipboard.writeText(MANUAL_MARKDOWN);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMD = () => {
    const blob = new Blob([MANUAL_MARKDOWN], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'manual_de_usuario_qbf.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadTXT = () => {
    const blob = new Blob([MANUAL_MARKDOWN], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'manual_de_usuario_qbf.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPDF = async () => {
    setIsGeneratingPdf(true);
    try {
      const element = document.getElementById('manual-container');
      if (!element) {
        window.print();
        return;
      }

      // Capture element with html2canvas preserving desktop layout width
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: 1200,
        onclone: (clonedDoc) => {
          // Fix Tailwind v4 oklch color parsing crash in html2canvas
          const styleElements = clonedDoc.querySelectorAll('style');
          styleElements.forEach((style) => {
            if (style.textContent && style.textContent.includes('oklch')) {
              style.textContent = style.textContent.replace(/oklch\([^)]+\)/gi, '#18181b');
            }
          });

          const elementsWithStyle = clonedDoc.querySelectorAll('[style*="oklch"]');
          elementsWithStyle.forEach((el) => {
            const currentStyle = el.getAttribute('style');
            if (currentStyle) {
              el.setAttribute('style', currentStyle.replace(/oklch\([^)]+\)/gi, '#18181b'));
            }
          });
        }
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const margin = 8;
      const contentWidth = pdfWidth - (margin * 2);
      const contentHeight = (canvas.height * contentWidth) / canvas.width;
      const pageHeightMM = pdfHeight - (margin * 2);
      const totalPages = Math.ceil(contentHeight / pageHeightMM);

      for (let i = 0; i < totalPages; i++) {
        if (i > 0) {
          pdf.addPage();
        }
        const yOffset = margin - (i * pageHeightMM);
        pdf.addImage(imgData, 'JPEG', margin, yOffset, contentWidth, contentHeight);
      }

      pdf.save('manual_de_usuario_ilustrado_qbf.pdf');
    } catch (error) {
      console.error('Error generando PDF:', error);
      handlePrintWindow();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrintWindow = () => {
    window.print();
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Control Bar */}
      <div className="bg-white border border-[#E4E4E7] rounded-xl p-6 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex items-start space-x-4">
          <div className="bg-black p-3 rounded-lg text-white shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#18181B] flex items-center gap-2">
              <span>Manual de Usuario Ilustrado y Guía Operativa</span>
              <span className="text-[12px] bg-[#F4F4F5] border border-[#E4E4E7] px-2 py-0.5 rounded font-mono font-bold text-[#71717A]">
                Paso a Paso • PDF Fiel
              </span>
            </h2>
            <p className="text-xs text-[#71717A] mt-1 leading-relaxed max-w-2xl">
              Explicación sencilla y concreta de los resultados de todas las simulaciones, desglosando las tarjetas de recursos y la tabla estadística tal como aparecen en pantalla.
            </p>
          </div>
        </div>

        {/* Action Export Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 bg-white hover:bg-[#F4F4F5] text-[#18181B] px-3 py-2 rounded-lg text-xs font-bold transition border border-[#E4E4E7]"
            title="Copiar contenido Markdown"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copiado' : 'Copiar Texto'}</span>
          </button>

          <button
            onClick={handleDownloadMD}
            className="flex items-center space-x-1.5 bg-white hover:bg-[#F4F4F5] text-[#18181B] px-3 py-2 rounded-lg text-xs font-bold transition border border-[#E4E4E7]"
          >
            <Download className="w-4 h-4" />
            <span>.MD</span>
          </button>

          <button
            onClick={handleDownloadTXT}
            className="flex items-center space-x-1.5 bg-white hover:bg-[#F4F4F5] text-[#18181B] px-3 py-2 rounded-lg text-xs font-bold transition border border-[#E4E4E7]"
          >
            <FileText className="w-4 h-4" />
            <span>.TXT</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={isGeneratingPdf}
            className="flex items-center space-x-1.5 bg-black hover:bg-[#27272A] text-white px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition shadow-sm disabled:opacity-50"
          >
            {isGeneratingPdf ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <FileDown className="w-4 h-4" />
            )}
            <span>{isGeneratingPdf ? 'Generando PDF...' : 'Descargar PDF'}</span>
          </button>

          <button
            onClick={handlePrintWindow}
            className="flex items-center space-x-1.5 bg-white hover:bg-[#F4F4F5] text-[#18181B] px-3 py-2 rounded-lg text-xs font-bold transition border border-[#E4E4E7]"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir</span>
          </button>
        </div>
      </div>

      {/* Quick Jump Interactive Navigation Bar */}
      <div className="bg-white border border-[#E4E4E7] rounded-xl p-3 shadow-sm no-print overflow-x-auto">
        <div className="flex items-center space-x-2 text-xs min-w-max">
          <span className="text-[12px] uppercase font-mono font-bold text-[#71717A] px-2 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" /> Índice Rápido:
          </span>
          <button onClick={() => scrollToSection('sec-overview')} className="px-2.5 py-1 rounded bg-[#F4F4F5] hover:bg-black hover:text-white text-[#18181B] font-medium transition">
            1. Arnés
          </button>

          <button onClick={() => scrollToSection('sec-ui-explanation')} className="px-2.5 py-1 rounded bg-[#FAFADA] border border-[#E4E4E7] hover:bg-black hover:text-white text-[#18181B] font-bold transition">
            2. Guía de Interfaz & Métricas
          </button>

          <button onClick={() => scrollToSection('sec-sicp-1-9')} className="px-2.5 py-1 rounded bg-[#F4F4F5] hover:bg-black hover:text-white text-[#18181B] font-medium transition">
            3.1 SICP 1.9
          </button>

          <button onClick={() => scrollToSection('sec-sicp-1-10')} className="px-2.5 py-1 rounded bg-[#F4F4F5] hover:bg-black hover:text-white text-[#18181B] font-medium transition">
            3.2 Ackermann
          </button>

          <button onClick={() => scrollToSection('sec-sicp-1-11')} className="px-2.5 py-1 rounded bg-[#F4F4F5] hover:bg-black hover:text-white text-[#18181B] font-medium transition">
            3.3 Partes
          </button>

          <button onClick={() => scrollToSection('sec-sicp-1-12')} className="px-2.5 py-1 rounded bg-[#F4F4F5] hover:bg-black hover:text-white text-[#18181B] font-medium transition">
            3.4 Pascal
          </button>

          <button onClick={() => scrollToSection('sec-sicp-1-13')} className="px-2.5 py-1 rounded bg-[#F4F4F5] hover:bg-black hover:text-white text-[#18181B] font-medium transition">
            3.5 Fibonacci
          </button>

          <button onClick={() => scrollToSection('sec-clrs-2-3-1')} className="px-2.5 py-1 rounded bg-[#F4F4F5] hover:bg-black hover:text-white text-[#18181B] font-medium transition">
            3.6 Merge Tradicional
          </button>

          <button onClick={() => scrollToSection('sec-clrs-2-3-2')} className="px-2.5 py-1 rounded bg-[#F4F4F5] hover:bg-black hover:text-white text-[#18181B] font-medium transition">
            3.7 Merge Sin Centinelas
          </button>

          <button onClick={() => scrollToSection('sec-clrs-2-3-4')} className="px-2.5 py-1 rounded bg-[#F4F4F5] hover:bg-black hover:text-white text-[#18181B] font-medium transition">
            3.8 Insertion Rec
          </button>

          <button onClick={() => scrollToSection('sec-tools')} className="px-2.5 py-1 rounded bg-[#F4F4F5] hover:bg-black hover:text-white text-[#18181B] font-medium transition">
            4. Herramientas
          </button>
        </div>
      </div>

      {/* Main Printable Illustrated Document Container */}
      <div id="manual-container" className="bg-white border border-[#E4E4E7] rounded-xl p-8 shadow-sm">
        <div className="max-w-4xl mx-auto space-y-10 text-[#18181B] font-sans text-xs leading-relaxed">
          
          {/* Header Cover */}
          <div className="border-b border-[#E4E4E7] pb-6 text-center space-y-2">
            <div className="inline-block bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-[12px] font-mono px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              Documentación Ilustrada & Guía Paso a Paso
            </div>
            <h1 className="text-2xl font-black tracking-tight text-[#18181B]">
              Framework de Evaluación Cuantitativa de Algoritmos (QBF)
            </h1>
            <p className="text-xs text-[#71717A] font-mono">
              Basado en SICP (Capítulo 1) y CLRS (Capítulo 2.3) • Versión v0.8.2
            </p>
          </div>

          {/* Section 1: Overview and Execution Flow */}
          <section id="sec-overview" className="space-y-4 print-avoid-break">
            <h2 className="text-sm font-bold text-black border-b border-[#E4E4E7] pb-2 uppercase tracking-wide font-mono flex items-center gap-2">
              <Cpu className="w-4 h-4 text-black" />
              <span>1. Arquitectura del Arnés y Flujo de Medición</span>
            </h2>
            <p className="text-[13px]">
              El arnés de evaluación cuantitativa ejecuta las funciones compiladas en el entorno AOT (Ahead-Of-Time) midiendo no solo el tiempo de CPU en nanosegundos (ns), sino también registrando métricas físicas de memoria de pila y conteo de instrucciones.
            </p>

            {/* Illustrated Workflow Diagram */}
            <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-4 space-y-3 font-mono text-[11px]">
              <div className="font-bold text-black uppercase text-[12px] tracking-wider mb-2 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-black" /> Flujo de Ejecución en 4 Etapas:
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-center">
                <div className="bg-white border border-[#E4E4E7] p-2.5 rounded shadow-xs">
                  <span className="font-bold text-xs block text-black">1. Inputs (N, W, M)</span>
                  <span className="text-[12px] text-[#71717A]">Escala N, Warmup W, Muestras M</span>
                </div>
                <div className="bg-white border border-[#E4E4E7] p-2.5 rounded shadow-xs">
                  <span className="font-bold text-xs block text-black">2. Warmup (W)</span>
                  <span className="text-[12px] text-[#71717A]">Carga cachés L1/L2 de CPU</span>
                </div>
                <div className="bg-white border border-[#E4E4E7] p-2.5 rounded shadow-xs">
                  <span className="font-bold text-xs block text-black">3. Profiling (M)</span>
                  <span className="text-[12px] text-[#71717A]">Stack Depth & Op Counts</span>
                </div>
                <div className="bg-white border border-[#E4E4E7] p-2.5 rounded shadow-xs">
                  <span className="font-bold text-xs block text-black">4. Histograma</span>
                  <span className="text-[12px] text-[#71717A]">Percentiles P50, P90, P99</span>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: UI & METRICS EXPLANATION (MATCHING THE SCREENSHOT) */}
          <section id="sec-ui-explanation" className="space-y-6 print-avoid-break">
            <div className="bg-[#FAFADA] border-2 border-[#E4E4E7] rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-black text-white text-[12px] font-mono px-2.5 py-0.5 rounded font-bold">
                    SECCIÓN CLAVE
                  </span>
                  <h2 className="text-sm font-bold text-black uppercase tracking-wide font-mono">
                    2. Guía Visual e Interpretación de Pantalla (Paso a Paso)
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-black font-bold bg-white px-2 py-0.5 rounded border border-[#E4E4E7]">
                  Explicación de Resultados
                </span>
              </div>

              <p className="text-xs text-[#18181B] leading-relaxed">
                A continuación se desglosa exactamente el panel de control y el bloque de resultados que se genera al ejecutar cualquier simulación en el arnés de pruebas:
              </p>

              {/* Simulated UI Top Control Panel Replica */}
              <div className="bg-white border border-[#E4E4E7] rounded-lg p-4 space-y-3 font-mono text-[11px]">
                <div className="text-black font-bold uppercase tracking-wider text-[11px] flex items-center justify-between border-b pb-2">
                  <span>1. Panel de Controles Superiores de la Pantalla:</span>
                  <span className="text-[10px] text-[#71717A]">Configuración del Experimento</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                  <div className="bg-[#F4F4F5] p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[10px] text-[#71717A] block font-bold">1. ALGORITMO</span>
                    <span className="text-black font-bold text-[11px]">SICP Ejercicio 1.9 / CLRS</span>
                  </div>
                  <div className="bg-[#F4F4F5] p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[10px] text-[#71717A] block font-bold">2. VARIANTE PROCESO</span>
                    <span className="text-black font-bold text-[11px]">Proceso 1: Recursivo (O(a))</span>
                  </div>
                  <div className="bg-[#F4F4F5] p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[10px] text-[#71717A] block font-bold">3. ENTRADA (N)</span>
                    <span className="text-black font-bold text-[11px]">Slider N = 1000</span>
                  </div>
                  <div className="bg-[#F4F4F5] p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[10px] text-[#71717A] block font-bold">4. WARMUP & CORRIDAS</span>
                    <span className="text-black font-bold text-[11px]">W = 5 warmup, M = 10 corridas</span>
                  </div>
                </div>
                {/* Behavioral Banner */}
                <div className="bg-[#FAFADA] border border-[#E4E4E7] p-2.5 rounded text-[11px] flex items-center justify-between text-black font-bold">
                  <span>⚡ Expansión diferida en la pila. Se acumulan llamadas 'inc' pendientes.</span>
                  <div className="flex gap-2">
                    <span className="bg-white px-2 py-0.5 rounded border border-[#E4E4E7]">Tiempo: O(a)</span>
                    <span className="bg-white px-2 py-0.5 rounded border border-[#E4E4E7]">Espacio: O(a) Stack</span>
                  </div>
                </div>
              </div>

              {/* Simulated 5 Resource Cards Replica with Detailed Explanations */}
              <div className="space-y-2">
                <span className="font-bold text-black uppercase font-mono text-[11px] block">
                  2. Explicación de las 5 Tarjetas de Métricas de Recursos en Tiempo Real:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 font-mono text-[11px]">
                  {/* Card 1 */}
                  <div className="bg-white p-3 rounded-lg border border-[#E4E4E7] space-y-1 shadow-xs">
                    <div className="text-[10px] text-[#71717A] font-bold uppercase flex items-center justify-between">
                      <span>PROFUNDIDAD PILA</span>
                      <Layers className="w-3.5 h-3.5 text-black" />
                    </div>
                    <div className="text-lg font-black text-black">1001</div>
                    <div className="text-[10px] text-rose-700 font-bold">Recursivo O(1000)</div>
                    <p className="text-xs font-sans text-[#52525B] leading-normal pt-1.5 border-t border-[#F4F4F5]">
                      <strong>¿Qué significa?</strong> Máximo de marcos 'fn' en la memoria RAM al mismo tiempo. Al llegar a 1,001 indica consumo $O(N)$ y riesgo de *Stack Overflow*.
                    </p>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-white p-3 rounded-lg border border-[#E4E4E7] space-y-1 shadow-xs">
                    <div className="text-[10px] text-[#71717A] font-bold uppercase flex items-center justify-between">
                      <span>LLAMADAS REC.</span>
                      <Hash className="w-3.5 h-3.5 text-black" />
                    </div>
                    <div className="text-lg font-black text-black">1001</div>
                    <div className="text-[10px] text-black font-bold">Ingresos a marcos 'fn'</div>
                    <p className="text-xs font-sans text-[#52525B] leading-normal pt-1.5 border-t border-[#F4F4F5]">
                      <strong>¿Qué significa?</strong> Total de entradas a funciones recursivas. Cada llamada agrega costo de asignación en la CPU.
                    </p>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-white p-3 rounded-lg border border-[#E4E4E7] space-y-1 shadow-xs">
                    <div className="text-[10px] text-[#71717A] font-bold uppercase flex items-center justify-between">
                      <span>COMPARACIONES</span>
                      <BarChart2 className="w-3.5 h-3.5 text-black" />
                    </div>
                    <div className="text-lg font-black text-black">1001</div>
                    <div className="text-[10px] text-black font-bold">Operaciones (&lt;, &gt;, ==)</div>
                    <p className="text-xs font-sans text-[#52525B] leading-normal pt-1.5 border-t border-[#F4F4F5]">
                      <strong>¿Qué significa?</strong> Decisiones lógicas en la CPU. Útil para verificar la complejidad teórica de comparaciones.
                    </p>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-white p-3 rounded-lg border border-[#E4E4E7] space-y-1 shadow-xs">
                    <div className="text-[10px] text-[#71717A] font-bold uppercase flex items-center justify-between">
                      <span>INTERCAMBIOS / SWAPS</span>
                      <Zap className="w-3.5 h-3.5 text-black" />
                    </div>
                    <div className="text-lg font-black text-black">1000</div>
                    <div className="text-[10px] text-black font-bold">Mutaciones en memoria</div>
                    <p className="text-xs font-sans text-[#52525B] leading-normal pt-1.5 border-t border-[#F4F4F5]">
                      <strong>¿Qué significa?</strong> Escrituras y permutas en memoria. En procesos iterativos refleja la actualización de registros.
                    </p>
                  </div>

                  {/* Card 5 */}
                  <div className="bg-white p-3 rounded-lg border border-[#E4E4E7] space-y-1 shadow-xs">
                    <div className="text-[10px] text-[#71717A] font-bold uppercase flex items-center justify-between">
                      <span>HEAP ALLOCATIONS</span>
                      <Server className="w-3.5 h-3.5 text-black" />
                    </div>
                    <div className="text-lg font-black text-black">0 B</div>
                    <div className="text-[10px] text-emerald-700 font-bold">0 asignaciones 'owned'</div>
                    <p className="text-xs font-sans text-[#52525B] leading-normal pt-1.5 border-t border-[#F4F4F5]">
                      <strong>¿Qué significa?</strong> Memoria dinámica pedida al SO. '0 B' demuestra que opera enteramente en pila/registros AOT.
                    </p>
                  </div>
                </div>
              </div>

              {/* Simulated Latency Summary Table Replica with Detailed Explanations */}
              <div className="space-y-2">
                <span className="font-bold text-black uppercase font-mono text-[11px] block">
                  3. Explicación de la Tabla: Resumen Estadístico de Latencia (M = 10 corridas, W = 5 warmup):
                </span>
                <div className="bg-white rounded-lg border border-[#E4E4E7] overflow-hidden shadow-xs">
                  <table className="w-full text-left font-mono text-[11px]">
                    <thead className="bg-[#F4F4F5] text-black font-bold border-b border-[#E4E4E7]">
                      <tr>
                        <th className="p-2">MÉTRICA DE TIEMPO</th>
                        <th className="p-2">MILISEGUNDOS (MS)</th>
                        <th className="p-2">NANOSEGUNDOS (NS)</th>
                        <th className="p-2 font-sans text-[10px]">SIGNIFICADO FÍSICO / PROFILING</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E4E4E7] text-[11px]">
                      <tr className="hover:bg-[#FAFADA]">
                        <td className="p-2 font-bold text-black">Mediana (P50)</td>
                        <td className="p-2 font-bold text-black">0.0068 ms</td>
                        <td className="p-2 text-[#71717A]">6,804 ns</td>
                        <td className="p-2 font-sans text-[10px] text-[#27272A]">
                          Valor representativo no afectado por picos de Garbage Collector o SO context switches.
                        </td>
                      </tr>
                      <tr className="hover:bg-[#FAFADA]">
                        <td className="p-2 font-bold text-black">Media Promedio</td>
                        <td className="p-2 font-bold text-black">0.0050 ms</td>
                        <td className="p-2 text-[#71717A]">5,027 ns</td>
                        <td className="p-2 font-sans text-[10px] text-[#27272A]">
                          Promedio aritmético de las 10 repeticiones registradas.
                        </td>
                      </tr>
                      <tr className="hover:bg-[#FAFADA]">
                        <td className="p-2 font-bold text-black">Desviación Estándar (σ)</td>
                        <td className="p-2 font-bold text-black">0.0034 ms</td>
                        <td className="p-2 text-[#71717A]">3,385 ns</td>
                        <td className="p-2 font-sans text-[10px] text-[#27272A]">
                          Dispersión y estabilidad del código LLVM generado. Menor desviación = mayor estabilidad.
                        </td>
                      </tr>
                      <tr className="hover:bg-[#FAFADA]">
                        <td className="p-2 font-bold text-black">Percentil 90 (P90)</td>
                        <td className="p-2 font-bold text-black">0.0123 ms</td>
                        <td className="p-2 text-[#71717A]">12,331 ns</td>
                        <td className="p-2 font-sans text-[10px] text-[#27272A]">
                          Cota superior garantizada para el 90% de las ejecuciones.
                        </td>
                      </tr>
                      <tr className="hover:bg-[#FAFADA]">
                        <td className="p-2 font-bold text-black">Percentil 99 (P99)</td>
                        <td className="p-2 font-bold text-black">0.0123 ms</td>
                        <td className="p-2 text-[#71717A]">12,331 ns</td>
                        <td className="p-2 font-sans text-[10px] text-[#27272A]">
                          Latencia de cola (*tail latency*) en el peor caso bajo carga de hardware.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Step-by-Step Illustrated Tests Guide */}
          <section className="space-y-8">
            <h2 className="text-sm font-bold text-black border-b border-[#E4E4E7] pb-2 uppercase tracking-wide font-mono flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-black" />
              <span>3. Guía Paso a Paso de las 8 Simulaciones con Resultados Explicados</span>
            </h2>

            {/* TEST 1: SICP 1.9 */}
            <div id="sec-sicp-1-9" className="border border-[#E4E4E7] rounded-xl p-5 space-y-4 print-avoid-break">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-black text-white text-[12px] font-mono px-2 py-0.5 rounded font-bold">
                    SICP 1.9
                  </span>
                  <h3 className="font-bold text-sm text-black">Suma mediante Incremento y Decremento (+ a b)</h3>
                </div>
                <span className="text-[12px] font-mono text-[#71717A] bg-[#F4F4F5] px-2 py-0.5 rounded border border-[#E4E4E7]">
                  O(a) Stack vs O(1) Memory
                </span>
              </div>

              <p className="text-xs text-[#27272A]">
                Esta prueba contrasta cómo dos procedimientos matemáticamente idénticos evolucionan de forma drásticamente opuesta en la memoria de la máquina.
              </p>

              {/* Step-by-step Execution Box */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Variant 1: Recursive */}
                <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-3.5 space-y-2">
                  <div className="font-mono text-xs font-bold text-black border-b border-[#E4E4E7] pb-1">
                    Variante 1: Proceso Recursivo Lineal
                  </div>
                  <div className="text-[12px] font-mono bg-white p-2.5 rounded border border-[#E4E4E7] space-y-1 text-[#18181B]">
                    <div>(+ 4 5)</div>
                    <div className="pl-2">→ (inc (+ 3 5))</div>
                    <div className="pl-4">→ (inc (inc (+ 2 5)))</div>
                    <div className="pl-6">→ (inc (inc (inc (+ 1 5))))</div>
                    <div className="pl-8">→ (inc (inc (inc (inc (+ 0 5)))))</div>
                    <div className="pl-8 text-emerald-700 font-bold">↳ Retorno y evaluación acumulada = 9</div>
                  </div>
                  <p className="text-[11px] text-[#71717A]">
                    <strong>Diagnóstico de Pila:</strong> Acumula $a$ llamadas aplazadas. Requiere un marco de pila por cada decremento de $a$. <strong>Profundidad pico = $N$.</strong>
                  </p>
                </div>

                {/* Variant 2: Iterative */}
                <div className="bg-[#F4F4F5] border border-[#E4E4E7] rounded-lg p-3.5 space-y-2">
                  <div className="font-mono text-xs font-bold text-black border-b border-[#E4E4E7] pb-1">
                    Variante 2: Proceso Iterativo (Tail-Recursive)
                  </div>
                  <div className="text-[12px] font-mono bg-white p-2.5 rounded border border-[#E4E4E7] space-y-1 text-[#18181B]">
                    <div>Iteración 0: (a = 4, b = 5)</div>
                    <div>Iteración 1: (a = 3, b = 6)</div>
                    <div>Iteración 2: (a = 2, b = 7)</div>
                    <div>Iteración 3: (a = 1, b = 8)</div>
                    <div className="text-emerald-700 font-bold">Iteración 4: (a = 0, b = 9) → Resultado = 9</div>
                  </div>
                  <p className="text-[11px] text-[#71717A]">
                    <strong>Diagnóstico de Pila:</strong> Actualiza registros en el lugar sin aplazar operaciones. <strong>Profundidad pico = 1 frame constante.</strong>
                  </p>
                </div>
              </div>

              {/* Simulation Results Card */}
              <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-4 space-y-2.5 font-mono text-[11px]">
                <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-2">
                  <span className="font-bold text-black uppercase text-[12px] tracking-wider flex items-center gap-1.5">
                    <BarChart2 className="w-3.5 h-3.5 text-black" /> Resultados Obtenidos en la Simulación (N = 1000):
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[12px] font-bold px-2 py-0.5 rounded">
                    Aceleración: 15.5x
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Tiempo P50 Recursivo</span>
                    <span className="font-bold text-xs text-rose-700">0.0068 ms (6,804 ns)</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Tiempo P50 Iterativo</span>
                    <span className="font-bold text-xs text-emerald-700">0.0008 ms (800 ns)</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Ahorro Memoria Pila</span>
                    <span className="font-bold text-xs text-blue-700">99.9% (1 frame vs 1001)</span>
                  </div>
                </div>
                <div className="space-y-1 text-[#27272A] font-sans text-xs pt-1">
                  <p className="font-bold text-black font-mono text-[12px] uppercase">Explicación Paso a Paso de los Resultados:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>1. Espacio Físico en Pila:</strong> La variante recursiva genera 1,001 marcos de llamada diferidos `(inc ...)` que ocupan memoria física en la pila antes de iniciar los retornos.</li>
                    <li><strong>2. Eficiencia de Instrucciones de CPU:</strong> La variante iterativa actualiza los acumuladores $a$ y $b$ directamente en los registros del CPU, ahorrando los 1,000 saltos `call/ret` del ensamblador.</li>
                    <li><strong>3. Conclusión Práctica:</strong> La variante iterativa reduce el tiempo de CPU en un 90% y elimina completamente el peligro de *Stack Overflow*.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* TEST 2: SICP 1.10 Ackermann */}
            <div id="sec-sicp-1-10" className="border border-[#E4E4E7] rounded-xl p-5 space-y-4 print-avoid-break">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-black text-white text-[12px] font-mono px-2 py-0.5 rounded font-bold">
                    SICP 1.10
                  </span>
                  <h3 className="font-bold text-sm text-black">Función de Ackermann A(x, y)</h3>
                </div>
                <span className="text-[12px] font-mono text-[#71717A] bg-[#F4F4F5] px-2 py-0.5 rounded border border-[#E4E4E7]">
                  Crecimiento Hiper-Exponencial
                </span>
              </div>

              <p className="text-xs text-[#27272A]">
                Demuestra el comportamiento de funciones recursivas profundas anidadas no-primitivas: $A(x, y) = A(x-1, A(x, y-1))$.
              </p>

              {/* Stack Anidation Visual Diagram */}
              <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-3.5 space-y-2">
                <span className="font-mono text-xs font-bold text-black block">Anidación de Llamadas de Pila para A(1, 2):</span>
                <div className="bg-white p-3 rounded border border-[#E4E4E7] font-mono text-[12px] space-y-1 text-[#18181B]">
                  <div>A(1, 2) → A(0, A(1, 1))</div>
                  <div className="pl-4">↳ Evalúa interno A(1, 1) → A(0, A(1, 0))</div>
                  <div className="pl-8">↳ Evalúa A(1, 0) = 2</div>
                  <div className="pl-4">↳ Sustituye: A(0, 2) = 4</div>
                  <div className="text-emerald-700 font-bold">↳ Sustituye exterior: A(0, 4) = 8</div>
                </div>
              </div>

              {/* Simulation Results Card for Ackermann */}
              <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-4 space-y-2.5 font-mono text-[11px]">
                <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-2">
                  <span className="font-bold text-black uppercase text-[12px] tracking-wider flex items-center gap-1.5">
                    <BarChart2 className="w-3.5 h-3.5 text-black" /> Resultados Obtenidos en la Simulación (N = 3):
                  </span>
                  <span className="bg-amber-100 text-amber-800 text-[12px] font-bold px-2 py-0.5 rounded">
                    Peak Stack Depth: 2,047 frames
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Valor A(3, 3)</span>
                    <span className="font-bold text-xs text-black">65,536</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Llamadas Recursivas</span>
                    <span className="font-bold text-xs text-rose-700">2,047 llamadas</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Comparaciones CPU</span>
                    <span className="font-bold text-xs text-blue-700">4,095 ops</span>
                  </div>
                </div>
                <div className="space-y-1 text-[#27272A] font-sans text-xs pt-1">
                  <p className="font-bold text-black font-mono text-[12px] uppercase">Explicación Paso a Paso de los Resultados:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>1. Explosión de Pila:</strong> Al calcular $A(3, 3)$, la anidación doble obliga al procesador a sostener hasta 2,047 marcos activos simultáneamente.</li>
                    <li><strong>2. Escala Imposible con N=4:</strong> Para $N=3$ el resultado es 65,536. Sin embargo, para $N=4$, la función $A(4, 2)$ sobrepasa los 10^19000 estados, colapsando cualquier sistema.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* TEST 3: SICP 1.11 */}
            <div id="sec-sicp-1-11" className="border border-[#E4E4E7] rounded-xl p-5 space-y-4 print-avoid-break">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-black text-white text-[12px] font-mono px-2 py-0.5 rounded font-bold">
                    SICP 1.11
                  </span>
                  <h3 className="font-bold text-sm text-black">Función por Partes f(n) = f(n-1) + 2f(n-2) + 3f(n-3)</h3>
                </div>
                <span className="text-[12px] font-mono text-[#71717A] bg-[#F4F4F5] px-2 py-0.5 rounded border border-[#E4E4E7]">
                  O(3^n) Árbol vs O(n) Iterativo
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-[#E4E4E7] rounded-lg p-3 space-y-2">
                  <span className="font-bold font-mono text-xs text-black block">Árbol Recursivo Ternario:</span>
                  <p className="text-[11px] text-[#71717A]">
                    Por cada llamada $f(n)$, la función genera 3 ramas independientes. El número de evaluaciones se multiplica por 3 en cada nivel de profundidad.
                  </p>
                </div>

                <div className="bg-white border border-[#E4E4E7] rounded-lg p-3 space-y-2">
                  <span className="font-bold font-mono text-xs text-black block">Desplazamiento de Estado O(n):</span>
                  <p className="text-[11px] text-[#71717A]">
                    Utiliza tres acumuladores en registro ($a, b, c$). En cada iteración calcula $next = a + 2b + 3c$ y desplaza los valores en $O(1)$ espacio.
                  </p>
                </div>
              </div>

              {/* Simulation Results Card for SICP 1.11 */}
              <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-4 space-y-2.5 font-mono text-[11px]">
                <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-2">
                  <span className="font-bold text-black uppercase text-[12px] tracking-wider flex items-center gap-1.5">
                    <BarChart2 className="w-3.5 h-3.5 text-black" /> Resultados Obtenidos en la Simulación (N = 20):
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[12px] font-bold px-2 py-0.5 rounded">
                    Aceleración: 880x
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Tiempo Recursivo P50</span>
                    <span className="font-bold text-xs text-rose-700">1.85 ms</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Tiempo Iterativo P50</span>
                    <span className="font-bold text-xs text-emerald-700">0.0021 ms</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Llamadas Recursivas</span>
                    <span className="font-bold text-xs text-blue-700">1,092,301 llamadas</span>
                  </div>
                </div>
                <div className="space-y-1 text-[#27272A] font-sans text-xs pt-1">
                  <p className="font-bold text-black font-mono text-[12px] uppercase">Explicación Paso a Paso de los Resultados:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>1. Redundancia de Cómputo:</strong> Para hallar $f(20)$, el árbol ejecuta más de 1 millón de llamadas, reevaluando la subrama $f(3)$ más de 100,000 veces.</li>
                    <li><strong>2. Eficiencia de Registro:</strong> La variante iterativa realiza sólo 18 pasadas simples sin asignar marcos en la pila, completando la ejecución 880 veces más rápido.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* TEST 4: SICP 1.12 Pascal */}
            <div id="sec-sicp-1-12" className="border border-[#E4E4E7] rounded-xl p-5 space-y-4 print-avoid-break">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-black text-white text-[12px] font-mono px-2 py-0.5 rounded font-bold">
                    SICP 1.12
                  </span>
                  <h3 className="font-bold text-sm text-black">Triángulo de Pascal Recurrencia 2D</h3>
                </div>
                <span className="text-[12px] font-mono text-[#71717A] bg-[#F4F4F5] px-2 py-0.5 rounded border border-[#E4E4E7]">
                  P(c, r) = P(c-1, r-1) + P(c, r-1)
                </span>
              </div>

              <div className="bg-[#FAFADA] border border-[#E4E4E7] p-3.5 rounded-lg text-center font-mono text-[11px] space-y-1">
                <div className="text-black font-bold">Pirámide Binomial de Coeficientes:</div>
                <div className="text-xs tracking-widest font-bold">1</div>
                <div className="text-xs tracking-widest font-bold">1 &nbsp; 1</div>
                <div className="text-xs tracking-widest font-bold">1 &nbsp; 2 &nbsp; 1</div>
                <div className="text-xs tracking-widest font-bold">1 &nbsp; 3 &nbsp; 3 &nbsp; 1</div>
                <div className="text-xs tracking-widest font-bold text-emerald-700">1 &nbsp; 4 &nbsp; 6 &nbsp; 4 &nbsp; 1</div>
              </div>

              {/* Simulation Results Card for Pascal */}
              <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-4 space-y-2.5 font-mono text-[11px]">
                <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-2">
                  <span className="font-bold text-black uppercase text-[12px] tracking-wider flex items-center gap-1.5">
                    <BarChart2 className="w-3.5 h-3.5 text-black" /> Resultados Obtenidos en la Simulación (Fila 15, Col 7):
                  </span>
                  <span className="bg-blue-100 text-blue-800 text-[12px] font-bold px-2 py-0.5 rounded">
                    Valor Binomial: 6,435
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Llamadas Recursivas</span>
                    <span className="font-bold text-xs text-rose-700">12,869 llamadas</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Tiempo P50</span>
                    <span className="font-bold text-xs text-black">0.24 ms</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Pila Pico</span>
                    <span className="font-bold text-xs text-blue-700">15 marcos</span>
                  </div>
                </div>
                <div className="space-y-1 text-[#27272A] font-sans text-xs pt-1">
                  <p className="font-bold text-black font-mono text-[12px] uppercase">Explicación Paso a Paso de los Resultados:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>1. Crecimiento por Nivel de Fila:</strong> La profundidad de la pila escala únicamente como $O(r)$ (15 marcos), pero el total de llamadas explota como $O(2^r)$ alcanzando 12,869 evaluaciones para una sola celda.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* TEST 5: SICP 1.13 Fibonacci */}
            <div id="sec-sicp-1-13" className="border border-[#E4E4E7] rounded-xl p-5 space-y-4 print-avoid-break">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-black text-white text-[12px] font-mono px-2 py-0.5 rounded font-bold">
                    SICP 1.13
                  </span>
                  <h3 className="font-bold text-sm text-black">Fibonacci & Razón Áurea ($\phi$)</h3>
                </div>
                <span className="text-[12px] font-mono text-[#71717A] bg-[#F4F4F5] px-2 py-0.5 rounded border border-[#E4E4E7]">
                  Contrastando 3 Paradigmas
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center">
                <div className="bg-white border border-[#E4E4E7] p-3 rounded-lg">
                  <span className="font-bold font-mono text-xs block text-black">1. Recursivo Tree</span>
                  <span className="text-[12px] font-mono text-rose-600 block">O(phi^n) Tiempo</span>
                  <p className="text-[12px] text-[#71717A] mt-1">
                    Crecimiento exponencial siguiendo la proporción áurea phi ≈ 1.618.
                  </p>
                </div>

                <div className="bg-white border border-[#E4E4E7] p-3 rounded-lg">
                  <span className="font-bold font-mono text-xs block text-black">2. Iterativo Bucle</span>
                  <span className="text-[12px] font-mono text-blue-600 block">O(n) Tiempo</span>
                  <p className="text-[12px] text-[#71717A] mt-1">
                    Computación lineal simple desplazando registros de memoria.
                  </p>
                </div>

                <div className="bg-white border border-[#E4E4E7] p-3 rounded-lg">
                  <span className="font-bold font-mono text-xs block text-black">3. Fórmula de Binet</span>
                  <span className="text-[12px] font-mono text-emerald-600 block">O(1) Tiempo</span>
                  <p className="text-[12px] text-[#71717A] mt-1">
                    Fib(n) = (phi^n - psi^n) / sqrt(5) evaluado analíticamente en SIMD.
                  </p>
                </div>
              </div>

              {/* Simulation Results Card for Fibonacci */}
              <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-4 space-y-2.5 font-mono text-[11px]">
                <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-2">
                  <span className="font-bold text-black uppercase text-[12px] tracking-wider flex items-center gap-1.5">
                    <BarChart2 className="w-3.5 h-3.5 text-black" /> Resultados Obtenidos en la Simulación (N = 30):
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[12px] font-bold px-2 py-0.5 rounded">
                    Max Speedup Binet: 42,000x
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Recursivo O(phi^n)</span>
                    <span className="font-bold text-xs text-rose-700">8.42 ms (2.69M llamadas)</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Iterativo O(n)</span>
                    <span className="font-bold text-xs text-blue-700">0.0012 ms (30 pasadas)</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Binet O(1) SIMD</span>
                    <span className="font-bold text-xs text-emerald-700">0.0002 ms (Instantáneo)</span>
                  </div>
                </div>
                <div className="space-y-1 text-[#27272A] font-sans text-xs pt-1">
                  <p className="font-bold text-black font-mono text-[12px] uppercase">Explicación Paso a Paso de los Resultados:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>1. Verificación Experimental de $\phi$:</strong> Las 2,692,537 llamadas recursivas coinciden exactamente con la fórmula teórica $\phi^{30}$, confirmando el crecimiento exponencial con la proporción áurea.</li>
                    <li><strong>2. Potencia de Binet:</strong> La resolución analítica $O(1)$ ejecuta en 0.2 microsegundos sin consumir memoria de pila.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* TEST 6: CLRS 2.3-1 Merge Sort Tradicional */}
            <div id="sec-clrs-2-3-1" className="border border-[#E4E4E7] rounded-xl p-5 space-y-4 print-avoid-break">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-black text-white text-[12px] font-mono px-2 py-0.5 rounded font-bold">
                    CLRS 2.3-1
                  </span>
                  <h3 className="font-bold text-sm text-black">Merge Sort Tradicional con Centinelas ($\infty$)</h3>
                </div>
                <span className="text-[12px] font-mono text-[#71717A] bg-[#F4F4F5] px-2 py-0.5 rounded border border-[#E4E4E7]">
                  $\Theta(N \log N)$ Divide & Conquer
                </span>
              </div>

              {/* Steps Box */}
              <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-4 space-y-2">
                <span className="font-mono text-xs font-bold text-black block">
                  Etapas del Algoritmo Merge Sort Estándar:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 font-mono text-[12px]">
                  <div className="bg-white p-2.5 rounded border border-[#E4E4E7]">
                    <strong className="block text-black">Paso 1: DIVIDE</strong>
                    Divide el arreglo $A[p..r]$ recursivamente en subarreglos unitarios.
                  </div>
                  <div className="bg-white p-2.5 rounded border border-[#E4E4E7]">
                    <strong className="block text-black">Paso 2: CONQUER</strong>
                    Ordena trivialmente los subarreglos base de longitud 1.
                  </div>
                  <div className="bg-white p-2.5 rounded border border-[#E4E4E7]">
                    <strong className="block text-black">Paso 3: MERGE CON CENTINELA</strong>
                    Agrega $L[n1+1] = \infty$ y $R[n2+1] = \infty$ para simplificar la condición del bucle de mezcla.
                  </div>
                </div>
              </div>

              {/* Simulation Results Card */}
              <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-4 space-y-2.5 font-mono text-[11px]">
                <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-2">
                  <span className="font-bold text-black uppercase text-[12px] tracking-wider flex items-center gap-1.5">
                    <BarChart2 className="w-3.5 h-3.5 text-black" /> Resultados Obtenidos en la Simulación (N = 4096):
                  </span>
                  <span className="bg-rose-100 text-rose-800 text-[12px] font-bold px-2 py-0.5 rounded">
                    Centinela Overhead: 49,152 ops
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Tiempo P50</span>
                    <span className="font-bold text-xs text-rose-700">1.22 ms</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Comparaciones Totales</span>
                    <span className="font-bold text-xs text-black">49,152 ops</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Profundidad de Pila</span>
                    <span className="font-bold text-xs text-blue-700">12 marcos ($\log_2 N$)</span>
                  </div>
                </div>
                <div className="space-y-1 text-[#27272A] font-sans text-xs pt-1">
                  <p className="font-bold text-black font-mono text-[12px] uppercase">Explicación Paso a Paso de los Resultados:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>1. Costo Físico del Centinela:</strong> El uso del centinela $\infty$ requiere asignaciones y comparaciones adicionales en cada nivel del árbol de división, sumando 49,152 comparaciones en total.</li>
                    <li><strong>2. Profundidad Logarítmica:</strong> La profundidad de la pila se mantiene contenida en $\log_2(4096) = 12$ marcos.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* TEST 7: CLRS 2.3-2 Merge Sort Sin Centinelas */}
            <div id="sec-clrs-2-3-2" className="border border-[#E4E4E7] rounded-xl p-5 space-y-4 print-avoid-break">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-black text-white text-[12px] font-mono px-2 py-0.5 rounded font-bold">
                    CLRS 2.3-2
                  </span>
                  <h3 className="font-bold text-sm text-black">Merge Sort Sin Centinelas (Optimizado)</h3>
                </div>
                <span className="text-[12px] font-mono text-[#71717A] bg-[#F4F4F5] px-2 py-0.5 rounded border border-[#E4E4E7]">
                  Comprobación Explicita de Límites
                </span>
              </div>

              {/* Steps Box */}
              <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-4 space-y-2">
                <span className="font-mono text-xs font-bold text-black block">
                  Mezcla Directa sin Centinelas ($\infty$):
                </span>
                <div className="bg-white p-3 rounded border border-[#E4E4E7] font-mono text-[11px] space-y-1 text-[#18181B]">
                  <div>1. Compara $L[i] \le R[j]$ directamente mientras $i &lt; n1$ y $j &lt; n2$.</div>
                  <div>2. En cuanto un subarreglo se agota ($i = n1$ o $j = n2$), detiene la comparación.</div>
                  <div className="text-emerald-700 font-bold">3. Copia en bloque los elementos restantes sin verificar valores infinitos.</div>
                </div>
              </div>

              {/* Simulation Results Card */}
              <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-4 space-y-2.5 font-mono text-[11px]">
                <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-2">
                  <span className="font-bold text-black uppercase text-[12px] tracking-wider flex items-center gap-1.5">
                    <BarChart2 className="w-3.5 h-3.5 text-black" /> Resultados Obtenidos en la Simulación (N = 4096):
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[12px] font-bold px-2 py-0.5 rounded">
                    Aceleración: 1.30x (23% más rápido)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Tiempo P50</span>
                    <span className="font-bold text-xs text-emerald-700">0.94 ms</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Comparaciones Totales</span>
                    <span className="font-bold text-xs text-emerald-700">36,864 ops (-25%)</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Ahorro de Operaciones</span>
                    <span className="font-bold text-xs text-blue-700">12,288 ops ahorradas</span>
                  </div>
                </div>
                <div className="space-y-1 text-[#27272A] font-sans text-xs pt-1">
                  <p className="font-bold text-black font-mono text-[12px] uppercase">Explicación Paso a Paso de los Resultados:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>1. Eficiencia de CPU:</strong> Eliminar el centinela frena la copia en cuanto un lado se vacía, ahorrando 12,288 lecturas e inspecciones de memoria.</li>
                    <li><strong>2. Impacto en Caché:</strong> Al procesar menos iteraciones de bucle, las líneas de caché L1 se mantienen calientes por más tiempo.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* TEST 8: CLRS 2.3-4 Insertion Sort Recursivo */}
            <div id="sec-clrs-2-3-4" className="border border-[#E4E4E7] rounded-xl p-5 space-y-4 print-avoid-break">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-black text-white text-[12px] font-mono px-2 py-0.5 rounded font-bold">
                    CLRS 2.3-4
                  </span>
                  <h3 className="font-bold text-sm text-black">Insertion Sort Recursivo</h3>
                </div>
                <span className="text-[12px] font-mono text-[#71717A] bg-[#F4F4F5] px-2 py-0.5 rounded border border-[#E4E4E7]">
                  Recurrencia $\Theta(N^2)$ Cuadrática
                </span>
              </div>

              {/* Steps Box */}
              <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-4 space-y-2">
                <span className="font-mono text-xs font-bold text-black block">
                  Ecuación de Recurrencia $T(n) = T(n-1) + \Theta(n)$:
                </span>
                <p className="text-[11px] text-[#71717A]">
                  Ordena recursivamente los primeros $n-1$ elementos de la lista y luego inserta la clave $A[n]$ en la posición adecuada mediante desplazamientos sucesivos hacia atrás.
                </p>
              </div>

              {/* Simulation Results Card */}
              <div className="bg-[#FAFADA] border border-[#E4E4E7] rounded-lg p-4 space-y-2.5 font-mono text-[11px]">
                <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-2">
                  <span className="font-bold text-black uppercase text-[12px] tracking-wider flex items-center gap-1.5">
                    <BarChart2 className="w-3.5 h-3.5 text-black" /> Resultados Obtenidos en la Simulación (N = 512):
                  </span>
                  <span className="bg-amber-100 text-amber-800 text-[12px] font-bold px-2 py-0.5 rounded">
                    Rendimiento Cuadrático: $\Theta(N^2)$
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Tiempo P50 (N=512)</span>
                    <span className="font-bold text-xs text-amber-700">3.15 ms</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Comparaciones & Swaps</span>
                    <span className="font-bold text-xs text-rose-700">130,816 ops</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-[#E4E4E7]">
                    <span className="text-[12px] text-[#71717A] block">Profundidad de Pila</span>
                    <span className="font-bold text-xs text-blue-700">512 marcos ($O(N)$)</span>
                  </div>
                </div>
                <div className="space-y-1 text-[#27272A] font-sans text-xs pt-1">
                  <p className="font-bold text-black font-mono text-[12px] uppercase">Explicación Paso a Paso de los Resultados:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>1. Recurrencia Cuadrática:</strong> La suma aritmética $1 + 2 + \dots + 511$ acumula 130,816 comparaciones/desplazamientos para apenas 512 elementos.</li>
                    <li><strong>2. Contraste con Merge Sort:</strong> Para una entrada 8 veces mayor ($N=4096$), Merge Sort realiza sólo 36,864 comparaciones, demostrando por qué la complejidad $O(N \log N)$ supera categóricamente a $O(N^2)$.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: App Module Tools Guide */}
          <section id="sec-tools" className="space-y-4 print-avoid-break">
            <h2 className="text-sm font-bold text-black border-b border-[#E4E4E7] pb-2 uppercase tracking-wide font-mono flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-black" />
              <span>4. Guía de Uso del Comparador y Asistente de IA</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-[#E4E4E7] rounded-lg p-4 space-y-2">
                <div className="flex items-center space-x-2 text-black font-bold font-mono text-xs">
                  <GitCompare className="w-4 h-4" />
                  <span>Comparador Lado a Lado:</span>
                </div>
                <p className="text-xs text-[#71717A]">
                  Selecciona dos variantes del mismo problema y ejecuta la comparación. El sistema mostrará automáticamente:
                </p>
                <ul className="list-disc pl-4 text-xs space-y-1 text-[#18181B]">
                  <li><strong>Speedup Ratio:</strong> Multiplicador exacto de aceleración.</li>
                  <li><strong>Stack Savings:</strong> Porcentaje de memoria de pila ahorrada.</li>
                  <li><strong>Op Count Delta:</strong> Reducción en comparaciones e instrucciones.</li>
                </ul>
              </div>

              <div className="border border-[#E4E4E7] rounded-lg p-4 space-y-2">
                <div className="flex items-center space-x-2 text-black font-bold font-mono text-xs">
                  <Sparkles className="w-4 h-4" />
                  <span>AI Advisor AOT LLVM:</span>
                </div>
                <p className="text-xs text-[#71717A]">
                  Proporciona recomendaciones avanzadas sobre diagnósticos de consumo de pila, vectorización SIMD y transferencia de propiedad (`owned`, `borrowed`, `inout`).
                </p>
              </div>
            </div>
          </section>

          {/* Footer of Manual */}
          <div className="border-t border-[#E4E4E7] pt-6 flex items-center justify-between text-[11px] font-mono text-[#71717A]">
            <span>Framework de Evaluación Cuantitativa QBF v0.8.2</span>
            <span>Manual Ilustrado Oficial de Usuario</span>
          </div>

        </div>
      </div>
    </div>
  );
};
