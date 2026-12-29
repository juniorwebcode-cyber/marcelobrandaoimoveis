import React from 'react';
import { BrokerConfig } from '../types';
import { RevealBlock } from './MotionPrimitives';
import { INSTAGRAM_PROFILE } from '../services/firebaseService';

interface ManifestoProps {
  config: BrokerConfig;
}

export const Manifesto: React.FC<ManifestoProps> = ({ config }) => {
  return (
    <section className="py-20 lg:py-24 px-6 lg:px-12 bg-white border-b border-[#D5DFEB] bg-arch-grid">
      <RevealBlock className="max-w-4xl mx-auto text-center space-y-8">
        <div className="text-xs font-semibold tracking-[0.18em] text-[#1F4E8C] uppercase">
          Propósito · {INSTAGRAM_PROFILE.category}
        </div>

        <blockquote className="font-serif-accent text-3xl sm:text-4xl lg:text-[2.95rem] font-medium text-[#0A1628] leading-[1.24] italic [text-wrap:balance]">
          “Transformo oportunidades em conquistas — conectando famílias e investidores aos melhores imóveis e bairros planejados de Sobral com clareza, agilidade e segurança.”
        </blockquote>

        <div className="flex flex-col items-center justify-center space-y-1.5 pt-2">
          <div className="font-display text-lg font-bold text-[#0A1628]">
            {config.name}
          </div>
          <div className="text-xs text-[#64748B] tracking-[0.06em]">
            {config.creci} · Sobral-CE · {config.instagram}
          </div>
        </div>
      </RevealBlock>
    </section>
  );
};
