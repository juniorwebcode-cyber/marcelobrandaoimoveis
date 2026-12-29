import React, { useState } from 'react';
import { Property, BrokerConfig } from '../types';
import { MessageCircle, ArrowUpRight, Home } from 'lucide-react';
import { GENERATED_PROPERTY_PHOTOS } from '../services/firebaseService';
import { SpotlightCard } from './SpotlightCard';

interface PropertyCardProps {
  property: Property;
  config: BrokerConfig;
  onSelect: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  config,
  onSelect,
}) => {
  const [imgError, setImgError] = useState(false);

  const coverPhoto =
    property.photos.find((p) => p.isCover)?.publicUrl ||
    property.photos[0]?.publicUrl ||
    GENERATED_PROPERTY_PHOTOS.exterior;

  const secondaryPhoto =
    property.photos.find((p) => p.publicUrl !== coverPhoto)?.publicUrl || null;

  const formattedPrice =
    property.price !== null
      ? new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL',
          maximumFractionDigits: 0,
        }).format(property.price)
      : 'Sob consulta';

  const whatsappNumber = config.phone.replace(/\D/g, '');
  const contactUrl =
    config.whatsappConfirmed && whatsappNumber
      ? `https://wa.me/55${whatsappNumber}?text=Ol%C3%A1%20Leonardo%2C%20tenho%20interesse%20no%20im%C3%B3vel%20${property.code}%20-%20${encodeURIComponent(
          property.title
        )}`
      : `tel:+55${whatsappNumber}`;

  const typeLabel =
    property.type === 'casa'
      ? 'Casa'
      : property.type === 'apartamento'
      ? 'Apartamento'
      : property.type === 'terreno'
      ? 'Terreno'
      : property.type === 'comercial'
      ? 'Comercial'
      : property.type === 'rural'
      ? 'Área Rural'
      : property.type;

  return (
    <SpotlightCard
      onClick={() => onSelect(property)}
      spotlightColor="rgba(31, 78, 140, 0.12)"
      className="group bg-white border border-[#D5DFEB] hover:border-[#1F4E8C] rounded-2xl transition-colors duration-300 flex flex-col cursor-pointer overflow-hidden shadow-[0_14px_34px_-26px_rgba(10,22,40,0.28)]"
    >
      {/* Editorial 4:3 Gallery Image Container */}
      <div className="relative z-10 aspect-[4/3] overflow-hidden bg-[#0A1628]">
        {!imgError ? (
          <>
            <img
              src={coverPhoto}
              alt={property.title}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover transition-all duration-500 ${
                secondaryPhoto ? 'group-hover:opacity-0' : 'group-hover:scale-[1.03]'
              }`}
            />
            {secondaryPhoto && (
              <img
                src={secondaryPhoto}
                alt={`${property.title} - vista interna`}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#E8EEF5] text-[#475569]">
            <Home className="w-8 h-8 text-[#1F4E8C] mb-2" />
            <span className="font-display text-base font-semibold text-[#0A1628]">
              {property.title}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/75 via-transparent to-transparent pointer-events-none" />

        {/* Quiet Bottom Metadata Overlay (Zero Pills) */}
        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white pointer-events-none">
          <div className="text-xs font-medium text-white/95">
            <span>{property.purpose === 'venda' ? 'Venda' : 'Locação'}</span>
            <span className="mx-1.5 text-[#D8B46E]" aria-hidden="true">·</span>
            <span>{typeLabel}</span>
            <span className="mx-1.5 text-[#D8B46E]" aria-hidden="true">·</span>
            <span className="text-[#D8B46E] font-bold">{property.code}</span>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#D8B46E] opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>

      {/* Unboxed Typography & Hairline Details */}
      <div className="relative z-10 p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-2">
          <div className="text-xs font-medium text-[#64748B] truncate">
            {property.neighborhood} · {property.city}
          </div>
          <h3 className="font-display text-xl font-bold text-[#0A1628] group-hover:text-[#1F4E8C] transition-colors line-clamp-2 leading-snug">
            {property.title}
          </h3>
          <div className="font-display text-2xl font-extrabold text-[#1F4E8C] pt-1 tabular-nums">
            {formattedPrice}
          </div>
        </div>

        <div className="pt-4 border-t border-[#E8EEF5] flex items-center justify-between gap-3">
          <div className="text-xs font-medium text-[#475569] tabular-nums flex items-center gap-2 truncate">
            <span>{property.areaBuilt || property.areaTotal} m²</span>
            <span aria-hidden="true">·</span>
            <span>{property.bedrooms} qtos</span>
            {property.suites > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span>{property.suites} suítes</span>
              </>
            )}
          </div>

          <a
            href={contactUrl}
            target={config.whatsappConfirmed ? '_blank' : undefined}
            rel={config.whatsappConfirmed ? 'noopener noreferrer' : undefined}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Conversar no WhatsApp sobre ${property.title}`}
            className="btn-fx p-2.5 min-w-[42px] min-h-[42px] rounded-full flex items-center justify-center bg-[#0A1628] text-white hover:bg-[#1F4E8C] shadow-sm shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#D8B46E]" />
          </a>
        </div>
      </div>
    </SpotlightCard>
  );
};
