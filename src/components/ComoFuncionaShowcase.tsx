import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCheck,
  Mic,
  Play,
  Sparkles,
  Users,
  Briefcase,
  CalendarDays,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import { CerutiAvatar } from './HanaAvatar';

type Phase = 'sending' | 'processing' | 'updated';

interface CommandDemo {
  id: string;
  index: string;
  mode: 'audio' | 'text';
  audioDuration?: string;
  commandText: string;
  aiReply: string;
  moduleLabel: string;
  actionBadge: string;
}

const COMMAND_DEMOS: CommandDemo[] = [
  {
    id: 'carteira',
    index: '01',
    mode: 'audio',
    audioDuration: '0:08',
    commandText: 'Adicione um novo cliente à minha carteira.',
    aiReply: 'Pronto! Fazenda Santa Luzia cadastrada na sua carteira.',
    moduleLabel: 'Carteira',
    actionBadge: 'Cliente adicionado',
  },
  {
    id: 'crm',
    index: '02',
    mode: 'text',
    commandText: 'Mova essa oportunidade para negociação.',
    aiReply: 'Atualizado! Oportunidade movida para a etapa Negociação.',
    moduleLabel: 'Funil CRM',
    actionBadge: 'Etapa atualizada',
  },
  {
    id: 'agenda',
    index: '03',
    mode: 'audio',
    audioDuration: '0:07',
    commandText: 'Agende uma visita ao produtor amanhã.',
    aiReply: 'Agendado! Visita confirmada para amanhã às 09:30.',
    moduleLabel: 'Agenda',
    actionBadge: 'Visita agendada',
  },
  {
    id: 'equipe',
    index: '04',
    mode: 'text',
    commandText: 'Como está o desempenho da minha equipe?',
    aiReply: '84% da equipe ativa esta semana e +14% em planos gerados.',
    moduleLabel: 'Indicadores',
    actionBadge: 'Indicadores atualizados',
  },
];

const WAVE_HEIGHTS = [6, 12, 18, 10, 16, 22, 14, 9, 17, 20, 12, 8, 15, 19, 11, 7, 14, 10, 6];

export function ComoFuncionaShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('sending');

  const activeDemo = COMMAND_DEMOS[activeIndex];

  useEffect(() => {
    setPhase('sending');

    const processingTimer = window.setTimeout(() => {
      setPhase('processing');
    }, 1050);

    const updatedTimer = window.setTimeout(() => {
      setPhase('updated');
    }, 2050);

    const nextTimer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % COMMAND_DEMOS.length);
    }, 5600);

    return () => {
      window.clearTimeout(processingTimer);
      window.clearTimeout(updatedTimer);
      window.clearTimeout(nextTimer);
    };
  }, [activeIndex]);

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) {
      setPhase('sending');
    } else {
      setActiveIndex(idx);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* 4 Command Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
        {COMMAND_DEMOS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`group relative text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                isActive
                  ? 'bg-white border-[#00a83e]/50 shadow-[0_12px_30px_-12px_rgba(0,168,62,0.18)]'
                  : 'bg-white/75 border-neutral-200/75 hover:border-neutral-300 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`font-mono text-[11px] font-bold tracking-wider ${
                    isActive ? 'text-[#00a83e]' : 'text-neutral-400'
                  }`}
                >
                  {item.index} · {item.moduleLabel.toUpperCase()}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md ${
                    item.mode === 'audio'
                      ? isActive
                        ? 'bg-[#eafdf0] text-[#00a83e]'
                        : 'bg-neutral-100 text-neutral-500'
                      : isActive
                        ? 'bg-[#ecf3ff] text-[#0070f3]'
                        : 'bg-neutral-100 text-neutral-500'
                  }`}
                >
                  {item.mode === 'audio' ? (
                    <>
                      <Mic className="w-2.5 h-2.5" />
                      Áudio
                    </>
                  ) : (
                    <>
                      <MessageSquare className="w-2.5 h-2.5" />
                      Texto
                    </>
                  )}
                </span>
              </div>

              <p
                className={`text-xs sm:text-[13px] font-bold leading-snug transition-colors ${
                  isActive ? 'text-[#0b1a30]' : 'text-neutral-600 group-hover:text-neutral-900'
                }`}
              >
                “{item.commandText}”
              </p>

              {/* Subtle bottom active progress bar */}
              {isActive && (
                <motion.div
                  key={`progress-${activeIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5.6, ease: 'linear' }}
                  style={{ transformOrigin: 'left' }}
                  className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#00a83e] to-[#0070f3]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Connected Stage: Smartphone -> AI Bridge -> Ceruti Platform */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
        {/* LEFT: Minimalist Smartphone with WhatsApp */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[320px] bg-neutral-950 rounded-[36px] p-2.5 shadow-[0_24px_55px_-18px_rgba(11,26,48,0.22)] border-[4px] border-neutral-900 relative">
            {/* Notch */}
            <div className="absolute left-1/2 -translate-x-1/2 top-3.5 w-20 h-4 bg-black rounded-full z-20 flex items-center justify-end px-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-800" />
            </div>

            {/* Screen */}
            <div className="bg-[#efeae2] rounded-[28px] overflow-hidden flex flex-col border border-black/10">
              {/* WhatsApp Header */}
              <div className="bg-[#008069] px-3.5 pt-6 pb-2.5 flex items-center gap-2.5 text-white shadow-xs">
                <div className="relative w-8 h-8 rounded-full overflow-hidden bg-white/15 border border-white/25 shrink-0">
                  <CerutiAvatar className="w-full h-full" />
                </div>
                <div className="text-left min-w-0">
                  <div className="font-sans font-bold text-xs text-white leading-tight truncate">
                    Agente Ceruti
                  </div>
                  <div className="text-[10px] text-emerald-100 font-medium leading-none mt-0.5">
                    {phase === 'processing' ? 'executando ação...' : 'online'}
                  </div>
                </div>
              </div>

              {/* Chat Body */}
              <div className="p-3.5 min-h-[250px] flex flex-col justify-between gap-3 relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDemo.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-3"
                  >
                    {/* User Command Bubble */}
                    <div className="flex justify-end">
                      <div className="max-w-[90%] bg-[#d9fdd3] border border-[#c3f0ba] rounded-2xl rounded-tr-xs px-3 py-2 shadow-xs text-left">
                        {activeDemo.mode === 'audio' ? (
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-[#00a83e] text-white flex items-center justify-center shrink-0">
                                <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                              </div>
                              {/* Animated Audio Waves */}
                              <div className="flex items-center gap-[2.5px] h-6">
                                {WAVE_HEIGHTS.map((h, i) => (
                                  <motion.span
                                    key={i}
                                    animate={
                                      phase === 'sending' || phase === 'processing'
                                        ? {
                                            scaleY: [0.45, 1.15, 0.55, 1, 0.45],
                                          }
                                        : { scaleY: 0.75 }
                                    }
                                    transition={{
                                      duration: 0.9,
                                      repeat: Infinity,
                                      delay: i * 0.04,
                                      ease: 'easeInOut',
                                    }}
                                    style={{ height: `${h}px` }}
                                    className="w-[2.5px] rounded-full bg-[#008069]/75 origin-center"
                                  />
                                ))}
                              </div>
                              <span className="text-[10px] font-mono font-semibold text-neutral-600 ml-1">
                                {activeDemo.audioDuration}
                              </span>
                            </div>
                            <p className="text-[11px] font-medium text-neutral-800 leading-snug pt-1 border-t border-[#00a83e]/15">
                              “{activeDemo.commandText}”
                            </p>
                          </div>
                        ) : (
                          <p className="text-xs font-medium text-neutral-900 leading-snug">
                            {activeDemo.commandText}
                          </p>
                        )}
                        <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-neutral-500">
                          <span>agora</span>
                          <CheckCheck className="w-3 h-3 text-[#34b7f1]" />
                        </div>
                      </div>
                    </div>

                    {/* Processing Indicator */}
                    {phase === 'processing' && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-start"
                      >
                        <div className="bg-white border border-neutral-200/70 rounded-2xl rounded-tl-xs px-3.5 py-2.5 shadow-xs flex items-center gap-1.5">
                          {[0, 1, 2].map((dot) => (
                            <motion.span
                              key={dot}
                              animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                              transition={{
                                duration: 0.8,
                                repeat: Infinity,
                                delay: dot * 0.15,
                              }}
                              className="w-1.5 h-1.5 rounded-full bg-[#00a83e]"
                            />
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* AI Confirmation Reply */}
                    {phase === 'updated' && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="flex justify-start"
                      >
                        <div className="max-w-[88%] bg-white border border-neutral-200/70 rounded-2xl rounded-tl-xs px-3 py-2 shadow-xs text-left">
                          <p className="text-xs font-medium text-neutral-800 leading-snug">
                            {activeDemo.aiReply}
                          </p>
                          <div className="text-[9px] text-neutral-400 text-right mt-1">
                            agora
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Bottom WhatsApp Input Bar */}
                <div className="bg-white/90 border border-neutral-200/70 rounded-full px-3 py-1.5 flex items-center justify-between text-[10px] text-neutral-400 mt-auto">
                  <span>Mensagem ou áudio...</span>
                  <div className="w-6 h-6 rounded-full bg-[#00a83e] text-white flex items-center justify-center shrink-0">
                    <Mic className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER: Sequential Connection Bridge */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center py-1 lg:py-0">
          {/* Desktop Horizontal Bridge */}
          <div className="hidden lg:flex flex-col items-center w-full gap-2.5">
            <div className="relative w-full h-[2px] bg-neutral-200 rounded-full overflow-hidden">
              <motion.div
                key={`beam-${activeIndex}-${phase}`}
                initial={{ x: '-100%' }}
                animate={{
                  x: phase === 'sending' ? '-100%' : phase === 'processing' ? '15%' : '100%',
                }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#00a83e] to-[#0070f3]"
              />
            </div>

            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-colors duration-300 ${
                phase === 'updated'
                  ? 'bg-[#eafdf0] border-[#00a83e]/35 text-[#00a83e]'
                  : phase === 'processing'
                    ? 'bg-[#ecf3ff] border-[#0070f3]/35 text-[#0070f3]'
                    : 'bg-white border-neutral-200 text-neutral-500'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {phase === 'sending'
                  ? 'Comando'
                  : phase === 'processing'
                    ? 'IA executando'
                    : 'Sincronizado'}
              </span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          {/* Mobile Vertical Bridge */}
          <div className="flex lg:hidden flex-col items-center gap-1.5">
            <div className="w-[2px] h-5 bg-gradient-to-b from-[#00a83e]/40 to-[#0070f3]/40 rounded-full" />
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border text-[11px] font-bold ${
                phase === 'updated'
                  ? 'bg-[#eafdf0] border-[#00a83e]/35 text-[#00a83e]'
                  : 'bg-white border-neutral-200 text-neutral-600'
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#00a83e]" />
              <span>
                {phase === 'sending'
                  ? 'Comando enviado'
                  : phase === 'processing'
                    ? 'IA executando...'
                    : activeDemo.actionBadge}
              </span>
            </div>
            <div className="w-[2px] h-5 bg-gradient-to-b from-[#0070f3]/40 to-[#00a83e]/40 rounded-full" />
          </div>
        </div>

        {/* RIGHT: Connected Ceruti Platform Panel */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-neutral-200/80 rounded-[24px] shadow-[0_20px_50px_-16px_rgba(11,26,48,0.1)] overflow-hidden text-left">
            {/* Platform Top Bar */}
            <div className="px-5 py-3.5 border-b border-neutral-100 bg-neutral-50/70 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00a83e]" />
                <span className="font-sans font-black text-xs sm:text-sm text-[#0b1a30] tracking-tight">
                  Plataforma Cerutti
                </span>
              </div>
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg transition-colors duration-300 ${
                  phase === 'updated'
                    ? 'bg-[#eafdf0] text-[#00a83e]'
                    : phase === 'processing'
                      ? 'bg-[#ecf3ff] text-[#0070f3]'
                      : 'bg-neutral-100 text-neutral-500'
                }`}
              >
                {phase === 'updated' ? (
                  <>
                    <CheckCircle2 className="w-3 h-3" />
                    {activeDemo.actionBadge}
                  </>
                ) : phase === 'processing' ? (
                  'Atualizando...'
                ) : (
                  activeDemo.moduleLabel
                )}
              </span>
            </div>

            {/* Module Tabs */}
            <div className="px-5 pt-3 pb-2 border-b border-neutral-100 flex items-center gap-2 overflow-x-auto">
              {[
                { id: 'carteira', label: 'Carteira', icon: Users },
                { id: 'crm', label: 'Funil CRM', icon: Briefcase },
                { id: 'agenda', label: 'Agenda', icon: CalendarDays },
                { id: 'equipe', label: 'Equipe', icon: BarChart3 },
              ].map((tab, idx) => {
                const Icon = tab.icon;
                const active = idx === activeIndex;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#eafdf0] text-[#00a83e]'
                        : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Live Updated Platform Screen */}
            <div className="p-5 min-h-[238px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {activeIndex === 0 && (
                  <motion.div
                    key="view-carteira"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                      Carteira de Clientes
                    </div>

                    <div className="p-3.5 rounded-xl border border-neutral-100 bg-neutral-50/70 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-[#0b1a30]">Fazenda Alvorada</div>
                        <div className="text-[11px] text-neutral-500">Soja & Milho · Cliente ativo</div>
                      </div>
                      <span className="text-[10px] font-bold text-neutral-500 bg-white border border-neutral-200 px-2 py-0.5 rounded-md">
                        Ativo
                      </span>
                    </div>

                    <motion.div
                      initial={false}
                      animate={{
                        opacity: phase === 'updated' ? 1 : 0.35,
                        y: phase === 'updated' ? 0 : 6,
                        borderColor:
                          phase === 'updated' ? 'rgba(0, 168, 62, 0.45)' : 'rgba(229, 229, 229, 0.8)',
                      }}
                      transition={{ duration: 0.35 }}
                      className="p-3.5 rounded-xl border bg-[#f7fdf9] flex items-center justify-between"
                    >
                      <div>
                        <div className="text-xs font-extrabold text-[#0b1a30]">
                          Fazenda Santa Luzia
                        </div>
                        <div className="text-[11px] text-neutral-600">
                          João Mendes · Cadastrado via WhatsApp
                        </div>
                      </div>
                      <span className="text-[10px] font-extrabold text-[#00a83e] bg-[#eafdf0] px-2 py-0.5 rounded-md">
                        {phase === 'updated' ? 'Novo' : 'Aguardando'}
                      </span>
                    </motion.div>
                  </motion.div>
                )}

                {activeIndex === 1 && (
                  <motion.div
                    key="view-crm"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                      Funil de Oportunidades
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100 space-y-2">
                        <div className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-500">
                          Qualificação
                        </div>
                        {phase !== 'updated' ? (
                          <motion.div
                            layoutId="opp-card"
                            className="p-2.5 rounded-lg bg-white border border-neutral-200 shadow-xs"
                          >
                            <div className="text-xs font-bold text-[#0b1a30]">
                              Fazenda Boa Vista
                            </div>
                            <div className="text-[10px] text-neutral-500 mt-0.5">
                              Proposta safra verão
                            </div>
                          </motion.div>
                        ) : (
                          <div className="p-2.5 rounded-lg border border-dashed border-neutral-200 text-[10px] text-neutral-400 text-center">
                            Movido para Negociação
                          </div>
                        )}
                      </div>

                      <div
                        className={`p-3 rounded-xl border transition-colors duration-300 space-y-2 ${
                          phase === 'updated'
                            ? 'bg-[#f4fbf6] border-[#00a83e]/35'
                            : 'bg-neutral-50 border-neutral-100'
                        }`}
                      >
                        <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#00a83e]">
                          Negociação
                        </div>
                        {phase === 'updated' ? (
                          <motion.div
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.35 }}
                            className="p-2.5 rounded-lg bg-white border border-[#00a83e]/40 shadow-xs"
                          >
                            <div className="text-xs font-extrabold text-[#0b1a30]">
                              Fazenda Boa Vista
                            </div>
                            <div className="text-[10px] font-semibold text-[#00a83e] mt-0.5">
                              Atualizado via WhatsApp
                            </div>
                          </motion.div>
                        ) : (
                          <div className="p-2.5 rounded-lg border border-dashed border-neutral-200 text-[10px] text-neutral-400 text-center">
                            Aguardando comando...
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeIndex === 2 && (
                  <motion.div
                    key="view-agenda"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                      Calendário Comercial
                    </div>

                    <div className="p-3.5 rounded-xl border border-neutral-100 bg-neutral-50/70 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-bold uppercase text-neutral-400">
                          Hoje · 14:00
                        </div>
                        <div className="text-xs font-bold text-[#0b1a30]">
                          Follow-up Cooperativa Sul
                        </div>
                      </div>
                      <CalendarDays className="w-4 h-4 text-neutral-400" />
                    </div>

                    <motion.div
                      animate={{
                        opacity: phase === 'updated' ? 1 : 0.35,
                        y: phase === 'updated' ? 0 : 6,
                        borderColor:
                          phase === 'updated' ? 'rgba(0, 168, 62, 0.45)' : 'rgba(229, 229, 229, 0.8)',
                      }}
                      transition={{ duration: 0.35 }}
                      className="p-3.5 rounded-xl border bg-[#f7fdf9] flex items-center justify-between"
                    >
                      <div>
                        <div className="text-[10px] font-extrabold uppercase text-[#00a83e]">
                          Amanhã · 09:30
                        </div>
                        <div className="text-xs font-extrabold text-[#0b1a30]">
                          Visita ao produtor
                        </div>
                        <div className="text-[11px] text-neutral-600">
                          Agendado automaticamente pela IA
                        </div>
                      </div>
                      <span className="text-[10px] font-extrabold text-[#00a83e] bg-[#eafdf0] px-2 py-0.5 rounded-md">
                        {phase === 'updated' ? 'Confirmado' : 'Pendente'}
                      </span>
                    </motion.div>
                  </motion.div>
                )}

                {activeIndex === 3 && (
                  <motion.div
                    key="view-equipe"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                      Indicadores da Equipe
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl border border-neutral-100 bg-neutral-50/70">
                        <div className="text-[11px] text-neutral-500 font-semibold">
                          Equipe ativa
                        </div>
                        <div className="text-xl font-black text-[#0b1a30] mt-1">84%</div>
                        <div className="w-full h-1.5 bg-neutral-200 rounded-full mt-2 overflow-hidden">
                          <motion.div
                            initial={{ width: '20%' }}
                            animate={{ width: phase === 'updated' ? '84%' : '55%' }}
                            transition={{ duration: 0.6 }}
                            className="h-full bg-[#00a83e] rounded-full"
                          />
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl border border-[#0070f3]/20 bg-[#f5f9ff]">
                        <div className="text-[11px] text-neutral-600 font-semibold">
                          Planos gerados
                        </div>
                        <div className="text-xl font-black text-[#0070f3] mt-1">+14%</div>
                        <div className="text-[10px] font-bold text-[#0070f3] mt-2">
                          Resumo enviado no WhatsApp
                        </div>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl border border-neutral-100 bg-white flex items-center justify-between text-xs">
                      <span className="font-semibold text-neutral-600">
                        Consultores em acompanhamento
                      </span>
                      <span className="font-extrabold text-[#0b1a30]">21 ativos</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Phrase */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto mt-12 text-center"
      >
        <p className="text-lg sm:text-xl font-sans font-extrabold text-[#0b1a30] tracking-tight leading-snug">
          Menos tempo alimentando sistemas.{' '}
          <span className="text-[#00a83e]">Mais tempo gerando negócios.</span>
        </p>
      </motion.div>
    </div>
  );
}
