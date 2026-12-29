import React from 'react';
import { BrokerConfig } from '../types';

interface LandingPagePublicProps {
  config: BrokerConfig;
}

export const LandingPagePublic: React.FC<LandingPagePublicProps> = ({ config }) => {
  return (
    <section className="py-24 px-6 lg:px-12 bg-white border-y border-[#D5DFEB]">
      <div className="max-w-4xl mx-auto text-center space-y-10">
        <div className="text-xs uppercase tracking-[0.22em] text-[#1F4E8C] font-semibold">
          Atendimento Exclusivo · Sobral - CE
        </div>

        <blockquote className="font-serif-accent text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0A1628] leading-[1.28] italic">
          &ldquo;Transformo oportunidades em conquistas — com acompanhamento próximo e segurança em cada negócio imobiliário.&rdquo;
        </blockquote>

        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="font-display text-xl font-bold tracking-wide text-[#0A1628]">
            {config.name}
          </div>
          <div className="text-xs tracking-[0.2em] text-[#475569] uppercase">
            {config.creci} · {config.address}
          </div>
        </div>
      </div>
    </section>
  );
};
