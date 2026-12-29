import React, { useState, useMemo, useEffect } from 'react';
import { Property, BrokerConfig } from '../types';
import { PropertyCard } from './PropertyCard';
import { Search, RotateCcw } from 'lucide-react';
import { RevealBlock } from './MotionPrimitives';

export interface PropertySearchFilters {
  purpose: string;
  type: string;
  query: string;
  city: string;
  minBedrooms?: number;
  maxPrice?: number;
}

interface PropertyListProps {
  properties: Property[];
  config: BrokerConfig;
  onSelectProperty: (property: Property) => void;
  initialFilters?: PropertySearchFilters;
}

export const PropertyList: React.FC<PropertyListProps> = ({
  properties,
  config,
  onSelectProperty,
  initialFilters,
}) => {
  const [purpose, setPurpose] = useState(initialFilters?.purpose || 'todos');
  const [type, setType] = useState(initialFilters?.type || 'todos');
  const [city, setCity] = useState(initialFilters?.city || 'todos');
  const [searchQuery, setSearchQuery] = useState(initialFilters?.query || '');
  const [minBedrooms, setMinBedrooms] = useState<number>(
    initialFilters?.minBedrooms || 0
  );
  const [maxPrice, setMaxPrice] = useState<number>(
    initialFilters?.maxPrice || 0
  );
  const [sortBy, setSortBy] = useState<
    'recent' | 'price_desc' | 'price_asc' | 'area_desc'
  >('recent');

  useEffect(() => {
    if (!initialFilters) return;
    setPurpose(initialFilters.purpose || 'todos');
    setType(initialFilters.type || 'todos');
    setCity(initialFilters.city || 'todos');
    setSearchQuery(initialFilters.query || '');
    setMinBedrooms(initialFilters.minBedrooms || 0);
    setMaxPrice(initialFilters.maxPrice || 0);
  }, [initialFilters]);

  const publishedProperties = useMemo(() => {
    return properties.filter((p) => p.status === 'publicado');
  }, [properties]);

  const filteredProperties = useMemo(() => {
    const filtered = publishedProperties.filter((p) => {
      if (purpose !== 'todos' && p.purpose !== purpose) return false;
      if (type !== 'todos' && p.type !== type) return false;
      if (city !== 'todos' && p.city.toLowerCase() !== city.toLowerCase())
        return false;
      if (minBedrooms > 0 && p.bedrooms < minBedrooms) return false;
      if (maxPrice > 0 && p.price !== null && p.price > maxPrice) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(q);
        const matchCode = p.code.toLowerCase().includes(q);
        const matchNeighborhood = p.neighborhood.toLowerCase().includes(q);
        const matchCity = p.city.toLowerCase().includes(q);
        if (!matchTitle && !matchCode && !matchNeighborhood && !matchCity)
          return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price_desc') return (b.price || 0) - (a.price || 0);
      if (sortBy === 'price_asc')
        return (
          (a.price || Number.MAX_SAFE_INTEGER) -
          (b.price || Number.MAX_SAFE_INTEGER)
        );
      if (sortBy === 'area_desc')
        return (b.areaTotal || b.areaBuilt) - (a.areaTotal || a.areaBuilt);
      return (a.order || 0) - (b.order || 0);
    });
  }, [
    publishedProperties,
    purpose,
    type,
    city,
    minBedrooms,
    maxPrice,
    searchQuery,
    sortBy,
  ]);

  const handleResetFilters = () => {
    setPurpose('todos');
    setType('todos');
    setCity('todos');
    setSearchQuery('');
    setMinBedrooms(0);
    setMaxPrice(0);
    setSortBy('recent');
  };

  return (
    <section
      id="portfolio"
      className="py-20 lg:py-28 px-6 lg:px-12 bg-white border-t border-[#D5DFEB]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#E8EEF5] pb-8 gap-6">
          <div className="space-y-2.5">
            <div className="text-xs font-semibold tracking-[0.18em] text-[#1F4E8C] uppercase">
              Investimentos Disponíveis
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1628] [text-wrap:balance]">
              Imóveis &amp; Lotes em{' '}
              <span className="font-serif-accent italic font-semibold text-[#C49A52]">
                Sobral - CE
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-medium text-[#64748B] mr-1 tabular-nums">
              {filteredProperties.length}{' '}
              {filteredProperties.length === 1 ? 'imóvel' : 'imóveis'}
            </span>
            {['todos', 'venda', 'aluguel'].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPurpose(p)}
                className={`btn-fx px-5 py-2.5 rounded-full text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                  purpose === p
                    ? 'bg-[#0A1628] text-white border-[#0A1628] shadow-sm'
                    : 'bg-[#F4F7FB] text-[#475569] border-[#D5DFEB] hover:border-[#1F4E8C]'
                }`}
              >
                {p === 'todos' ? 'Todos' : p === 'venda' ? 'Venda' : 'Locação'}
              </button>
            ))}
          </div>
        </RevealBlock>

        <div className="bg-[#F4F7FB] p-5 sm:p-6 border border-[#D5DFEB] rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1.5">
              Buscar por Bairro ou Código
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ex: Boa Vizinhança, Junco, MB-101"
                className="w-full bg-white border border-[#D5DFEB] rounded-xl px-4 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C] pl-10"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1.5">
              Tipologia
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-white border border-[#D5DFEB] rounded-xl px-4 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C]"
            >
              <option value="todos">Todos os Tipos</option>
              <option value="casa">Casa / Sobrado</option>
              <option value="apartamento">Apartamento</option>
              <option value="terreno">Terreno</option>
              <option value="comercial">Comercial</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1.5">
              Cidade
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-white border border-[#D5DFEB] rounded-xl px-4 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C]"
            >
              <option value="todos">Sobral e Região</option>
              <option value="Sobral">Sobral</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1.5">
              Ordenar por
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="w-full bg-white border border-[#D5DFEB] rounded-xl px-4 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C]"
            >
              <option value="recent">Mais Recentes</option>
              <option value="price_desc">Maior Valor</option>
              <option value="price_asc">Menor Valor</option>
              <option value="area_desc">Maior Área</option>
            </select>
          </div>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                config={config}
                onSelect={onSelectProperty}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#F4F7FB] border border-[#D5DFEB] rounded-2xl p-10 space-y-5">
            <h3 className="font-display text-2xl font-bold text-[#0A1628]">
              {publishedProperties.length === 0
                ? 'Novas Oportunidades em Preparação'
                : 'Nenhum imóvel encontrado com estes critérios'}
            </h3>
            <p className="text-sm text-[#475569] max-w-md mx-auto">
              {publishedProperties.length === 0
                ? 'Em breve publicaremos novas opções em Sobral-CE. Fale diretamente com Marcelo Brandão.'
                : 'Ajuste os filtros aplicados ou limpe a busca para visualizar todo o portfólio disponível.'}
            </p>
            {publishedProperties.length > 0 && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn-fx inline-flex items-center gap-2 border border-[#0A1628] text-[#0A1628] px-7 py-3 rounded-full text-xs font-semibold hover:bg-[#0A1628] hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Limpar Filtros</span>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
