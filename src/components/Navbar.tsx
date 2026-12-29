import React, { useState, useEffect } from 'react';
import { BrokerConfig } from '../types';
import { MessageCircle, Menu, X, Lock, Phone } from 'lucide-react';
import { BrandLogoMark } from './BrandLogoMark';

interface NavbarProps {
  config: BrokerConfig;
  onOpenAdmin: () => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  config,
  onOpenAdmin,
  activeSection,
  setActiveSection,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 36);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappNumber = config.phone.replace(/\D/g, '');
  const contactUrl =
    config.whatsappConfirmed && whatsappNumber
      ? `https://wa.me/55${whatsappNumber}?text=Ol%C3%A1%20Marcelo%2C%20vim%20pelo%20seu%20site%20e%20gostaria%20de%20conhecer%20os%20im%C3%B3veis%20dispon%C3%ADveis%20em%20Sobral.`
      : `tel:+55${whatsappNumber}`;

  const navItems = [
    { id: 'portfolio', label: 'Imóveis' },
    { id: 'instagram', label: 'Instagram' },
    { id: 'regioes', label: 'Regiões' },
    { id: 'assessoria', label: 'Consultoria' },
    { id: 'sobre', label: 'Sobre' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white border-b border-[#D5DFEB] py-3 shadow-[0_6px_24px_-16px_rgba(10,22,40,0.22)]'
          : 'bg-[#F4F7FB]/95 border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Exclusive Transparent Emblem + Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="inline-flex items-center gap-2.5 group cursor-pointer whitespace-nowrap shrink-0"
        >
          {config.logoUrl ? (
            <img
              src={config.logoUrl}
              alt=""
              decoding="async"
              className="h-9 w-auto object-contain shrink-0"
            />
          ) : (
            <BrandLogoMark className="w-9 h-9 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          )}
          <span className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#0A1628] group-hover:text-[#1F4E8C] transition-colors whitespace-nowrap">
            {config.name.toUpperCase()}
          </span>
        </button>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-[#334155]"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`group relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeSection === item.id
                  ? 'text-[#0A1628] font-semibold'
                  : 'hover:text-[#1F4E8C]'
              }`}
            >
              <span>{item.label}</span>
              <span
                className={`absolute left-0 bottom-0 h-[2px] rounded-full bg-[#C49A52] transition-all duration-200 ${
                  activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={contactUrl}
            target={config.whatsappConfirmed ? '_blank' : undefined}
            rel={config.whatsappConfirmed ? 'noopener noreferrer' : undefined}
            className="btn-fx hidden sm:inline-flex items-center gap-2 bg-[#0A1628] text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-[0.04em] hover:bg-[#1F4E8C] shadow-sm whitespace-nowrap shrink-0"
          >
            {config.whatsappConfirmed ? (
              <MessageCircle className="w-3.5 h-3.5 text-[#D8B46E]" />
            ) : (
              <Phone className="w-3.5 h-3.5 text-[#D8B46E]" />
            )}
            <span>Falar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="btn-fx lg:hidden p-2.5 min-w-[44px] min-h-[44px] rounded-full border border-[#D5DFEB] bg-white flex items-center justify-center text-[#0A1628] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#D5DFEB] px-6 py-5 flex flex-col space-y-1 shadow-xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="text-left text-sm font-medium py-3.5 min-h-[44px] border-b border-[#E8EEF5] text-[#0A1628] hover:text-[#1F4E8C] transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick('atendimento')}
            className="text-left text-sm font-medium py-3.5 min-h-[44px] border-b border-[#E8EEF5] text-[#0A1628] hover:text-[#1F4E8C] transition-colors"
          >
            Contato
          </button>
          <div className="pt-4 flex items-center justify-between gap-3">
            <a
              href={contactUrl}
              target={config.whatsappConfirmed ? '_blank' : undefined}
              rel={config.whatsappConfirmed ? 'noopener noreferrer' : undefined}
              className="btn-fx flex-1 inline-flex items-center justify-center gap-2 bg-[#0A1628] text-white py-3.5 rounded-full text-xs font-semibold"
            >
              <MessageCircle className="w-4 h-4 text-[#D8B46E]" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="btn-fx inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full border border-[#D5DFEB] text-xs font-semibold text-[#334155]"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
