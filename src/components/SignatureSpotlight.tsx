import React from 'react';
import { Property, BrokerConfig } from '../types';
import { ArrowRight, MessageCircle, MapPin } from 'lucide-react';
import { GENERATED_PROPERTY_PHOTOS } from '../services/firebaseService';
import { SpotlightCard } from './SpotlightCard';
import { RevealBlock } from './MotionPrimitives';

interface SignatureSpotlightProps {
  properties: Property[];
  config: BrokerConfig;
  onSelectProperty: (property: Property) => void;
}

export const SignatureSpotlight: React.FC<SignatureSpotlightProps> = ({
  properties,
  config,
  onSelectProperty,
}) => {
  const featured =
    properties.find((p) => p.status === 'publicado' && p.featured) ||
    properties.find((p) => p.status === 'publicado');
  if (!featured) return null;

  const coverUrl =
    featured.photos.find((ph) => ph.isCover)?.publicUrl ||
    featured.photos[0]?.publicUrl ||
    GENERATED_PROPERTY_PHOTOS.exterior;

  const formattedPrice =
    featured.price !== null
      ? new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL',
          maximumFractionDigits: 0,
        }).format(featured.price)
      : 'Sob consulta';

  const whatsappNumber = config.phone.replace(/\D/g, '');
  const contactUrl =
    config.whatsappConfirmed && whatsappNumber
      ? `https://wa.me/55${whatsappNumber}?text=Ol%C3%A1%20Marcelo%2C%20gostaria%20de%20informações%20sobre%20o%20im%C3%B3vel%20em%20destaque%20${featured.code}%20-%20${encodeURIComponent(
          featured.title
        )}`
      : `tel:+55${whatsappNumber}`;

  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 bg-[#F4F7FB]">
      <RevealBlock className="max-w-7xl mx-auto">
        <SpotlightCard
          spotlightColor="rgba(196, 154, 82, 0.14)"
          className="bg-white border border-[#D5DFEB] rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-[0_24px_60px_-34px_rgba(10,22,40,0.22)]"
        >
          {/* Left Editorial Photography (7 Columns) */}
          <div
            className="relative z-10 lg:col-span-7 group cursor-pointer overflow-hidden bg-[#0A1628] min-h-[320px] lg:min-h-[540px]"
            onClick={() => onSelectProperty(featured)}
          >
            <img
              src={coverUrl}
              alt={featured.title}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/75 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
              <div className="text-xs font-medium text-[#F4F7FB] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D8B46E]" />
                <span>
                  {featured.neighborhood} · {featured.city}
                </span>
              </div>
              <span className="text-xs font-bold tracking-[0.12em] text-[#D8B46E]">
                {featured.code}
              </span>
            </div>
          </div>

          {/* Right Architectural Details (5 Columns) */}
          <div className="relative z-10 lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#1F4E8C] uppercase">
                <span>Oportunidade em Destaque</span>
                <span aria-hidden="true">·</span>
                <span>{featured.purpose === 'venda' ? 'Venda' : 'Locação'}</span>
              </div>

              <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#0A1628] leading-[1.12] [text-wrap:balance]">
                {featured.title}
              </h2>

              <div className="font-display text-3xl font-extrabold text-[#1F4E8C] tabular-nums">
                {formattedPrice}
              </div>

              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed line-clamp-4">
                {featured.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-y-5 gap-x-6 py-6 border-y border-[#E8EEF5] tabular-nums">
              <div>
                <div className="text-xs text-[#64748B]">Área Privativa</div>
                <div className="font-display text-2xl font-bold text-[#0A1628] mt-0.5">
                  {featured.areaBuilt} m²
                </div>
              </div>
              <div>
                <div className="text-xs text-[#64748B]">Terreno Total</div>
                <div className="font-display text-2xl font-bold text-[#0A1628] mt-0.5">
                  {featured.areaTotal} m²
                </div>
              </div>
              <div>
                <div className="text-xs text-[#64748B]">Dormitórios</div>
                <div className="font-display text-2xl font-bold text-[#0A1628] mt-0.5">
                  {featured.bedrooms} ({featured.suites} suítes)
                </div>
              </div>
              <div>
                <div className="text-xs text-[#64748B]">Vagas</div>
                <div className="font-display text-2xl font-bold text-[#0A1628] mt-0.5">
                  {featured.parkingSpaces}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onSelectProperty(featured)}
                className="btn-fx flex-1 inline-flex items-center justify-center gap-2 bg-[#0A1628] text-white px-6 py-3.5 rounded-full text-xs font-semibold hover:bg-[#1F4E8C] shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>Ver Dossiê Completo</span>
                <ArrowRight className="w-4 h-4 text-[#D8B46E]" />
              </button>

              <a
                href={contactUrl}
                target={config.whatsappConfirmed ? '_blank' : undefined}
                rel={config.whatsappConfirmed ? 'noopener noreferrer' : undefined}
                className="btn-fx inline-flex items-center justify-center gap-2 border border-[#0A1628] text-[#0A1628] px-6 py-3.5 rounded-full text-xs font-semibold hover:bg-[#0A1628] hover:text-white whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Agendar Visita</span>
              </a>
            </div>
          </div>
        </SpotlightCard>
      </RevealBlock>
    </section>
  );
};
