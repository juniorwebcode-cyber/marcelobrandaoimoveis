import React from 'react';
import { Development, BrokerConfig } from '../types';
import { MapPin } from 'lucide-react';
import { GENERATED_PROPERTY_PHOTOS } from '../services/firebaseService';
import { SpotlightCard } from './SpotlightCard';

interface DevelopmentsSectionProps {
  developments: Development[];
  config: BrokerConfig;
}

export const DevelopmentsSection: React.FC<DevelopmentsSectionProps> = ({
  developments,
}) => {
  const publishedDevs = developments.filter((d) => d.status === 'publicado');

  if (publishedDevs.length === 0) {
    return null;
  }

  return (
    <section
      id="empreendimentos"
      className="py-20 lg:py-28 px-6 lg:px-12 bg-white border-t border-[#D5DFEB]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#E8EEF5] pb-8 gap-6">
          <div className="space-y-2.5">
            <div className="text-xs font-semibold tracking-[0.18em] text-[#1F4E8C] uppercase">
              Bairros Inteligentes &amp; Lançamentos
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1628]">
              Empreendimentos em{' '}
              <span className="font-serif-accent italic font-semibold text-[#C49A52]">
                Sobral e Região
              </span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {publishedDevs.map((dev) => {
            const cover =
              dev.photos[0]?.publicUrl || GENERATED_PROPERTY_PHOTOS.neighborhood;
            const priceText =
              dev.priceFrom !== null
                ? `A partir de R$ ${dev.priceFrom.toLocaleString('pt-BR')}`
                : 'Sob consulta';
            const statusLabel =
              dev.constructionStatus === 'lancamento'
                ? 'Lançamento'
                : dev.constructionStatus === 'em_obras'
                ? 'Em Obras'
                : 'Pronto para Morar';

            return (
              <SpotlightCard
                key={dev.id}
                className="bg-[#F4F7FB] border border-[#D5DFEB] rounded-2xl flex flex-col overflow-hidden group"
              >
                <div className="relative z-10 aspect-[16/10] overflow-hidden bg-[#0A1628]">
                  <img
                    src={cover}
                    alt={dev.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 text-white text-xs font-semibold">
                    {statusLabel}
                  </div>
                </div>
                <div className="relative z-10 p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="text-xs text-[#64748B] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C49A52]" />
                      <span>
                        {dev.neighborhood}, {dev.city}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0A1628]">
                      {dev.name}
                    </h3>
                    <p className="text-xs text-[#1F4E8C] font-semibold">
                      {dev.builder}
                    </p>
                    <p className="text-sm text-[#475569] line-clamp-2">
                      {dev.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D5DFEB] flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] text-[#64748B]">
                        Investimento
                      </div>
                      <div className="font-display text-lg font-bold text-[#1F4E8C] tabular-nums">
                        {priceText}
                      </div>
                    </div>
                    <div className="text-xs text-[#0A1628] font-semibold tabular-nums">
                      Entrega: {dev.deliveryDate}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
