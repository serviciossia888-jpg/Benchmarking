import React, { useState } from 'react';
import { X, Download, Copy, Check, FileSpreadsheet, FileCode } from 'lucide-react';
import { BenchmarkResult } from '../types/benchmark';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  results: BenchmarkResult[];
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  results
}) => {
  const [copied, setCopied] = useState(false);
  const [format, setFormat] = useState<'json' | 'csv'>('json');

  if (!isOpen) return null;

  const generateJsonData = () => {
    return JSON.stringify(results, null, 2);
  };

  const generateCsvData = () => {
    const headers = [
      "AlgorithmID", "AlgorithmName", "VariantName", "Category", "InputSize_N",
      "TotalRuns_M", "WarmupRuns_W", "Median_ms", "Mean_ms", "StdDev_ms",
      "P90_ms", "P99_ms", "MaxStackDepth", "RecursiveCalls", "Comparisons",
      "Swaps", "HeapAllocationsBytes", "Timestamp"
    ].join(",");

    const rows = results.map(r => [
      `"${r.algorithmId}"`,
      `"${r.algorithmName}"`,
      `"${r.variantName}"`,
      `"${r.category}"`,
      r.inputSize,
      r.totalRuns,
      r.warmupIterations,
      r.summary.medianMs.toFixed(6),
      r.summary.meanMs.toFixed(6),
      r.summary.stdDevMs.toFixed(6),
      r.summary.p90Ms.toFixed(6),
      r.summary.p99Ms.toFixed(6),
      r.avgMetrics.maxStackDepth,
      r.avgMetrics.recursiveCalls,
      r.avgMetrics.comparisons,
      r.avgMetrics.swapsAndMutations,
      r.avgMetrics.heapBytesAllocated,
      `"${r.timestamp}"`
    ].join(","));

    return [headers, ...rows].join("\n");
  };

  const exportText = format === 'json' ? generateJsonData() : generateCsvData();

  const handleCopy = () => {
    navigator.clipboard.writeText(exportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const mime = format === 'json' ? 'application/json' : 'text/csv';
    const ext = format === 'json' ? 'json' : 'csv';
    const blob = new Blob([exportText], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `benchmarks_dataset.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-[#E4E4E7] rounded-xl w-full max-w-3xl overflow-hidden shadow-xl flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="bg-[#F4F4F5] border-b border-[#E4E4E7] px-5 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Download className="w-5 h-5 text-black" />
            <h3 className="font-bold text-[#18181B] text-sm">Exportar Dataset Cuantitativo</h3>
          </div>
          <button onClick={onClose} className="text-[#71717A] hover:text-[#18181B] p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Format Selector */}
        <div className="p-4 border-b border-[#E4E4E7] flex items-center justify-between bg-white">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setFormat('json')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                format === 'json' ? 'bg-black text-white' : 'bg-[#F4F4F5] border border-[#E4E4E7] text-[#71717A]'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>JSON</span>
            </button>
            <button
              onClick={() => setFormat('csv')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                format === 'csv' ? 'bg-black text-white' : 'bg-[#F4F4F5] border border-[#E4E4E7] text-[#71717A]'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>CSV</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1 bg-white hover:bg-[#F4F4F5] text-[#18181B] px-3 py-1.5 rounded-lg text-xs transition border border-[#E4E4E7] font-medium"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copiado' : 'Copiar'}</span>
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center space-x-1 bg-black hover:bg-[#27272A] text-white px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar .{format}</span>
            </button>
          </div>
        </div>

        {/* Content Preview */}
        <div className="p-4 overflow-y-auto font-mono text-xs text-[#F4F4F5] bg-[#18181B] flex-1">
          <pre className="whitespace-pre-wrap">{exportText}</pre>
        </div>
      </div>
    </div>
  );
};
