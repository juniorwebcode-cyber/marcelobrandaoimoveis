import React, { useState } from 'react';
import { BrokerConfig } from '../types';
import {
  ArrowUpRight,
  Building2,
  KeyRound,
  Award,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { DEFAULT_BROKER_PHOTO, INSTAGRAM_PROFILE } from '../services/firebaseService';
import { OfficialInstagramIcon, OfficialWhatsAppIcon } from './FloatingSocialButtons';
import { SpotlightCard } from './SpotlightCard';
import { RevealBlock } from './MotionPrimitives';

interface InstagramShowcaseProps {
  config: BrokerConfig;
}

const HIGHLIGHT_ICONS: Record<string, React.FC<{ className?: string }>> = {
  boavizinhanca: Sparkles,
  casas: Building2,
  compraevenda: KeyRound,
  conquistas: Award,
};

export const InstagramShowcase: React.FC<InstagramShowcaseProps> = ({ config }) => {
  const [activeId, setActiveId] = useState(INSTAGRAM_PROFILE.highlights[0].id);
  const activeHighlight =
    INSTAGRAM_PROFILE.highlights.find((h) => h.id === activeId) ||
    INSTAGRAM_PROFILE.highlights[0];

  const whatsappNumber = config.phone.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/55${whatsappNumber}?text=Ol%C3%A1%20Marcelo%2C%20vim%20do%20site%20pela%20se%C3%A7%C3%A3o%20do%20Instagram%20e%20quero%20saber%20sobre%20os%20im%C3%B3veis%20em%20Sobral.`;

  return (
    <section
      id="instagram"
      className="py-20 lg:py-28 px-6 lg:px-12 bg-[#0A1628] text-white bg-arch-grid-dark overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <div className="text-xs font-semibold tracking-[0.18em] text-[#D8B46E] uppercase">
              Conectado ao Instagram Oficial
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white [text-wrap:balance]">
              Oportunidades em Sobral em{' '}
              <span className="font-serif-accent italic font-semibold text-[#D8B46E]">
                tempo real
              </span>
            </h2>
          </div>

          <a
            href={INSTAGRAM_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fx inline-flex items-center gap-2.5 bg-white text-[#0A1628] px-6 py-3.5 rounded-full text-xs font-semibold hover:bg-[#D8B46E] hover:text-[#0A1628] self-start lg:self-auto whitespace-nowrap"
          >
            <OfficialInstagramIcon className="w-4 h-4 shrink-0" />
            <span>Seguir {INSTAGRAM_PROFILE.handle}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </RevealBlock>

        {/* Main Asymmetric Hub Matching Exact @marcelobrandao.corretor Data */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Verified-look Profile Card (5 cols) */}
          <SpotlightCard
            spotlightColor="rgba(216, 180, 110, 0.16)"
            className="lg:col-span-5 bg-[#112442] border border-white/10 rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-8"
          >
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-[3px] rounded-full bg-gradient-to-tr from-[#C49A52] via-[#E8CF96] to-[#2C67B5] shrink-0">
                  <img
                    src={config.brokerPhoto || DEFAULT_BROKER_PHOTO}
                    alt={config.name}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover object-[50%_15%] border-2 border-[#0A1628]"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-lg font-bold text-white truncate">
                    {INSTAGRAM_PROFILE.handle}
                  </div>
                  <div className="text-xs text-[#CBD5E1] mt-0.5">
                    {INSTAGRAM_PROFILE.category}
                  </div>
                  <div className="text-xs text-[#D8B46E] font-semibold mt-1">
                    {config.creci} · Sobral-CE
                  </div>
                </div>
              </div>

              {/* Exact Stats from Instagram Screenshot */}
              <div className="grid grid-cols-3 border-y border-white/10 py-4 text-center tabular-nums">
                <div>
                  <div className="font-display text-2xl font-bold text-white">
                    {INSTAGRAM_PROFILE.postsCount}
                  </div>
                  <div className="text-xs text-[#94A3B8]">posts</div>
                </div>
                <div className="border-x border-white/10">
                  <div className="font-display text-2xl font-bold text-white">
                    {INSTAGRAM_PROFILE.followersDisplay}
                  </div>
                  <div className="text-xs text-[#94A3B8]">seguidores</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-white">
                    {INSTAGRAM_PROFILE.followingCount}
                  </div>
                  <div className="text-xs text-[#94A3B8]">seguindo</div>
                </div>
              </div>

              {/* Exact Bio Alignment */}
              <div className="space-y-2 text-sm text-[#E2E8F0] leading-relaxed">
                <p className="font-semibold text-white">
                  {INSTAGRAM_PROFILE.displayName}
                </p>
                <p>Transformo oportunidades em conquistas</p>
                <p>{config.creci}</p>
                <p>Compra • Aluguel • Venda</p>
                <p className="text-[#D8B46E] font-medium">
                  Encontre seu próximo imóvel
                </p>
              </div>
            </div>

            {/* Official Links Row */}
            <div className="relative z-10 space-y-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fx w-full inline-flex items-center justify-center gap-2 bg-[#1F4E8C] hover:bg-[#2C67B5] text-white py-3.5 rounded-full text-xs font-semibold"
              >
                <OfficialWhatsAppIcon className="w-4 h-4" />
                <span>wa.me/55{INSTAGRAM_PROFILE.whatsappRaw}</span>
              </a>

              <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#CBD5E1] pt-1">
                <a
                  href={INSTAGRAM_PROFILE.threadsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#D8B46E] transition-colors"
                >
                  <span>Threads: {INSTAGRAM_PROFILE.handle}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </SpotlightCard>

          {/* Right: Interactive Highlights Explorer (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            {/* Highlight Ring Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {INSTAGRAM_PROFILE.highlights.map((item) => {
                const Icon = HIGHLIGHT_ICONS[item.id] || Building2;
                const isActive = item.id === activeHighlight.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`btn-fx flex flex-col items-center gap-2.5 p-4 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#1F4E8C] border-[#D8B46E] text-white shadow-md'
                        : 'bg-[#112442] border-white/10 text-[#CBD5E1] hover:border-white/30'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center border ${
                        isActive
                          ? 'bg-[#0A1628] border-[#D8B46E] text-[#D8B46E]'
                          : 'bg-[#0A1628]/70 border-white/15 text-[#94A3B8]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold whitespace-nowrap">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Highlight Preview Card */}
            {activeHighlight.id === 'conquistas' ? (
              <div className="relative flex-1 min-h-[320px] sm:min-h-[340px] rounded-3xl overflow-hidden border border-white/10 bg-[#071120] grid grid-cols-1 sm:grid-cols-12 items-stretch group">
                <div className="sm:col-span-7 p-7 sm:p-9 flex flex-col justify-end space-y-3 order-2 sm:order-1">
                  <div className="text-xs font-semibold tracking-[0.16em] text-[#D8B46E] uppercase">
                    Destaque · {activeHighlight.label}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {activeHighlight.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#E2E8F0] leading-relaxed">
                    {activeHighlight.description}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={INSTAGRAM_PROFILE.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-fx inline-flex items-center gap-2 bg-white text-[#0A1628] px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-[#D8B46E]"
                    >
                      <span>Ver no Instagram</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="#portfolio"
                      className="btn-fx inline-flex items-center gap-2 bg-white/10 border border-white/25 text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-white/20"
                    >
                      <span>Explorar Imóveis</span>
                    </a>
                  </div>
                </div>
                <div className="sm:col-span-5 bg-[#0A1628] flex items-center justify-center p-4 sm:p-5 order-1 sm:order-2">
                  <div className="w-full max-w-[300px] sm:max-w-[320px] aspect-[741/800] rounded-2xl overflow-hidden bg-[#0A1628] border border-white/10 shadow-lg">
                    <img
                      src={config.brokerPhoto || DEFAULT_BROKER_PHOTO}
                      alt={activeHighlight.title}
                      referrerPolicy="no-referrer"
                      decoding="async"
                      className="w-full h-full object-contain object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative flex-1 min-h-[300px] sm:min-h-[340px] rounded-3xl overflow-hidden border border-white/10 group">
                <img
                  key={activeHighlight.id}
                  src={activeHighlight.image}
                  alt={activeHighlight.title}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(10,22,40,0.18) 0%, rgba(10,22,40,0.88) 78%, rgba(10,22,40,0.96) 100%)',
                  }}
                />
                <div className="relative z-10 h-full p-7 sm:p-9 flex flex-col justify-end space-y-3">
                  <div className="text-xs font-semibold tracking-[0.16em] text-[#D8B46E] uppercase">
                    Destaque · {activeHighlight.label}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {activeHighlight.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#E2E8F0] leading-relaxed max-w-xl">
                    {activeHighlight.description}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={INSTAGRAM_PROFILE.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-fx inline-flex items-center gap-2 bg-white text-[#0A1628] px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-[#D8B46E]"
                    >
                      <span>Ver no Instagram</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="#portfolio"
                      className="btn-fx inline-flex items-center gap-2 bg-white/10 border border-white/25 text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-white/20"
                    >
                      <span>Explorar Imóveis</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
