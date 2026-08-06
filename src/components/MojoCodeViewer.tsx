import React, { useState } from 'react';
import { Code2, Copy, Check, Download, FileCode, Terminal } from 'lucide-react';
import { MOJO_SOURCE_FILES } from '../data/mojoSourceCode';

export const MojoCodeViewer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<string>(MOJO_SOURCE_FILES[0].filename);
  const [copied, setCopied] = useState<boolean>(false);

  const activeFile = MOJO_SOURCE_FILES.find(f => f.filename === selectedFile) || MOJO_SOURCE_FILES[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadSingle = () => {
    const blob = new Blob([activeFile.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeFile.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* File List Selector */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-white border border-[#E4E4E7] rounded-xl p-4 shadow-sm">
          <h3 className="text-xs font-bold uppercase font-mono text-[#18181B] tracking-wider mb-3 flex items-center gap-2">
            <FileCode className="w-4 h-4 text-black" />
            <span>Módulos de Código Nativo</span>
          </h3>

          <div className="space-y-2">
            {MOJO_SOURCE_FILES.map(file => (
              <button
                key={file.filename}
                onClick={() => setSelectedFile(file.filename)}
                className={`w-full text-left p-3 rounded-lg transition border ${
                  selectedFile === file.filename
                    ? 'bg-black border-black text-white'
                    : 'bg-white border-[#E4E4E7] text-[#18181B] hover:bg-[#F4F4F5]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs font-bold">
                  <span className="flex items-center gap-2">
                    <Code2 className={`w-3.5 h-3.5 ${selectedFile === file.filename ? 'text-white' : 'text-black'}`} />
                    {file.filename}
                  </span>
                  <span className={`text-[10px] font-normal ${selectedFile === file.filename ? 'text-[#A1A1AA]' : 'text-[#71717A]'}`}>.mojo</span>
                </div>
                <p className={`text-[11px] font-sans mt-1 line-clamp-2 ${selectedFile === file.filename ? 'text-[#E4E4E7]' : 'text-[#71717A]'}`}>
                  {file.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Code Editor / Inspector Display */}
      <div className="lg:col-span-8 space-y-4">
        <div className="bg-white border border-[#E4E4E7] rounded-xl overflow-hidden shadow-sm">
          {/* Header Bar */}
          <div className="bg-[#F4F4F5] border-b border-[#E4E4E7] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Terminal className="w-4 h-4 text-black" />
              <span className="font-mono text-xs font-bold text-[#18181B]">{activeFile.filename}</span>
              <span className="bg-white text-[#18181B] text-[10px] font-mono px-2 py-0.5 rounded border border-[#E4E4E7] font-bold">
                AOT v24+ Idiomatic
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                className="flex items-center space-x-1 bg-white hover:bg-[#F4F4F5] text-[#18181B] px-2.5 py-1 rounded text-xs transition border border-[#E4E4E7] font-medium"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado' : 'Copiar'}</span>
              </button>

              <button
                onClick={handleDownloadSingle}
                className="flex items-center space-x-1 bg-black hover:bg-[#27272A] text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Descargar Código</span>
              </button>
            </div>
          </div>

          {/* Code Viewer Container */}
          <div className="p-4 overflow-x-auto max-h-[600px] font-mono text-xs text-[#F4F4F5] leading-relaxed bg-[#18181B]">
            <pre className="whitespace-pre">
              <code>{activeFile.code}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
