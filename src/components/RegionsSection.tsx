import React, { useMemo } from 'react';
import { Property } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { GENERATED_PROPERTY_PHOTOS } from '../services/firebaseService';
import { SpotlightCard } from './SpotlightCard';
import { RevealBlock } from './MotionPrimitives';

interface RegionsSectionProps {
  properties: Property[];
  onSelectRegion: (city: string, query?: string) => void;
}

export const RegionsSection: React.FC<RegionsSectionProps> = ({
  properties,
  onSelectRegion,
}) => {
  const published = useMemo(
    () => properties.filter((p) => p.status === 'publicado'),
    [properties]
  );

  const regions = useMemo(() => {
    return [
      {
        title: 'Boa Vizinhança Colina',
        subtitle:
          'O primeiro bairro inteligente de Sobral. Lotes a partir de 150 m², pavimento intertravado, lazer completo e financiamento em até 120x.',
        image: GENERATED_PROPERTY_PHOTOS.neighborhood,
        count: published.filter((p) =>
          p.neighborhood.toLowerCase().includes('boa vizinhança') ||
          p.title.toLowerCase().includes('boa vizinhança')
        ).length,
        city: 'Sobral',
        query: 'Boa Vizinhança',
      },
      {
        title: 'Moradas dos Ventos & Junco',
        subtitle:
          'Eixo de forte expansão e valorização próximo ao Centro de Convenções de Sobral, ideal para moradia moderna e investimento.',
        image: GENERATED_PROPERTY_PHOTOS.skyline,
        count: published.filter((p) =>
          p.neighborhood.toLowerCase().includes('moradas') ||
          p.neighborhood.toLowerCase().includes('junco')
        ).length,
        city: 'Sobral',
        query: 'Moradas',
      },
      {
        title: 'Casas Contemporâneas · Sobral',
        subtitle:
          'Residências prontas com fachada em pedra e iluminação LED, lazer privativo e condições facilitadas de compra e financiamento.',
        image: GENERATED_PROPERTY_PHOTOS.exterior,
        count: published.filter((p) => p.type === 'casa').length,
        city: 'Sobral',
        query: '',
      },
    ];
  }, [published]);

  return (
    <section
      id="regioes"
      className="py-20 lg:py-28 px-6 lg:px-12 bg-[#F4F7FB] border-t border-[#D5DFEB]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D5DFEB] pb-8">
          <div className="space-y-2.5">
            <div className="text-xs font-semibold tracking-[0.18em] text-[#1F4E8C] uppercase">
              Sobral · Ceará
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1628] [text-wrap:balance]">
              Explore por{' '}
              <span className="font-serif-accent italic font-semibold text-[#C49A52]">
                localização
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#475569] max-w-md leading-relaxed">
            Bairros inteligentes, loteamentos planejados e endereços residenciais selecionados pelo alto potencial de valorização em Sobral.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {regions.map((region) => (
            <SpotlightCard
              key={region.title}
              onClick={() => {
                onSelectRegion(region.city, region.query);
                const el = document.getElementById('portfolio');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              spotlightColor="rgba(196, 154, 82, 0.14)"
              className="group text-left bg-white border border-[#D5DFEB] hover:border-[#1F4E8C] rounded-2xl transition-colors overflow-hidden cursor-pointer flex flex-col shadow-[0_14px_34px_-26px_rgba(10,22,40,0.22)]"
            >
              <div className="relative z-10 aspect-[4/3] w-full overflow-hidden bg-[#0A1628]">
                <img
                  src={region.image}
                  alt={region.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white gap-2">
                  <span className="font-display text-xl font-bold leading-snug">
                    {region.title}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[#D8B46E] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>

              <div className="relative z-10 p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-sm text-[#475569] leading-relaxed">
                  {region.subtitle}
                </p>
                <div className="text-xs font-semibold text-[#1F4E8C] tabular-nums">
                  {region.count > 0
                    ? `${region.count} ${region.count === 1 ? 'oportunidade disponível' : 'oportunidades disponíveis'}`
                    : 'Atendimento e busca sob medida'}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
