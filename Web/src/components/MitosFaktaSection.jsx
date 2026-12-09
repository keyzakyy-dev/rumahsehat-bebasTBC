import React, { useState } from 'react'
import {
  Volume2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from 'lucide-react'
import { getMitosFakta, getUiCopy } from '../data/contentSu'
import { playClickSfx, playFixSfx, speakText } from '../utils/sound'
import Reveal from './Reveal'

export default function MitosFaktaSection({ lang = 'id', muted }) {
  const ui = getUiCopy(lang).mitos
  const items = getMitosFakta(lang)
  const [activeIdx, setActiveIdx] = useState(0)
  // answers[id] = 'MITOS' | 'FAKTA' (the user's guess)
  const [answers, setAnswers] = useState({})

  const currentItem = items[activeIdx] || items[0]
  const userChoice = answers[currentItem.id]
  const isRevealed = Boolean(userChoice)
  const isCorrect = isRevealed && userChoice === currentItem.status
  const isFakta = currentItem.status === 'FAKTA'

  const answeredCount = Object.keys(answers).length
  const correctCount = items.filter((item) => answers[item.id] === item.status).length

  const handleGuess = (choice) => {
    const right = choice === currentItem.status
    if (right) playFixSfx(muted)
    else playClickSfx(muted)
    setAnswers((prev) => ({ ...prev, [currentItem.id]: choice }))
  }

  const goTo = (idx) => {
    playClickSfx(muted)
    setActiveIdx((idx + items.length) % items.length)
  }

  const handleSpeak = () => {
    const text = isRevealed
      ? `${currentItem.statement} ${ui.ttsAnswerPrefix} ${currentItem.status}. ${currentItem.explanation}`
      : currentItem.statement
    speakText(text, muted, undefined, lang)
  }

  return (
    <section
      id="mitos"
      className="scroll-mt-20 overflow-x-clip border-t border-[#EAECF0] bg-white py-12 sm:scroll-mt-24 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-7">
          {/* 1. Clean Section Title (Top on mobile/tablet, Left Row 1 on desktop) */}
          <Reveal variant="left" className="min-w-0 lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <h2 className="font-display text-[28px] font-normal leading-[1.16] tracking-[-0.02em] text-[#0A0D12] sm:text-[38px] lg:text-[40px]">
              {ui.headingPrefix}
              <span className="text-[#00C763]">{ui.headingAccent}</span>
              {ui.headingSuffix}
            </h2>
            <p className="mt-2.5 text-sm font-normal leading-relaxed text-[#535862]">
              {ui.desc}
            </p>
          </Reveal>

          {/* 2. Interactive Quiz Card (Immediately below title on mobile/tablet, Right Col on desktop) */}
          <Reveal
            variant="right"
            delay={180}
            className="min-w-0 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2"
          >
            <div className="vida-aurora-bg relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#EAECF0] p-5 text-[#0A0D12] shadow-[0_20px_56px_rgba(16,24,40,0.06)] sm:min-h-[410px] sm:rounded-[32px] sm:p-8 lg:min-h-[430px] lg:p-10">
              {/* Top Row: Counter + Audio + Circular Arrows */}
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-xs font-normal tracking-[0.04em] text-[#414651] tabular-nums">
                  {ui.statementCounter} 0{currentItem.id} / 0{items.length}
                </span>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={handleSpeak}
                    aria-label={ui.playAudioAria}
                    title={ui.playAudioTitle}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D5D7DA] bg-white/90 text-[#00172F] transition hover:border-[#00C763] hover:text-[#00C763]"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(activeIdx - 1)}
                    aria-label={ui.prevAria}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D5D7DA] bg-white/90 text-[#00172F] transition hover:border-[#00172F] hover:bg-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(activeIdx + 1)}
                    aria-label={ui.nextAria}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D5D7DA] bg-white/90 text-[#00172F] transition hover:border-[#00172F] hover:bg-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Center Quotation Statement */}
              <div key={currentItem.id} className="vida-panel-in my-5 sm:my-7">
                <p className="font-display text-xl font-normal leading-[1.28] tracking-[-0.015em] text-[#00172F] sm:text-[28px] lg:text-[32px]">
                  “{currentItem.statement}”
                </p>

                {/* Instant Reveal Explanation Panel */}
                {isRevealed && (
                  <div className="vida-panel-in mt-5 border-t border-[#00172F]/10 pt-4 sm:mt-6 sm:pt-5">
                    <p
                      className={`inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] sm:text-xs sm:tracking-[0.16em] ${
                        isFakta ? 'text-[#009E4F]' : 'text-[#D92D20]'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          isFakta ? 'bg-[#00C763]' : 'bg-[#D92D20]'
                        }`}
                      />
                      <span>
                        {isCorrect ? ui.correctPrefix : ui.wrongPrefix}
                        {ui.statementIs} {currentItem.status}
                      </span>
                    </p>
                    <p className="mt-2 text-sm font-normal leading-relaxed text-[#414651] sm:mt-2.5 sm:text-[15px]">
                      {currentItem.explanation}
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Interactive Controls: Guess Mitos/Fakta OR Next Statement */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#00172F]/10 pt-4 sm:pt-5">
                {!isRevealed ? (
                  <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                    <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
                      <button
                        type="button"
                        onClick={() => handleGuess('MITOS')}
                        className="rounded-full border border-[#D5D7DA] bg-white px-5 py-2.5 text-sm font-medium text-[#00172F] shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition hover:border-[#D92D20] hover:bg-[#D92D20] hover:text-white sm:px-6"
                      >
                        {ui.btnMitos}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleGuess('FAKTA')}
                        className="rounded-full bg-[#01EA75] px-5 py-2.5 text-sm font-medium text-[#00172F] transition hover:brightness-95 sm:px-6"
                      >
                        {ui.btnFakta}
                      </button>
                    </div>
                    <span className="text-xs font-normal text-[#535862] sm:ml-1">
                      {ui.guessHint}
                    </span>
                  </div>
                ) : (
                  <div className="flex w-full flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => goTo(activeIdx + 1)}
                      className="group inline-flex items-center gap-2 rounded-full border border-[#ABEFC6] bg-white px-5 py-2.5 text-xs font-medium text-[#00172F] shadow-[0_6px_18px_rgba(16,24,40,0.07)] transition hover:border-[#00C763] hover:bg-[#ECFDF3]/40 sm:text-sm"
                    >
                      <span>{ui.nextStatement}</span>
                      <ArrowRight className="h-4 w-4 text-[#009E4F] transition-transform duration-200 group-hover:translate-x-1" />
                    </button>

                    <span className="text-xs font-normal text-[#535862]">
                      {ui.pickOtherHint}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* 3. Clean Hairline Statement Rail + Progress Footer */}
          <Reveal
            variant="left"
            delay={100}
            className="min-w-0 lg:col-span-5 lg:col-start-1 lg:row-start-2"
          >
            <div className="divide-y divide-[#EAECF0] border-y border-[#EAECF0]">
              {items.map((item, idx) => {
                const isActive = idx === activeIdx
                const choice = answers[item.id]
                const itemDone = Boolean(choice)
                const itemFakta = item.status === 'FAKTA'
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    className="group relative flex w-full items-center justify-between gap-3 py-3 text-left transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:py-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-1/2 h-4 w-[2.5px] -translate-y-1/2 rounded-full bg-[#00C763] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
                      }`}
                    />
                    <div
                      className={`flex min-w-0 items-center gap-3 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                        isActive ? 'translate-x-2.5' : 'group-hover:translate-x-1.5'
                      }`}
                    >
                      <span
                        className={`font-display text-xs font-normal tabular-nums transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'text-[#00C763]' : 'text-[#98A2B3] group-hover:text-[#535862]'
                        }`}
                      >
                        0{item.id}
                      </span>
                      <span
                        className={`truncate text-[13.5px] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-sm ${
                          isActive
                            ? 'font-medium text-[#00172F]'
                            : 'font-normal text-[#535862] group-hover:text-[#0A0D12]'
                        }`}
                      >
                        {item.statement}
                      </span>
                    </div>

                    {/* Minimal Status Indicator Dot/Check (Zero Text Badges) */}
                    <span className="shrink-0 pl-2">
                      {itemDone ? (
                        itemFakta ? (
                          <CheckCircle2 className="h-4 w-4 text-[#00C763] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                        ) : (
                          <XCircle className="h-4 w-4 text-[#D92D20] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                        )
                      ) : (
                        <span
                          className={`block h-2 w-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive
                              ? 'scale-110 bg-[#01EA75]'
                              : 'scale-100 bg-[#EAECF0] group-hover:bg-[#D5D7DA]'
                          }`}
                        />
                      )}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Subtle Progress Footer */}
            <div className="mt-4 flex items-center justify-between text-xs font-normal text-[#535862] sm:mt-5">
              <span>
                {ui.answeredLabel} <strong className="font-medium text-[#00172F]">{answeredCount}</strong> /{' '}
                {items.length}
                {answeredCount > 0 && (
                  <span className="ml-2 text-[#009E4F]">({correctCount} {ui.correctSuffix})</span>
                )}
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSfx(muted)
                    setAnswers({})
                    setActiveIdx(0)
                  }}
                  className="inline-flex items-center gap-1 font-medium text-[#535862] transition hover:text-[#00172F]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{ui.reset}</span>
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
