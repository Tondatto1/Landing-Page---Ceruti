/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { 
  MessageCircle, 
  TrendingUp, 
  Sparkles, 
  Clock, 
  User,
  Building2,
  CalendarDays,
  Rocket,
  ShieldCheck,
  Target,
  Bot,
  Briefcase,
  BarChart3,
  Flame,
  Handshake,
  Workflow,
  Zap,
  LineChart
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Aurora } from './components/Aurora';

import { VideoEmbed } from './components/VideoEmbed';
import { FAQ } from './components/FAQ';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { ComoFuncionaShowcase } from './components/ComoFuncionaShowcase';
import { getSchedulingUrlForRef, resolveActivePartnerRef } from './lib/partnerTracking';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [planAudience, setPlanAudience] = useState<'professionals' | 'companies'>('professionals');
  const [activeRef, setActiveRef] = useState<string>(() =>
    resolveActivePartnerRef(location.search),
  );

  useEffect(() => {
    setActiveRef(resolveActivePartnerRef(location.search));
  }, [location.search]);

  const schedulingUrl = useMemo(
    () => getSchedulingUrlForRef(activeRef),
    [activeRef],
  );

  return (
    <div className="bg-agro-deep text-gray-100 min-h-screen font-sans selection:bg-agro-green selection:text-agro-deep theme-natural-tones w-full overflow-x-clip relative" id="top_container">
      
      {/* Background ambient light effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 pointer-events-none animate-pulse-glow bg-[radial-gradient(circle_at_center,rgba(0,168,62,0.1)_0%,transparent_70%)]" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(5,150,105,0.05)_0%,transparent_70%)]" />
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.05)_0%,transparent_70%)]" />

      {/* HEADER / NAVIGATION BAR */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/85 border-b border-neutral-200/50" id="nav_header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-3">
          <div className="flex items-center shrink-0">
            <img 
              id="header_logo"
              src="/LETRA ESCURA - FUNDO TRANS - HOR.png" 
              alt="Ceruti" 
              className="h-9 sm:h-11 md:h-12 w-auto object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-neutral-600">
            <a href="#resultados" className="hover:text-black transition-colors">Resultados práticos</a>
            <a href="#depoimentos" className="hover:text-black transition-colors">Depoimentos</a>
          </nav>

          <div className="flex items-center shrink-0">
            <a 
              href="#planos" 
              className="bg-gradient-to-r from-[#004d1a] via-[#00a83e] to-[#00c853] hover:from-[#006020] hover:via-[#00b944] hover:to-[#05d95b] text-white font-extrabold text-[11px] sm:text-xs tracking-wider uppercase px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-lg transition-all duration-300 shadow-md shadow-emerald-950/20 hover:shadow-emerald-600/30 active:scale-98 border-b-2 border-[#003813] whitespace-nowrap"
            >
              ASSINAR AGORA
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION / VALUATION HOOK */}
      <section className="relative pt-24 pb-12 md:pt-36 md:pb-24 overflow-hidden bg-[#FAF9F6]" id="hero_section">
        {/* Interactive Aurora background - positioned precisely at the superior edge, with a very slow, elegant flow and low opacity */}
        <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
          <Aurora
            colorStart="#a2d9b1"   // Glowing light-green-mint
            colorMiddle="#4A5D44"  // Perfect matching brand natural-tone green
            colorEnd="#eefaf2"     // Subtle highlight mint
            speed={0.35}           // Super slow, majestic flow
            amplitude={95}         // Subtle wave curvature
            layerCount={5}
            opacity={0.45}         // Extremely gentle visual blend
            followMouse={true}
            verticalAnchor={0.03}  // Anchored precisely at the upper margin of the fold
            className="custom-aurora"
          />
        </div>



        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-10 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start gap-y-3.5 sm:gap-y-4 lg:gap-y-5 text-left">

              {/* Badge Tag: Exclusivo para quem vende no Agro */}
              <div className="order-1 inline-flex items-center gap-2 px-4 py-1.5 bg-[#eafdf0] border-2 border-[#00a83e]/30 rounded-full text-[#00a83e] font-black text-xs sm:text-sm tracking-wider uppercase shadow-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00a83e] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00a83e]"></span>
                </span>
                <span>EXCLUSIVO PARA QUEM VENDE NO AGRO</span>
              </div>

              <h1 className="order-2 text-3xl sm:text-4xl lg:text-[44px] font-sans font-black text-neutral-900 leading-[1.2] sm:leading-[1.15] lg:leading-[1.1] tracking-tight sm:tracking-tighter lg:tracking-tighter pl-[1px]">
                Venda até <span className="text-[#00a83e]">5x mais</span> com uma <span className="text-[#00a83e]">IA</span> que te treina e faz gestão da carteira de forma <span className="text-[#00a83e]">automatizada</span>
              </h1>

              <p className="order-2 font-sans font-normal text-base sm:text-lg text-[#3A4338]/90 leading-relaxed max-w-xl pl-[1px]">
                <strong className="font-bold text-neutral-900">Gestão inteligente</strong> da sua carteira de clientes, oportunidades e agenda. Você dá o comando por áudio ou texto no WhatsApp, <strong className="font-bold text-neutral-900">a IA executa</strong>.
              </p>

              {/* Action Button CTA */}
              <div className="order-4 lg:order-3 pt-0.5">
                <button 
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('open-trial-widget'));
                  }}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-[#004d1a] via-[#00a83e] to-[#00c853] hover:from-[#006020] hover:via-[#00b944] hover:to-[#05d95b] text-white px-8 py-4.5 rounded-xl font-extrabold text-sm tracking-widest uppercase transition-all shadow-lg shadow-emerald-950/25 hover:shadow-emerald-600/35 hover:scale-[1.01] active:scale-[0.99] border-b-[3px] border-[#003813] cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 text-current" />
                  TESTAR GRÁTIS POR 7 DIAS
                </button>
              </div>

              {/* Mobile Mockup (replaces the 3 bullet points on mobile) */}
              <div className="order-3 lg:hidden w-full max-w-[540px] mx-auto my-1 relative flex items-center justify-center select-none pointer-events-none">
                <img
                  src="/Cerutti_Mockup_Transparente_Verificado.png"
                  alt="Agente Cerutti no WhatsApp integrado ao Dashboard, CRM inteligente, Agenda automatizada e Gestão de carteira"
                  className="relative z-10 w-full h-auto object-contain"
                  loading="eager"
                  decoding="async"
                />
                <div className="absolute -bottom-2 w-[72%] h-5 bg-[#00a83e]/12 blur-xl rounded-full z-0 pointer-events-none" />
              </div>

            </div>

            {/* Right Column: Integrated Platform & WhatsApp Mockup (Desktop) */}
            <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col justify-center items-center relative">
              <div className="relative w-full max-w-[600px] lg:max-w-none flex items-center justify-center select-none pointer-events-none">
                <img
                  src="/Cerutti_Mockup_Transparente_Verificado.png"
                  alt="Agente Cerutti no WhatsApp integrado ao Dashboard, CRM inteligente, Agenda automatizada e Gestão de carteira"
                  className="relative z-10 w-full h-auto object-contain"
                  loading="eager"
                  decoding="async"
                />
                {/* Subtle ambient glow below the mockup */}
                <div className="absolute -bottom-3 w-[72%] h-6 bg-[#00a83e]/12 blur-2xl rounded-full z-0 pointer-events-none" />
              </div>
            </div>

          </div>
        </div>
        {/* Soft elegant gradient transition divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00a83e]/30 via-[#0070f3]/25 via-transparent to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#00a83e]/10 via-[#0070f3]/10 to-transparent z-10 blur-[2px] opacity-85" />
      </section>

      {/* NEW MASTER SECOND FOLD: WHO SHOULD HAVE CERUTI AS THEIR TRAINER */}
      <section className="bg-gradient-to-b from-[#FAF9F6] via-white to-white py-24 sm:py-28 relative overflow-hidden" id="quem-treinar">
        {/* Decorative background grid and elements */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#00a83e_1px,transparent_1px)] [background-size:24px_24px] z-0"></div>
        <div className="absolute top-1/3 -left-48 w-96 h-96 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.08)_0%,transparent_70%)]" />
        <div className="absolute bottom-1/3 -right-48 w-96 h-96 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,168,62,0.08)_0%,transparent_70%)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          


          {/* Heading with exquisite branding alignment */}
          <div className="text-center max-w-4xl mx-auto mb-14 sm:mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-[44px] font-sans font-black text-[#0b1a30] tracking-tighter leading-[1.08] uppercase"
            >
              PARA QUEM É O CERUTI?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-4 text-lg sm:text-xl font-sans font-extrabold text-[#0b1a30]/90 tracking-tight leading-snug max-w-2xl mx-auto"
            >
              Para quem vende. Para quem lidera. Para quem quer{' '}
              <span className="text-[#00a83e]">crescer no agro.</span>
            </motion.p>
          </div>

          {/* 2-card grid preserving the electric-border architecture */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto items-stretch">
            
            {/* Card 01: PROFISSIONAIS DE VENDAS */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="electric-border-card rounded-[32px] h-full shadow-[0_12px_45px_rgba(11,26,48,0.02)] hover:shadow-[0_24px_55px_rgba(11,26,48,0.07)] transition-all duration-300 group relative overflow-visible"
            >
              <div className="electric-border-glow" />
              <div className="electric-border-inner" />
              
              <motion.div 
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0 }}
                className="relative z-10 w-full h-full p-8 sm:p-10 flex flex-col items-start text-left"
              >
                {/* Icon Container */}
                <div className="w-16 h-16 rounded-full bg-[#ecf3ff] flex items-center justify-center transition-all duration-300 group-hover:scale-105 shrink-0">
                  <User className="w-8 h-8 text-[#0070f3]" />
                </div>
                {/* Horizontal blue line divider */}
                <div className="w-12 h-1 bg-[#0070f3] rounded-full mt-5 transition-all duration-300 group-hover:w-16 shrink-0" />
                
                <h3 className="text-[#0b1a30] font-sans font-black text-xl lg:text-2xl tracking-tight leading-tight mt-6">
                  Profissionais de vendas
                </h3>

                <p className="text-[#3A4338]/90 font-sans font-medium text-sm sm:text-base leading-relaxed mt-3.5">
                  Desenvolva suas habilidades comerciais, supere objeções e automatize a gestão da sua carteira de clientes.
                </p>

                <div className="mt-auto pt-6 w-full">
                  <div className="pt-4 border-t border-neutral-100">
                    <p className="text-xs sm:text-[13px] font-semibold text-neutral-500 leading-relaxed">
                      Vendedores, representantes comerciais, promotores de vendas e assistentes técnicos comerciais.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 02: EMPRESAS DO AGRO */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="electric-border-card rounded-[32px] h-full shadow-[0_16px_50px_rgba(0,168,62,0.06)] hover:shadow-[0_26px_60px_rgba(0,168,62,0.12)] transition-all duration-300 group relative overflow-visible"
            >
              <div className="electric-border-glow-special" />
              <div className="electric-border-inner" />

              <motion.div 
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 5.8, ease: "easeInOut", delay: 0.2 }}
                className="relative z-10 w-full h-full p-8 sm:p-10 flex flex-col items-start text-left"
              >
                {/* Icon Container with bright green palette */}
                <div className="w-16 h-16 rounded-full bg-[#eafdf0] flex items-center justify-center transition-all duration-300 group-hover:scale-105 border border-[#00a83e]/25 shrink-0">
                  <Building2 className="w-8 h-8 text-[#00a83e]" />
                </div>
                {/* Horizontal GREEN line divider */}
                <div className="w-14 h-[5px] bg-[#00a83e] rounded-full mt-5 transition-all duration-300 group-hover:w-18 shrink-0" />
                
                <h3 className="text-[#0b1a30] font-sans font-black text-xl lg:text-2xl tracking-tight leading-tight mt-6">
                  Empresas do agro
                </h3>

                <p className="text-[#3A4338]/90 font-sans font-medium text-sm sm:text-base leading-relaxed mt-3.5">
                  Desenvolva sua equipe comercial, acompanhe indicadores e identifique oportunidades de melhoria com inteligência artificial.
                </p>

                <div className="mt-auto pt-6 w-full">
                  <div className="pt-4 border-t border-neutral-100">
                    <p className="text-xs sm:text-[13px] font-semibold text-neutral-500 leading-relaxed">
                      Empresários, diretores, gerentes e supervisores comerciais.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

          </div>

        </div>
        
        {/* Soft elegant gradient transition divider matching previous fold transitions beautifully */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00a83e]/30 via-[#0070f3]/25 via-transparent to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#00a83e]/10 via-[#0070f3]/10 to-transparent z-10 blur-[2px] opacity-85" />
      </section>

      {/* SECTION: COMO FUNCIONA O CERUTI CAMPO */}
      <section className="bg-gradient-to-b from-[#FAF9F6] via-white to-white py-24 relative overflow-hidden" id="como-funciona-campo">
        {/* Subtle decorative dot grid background for that professional slide feeling */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#00a83e_1px,transparent_1px)] [background-size:24px_24px] z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header */}
          <div className="text-center max-w-4xl mx-auto space-y-5 mb-12 sm:mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-4xl lg:text-[44px] font-sans font-black text-[#0b1a30] tracking-tighter leading-[1.1] uppercase"
            >
              Você pede. <span className="text-[#00a83e]">A IA faz</span>.{' '}
              <br className="hidden sm:inline" />
              Tudo pelo <span className="text-[#00a83e]">WhatsApp</span>.
            </motion.h2>
            <div className="w-16 h-1.5 bg-[#00a83e] mx-auto rounded-full"></div>
          </div>

          {/* Interactive Smartphone -> AI -> Ceruti Platform Showcase */}
          <ComoFuncionaShowcase />

          {/* CTA Button */}
          <div className="flex justify-center mt-10 relative z-20">
            <button 
              type="button"
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-trial-widget'));
              }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#004d1a] via-[#00a83e] to-[#00c853] hover:from-[#006020] hover:via-[#00b944] hover:to-[#05d95b] text-white px-8 py-4.5 rounded-xl font-extrabold text-sm tracking-widest uppercase transition-all shadow-lg shadow-emerald-950/25 hover:shadow-emerald-600/35 hover:scale-[1.01] active:scale-[0.99] border-b-[3px] border-[#003813] cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 text-current" />
              TESTAR GRÁTIS POR 7 DIAS
            </button>
          </div>

        </div>
        {/* Soft elegant gradient transition divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00a83e]/30 via-[#0070f3]/25 via-transparent to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#00a83e]/10 via-[#0070f3]/10 to-transparent z-10 blur-[2px] opacity-85" />
      </section>

      {/* SECTION: POR QUE O CERUTI (VS CHATGPT) */}
      <section className="bg-gradient-to-b from-[#FAF9F6] via-white to-white py-24 sm:py-28 relative overflow-hidden" id="por-que-ceruti">
        {/* Ambient background blur blobs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#00a83e]/4 to-[#0070f3]/4 rounded-full blur-3xl pointer-events-none -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Heading */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-4xl lg:text-[40px] font-sans font-black text-[#0b1a30] tracking-tighter leading-[1.1] uppercase mb-5"
            >
              Muito além de uma IA.{' '}
              <br className="hidden sm:inline" />
              <span className="text-[#00a83e]">Muito além de um CRM</span>.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-[#3A4338]/90 font-sans font-medium text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
            >
              Treinamento, gestão e automação comercial em uma única plataforma.
            </motion.p>
          </div>

          {/* 4 SaaS Platform Pillar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* 01 — Inteligência comercial */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group bg-white border border-neutral-200/75 hover:border-[#00a83e]/45 p-6 sm:p-8 rounded-[24px] shadow-[0_6px_24px_-10px_rgba(11,26,48,0.06)] hover:shadow-[0_18px_38px_-12px_rgba(0,168,62,0.14)] transition-[border-color,box-shadow] duration-300 flex gap-5 items-start"
            >
              <div className="p-3.5 bg-[#eafdf0] text-[#00a83e] border border-[#00a83e]/15 group-hover:border-[#00a83e]/35 rounded-2xl shrink-0 mt-0.5 transition-colors duration-300">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[#00a83e]">01</span>
                  <h3 className="font-sans font-extrabold text-[#0b1a30] text-base sm:text-lg leading-snug">
                    Inteligência comercial
                  </h3>
                </div>
                <p className="text-[#3A4338]/85 font-sans font-medium text-sm sm:text-[15px] leading-relaxed">
                  Supere objeções e negocie com mais confiança.
                </p>
              </div>
            </motion.div>

            {/* 02 — Automação com IA */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group bg-white border border-neutral-200/75 hover:border-[#0070f3]/45 p-6 sm:p-8 rounded-[24px] shadow-[0_6px_24px_-10px_rgba(11,26,48,0.06)] hover:shadow-[0_18px_38px_-12px_rgba(0,112,243,0.14)] transition-[border-color,box-shadow] duration-300 flex gap-5 items-start"
            >
              <div className="p-3.5 bg-[#ecf3ff] text-[#0070f3] border border-[#0070f3]/15 group-hover:border-[#0070f3]/35 rounded-2xl shrink-0 mt-0.5 transition-colors duration-300">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[#0070f3]">02</span>
                  <h3 className="font-sans font-extrabold text-[#0b1a30] text-base sm:text-lg leading-snug">
                    Automação com IA
                  </h3>
                </div>
                <p className="text-[#3A4338]/85 font-sans font-medium text-sm sm:text-[15px] leading-relaxed">
                  Você dá o comando pelo WhatsApp. A IA executa.
                </p>
              </div>
            </motion.div>

            {/* 03 — Gestão inteligente de carteira */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group bg-white border border-neutral-200/75 hover:border-[#00a83e]/45 p-6 sm:p-8 rounded-[24px] shadow-[0_6px_24px_-10px_rgba(11,26,48,0.06)] hover:shadow-[0_18px_38px_-12px_rgba(0,168,62,0.14)] transition-[border-color,box-shadow] duration-300 flex gap-5 items-start"
            >
              <div className="p-3.5 bg-[#eafdf0] text-[#00a83e] border border-[#00a83e]/15 group-hover:border-[#00a83e]/35 rounded-2xl shrink-0 mt-0.5 transition-colors duration-300">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[#00a83e]">03</span>
                  <h3 className="font-sans font-extrabold text-[#0b1a30] text-base sm:text-lg leading-snug">
                    Gestão inteligente de carteira
                  </h3>
                </div>
                <p className="text-[#3A4338]/85 font-sans font-medium text-sm sm:text-[15px] leading-relaxed">
                  Gerencie clientes, oportunidades e compromissos com menos esforço.
                </p>
              </div>
            </motion.div>

            {/* 04 — Inteligência gerencial */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group bg-white border border-neutral-200/75 hover:border-[#0070f3]/45 p-6 sm:p-8 rounded-[24px] shadow-[0_6px_24px_-10px_rgba(11,26,48,0.06)] hover:shadow-[0_18px_38px_-12px_rgba(0,112,243,0.14)] transition-[border-color,box-shadow] duration-300 flex gap-5 items-start"
            >
              <div className="p-3.5 bg-[#ecf3ff] text-[#0070f3] border border-[#0070f3]/15 group-hover:border-[#0070f3]/35 rounded-2xl shrink-0 mt-0.5 transition-colors duration-300">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[#0070f3]">04</span>
                  <h3 className="font-sans font-extrabold text-[#0b1a30] text-base sm:text-lg leading-snug">
                    Inteligência gerencial
                  </h3>
                </div>
                <p className="text-[#3A4338]/85 font-sans font-medium text-sm sm:text-[15px] leading-relaxed">
                  Identifique desafios da sua equipe e tome decisões com base em dados.
                </p>
              </div>
            </motion.div>
          </div>

        </div>
        {/* Soft elegant gradient transition divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00a83e]/30 via-[#0070f3]/25 via-transparent to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#00a83e]/10 via-[#0070f3]/10 to-transparent z-10 blur-[2px] opacity-85" />
      </section>

      {/* SECTION: RESULTADOS PRÁTICOS */}
      <section className="bg-gradient-to-b from-white via-[#FAF9F6]/70 to-white py-24 sm:py-28 relative overflow-hidden" id="resultados">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#00a83e_1px,transparent_1px)] [background-size:24px_24px] z-0" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-gradient-to-tr from-[#00a83e]/4 to-[#0070f3]/4 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Heading */}
          <div className="text-center max-w-4xl mx-auto mb-14 sm:mb-16">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs sm:text-[13px] font-sans font-bold uppercase tracking-[0.16em] text-[#00a83e] mb-3"
            >
              Resultados práticos
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              style={{ textWrap: 'balance' }}
              className="text-3xl sm:text-4xl lg:text-[42px] font-sans font-black text-[#0b1a30] tracking-tighter leading-[1.1] uppercase"
            >
              Menos esforço operacional.{' '}
              <br className="hidden sm:inline" />
              <span className="text-[#00a83e]">Mais performance</span> comercial.
            </motion.h2>
          </div>

          {/* 6 SaaS Value Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                number: '01',
                title: 'Treinamento 24/7',
                description: 'Evolua comercialmente a qualquer hora, diretamente pelo WhatsApp.',
                icon: Clock,
                tone: 'green' as const,
              },
              {
                number: '02',
                title: 'Negociações mais assertivas',
                description: 'Tenha argumentos e estratégias para superar as objeções do produtor.',
                icon: Handshake,
                tone: 'blue' as const,
              },
              {
                number: '03',
                title: 'Gestão automatizada',
                description: 'Atualize clientes, oportunidades e compromissos por comandos de voz ou texto.',
                icon: Workflow,
                tone: 'green' as const,
              },
              {
                number: '04',
                title: 'Mais produtividade',
                description: 'Menos tarefas manuais. Mais tempo para vender.',
                icon: Zap,
                tone: 'blue' as const,
              },
              {
                number: '05',
                title: 'Inteligência gerencial',
                description: 'Identifique dificuldades, acompanhe indicadores e desenvolva sua equipe.',
                icon: LineChart,
                tone: 'green' as const,
              },
              {
                number: '06',
                title: 'Maior potencial de vendas',
                description: 'Transforme conhecimento, organização e inteligência em oportunidades de negócio.',
                icon: TrendingUp,
                tone: 'blue' as const,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              const isGreen = item.tone === 'green';

              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
                  }}
                  className={`group relative bg-white rounded-[24px] p-7 sm:p-8 border border-neutral-200/80 shadow-[0_8px_24px_-12px_rgba(11,26,48,0.06)] transition-[border-color,box-shadow] duration-200 flex flex-col justify-between overflow-hidden ${
                    isGreen
                      ? 'hover:border-[#00a83e]/55 hover:shadow-[0_20px_42px_-14px_rgba(0,168,62,0.16),0_0_0_1px_rgba(0,168,62,0.18)]'
                      : 'hover:border-[#0070f3]/50 hover:shadow-[0_20px_42px_-14px_rgba(0,112,243,0.15),0_0_0_1px_rgba(0,112,243,0.16)]'
                  }`}
                >
                  {/* Subtle top border illumination on hover */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent ${
                      isGreen ? 'via-[#00a83e]/65' : 'via-[#0070f3]/60'
                    } to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200`}
                  />

                  {/* Subtle corner ambient glow on hover */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      isGreen ? 'bg-[#00a83e]/10' : 'bg-[#0070f3]/10'
                    }`}
                  />

                  <div className="relative z-10">
                    {/* Icon + Editorial Number Row */}
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-colors duration-200 ${
                          isGreen
                            ? 'bg-[#eafdf0] text-[#00a83e] border-[#00a83e]/15 group-hover:border-[#00a83e]/40'
                            : 'bg-[#ecf3ff] text-[#0070f3] border-[#0070f3]/15 group-hover:border-[#0070f3]/40'
                        }`}
                      >
                        <Icon className="w-[22px] h-[22px]" strokeWidth={1.9} />
                      </div>
                      <span
                        className={`font-mono text-xs font-bold tracking-wider tabular-nums transition-colors duration-200 ${
                          isGreen
                            ? 'text-neutral-400 group-hover:text-[#00a83e]'
                            : 'text-neutral-400 group-hover:text-[#0070f3]'
                        }`}
                      >
                        {item.number}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-sans font-extrabold text-[#0b1a30] text-lg sm:text-[19px] leading-snug tracking-tight mb-2.5">
                      {item.title}
                    </h3>
                    <p className="font-sans font-medium text-[#3A4338]/85 text-sm sm:text-[15px] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>

        </div>
        {/* Soft elegant gradient transition divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00a83e]/30 via-[#0070f3]/25 via-transparent to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#00a83e]/10 via-[#0070f3]/10 to-transparent z-10 blur-[2px] opacity-85" />
      </section>

      {/* SECTION: DEPOIMENTOS DE SUCESSO (VÍDEOS DE QUEM TREINA COM O CERUTI) */}
      <section className="bg-white py-20 sm:py-24 relative overflow-x-hidden" id="depoimentos">
        <div className="absolute inset-0 opacity-[0.015] pointer-events-none bg-[radial-gradient(#00a83e_1px,transparent_1px)] [background-size:20px_20px] z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Badge with lines like in the attachment */}
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="h-px bg-[#00a83e] w-12 sm:w-16 opacity-70"></div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#00a83e] flex items-center justify-center text-white shadow-sm shadow-[#00a83e]/20">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-sans font-extrabold uppercase tracking-widest text-[#00a83e] text-center" style={{ textAlign: "center" }}>
                Depoimentos de Sucesso
              </span>
            </div>
            <div className="h-px bg-[#00a83e] w-12 sm:w-16 opacity-70"></div>
          </div>

          {/* Main Title inspired by the attachment */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-sans font-black text-[#0c1f22] tracking-tighter uppercase leading-tight">
              O QUE ESTÃO DIZENDO
            </h2>
          </div>

          {/* Grid Layout of Cards (2 Cards side by side) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
            
            {/* Testimonial Card 1 */}
            <div className="bg-white border border-neutral-100 rounded-[32px] p-4 sm:p-10 shadow-[0_20px_45px_0_rgba(12,31,34,0.04)] lg:hover:shadow-[0_25px_50px_-10px_rgba(37,211,102,0.12)] lg:hover:-translate-y-1 transition-all duration-300 flex flex-col justify-center">
              
              {/* Vertical Video Embedding Slot suited for YouTube Shorts */}
              <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[9/16] mx-auto rounded-3xl overflow-hidden border-[4px] border-neutral-900 bg-neutral-950 shadow-2xl mb-0">
                {/* Simulated native player bar at top for a sleek aesthetic */}
                <div className="absolute top-0 inset-x-0 h-8 bg-gradient-to-b from-black/80 to-transparent z-20 flex items-center justify-between px-4 text-[10px] font-mono text-white/60 pointer-events-none">
                  <span>CERUTI PLAY</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff3b30] animate-pulse"></span>
                    <span>HD 1080p</span>
                  </div>
                </div>

                <VideoEmbed videoId="8NO65aB9g6w" />
              </div>
            </div>

            {/* Testimonial Card 2 */}
            <div className="bg-white border border-neutral-100 rounded-[32px] p-4 sm:p-10 shadow-[0_20px_45px_0_rgba(12,31,34,0.04)] lg:hover:shadow-[0_25px_50px_-10px_rgba(0,112,243,0.12)] lg:hover:-translate-y-1 transition-all duration-300 flex flex-col justify-center">
              
              {/* Vertical Video Embedding Slot suited for YouTube Shorts */}
              <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[9/16] mx-auto rounded-3xl overflow-hidden border-[4px] border-neutral-900 bg-neutral-950 shadow-2xl mb-0">
                {/* Simulated native player bar at top for a sleek aesthetic */}
                <div className="absolute top-0 inset-x-0 h-8 bg-gradient-to-b from-black/80 to-transparent z-20 flex items-center justify-between px-4 text-[10px] font-mono text-white/60 pointer-events-none">
                  <span>CERUTI PLAY</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff3b30] animate-pulse"></span>
                    <span>HD 1080p</span>
                  </div>
                </div>

                <VideoEmbed videoId="7R8Mn41HPRs" />
              </div>
            </div>

          </div>

          {/* CTA Action Button below the testimonials */}
          <div className="flex justify-center mt-12 relative z-20">
            <button 
              type="button"
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-trial-widget'));
              }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#004d1a] via-[#00a83e] to-[#00c853] hover:from-[#006020] hover:via-[#00b944] hover:to-[#05d95b] text-white px-8 py-4.5 rounded-xl font-extrabold text-sm tracking-widest uppercase transition-all shadow-lg shadow-emerald-950/25 hover:shadow-emerald-600/35 hover:scale-[1.01] active:scale-[0.99] border-b-[3px] border-[#003813] cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 text-current" />
              TESTAR GRÁTIS POR 7 DIAS
            </button>
          </div>

        </div>

        {/* Beautiful Elegant Gradient Transition Divider to matching next section */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0070f3]/30 via-[#00a83e]/25 via-transparent to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#0070f3]/10 via-[#00a83e]/10 to-transparent z-10 blur-[2px] opacity-85" />
      </section>






      {/* NEW PRICING SECTION */}
      <section className="bg-white py-20 sm:py-24 relative overflow-hidden" id="planos">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-4">
            <h2 className="text-3xl sm:text-[44px] font-sans font-black text-[#0b1a30] tracking-tighter leading-tight uppercase">
              ESCOLHA SUA ASSINATURA
            </h2>
          </div>

          {/* BANNER EM DESTAQUE - DESCONTO EXCLUSIVO 100 ASSINANTES */}
          <div className="max-w-3xl mx-auto mb-8 text-center">
            <div className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-[#003e15] via-[#006e2e] to-[#003e15] rounded-2xl shadow-xl border-2 border-amber-400 animate-pulse text-xs sm:text-sm md:text-base font-black tracking-wider uppercase">
              <Flame className="w-5 h-5 text-amber-300 shrink-0 drop-shadow" />
              <span className="force-white !text-white font-black drop-shadow-sm" style={{ color: '#ffffff' }}>OFERTA ESPECIAL PARA OS 100 PRÓXIMOS ASSINANTES!</span>
              <Flame className="w-5 h-5 text-amber-300 shrink-0 drop-shadow" />
            </div>
          </div>

          {/* SINGLE PRICING CARD */}
          <div className="max-w-3xl mx-auto bg-white border-[3px] border-[#00a83e] rounded-[32px] p-6 sm:p-10 flex flex-col relative w-full pt-12 sm:pt-14 shadow-[0_20px_60px_rgba(0,168,62,0.08)]">
            {/* Floating Audience Selector */}
            <div
              role="tablist"
              aria-label="Tipo de assinatura"
              className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 inline-flex items-center p-1 sm:p-1.5 bg-white border-[2.5px] border-[#00a83e] rounded-2xl shadow-md max-w-[calc(100vw-2.5rem)]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={planAudience === 'professionals'}
                onClick={() => setPlanAudience('professionals')}
                className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl font-black text-[10px] sm:text-xs tracking-wider uppercase whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                  planAudience === 'professionals'
                    ? 'bg-[#00a83e] text-white shadow-sm'
                    : 'text-[#0b1a30]/75 hover:text-[#0b1a30] hover:bg-neutral-50'
                }`}
              >
                PARA PROFISSIONAIS
              </button>
              <span aria-hidden="true" className="h-5 w-px bg-neutral-200 mx-1 shrink-0" />
              <button
                type="button"
                role="tab"
                aria-selected={planAudience === 'companies'}
                onClick={() => setPlanAudience('companies')}
                className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl font-black text-[10px] sm:text-xs tracking-wider uppercase whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                  planAudience === 'companies'
                    ? 'bg-[#00a83e] text-white shadow-sm'
                    : 'text-[#0b1a30]/75 hover:text-[#0b1a30] hover:bg-neutral-50'
                }`}
              >
                PARA EMPRESAS
              </button>
            </div>
            
            <h3 className="text-center font-black text-2xl text-[#00a83e] uppercase tracking-tighter mb-2">
              Valores POR acesso
            </h3>
            <div className="text-center mb-8">
              <span className="relative inline-block group">
                <span className="absolute inset-0 bg-red-400/20 blur-md rounded-full transition-all duration-300"></span>
                <span className="relative inline-flex items-center justify-center px-5 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-500 text-base font-black line-through decoration-red-500 decoration-[2px]">
                  R$ 147,50 /mês
                </span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-4 lg:gap-6">
              {/* Mensal */}
              <div className="bg-white border border-neutral-200 shadow-sm hover:shadow-md transition-all rounded-[24px] p-5 sm:p-4 md:p-6 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#eafdf0] text-[#00a83e] flex items-center justify-center mb-3">
                  <CalendarDays className="w-6 h-6" />
                </div>
                <span className="font-extrabold text-neutral-900 text-base mb-2">Mensal</span>
                <div className="flex items-baseline gap-0.5 mb-2">
                  <span className="font-bold text-sm text-neutral-400">R$</span>
                  <span className="font-black text-3xl sm:text-2xl md:text-3xl text-[#0b1a30] tracking-tighter leading-none">
                    57
                    <span className="text-lg font-bold">,00</span>
                  </span>
                </div>
                <div className="text-xs text-neutral-500 font-extrabold mb-3 uppercase tracking-wide">
                  POR MÊS
                </div>
                <div className="bg-amber-100 border border-amber-200 text-amber-800 font-black text-xs uppercase px-3 py-1 rounded-full mt-auto">
                  60% OFF
                </div>
              </div>

              {/* Semestral */}
              <div className="bg-white border border-neutral-200 shadow-sm hover:shadow-md transition-all rounded-[24px] p-5 sm:p-4 md:p-6 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#eafdf0] text-[#00a83e] flex items-center justify-center mb-3">
                  <CalendarDays className="w-6 h-6" />
                </div>
                <span className="font-extrabold text-neutral-900 text-base mb-2">Semestral</span>
                <div className="flex items-baseline gap-0.5 mb-2">
                  <span className="font-bold text-sm text-neutral-400">R$</span>
                  <span className="font-black text-3xl sm:text-2xl md:text-3xl text-[#0b1a30] tracking-tighter leading-none">
                    47
                    <span className="text-lg font-bold">,00</span>
                  </span>
                </div>
                <div className="text-xs text-neutral-500 font-extrabold mb-3 uppercase tracking-wide">
                  POR MÊS
                </div>
                <div className="bg-amber-100 border border-amber-200 text-amber-800 font-black text-xs uppercase px-3 py-1 rounded-full mt-auto">
                  67% OFF
                </div>
              </div>

              {/* Anual */}
              <div className="bg-white border-2 border-[#00a83e] shadow-lg rounded-[24px] p-5 sm:p-4 md:p-6 flex flex-col items-center relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-[#00a83e] text-white font-black text-[9px] uppercase px-2 py-0.5 rounded-bl-lg tracking-wider">
                  RECOMENDADO
                </div>
                <div className="w-12 h-12 rounded-full bg-[#eafdf0] text-[#00a83e] flex items-center justify-center mb-3">
                  <CalendarDays className="w-6 h-6" />
                </div>
                <span className="font-extrabold text-neutral-900 text-base mb-2">Anual</span>
                <div className="flex items-baseline gap-0.5 mb-2">
                  <span className="font-bold text-sm text-neutral-400">R$</span>
                  <span className="font-black text-3xl sm:text-2xl md:text-3xl text-[#0b1a30] tracking-tighter leading-none">
                    37
                    <span className="text-lg font-bold">,00</span>
                  </span>
                </div>
                <div className="text-xs text-neutral-500 font-extrabold mb-3 uppercase tracking-wide">
                  POR MÊS
                </div>
                <div className="bg-amber-100 border border-amber-200 text-amber-800 font-black text-xs uppercase px-3 py-1 rounded-full mt-auto">
                  74% OFF
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-center justify-center mt-12 pb-8 gap-4">
            {planAudience === 'professionals' ? (
              <button 
                type="button"
                onClick={() => navigate('/checkout?agent=campo')}
                className="inline-flex items-center gap-3 bg-gradient-to-r from-[#004d1a] via-[#00a83e] to-[#00c853] hover:from-[#006020] hover:via-[#00b944] hover:to-[#05d95b] text-white px-8 sm:px-10 py-4 sm:py-4.5 rounded-2xl font-black text-sm sm:text-[15px] tracking-widest uppercase transition-all shadow-lg shadow-emerald-950/25 hover:shadow-emerald-600/35 hover:-translate-y-1 active:scale-[0.99] border-b-[3px] border-[#003813] cursor-pointer whitespace-nowrap"
              >
                <Rocket className="w-6 h-6" />
                ASSINAR AGORA
              </button>
            ) : (
              <a
                href={schedulingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-[#004d1a] via-[#00a83e] to-[#00c853] hover:from-[#006020] hover:via-[#00b944] hover:to-[#05d95b] text-white px-8 sm:px-10 py-4 sm:py-4.5 rounded-2xl font-black text-sm sm:text-[15px] tracking-widest uppercase transition-all shadow-lg shadow-emerald-950/25 hover:shadow-emerald-600/35 hover:-translate-y-1 active:scale-[0.99] border-b-[3px] border-[#003813] cursor-pointer whitespace-nowrap"
              >
                <CalendarDays className="w-6 h-6" />
                AGENDAR DEMONSTRAÇÃO
              </a>
            )}

            {/* Certificação de Segurança */}
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 px-5 py-2.5 bg-white border border-neutral-200/60 rounded-2xl shadow-sm text-neutral-700 max-w-lg mt-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#00a83e]" />
                <span className="text-xs font-black uppercase tracking-wider text-[#0b1a30]">
                  Certificação de Segurança
                </span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-neutral-200" />
              <div className="flex items-center gap-1 text-[11px] font-bold text-neutral-500">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00a83e]" />
                Ambiente 100% Criptografado & Protegido por SSL de 256 bits
              </div>
            </div>
          </div>
        </div>

        {/* Soft elegant gradient transition divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00a83e]/30 via-[#0070f3]/25 via-transparent to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#00a83e]/10 via-[#0070f3]/10 to-transparent z-10 blur-[2px] opacity-85" />
      </section>



      <FAQ />

      {/* FOOTER COOPERATIVE INFO DECLARED */}
      <footer className="bg-agro-deep border-t border-white/5 py-16 text-sm text-gray-500" id="main_footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-12 border-b border-white/5 text-left">
            
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <img 
                  id="footer_logo"
                  src="/LETRA ESCURA - FUNDO TRANS - HOR.png" 
                  alt="Ceruti" 
                  className="h-10 sm:h-12 w-auto object-contain" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-sans font-medium">
                A inteligência de vendas criada exclusivamente para potencializar o treinamento de equipes comerciais e aumentar o fechamento de negócios.
              </p>
            </div>

            <div className="space-y-4 font-sans">
              <h5 className="font-bold text-white text-xs mb-1 font-mono uppercase tracking-wider">Segurança & Termos</h5>
              <p className="text-xs text-gray-400 leading-relaxed font-medium">
                Sua operação comercial protegida. Processamento seguro de dados em total conformidade com a LGPD e criptografia integrada com APIs oficiais do WhatsApp.
              </p>
              <div className="flex flex-col space-y-2 mt-4 text-xs font-semibold text-gray-400">
                <Link to="/politica-de-privacidade" className="hover:text-white transition-colors w-fit">
                  Política de Privacidade
                </Link>
                <Link to="/politica-de-reembolso" className="hover:text-white transition-colors w-fit">
                  Política de Reembolso
                </Link>
                <Link to="/termos-de-servico" className="hover:text-white transition-colors w-fit">
                  Termos de Serviço
                </Link>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs space-y-4 sm:space-y-0">
            <p className="text-[11px] text-gray-600 font-mono">
              © 2026 Ceruti. Todos os direitos reservados. Desenvolvido para o agronegócio brasileiro de alta performance.
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-3 font-medium text-gray-400">
              <a href="#resultados" className="hover:text-white transition-colors">Resultados práticos</a>
              <a href="#depoimentos" className="hover:text-white transition-colors">Depoimentos</a>
              <span className="text-white/10 hidden lg:inline">|</span>
              <a href="#top_container" className="text-gray-600 hover:text-white transition-colors font-semibold">Voltar para o Topo</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating WhatsApp Chat Widget */}
      <WhatsAppWidget />


    </div>
  );
}
