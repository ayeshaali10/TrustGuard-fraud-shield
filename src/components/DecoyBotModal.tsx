import React from 'react';
import { ExtractedEntities } from '../types';
import { DecoyBotView } from './DecoyBotView';

interface DecoyBotModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDecoyReply: string;
  scamType: string;
  extractedEntities: ExtractedEntities;
}

export const DecoyBotModal: React.FC<DecoyBotModalProps> = ({
  isOpen,
  onClose,
  defaultDecoyReply,
  scamType,
  extractedEntities,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto">
        <DecoyBotView
          defaultDecoyReply={defaultDecoyReply}
          scamType={scamType}
          extractedEntities={extractedEntities}
          onClose={onClose}
        />
      </div>
    </div>
  );
};
