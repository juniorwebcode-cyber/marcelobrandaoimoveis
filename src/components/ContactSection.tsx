import React, { useState } from 'react';
import { BrokerConfig } from '../types';
import { MapPin, CheckCircle2, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_PROFILE } from '../services/firebaseService';
import { OfficialInstagramIcon, OfficialWhatsAppIcon } from './FloatingSocialButtons';
import { RevealBlock } from './MotionPrimitives';

interface ContactSectionProps {
  config: BrokerConfig;
  onLeadSubmit: (lead: {
    name: string;
    phone: string;
    email: string;
    message: string;
    interestType: string;
    sourcePage: string;
  }) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  config,
  onLeadSubmit,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [interestType, setInterestType] = useState('Comprar Imóvel');
  const [submitted, setSubmitted] = useState(false);

  const whatsappNumber = config.phone.replace(/\D/g, '');
  const whatsappUrl =
    config.whatsappConfirmed && whatsappNumber
      ? `https://wa.me/55${whatsappNumber}?text=Ol%C3%A1%20Marcelo%2C%20vim%20pelo%20site%20e%20gostaria%20de%20conversar%20sobre%20im%C3%B3veis%20em%20Sobral.`
      : `tel:+55${whatsappNumber}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLeadSubmit({
      name,
      phone,
      email,
      message,
      interestType,
      sourcePage: 'Contato Site',
    });
    setSubmitted(true);
  };

  return (
    <section
      id="atendimento"
      className="py-20 lg:py-28 px-6 lg:px-12 bg-white border-t border-[#D5DFEB]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Info */}
        <RevealBlock className="lg:col-span-5 space-y-7">
          <div className="space-y-3">
            <div className="text-xs font-semibold tracking-[0.18em] text-[#1F4E8C] uppercase">
              Atendimento Direto
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1628] leading-[1.1] [text-wrap:balance]">
              Encontre seu próximo imóvel em{' '}
              <span className="font-serif-accent italic font-semibold text-[#C49A52]">
                Sobral
              </span>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
              Fale direto no WhatsApp ou envie sua mensagem para saber mais sobre casas, aluguéis e lotes no Boa Vizinhança Colina.
            </p>
          </div>

          <div className="space-y-3.5 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-fx flex items-center space-x-4 p-5 rounded-2xl bg-[#0A1628] text-white hover:bg-[#1F4E8C] shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <OfficialWhatsAppIcon className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-[#D8B46E] font-medium">
                  WhatsApp Direto
                </div>
                <div className="font-display text-xl sm:text-2xl font-bold tabular-nums">
                  {config.phone}
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#D8B46E] shrink-0" />
            </a>

            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-fx flex items-center space-x-4 p-5 rounded-2xl bg-[#F4F7FB] border border-[#D5DFEB] text-[#0A1628] hover:border-[#1F4E8C]"
            >
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border border-[#D5DFEB] shrink-0">
                <OfficialInstagramIcon className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-[#64748B]">Instagram Oficial</div>
                <div className="font-display text-base sm:text-lg font-bold truncate">
                  {INSTAGRAM_PROFILE.handle}
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#1F4E8C] shrink-0" />
            </a>

            <div className="bg-[#F4F7FB] border border-[#D5DFEB] rounded-2xl p-6 space-y-3.5 text-sm text-[#0A1628]">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-[#C49A52] shrink-0" />
                <span className="font-medium">{config.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <ShieldCheck className="w-5 h-5 text-[#1F4E8C] shrink-0" />
                <span className="font-medium">
                  {config.creci} · {config.name}
                </span>
              </div>
            </div>
          </div>
        </RevealBlock>

        {/* Right Form */}
        <RevealBlock
          delay={0.08}
          className="lg:col-span-7 bg-[#F4F7FB] border border-[#D5DFEB] rounded-3xl p-7 sm:p-10"
        >
          {submitted ? (
            <div className="py-16 text-center space-y-4">
              <CheckCircle2 className="w-16 h-16 text-[#1F4E8C] mx-auto" />
              <h3 className="font-display text-3xl font-bold text-[#0A1628]">
                Mensagem Recebida
              </h3>
              <p className="text-sm text-[#475569] max-w-md mx-auto">
                Obrigado pelo contato. {config.name} retornará em breve para apresentar as melhores oportunidades em Sobral.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h3 className="font-display text-2xl font-bold text-[#0A1628]">
                Envie sua Mensagem
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                    Seu Nome
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nome completo"
                    className="w-full bg-white border border-[#D5DFEB] rounded-xl p-3.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                    WhatsApp / Telefone
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(88) 99999-9999"
                    className="w-full bg-white border border-[#D5DFEB] rounded-xl p-3.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                    E-mail
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full bg-white border border-[#D5DFEB] rounded-xl p-3.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                    Objetivo
                  </label>
                  <select
                    value={interestType}
                    onChange={(e) => setInterestType(e.target.value)}
                    className="w-full bg-white border border-[#D5DFEB] rounded-xl p-3.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C]"
                  >
                    <option value="Comprar Imóvel">Comprar Imóvel</option>
                    <option value="Alugar Imóvel">Alugar Imóvel</option>
                    <option value="Vender meu Imóvel">Vender meu Imóvel</option>
                    <option value="Lote Boa Vizinhança Colina">Lote Boa Vizinhança Colina</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                  Mensagem
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Conte qual tipo de imóvel, aluguel ou lote você procura em Sobral..."
                  className="w-full bg-white border border-[#D5DFEB] rounded-xl p-3.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#1F4E8C]"
                />
              </div>

              <button
                type="submit"
                className="btn-fx w-full bg-[#0A1628] text-white py-4 rounded-full text-xs font-semibold tracking-[0.06em] hover:bg-[#1F4E8C] cursor-pointer shadow-sm"
              >
                Enviar Mensagem com Segurança
              </button>

              <p className="text-xs text-center text-[#64748B]">
                Suas informações são tratadas com confidencialidade em conformidade com a LGPD.
              </p>
            </form>
          )}
        </RevealBlock>
      </div>
    </section>
  );
};
