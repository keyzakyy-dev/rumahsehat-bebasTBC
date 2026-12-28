import React, { useEffect, useRef, useState } from 'react'
import Cite from './Cite'
import { CITES } from '../data/references'
import { Check } from 'lucide-react'
import { getChecklistQuestions, getUiCopy } from '../data/contentSu'
import { playClickSfx, playFixSfx } from '../utils/sound'
import Reveal from './Reveal'
import { pillOutline, SectionHead, Steps } from './SectionHead'
import { HouseScene } from './illustration/scenes'

/** Satu pertanyaan per kartu; rumah di sebelahnya membaik mengikuti jawaban. */
export default function CekRumahSection({ lang = 'id', muted }) {
  const ui = getUiCopy(lang).cek
  const questions = getChecklistQuestions(lang)
  const [answers, setAnswers] = useState({})
  const [idx, setIdx] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const q = questions[idx]
  const envQuestions = questions.filter((it) => !it.isSymptom)
  const goodCount = envQuestions.filter((it) => answers[it.id] === true).length
  const scorePct = Math.round((goodCount / envQuestions.length) * 100)
  const hasSymptom = answers[7] === true
  const missingTips = envQuestions.filter((it) => answers[it.id] === false)
  const category = scorePct < 50 ? ui.catAttention : scorePct < 85 ? ui.catFair : ui.catGood

  const setAnswer = (val) => {
    playClickSfx(muted)
    const next = { ...answers, [q.id]: val }
    setAnswers(next)
    clearTimeout(timer.current)
    // jeda sebentar supaya perubahan pada rumah sempat terlihat
    timer.current = setTimeout(() => {
      const open = questions.findIndex((it) => next[it.id] === undefined)
      if (open === -1) {
        playFixSfx(muted)
        setShowResult(true)
      } else {
        setIdx(open)
      }
    }, 650)
  }

  const goTo = (i) => {
    playClickSfx(muted)
    clearTimeout(timer.current)
    setShowResult(false)
    setIdx(i)
  }

  const handleReset = () => {
    playClickSfx(muted)
    clearTimeout(timer.current)
    setAnswers({})
    setIdx(0)
    setShowResult(false)
  }

  return (
    <section aria-label={`${ui.headingPrefix}${ui.headingAccent}`}>
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-6">
          <SectionHead desc={ui.desc}>
            {ui.headingPrefix}
            <span className="text-[#00A854]">{ui.headingAccent}</span>
          </SectionHead>

          <Reveal delay={100} className="mt-7 lg:mt-9">
            <Steps
              current={showResult ? -1 : idx}
              onSelect={goTo}
              items={questions.map((it) => {
                const val = answers[it.id]
                return { id: it.id, label: `${it.id}. ${it.text}`, state: val === undefined ? '' : val !== it.isSymptom ? 'good' : 'bad' }
              })}
            />

            <div aria-live="polite" className="pt-5 sm:min-h-[250px] sm:pt-6">
              {showResult ? (
                <div className="vida-panel-in">
                  <p className={`font-medium ${scorePct < 50 ? 'text-[#B0412A]' : 'text-[#007A3D]'}`}>{category}</p>
                  <p className="mt-1 text-balance font-display text-[26px] font-semibold leading-tight tracking-[-0.02em] text-[#00172F] sm:text-[32px]">
                    {ui.indicatorsMet(goodCount)}
                  </p>
                  {missingTips.length > 0 ? (
                    <ul aria-label={ui.tipsHeading} className="mt-4 space-y-2 text-base leading-relaxed text-[#414651]">
                      {missingTips.map((it) => (
                        <li key={it.id} className="flex gap-2.5">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#00A854]" strokeWidth={3} />
                          {it.tip}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-base leading-relaxed text-[#414651]">{ui.allGoodMsg}</p>
                  )}
                  <div className={`mt-5 border-l-[3px] pl-4 text-base leading-relaxed ${hasSymptom ? 'border-[#E4674A]' : 'border-[#00C763]'}`}>
                    <p className={`font-semibold ${hasSymptom ? 'text-[#B0412A]' : 'text-[#00172F]'}`}>
                      {hasSymptom ? ui.symptomAlertTitle : ui.symptomNormalTitle}
                    </p>
                    <p className="mt-0.5 text-[#414651]">{hasSymptom ? ui.symptomAlertBody : ui.symptomNormalBody}</p>
                  </div>
                  <Cite ids={CITES.cek} className="mt-4" />
                  <button type="button" onClick={handleReset} className={`mt-6 ${pillOutline}`}>
                    {ui.retryBtn}
                  </button>
                </div>
              ) : (
                <div key={q.id} className="vida-panel-in">
                  <p className="min-h-[2.4em] max-w-[26ch] text-balance font-display text-[24px] font-medium leading-[1.2] tracking-[-0.02em] text-[#00172F] sm:text-[32px]">
                    {q.text}
                  </p>
                  {q.isSymptom && <p className="mt-2 text-[15px] font-medium text-[#B0412A]">{ui.symptomTag}</p>}
                  <div className="mt-6 flex gap-3">
                    {[true, false].map((val) => (
                      <button
                        key={`${val}`}
                        type="button"
                        aria-pressed={answers[q.id] === val}
                        onClick={() => setAnswer(val)}
                        className={`${pillOutline} min-w-[124px] aria-pressed:border-[#00C763] aria-pressed:bg-[#D5F9E3] aria-pressed:font-semibold`}
                      >
                        {val ? ui.yes : ui.no}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={160} className="min-w-0 lg:col-span-6">
          <div className="enter-tilt">
          <HouseScene
            open={answers[1] ? 1 : 0}
            sun={answers[2] ? 1 : 0}
            germs={1 - goodCount / envQuestions.length}
            smoke={answers[5] === false ? 1 : 0}
            happy={goodCount / envQuestions.length}
            label={ui.houseAria}
            className="mx-auto block h-auto w-full max-w-[560px]"
          />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
