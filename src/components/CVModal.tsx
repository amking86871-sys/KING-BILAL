import React from 'react';
import { X, Download, ExternalLink } from 'lucide-react';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose, onDownload }) => {
  if (!isOpen) return null;

  const cvImagePath = '/public/assets/aistudio/AM_King_Digital_Marketing_CV_22a44890.png';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-[#0A1128] border border-white/10 rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-hidden shadow-2xl relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 px-6 border-b border-white/10 flex items-center justify-between bg-[#070D1F]">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span>Digital Marketing CV</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 font-normal">
                AM King
              </span>
            </h3>
            <p className="text-gray-400 text-xs">Official Curriculum Vitae / Resume</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onDownload}
              className="bg-[#0070F3] hover:bg-[#005bb5] text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CV Image Display with Scroll */}
        <div className="overflow-y-auto p-4 flex justify-center bg-black/40">
          <img
            src={cvImagePath}
            alt="AM King Digital Marketing CV"
            className="w-full max-w-lg rounded-xl shadow-2xl object-contain border border-white/10"
          />
        </div>

        {/* Footer Actions */}
        <div className="p-4 px-6 border-t border-white/10 flex items-center justify-between bg-[#070D1F] text-xs text-gray-400">
          <span>Click Download to save image file</span>
          <a
            href={cvImagePath}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline flex items-center gap-1"
          >
            Open in new tab <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
