import React, { useState, useRef, useEffect } from 'react';
import { BrokerConfig, Property } from '../types';
import { X, Send, MessageCircle } from 'lucide-react';
import {
  OfficialInstagramIcon,
  OfficialWhatsAppIcon,
} from './FloatingSocialButtons';
import { INSTAGRAM_PROFILE } from '../services/firebaseService';

interface VirtualAssistantProps {
  config: BrokerConfig;
  properties: Property[];
}

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  showSocialLinks?: boolean;
}

const HELENA_PORTRAIT =
  '/src/assets/images/assistant_helena_portrait_1797272220200.jpg';

export const VirtualAssistant: React.FC<VirtualAssistantProps> = ({
  config,
  properties,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Olá! Eu sou a Helena, assistente digital de ${config.name}. Posso tirar dúvidas rápidas sobre compra, aluguel, venda ou lotes no Boa Vizinhança Colina em Sobral-CE e levar você direto para nossas redes sociais.`,
      showSocialLinks: true,
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && scrollEndRef.current) {
      scrollEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const whatsappNumber = config.phone.replace(/\D/g, '');
  const whatsappUrl =
    config.whatsappConfirmed && whatsappNumber
      ? `https://wa.me/55${whatsappNumber}?text=Ol%C3%A1%20Marcelo%2C%20conversei%20com%20a%20Helena%20no%20site%20e%20gostaria%20de%20atendimento.`
      : `tel:+55${whatsappNumber}`;

  const instagramUrl = config.instagramUrl || INSTAGRAM_PROFILE.url;
  const publishedCount = properties.filter((p) => p.status === 'publicado').length;

  const generateReply = (question: string): { text: string; showSocialLinks: boolean } => {
    const q = question.toLowerCase();

    if (
      q.includes('instagram') ||
      q.includes('rede') ||
      q.includes('whatsapp') ||
      q.includes('contato') ||
      q.includes('telefone') ||
      q.includes('falar')
    ) {
      return {
        text: `Será um prazer atender você diretamente! No Instagram (${config.instagram}) compartilhamos oportunidades e bastidores de Sobral, e pelo WhatsApp (${config.phone}) você fala direto com ${config.name}.`,
        showSocialLinks: true,
      };
    }

    if (
      q.includes('boa vizinh') ||
      q.includes('colina') ||
      q.includes('lote') ||
      q.includes('terreno') ||
      q.includes('parcela') ||
      q.includes('entrada')
    ) {
      return {
        text: `No Loteamento Boa Vizinhança Colina (o 1º bairro inteligente de Sobral), há lotes a partir de 150 m², valores a partir de R$ 59.250, entrada mínima de 6%, financiamento em até 120x e parcelas a partir de R$ 699 — com descontos especiais para servidores públicos! Chame no WhatsApp para ver a tabela completa.`,
        showSocialLinks: true,
      };
    }

    if (
      q.includes('visita') ||
      q.includes('agendar') ||
      q.includes('horário') ||
      q.includes('horario')
    ) {
      return {
        text: `As visitas em Sobral são personalizadas e agendadas conforme sua disponibilidade. Clique abaixo para alinhar o melhor horário direto no WhatsApp com ${config.name}.`,
        showSocialLinks: true,
      };
    }

    if (
      q.includes('regi') ||
      q.includes('sobral') ||
      q.includes('onde') ||
      q.includes('bairro') ||
      q.includes('moradas') ||
      q.includes('junco')
    ) {
      return {
        text: `Atuamos em Sobral-CE com destaque para o Boa Vizinhança Colina, região do Moradas dos Ventos 3, Junco e casas contemporâneas prontas. Quer receber opções sob medida no WhatsApp ou acompanhar no Instagram?`,
        showSocialLinks: true,
      };
    }

    if (
      q.includes('valor') ||
      q.includes('preço') ||
      q.includes('preco') ||
      q.includes('alug') ||
      q.includes('compr') ||
      q.includes('vend') ||
      q.includes('casa') ||
      q.includes('imóve') ||
      q.includes('imove')
    ) {
      return {
        text: `Trabalhamos com compra, aluguel e venda em Sobral-CE — temos atualmente ${publishedCount > 0 ? `${publishedCount} oportunidade(s) em destaque` : 'opções selecionadas'} além de lotes planejados. No WhatsApp enviamos fotos, valores e simulação rápida.`,
        showSocialLinks: true,
      };
    }

    if (
      q.includes('creci') ||
      q.includes('marcelo') ||
      q.includes('brand') ||
      q.includes('quem')
    ) {
      return {
        text: `${config.name} (${config.creci}) atua em compra, aluguel e venda de imóveis e bairros planejados em Sobral-CE com o propósito de transformar oportunidades em conquistas. Acompanhe em ${config.instagram} ou fale direto pelo WhatsApp!`,
        showSocialLinks: true,
      };
    }

    return {
      text: `Entendi! Para uma orientação rápida sobre imóveis, aluguéis ou lotes no Boa Vizinhança Colina em Sobral, fale diretamente com ${config.name} pelo WhatsApp ou confira as novidades no Instagram.`,
      showSocialLinks: true,
    };
  };

  const handleSend = (customText?: string) => {
    const text = (customText ?? input).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: 'u_' + Date.now(),
      sender: 'user',
      text,
    };

    const reply = generateReply(text);
    const botMsg: ChatMessage = {
      id: 'a_' + (Date.now() + 1),
      sender: 'assistant',
      text: reply.text,
      showSocialLinks: reply.showSocialLinks,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (!customText) setInput('');
  };

  const quickPrompts = [
    'Lotes Boa Vizinhança Colina',
    'Compra, aluguel e venda',
    'Como agendar uma visita?',
    'Instagram e WhatsApp',
  ];

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Abrir atendimento da assistente virtual Helena"
          className="btn-fx flex items-center gap-3 bg-white border border-[#D5DFEB] hover:border-[#1F4E8C] rounded-full p-1.5 sm:pr-5 shadow-[0_14px_34px_-10px_rgba(10,22,40,0.24)] cursor-pointer"
        >
          <img
            src={HELENA_PORTRAIT}
            alt="Helena - Assistente Virtual"
            referrerPolicy="no-referrer"
            decoding="async"
            className="w-11 h-11 rounded-full object-cover object-top border border-[#1F4E8C]/35 shrink-0"
          />
          <div className="hidden sm:block text-left pr-1">
            <div className="text-xs font-semibold text-[#0A1628] leading-tight">
              Helena · Assistente
            </div>
            <div className="text-[11px] text-[#1F4E8C] leading-tight mt-0.5">
              Dúvidas e redes sociais
            </div>
          </div>
          <MessageCircle className="sm:hidden w-4 h-4 text-[#1F4E8C] mr-1.5" />
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="Assistente Virtual Helena"
          className="w-[calc(100vw-2rem)] sm:w-[375px] bg-white border border-[#D5DFEB] rounded-3xl shadow-[0_24px_60px_-15px_rgba(10,22,40,0.28)] overflow-hidden flex flex-col"
        >
          {/* Header with Humanized Photo & Name */}
          <div className="bg-[#0A1628] text-white px-5 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={HELENA_PORTRAIT}
                alt="Helena"
                referrerPolicy="no-referrer"
                decoding="async"
                className="w-12 h-12 rounded-full object-cover object-top border border-[#D8B46E]/60 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display text-lg font-bold text-white leading-none truncate">
                  Helena
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[#D8B46E] font-medium mt-1 truncate">
                  Assistente · {config.name}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar assistente"
              className="btn-fx w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[#CBD5E1] hover:text-white hover:border-[#D8B46E] cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Conversation Messages */}
          <div className="p-4 space-y-3.5 max-h-[300px] overflow-y-auto bg-[#F4F7FB]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] px-4 py-3 text-xs sm:text-[13px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#1F4E8C] text-white rounded-2xl rounded-br-sm'
                      : 'bg-white border border-[#D5DFEB] text-[#0F172A] rounded-2xl rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.sender === 'assistant' && msg.showSocialLinks && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    <a
                      href={whatsappUrl}
                      target={config.whatsappConfirmed ? '_blank' : undefined}
                      rel={config.whatsappConfirmed ? 'noopener noreferrer' : undefined}
                      className="btn-fx inline-flex items-center gap-1.5 bg-white border border-[#25D366]/50 hover:border-[#25D366] text-[#0A1628] px-3.5 py-1.5 rounded-full text-[11px] font-semibold"
                    >
                      <OfficialWhatsAppIcon className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-fx inline-flex items-center gap-1.5 bg-white border border-[#D5DFEB] hover:border-[#1F4E8C] text-[#0A1628] px-3.5 py-1.5 rounded-full text-[11px] font-semibold"
                    >
                      <OfficialInstagramIcon className="w-4 h-4" />
                      <span>{config.instagram || 'Instagram'}</span>
                    </a>
                  </div>
                )}
              </div>
            ))}
            <div ref={scrollEndRef} />
          </div>

          {/* Quick Suggestion Buttons */}
          <div className="px-4 py-2.5 bg-white border-t border-[#E6ECF3] flex flex-wrap gap-1.5">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSend(prompt)}
                className="btn-fx px-3 py-1.5 rounded-full bg-[#F4F7FB] border border-[#D5DFEB] hover:border-[#1F4E8C] text-[11px] text-[#334155] hover:text-[#0A1628] cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-[#D5DFEB] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte sobre imóveis ou lotes..."
              className="flex-1 bg-[#F4F7FB] border border-[#D5DFEB] rounded-full px-4 py-2.5 text-xs text-[#0A1628] focus:outline-none focus:border-[#1F4E8C]"
            />
            <button
              type="submit"
              aria-label="Enviar mensagem"
              className="btn-fx w-10 h-10 rounded-full bg-[#0A1628] text-white flex items-center justify-center hover:bg-[#1F4E8C] cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
