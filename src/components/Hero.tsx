import React, { useState, useEffect, useMemo } from 'react';
import { BrokerConfig, Property } from '../types';
import {
  Search,
  ArrowRight,
  SlidersHorizontal,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import { GENERATED_PROPERTY_PHOTOS, INSTAGRAM_PROFILE } from '../services/firebaseService';

interface HeroProps {
  config: BrokerConfig;
  properties: Property[];
  onSearchSubmit: (filters: {
    purpose: string;
    type: string;
    query: string;
    city: string;
    minBedrooms?: number;
    maxPrice?: number;
  }) => void;
  onSelectProperty?: (property: Property) => void;
}

interface SlideItem {
  url: string;
  title: string;
  location: string;
  property?: Property;
}

export const Hero: React.FC<HeroProps> = ({
  config,
  properties,
  onSearchSubmit,
  onSelectProperty,
}) => {
  const [purpose, setPurpose] = useState('venda');
  const [type, setType] = useState('todos');
  const [city, setCity] = useState('todos');
  const [query, setQuery] = useState('');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [minBedrooms, setMinBedrooms] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(0);

  const slides: SlideItem[] = useMemo(() => {
    const heroBase: SlideItem = {
      url: GENERATED_PROPERTY_PHOTOS.skyline,
      title: 'Sobral & Serra da Meruoca',
      location: 'Sobral · Ceará',
    };
    const publishedSlides = properties
      .filter((p) => p.status === 'publicado' && p.photos.length > 0)
      .map((p) => ({
        url: p.photos.find((ph) => ph.isCover)?.publicUrl || p.photos[0].publicUrl,
        title: p.title,
        location: `${p.neighborhood} · ${p.city}`,
        property: p,
      }));

    return [heroBase, ...publishedSlides];
  }, [properties]);

  const [currentSlideIdx, setCurrentSlideIdx] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = window.setInterval(() => {
      setCurrentSlideIdx((prev) => (prev + 1) % slides.length);
    }, 6200);
    return () => window.clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    if (currentSlideIdx >= slides.length) {
      setCurrentSlideIdx(0);
    }
  }, [slides.length, currentSlideIdx]);

  const currentSlide = slides[currentSlideIdx] || slides[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit({
      purpose,
      type,
      query,
      city,
      minBedrooms: minBedrooms || undefined,
      maxPrice: maxPrice || undefined,
    });
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[94vh] flex flex-col justify-between pt-28 sm:pt-32 pb-10 px-4 sm:px-6 lg:px-12 bg-[#0A1628] overflow-hidden text-white"
    >
      {/* Background Video or Lightweight Opacity Crossfade Slideshow */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {config.entryVideoUrl ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={config.entryPosterUrl || GENERATED_PROPERTY_PHOTOS.skyline}
            className="w-full h-full object-cover opacity-55"
          >
            <source src={config.entryVideoUrl} type="video/mp4" />
          </video>
        ) : (
          slides.map((slide, idx) => (
            <img
              key={slide.url + idx}
              src={slide.url}
              alt={slide.title}
              referrerPolicy="no-referrer"
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                idx === currentSlideIdx ? 'opacity-55' : 'opacity-0'
              }`}
            />
          ))
        )}

        {/* Measured Navy Contrast Scrim for WCAG AA */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,22,40,0.82) 0%, rgba(10,22,40,0.56) 46%, rgba(10,22,40,0.86) 85%, #0A1628 100%)',
          }}
        />
      </div>

      {/* Main Centered Editorial Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full my-auto pt-4 space-y-6 sm:space-y-8 text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.14em] text-[#E8CF96]">
          <span>Sobral - CE</span>
          <span aria-hidden="true">·</span>
          <span className="text-white">{config.creci}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#CBD5E1]">{INSTAGRAM_PROFILE.handle}</span>
        </div>

        <h1
          className="font-display font-bold text-white tracking-[-0.03em] leading-[1.06] max-w-4xl mx-auto [text-wrap:balance]"
          style={{ fontSize: 'clamp(2.35rem, 5.4vw, 4.75rem)' }}
        >
          Transformo oportunidades em{' '}
          <span className="font-serif-accent italic font-semibold text-[#D8B46E]">
            conquistas
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-sm sm:text-base lg:text-lg text-[#E2E8F0] font-normal leading-relaxed">
          Compra, aluguel, venda e lotes em bairros inteligentes de Sobral-CE — incluindo o lançamento <strong className="text-white">Boa Vizinhança Colina</strong>. Encontre seu próximo imóvel com assessoria segura.
        </p>

        {/* Crisp White Search Card resting on Midnight Navy Hero */}
        <div className="w-full max-w-4xl mx-auto mt-6 bg-white text-[#0F172A] shadow-[0_28px_64px_-22px_rgba(0,0,0,0.48)] border border-[#D5DFEB] rounded-3xl p-5 sm:p-7 text-left">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8EEF5] pb-3.5">
              <div className="flex items-center gap-1.5 text-xs">
                {[
                  { id: 'venda', label: 'Comprar' },
                  { id: 'aluguel', label: 'Alugar' },
                  { id: 'todos', label: 'Todos' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPurpose(opt.id)}
                    className={`btn-fx px-4 py-2 rounded-full font-semibold cursor-pointer whitespace-nowrap ${
                      purpose === opt.id
                        ? 'bg-[#0A1628] text-white shadow-sm'
                        : 'bg-[#F4F7FB] text-[#475569] hover:text-[#0A1628]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowMoreFilters(!showMoreFilters)}
                className="btn-fx inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F4F7FB] border border-[#D5DFEB] text-xs font-medium text-[#334155] hover:text-[#1F4E8C] hover:border-[#1F4E8C] cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{showMoreFilters ? 'Menos filtros' : 'Mais filtros'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                  Região / Cidade
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#F4F7FB] border border-[#D5DFEB] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C]"
                >
                  <option value="todos">Sobral e Região</option>
                  <option value="Sobral">Sobral</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                  Tipologia
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-[#F4F7FB] border border-[#D5DFEB] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C]"
                >
                  <option value="todos">Todos os Tipos</option>
                  <option value="casa">Casa Contemporânea</option>
                  <option value="terreno">Lote / Bairro Inteligente</option>
                  <option value="apartamento">Apartamento</option>
                  <option value="comercial">Comercial / Investimento</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                  Bairro ou Código
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ex: Boa Vizinhança, Junco, MB-101"
                    className="w-full bg-[#F4F7FB] border border-[#D5DFEB] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C] pr-11"
                  />
                  <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B] pointer-events-none" />
                </div>
              </div>
            </div>

            {showMoreFilters && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E8EEF5]">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                    Dormitórios Mínimos
                  </label>
                  <select
                    value={minBedrooms}
                    onChange={(e) => setMinBedrooms(Number(e.target.value))}
                    className="w-full bg-[#F4F7FB] border border-[#D5DFEB] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C]"
                  >
                    <option value={0}>Qualquer quantidade</option>
                    <option value={2}>2+ dormitórios</option>
                    <option value={3}>3+ dormitórios</option>
                    <option value={4}>4+ dormitórios</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                    Investimento Máximo
                  </label>
                  <select
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full bg-[#F4F7FB] border border-[#D5DFEB] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C]"
                  >
                    <option value={0}>Sem limite definido</option>
                    <option value={100000}>Até R$ 100.000 (Lotes)</option>
                    <option value={350000}>Até R$ 350.000</option>
                    <option value={650000}>Até R$ 650.000</option>
                    <option value={1200000}>Até R$ 1.200.000</option>
                  </select>
                </div>
              </div>
            )}

            <div className="pt-1 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#64748B] tabular-nums">
                {INSTAGRAM_PROFILE.postsCount} publicações · {INSTAGRAM_PROFILE.followersDisplay} seguidores no Instagram
              </span>
              <button
                type="submit"
                className="btn-fx w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#0A1628] text-white px-8 py-3.5 rounded-full text-xs font-semibold tracking-[0.06em] hover:bg-[#1F4E8C] shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>Encontre seu Próximo Imóvel</span>
                <ArrowRight className="w-4 h-4 text-[#D8B46E]" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Slide Controls + Scroll Cue */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#CBD5E1]">
        <div className="flex items-center gap-4">
          {slides.length > 1 && (
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Destaques de Sobral">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Ver slide ${i + 1}`}
                  onClick={() => setCurrentSlideIdx(i)}
                  className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                    i === currentSlideIdx
                      ? 'w-8 bg-[#D8B46E]'
                      : 'w-2.5 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          )}
          {currentSlide.property && onSelectProperty ? (
            <button
              type="button"
              onClick={() => onSelectProperty(currentSlide.property!)}
              className="inline-flex items-center gap-1.5 text-left hover:text-[#D8B46E] transition-colors cursor-pointer"
            >
              <span className="font-semibold text-white">{currentSlide.title}</span>
              <span aria-hidden="true">·</span>
              <span>{currentSlide.location}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D8B46E]" />
            </button>
          ) : (
            <span>
              <strong className="text-white">{currentSlide.title}</strong> · {currentSlide.location}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            const el = document.getElementById('portfolio');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="hidden sm:inline-flex items-center gap-2 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
        >
          <span>Explorar portfólio</span>
          <ChevronDown className="w-4 h-4 text-[#D8B46E]" />
        </button>
      </div>
    </section>
  );
};
