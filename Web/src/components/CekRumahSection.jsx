import React, { useState } from 'react'
import {
  CheckCircle2,
  AlertTriangle,
  Hospital,
  RotateCcw,
  ArrowRight,
} from 'lucide-react'
import { CHECKLIST_QUESTIONS, UI_TEXT } from '../data/content'
import { playClickSfx, playFixSfx } from '../utils/sound'
import Reveal from './Reveal'

export default function CekRumahSection({ lang, muted }) {
  const t = UI_TEXT[lang]
  const [answers, setAnswers] = useState({})
  const [showResult, setShowResult] = useState(false)

  const answeredCount = Object.keys(answers).length
  const totalCount = CHECKLIST_QUESTIONS.length
  const progressPct = Math.round((answeredCount / totalCount) * 100)
  const allAnswered = answeredCount === totalCount

  const setAnswer = (id, val) => {
    playClickSfx(muted)
    setAnswers((prev) => ({ ...prev, [id]: val }))
  }

  const handleEvaluate = () => {
    playFixSfx(muted)
    setShowResult(true)
  }

  const handleReset = () => {
    playClickSfx(muted)
    setAnswers({})
    setShowResult(false)
  }

  const envQuestions = CHECKLIST_QUESTIONS.filter((q) => !q.isSymptom)
  const goodCount = envQuestions.filter((q) => answers[q.id] === true).length
  const scorePct = Math.round((goodCount / envQuestions.length) * 100)
  const hasSymptom = answers[7] === true
  const missingTips = envQuestions.filter((q) => answers[q.id] === false)

  let category = {
    label: 'Sangat Baik',
    textColor: 'text-[#009E4F]',
    dotColor: 'bg-[#00C763]',
    stroke: '#00C763',
  }
  if (scorePct < 50) {
    category = {
      label: 'Perlu Perhatian Segera',
      textColor: 'text-[#D92D20]',
      dotColor: 'bg-[#D92D20]',
      stroke: '#D92D20',
    }
  } else if (scorePct < 85) {
    category = {
      label: 'Cukup Baik, Masih Bisa Ditingkatkan',
      textColor: 'text-[#00172F]',
      dotColor: 'bg-[#00172F]',
      stroke: '#00172F',
    }
  }

  const ringR = 30
  const ringC = 2 * Math.PI * ringR
  const ringOffset = ringC * (1 - (showResult && allAnswered ? scorePct : progressPct) / 100)

  return (
    <section
      id="cek-rumah"
      className="scroll-mt-20 overflow-x-clip border-t border-[#EAECF0] bg-[#F4F5FB] py-12 sm:scroll-mt-24 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Clean Editorial Header */}
        <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
          <div className="max-w-2xl">
            <h2 className="font-display text-[28px] font-normal leading-[1.16] tracking-[-0.02em] text-[#0A0D12] sm:text-[38px] lg:text-[40px]">
              Cek kondisi <span className="text-[#00C763]">rumahmu</span>
            </h2>
            <p className="mt-2 text-sm font-normal leading-relaxed text-[#535862] sm:mt-2.5 sm:text-base">
              {t.cekDesc}
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[#EAECF0] bg-white px-3.5 py-1.5 text-xs font-normal text-[#535862] sm:border-0 sm:bg-transparent sm:p-0">
            <span className="tabular-nums">
              Terjawab <strong className="font-medium text-[#00172F]">{answeredCount}</strong> /{' '}
              {totalCount}
            </span>
            {answeredCount > 0 && (
              <>
                <span className="text-[#D5D7DA]">·</span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 font-medium text-[#535862] transition hover:text-[#00172F]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{t.resetQuiz}</span>
                </button>
              </>
            )}
          </div>
        </Reveal>

        {/* Single Clean 32px-Radius 2-Column Split Stage (Flat Hairlines Left + Aurora Summary Right) */}
        <Reveal
          variant="scale"
          delay={160}
          className="mt-5 overflow-hidden rounded-[24px] border border-[#EAECF0] bg-white shadow-[0_20px_56px_rgba(16,24,40,0.06)] sm:mt-8 sm:rounded-[32px]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Flat Hairline-Divided Checklist (Row-aligned on all viewports) */}
            <div className="min-w-0 divide-y divide-[#EAECF0] px-4 py-1 sm:px-8 sm:py-3 lg:col-span-7 lg:border-r lg:border-[#EAECF0] lg:px-9">
              {CHECKLIST_QUESTIONS.map((q) => {
                const val = answers[q.id]
                const isAnswered = val !== undefined
                return (
                  <div
                    key={q.id}
                    className="flex items-center justify-between gap-3 py-3.5 sm:gap-5 sm:py-4"
                  >
                    <div className="flex min-w-0 items-start gap-2.5 sm:gap-3.5">
                      <span
                        className={`mt-0.5 shrink-0 font-display text-xs font-medium tabular-nums ${
                          q.isSymptom
                            ? 'text-[#D92D20]'
                            : isAnswered
                            ? 'text-[#00C763]'
                            : 'text-[#8E95A2]'
                        }`}
                      >
                        0{q.id}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-[13px] leading-snug sm:text-sm ${
                            q.isSymptom
                              ? 'font-medium text-[#0A0D12]'
                              : isAnswered
                              ? 'font-medium text-[#0A0D12]'
                              : 'font-normal text-[#181D27]'
                          }`}
                        >
                          {q.text}
                        </p>
                        {q.isSymptom && (
                          <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#D92D20]">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D92D20]" />
                            <span>Indikator gejala dini TBC</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-[#EAECF0] bg-[#F2F4F7] p-0.5 sm:gap-1 sm:p-1">
                      <button
                        type="button"
                        onClick={() => setAnswer(q.id, true)}
                        className={`rounded-full px-3 py-1.5 text-[11.5px] transition sm:px-4 sm:py-1 sm:text-xs ${
                          val === true
                            ? q.isSymptom
                              ? 'bg-[#D92D20] font-medium text-white'
                              : 'bg-[#01EA75] font-medium text-[#00172F]'
                            : 'font-normal text-[#535862] hover:text-[#0A0D12]'
                        }`}
                      >
                        {t.yes}
                      </button>
                      <button
                        type="button"
                        onClick={() => setAnswer(q.id, false)}
                        className={`rounded-full px-3 py-1.5 text-[11.5px] transition sm:px-4 sm:py-1 sm:text-xs ${
                          val === false
                            ? 'bg-white font-medium text-[#00172F] shadow-[0_1px_3px_rgba(16,24,40,0.12)] ring-1 ring-[#D5D7DA]'
                            : 'font-normal text-[#535862] hover:text-[#0A0D12]'
                        }`}
                      >
                        {t.no}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Right Column: Soft Mint-Aurora Live Evaluation Panel (Matches Fakta Kunci & Mitos) */}
            <div className="vida-aurora-bg flex min-w-0 flex-col justify-between border-t border-[#EAECF0] p-5 text-[#0A0D12] sm:p-8 lg:col-span-5 lg:border-t-0 lg:p-9">
              {showResult && allAnswered ? (
                <div>
                  {/* Live Radial Ring + Score Readout */}
                  <div className="flex items-center gap-4 sm:gap-5">
                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center sm:h-20 sm:w-20">
                      <svg className="h-16 w-16 -rotate-90 sm:h-20 sm:w-20" viewBox="0 0 72 72" aria-hidden="true">
                        <circle
                          cx="36"
                          cy="36"
                          r={ringR}
                          fill="none"
                          stroke="rgba(0, 23, 47, 0.1)"
                          strokeWidth="5"
                        />
                        <circle
                          cx="36"
                          cy="36"
                          r={ringR}
                          fill="none"
                          stroke={category.stroke}
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray={ringC}
                          strokeDashoffset={ringOffset}
                          className="transition-all duration-500"
                        />
                      </svg>
                      <span className="absolute font-display text-base font-normal tabular-nums text-[#00172F] sm:text-lg">
                        {scorePct}%
                      </span>
                    </div>

                    <div className="min-w-0">
                      <p
                        className={`inline-flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.14em] sm:gap-2 sm:text-[11px] sm:tracking-[0.16em] ${category.textColor}`}
                      >
                        <span className={`h-2 w-2 shrink-0 rounded-full ${category.dotColor}`} />
                        <span>{category.label}</span>
                      </p>
                      <p className="mt-1 font-display text-xl font-normal leading-tight tracking-[-0.015em] text-[#00172F] sm:text-2xl">
                        {goodCount} dari 6 indikator terpenuhi
                      </p>
                    </div>
                  </div>

                  {/* Result Details */}
                  <div className="vida-panel-in mt-5 space-y-4 border-t border-[#00172F]/10 pt-5 sm:mt-7 sm:space-y-5 sm:pt-6">
                    {missingTips.length > 0 ? (
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#414651]">
                          Saran Praktis Prioritas
                        </p>
                        <ul className="mt-3 space-y-2.5 text-sm font-normal leading-relaxed text-[#181D27]">
                          {missingTips.map((item) => (
                            <li key={item.id} className="flex items-start gap-2.5">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00C763]" />
                              <span>{item.tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2.5 text-sm font-normal leading-relaxed text-[#00172F]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00C763]" />
                        <span>
                          Seluruh kebiasaan dasar rumah sehat sudah diterapkan. Pertahankan setiap
                          hari.
                        </span>
                      </div>
                    )}

                    {/* Ethical Puskesmas Referral Note (Hairline-separated, Zero Nested Box) */}
                    <div className="border-t border-[#00172F]/10 pt-5">
                      <div className="flex items-start gap-2.5">
                        {hasSymptom ? (
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D92D20]" />
                        ) : (
                          <Hospital className="mt-0.5 h-4 w-4 shrink-0 text-[#009E4F]" />
                        )}
                        <div className="text-xs leading-relaxed">
                          <p
                            className={`font-display text-sm font-medium ${
                              hasSymptom ? 'text-[#D92D20]' : 'text-[#00172F]'
                            }`}
                          >
                            {hasSymptom
                              ? 'Segera Periksa ke Puskesmas'
                              : 'Catatan Layanan Kesehatan'}
                          </p>
                          <p className="mt-1 font-normal text-[#414651]">
                            {hasSymptom
                              ? 'Terdapat gejala batuk berdahak 2 minggu atau lebih. Segera periksa ke Puskesmas terdekat; layanan gratis dan TBC bisa sembuh total.'
                              : 'Jika ada keluarga yang batuk berdahak 2 minggu atau lebih, segera periksa gratis ke Puskesmas.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Pre-Evaluation Centered Progress Stage */
                <div className="flex flex-1 flex-col items-center justify-center py-6 text-center sm:py-10">
                  <div className="relative flex h-20 w-20 shrink-0 items-center justify-center sm:h-24 sm:w-24">
                    <svg className="h-20 w-20 -rotate-90 sm:h-24 sm:w-24" viewBox="0 0 72 72" aria-hidden="true">
                      <circle
                        cx="36"
                        cy="36"
                        r={ringR}
                        fill="none"
                        stroke="rgba(0, 23, 47, 0.1)"
                        strokeWidth="4.5"
                      />
                      <circle
                        cx="36"
                        cy="36"
                        r={ringR}
                        fill="none"
                        stroke="#00C763"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeDasharray={ringC}
                        strokeDashoffset={ringOffset}
                        className="transition-all duration-500"
                      />
                    </svg>
                    <span className="absolute font-display text-lg font-normal tabular-nums text-[#00172F] sm:text-xl">
                      {answeredCount}/{totalCount}
                    </span>
                  </div>

                  <p className="mt-5 font-display text-xl font-normal leading-tight tracking-[-0.015em] text-[#00172F] sm:text-2xl">
                    {allAnswered
                      ? 'Semua pertanyaan terjawab'
                      : `Sisa ${totalCount - answeredCount} pertanyaan lagi`}
                  </p>
                  <p className="mt-2 max-w-[260px] text-xs font-normal leading-relaxed text-[#414651] sm:text-[13px]">
                    {allAnswered
                      ? 'Klik tombol di bawah untuk melihat hasil evaluasi rumahmu.'
                      : 'Pilih Ya atau Tidak pada ketujuh pertanyaan yang tersedia.'}
                  </p>

                  <div className="mt-6 w-full max-w-[240px]">
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#00172F]/10">
                      <div
                        className="h-full rounded-full bg-[#00C763] transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom CTA & Ethical Disclaimer */}
              <div className="mt-5 border-t border-[#00172F]/10 pt-4 sm:mt-8 sm:pt-5">
                {!(showResult && allAnswered) ? (
                  <button
                    type="button"
                    disabled={!allAnswered}
                    onClick={handleEvaluate}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#ABEFC6] bg-white px-5 py-3 text-sm font-medium text-[#00172F] shadow-[0_6px_18px_rgba(16,24,40,0.07)] transition hover:border-[#00C763] hover:bg-[#ECFDF3]/40 disabled:cursor-not-allowed disabled:border-[#EAECF0] disabled:bg-white/60 disabled:font-normal disabled:text-[#8E95A2] disabled:shadow-none"
                  >
                    <span>{t.scoreBtn}</span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 ${
                        allAnswered ? 'text-[#009E4F]' : 'text-[#8E95A2]'
                      }`}
                    />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D5D7DA] bg-white/90 px-5 py-2.5 text-xs font-medium text-[#00172F] transition hover:border-[#00172F] hover:bg-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Isi Ulang Evaluasi</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
