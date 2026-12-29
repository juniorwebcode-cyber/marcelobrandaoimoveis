import React, { useState } from 'react';
import { BrokerConfig } from '../types';
import { Lock, Instagram, MessageCircle, X, ExternalLink } from 'lucide-react';
import { BrandLogoMark } from './BrandLogoMark';
import { INSTAGRAM_PROFILE } from '../services/firebaseService';

interface FooterProps {
  config: BrokerConfig;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ config, onOpenAdmin }) => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const whatsappNumber = config.phone.replace(/\D/g, '');
  const contactUrl =
    config.whatsappConfirmed && whatsappNumber
      ? `https://wa.me/55${whatsappNumber}?text=Ol%C3%A1%20Marcelo%2C%20vim%20pelo%20site%20e%20gostaria%20de%20conversar%20sobre%20im%C3%B3veis%20em%20Sobral.`
      : `tel:+55${whatsappNumber}`;

  return (
    <footer className="bg-[#0A1628] text-white pt-20 pb-12 px-6 lg:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Signature Header */}
        <div className="border-b border-white/10 pb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 sm:gap-5">
              {config.logoUrl ? (
                <img
                  src={config.logoUrl}
                  alt=""
                  decoding="async"
                  className="h-14 sm:h-16 w-auto object-contain shrink-0"
                />
              ) : (
                <BrandLogoMark
                  variant="dark"
                  className="w-12 h-12 sm:w-16 sm:h-16 shrink-0"
                />
              )}
              <div
                className="font-display font-bold text-white tracking-tight leading-none"
                style={{ fontSize: 'clamp(1.9rem, 4.8vw, 3.8rem)' }}
              >
                {config.name.toUpperCase()}
              </div>
            </div>
            <div className="text-xs uppercase tracking-[0.22em] text-[#D8B46E] mt-3 font-semibold">
              Compra • Aluguel • Venda · Sobral-CE · {config.creci}
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="btn-fx inline-flex items-center space-x-2 bg-white/5 border border-white/15 px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] text-[#CBD5E1] hover:border-[#D8B46E] hover:text-white cursor-pointer self-start md:self-auto"
          >
            <Lock className="w-3.5 h-3.5 text-[#D8B46E]" />
            <span>Admin</span>
          </button>
        </div>

        {/* Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-sm text-[#CBD5E1]">
          <div className="space-y-3 md:col-span-2">
            <h4 className="font-display text-lg text-white font-semibold">
              Atuação em Sobral - Ceará
            </h4>
            <p className="font-light text-[#94A3B8] max-w-md leading-relaxed">
              {config.experience}. Especialista em residências contemporâneas, locações e lotes no bairro inteligente Boa Vizinhança Colina.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#94A3B8]">
              <a
                href={INSTAGRAM_PROFILE.threadsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#D8B46E] transition-colors"
              >
                <span>Threads {INSTAGRAM_PROFILE.handle}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-display text-lg text-white font-semibold">
              Contato Direto
            </h4>
            <ul className="space-y-2 font-light text-[#CBD5E1] tabular-nums">
              <li>{config.phone}</li>
              {config.email && <li>{config.email}</li>}
              <li>{config.address}</li>
              <li className="text-[#D8B46E] text-xs font-medium">{config.creci}</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-display text-lg text-white font-semibold">
              Canais Oficiais
            </h4>
            <div className="flex items-center space-x-3 pt-1">
              <a
                href={config.instagramUrl || INSTAGRAM_PROFILE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fx p-3 rounded-full bg-white/5 border border-white/15 hover:border-[#D8B46E] text-white"
                aria-label="Instagram oficial"
              >
                <Instagram className="w-5 h-5 text-[#D8B46E]" />
              </a>
              <a
                href={contactUrl}
                target={config.whatsappConfirmed ? '_blank' : undefined}
                rel={config.whatsappConfirmed ? 'noopener noreferrer' : undefined}
                className="btn-fx p-3 rounded-full bg-white/5 border border-white/15 hover:border-[#25D366] text-white"
                aria-label="WhatsApp ou telefone"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#94A3B8] gap-4">
          <div>
            © {new Date().getFullYear()} {config.name} ({config.creci}). Todos os direitos reservados.
          </div>
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="underline decoration-[#D8B46E]/50 hover:text-white transition-colors cursor-pointer"
          >
            Política de Privacidade (LGPD)
          </button>
        </div>
      </div>

      {/* LGPD Privacy Notice Modal */}
      {privacyOpen && (
        <div className="fixed inset-0 z-50 bg-[#0A1628]/80 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-white border border-[#D5DFEB] rounded-2xl max-w-lg w-full p-8 space-y-4 shadow-2xl relative text-[#0F172A]">
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              className="absolute right-4 top-4 p-2 rounded-full text-[#475569] hover:text-[#0A1628] hover:bg-[#F4F7FB] cursor-pointer"
              aria-label="Fechar política de privacidade"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display text-2xl font-bold text-[#0A1628]">
              Política de Privacidade e LGPD
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Os dados enviados através dos formulários de contato e agendamento de visitas são utilizados exclusivamente para atendimento personalizado por {config.name} ({config.creci}) referente aos imóveis de interesse.
            </p>
            <p className="text-sm text-[#475569] leading-relaxed">
              Não compartilhamos informações pessoais com terceiros sem autorização. Você pode solicitar a atualização ou exclusão dos seus dados a qualquer momento pelo telefone {config.phone}.
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};
