import React from 'react';
import { AnalysisResult, GuardianSettings } from '../types';
import { Cybercrime1930View } from './Cybercrime1930View';

interface Cybercrime1930ModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: AnalysisResult;
  transcript: string;
  guardianSettings: GuardianSettings;
}

export const Cybercrime1930Modal: React.FC<Cybercrime1930ModalProps> = ({
  isOpen,
  onClose,
  analysis,
  transcript,
  guardianSettings,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto">
        <Cybercrime1930View
          analysis={analysis}
          transcript={transcript}
          guardianSettings={guardianSettings}
          onClose={onClose}
        />
      </div>
    </div>
  );
};
