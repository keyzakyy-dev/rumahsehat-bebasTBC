import React, { useState } from 'react'
import { HouseScene } from './illustration/scenes'
import { PILLAR_ICONS, ToonButton, ToonIcon } from './ToonUI'
import { playClickSfx, playFixSfx } from '../utils/sound'

const IDS = [1, 2, 3, 4, 5]
const PLEDGE_KEY = 'rumah-sehat-janji'

const readPledge = () => {
  try {
    return Number(window.localStorage.getItem(PLEDGE_KEY)) || null
  } catch {
    return null
  }
}

/** Papan akhir: sebelum dan sesudah berdampingan, lalu satu janji untuk dilakukan hari ini. */
export default function TourEnding({ ui, applied, muted, onGo, onCheck, onClose }) {
  const [pledge, setPledge] = useState(readPledge)
  const left = IDS.filter((id) => !applied[id]).length
  const done = left === 0

  const choose = (id) => {
    if (id) playFixSfx(muted)
    else playClickSfx(muted)
    setPledge(id)
    try {
      if (id) window.localStorage.setItem(PLEDGE_KEY, String(id))
      else window.localStorage.removeItem(PLEDGE_KEY)
    } catch {
      // penyimpanan bisa dimatikan pengguna; janji tetap tampil selama halaman terbuka
    }
  }

  const row = 'flex min-h-[48px] w-full items-center gap-3 py-1 text-left text-[15px] font-bold leading-[1.2] sm:text-[17px]'

  return (
    <div className="absolute inset-0 z-40 flex items-start justify-center overflow-y-auto bg-[#00331A]/35 px-3 pb-4 pt-[84px] no-scrollbar sm:pb-6">
      <div role="dialog" aria-modal="true" aria-labelledby="tour-end-title" className="toon-wood toon-pop relative my-auto w-full max-w-[640px] px-3 pb-4 pt-4 text-center sm:px-6 sm:pb-6 sm:pt-5">
        <h2 id="tour-end-title" className="toon-title text-[24px] sm:text-[34px]">
          {done ? ui.endTitleDone : ui.endTitleLeft(left)}
        </h2>

        {done ? (
          <>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:gap-3">
              {[false, true].map((healthy) => (
                <figure key={`${healthy}`} className="toon-paper overflow-hidden p-1.5 sm:p-2.5">
                  <HouseScene
                    open={healthy ? 1 : 0}
                    sun={healthy ? 1 : 0}
                    germs={healthy ? 0 : 1}
                    smoke={healthy ? 0 : 1}
                    happy={healthy ? 1 : 0}
                    label={healthy ? ui.after : ui.before}
                    className="block h-auto w-full"
                  />
                  <figcaption className="pt-1 text-[14px] font-extrabold sm:text-[16px]">{healthy ? ui.after : ui.before}</figcaption>
                </figure>
              ))}
            </div>

            {pledge ? (
              <div aria-live="polite" className="toon-paper toon-pop mt-3 px-4 py-4 sm:mt-4 sm:py-5">
                <p className="text-[14px] font-bold text-[#007A3D] sm:text-[16px]">{ui.pledgeDone}</p>
                <p className="mt-1 text-balance text-[22px] font-extrabold leading-[1.12] sm:text-[30px]">{ui.habits[pledge]}</p>
                <button type="button" onClick={() => choose(null)} className="mt-1 min-h-[40px] text-[14px] font-bold underline underline-offset-4 sm:text-[15px]">
                  {ui.pledgeChange}
                </button>
              </div>
            ) : (
              <div className="toon-paper mt-3 px-3 pb-1.5 pt-2.5 text-left sm:mt-4 sm:px-5 sm:pt-3.5">
                <p className="text-center text-[16px] font-extrabold leading-tight sm:text-[19px]">{ui.pledgeAsk}</p>
                <ul className="mt-1.5 divide-y-2 divide-dashed divide-[#DFBD85]">
                  {IDS.map((id) => (
                    <li key={id}>
                      <button type="button" onClick={() => choose(id)} className={`${row} group`}>
                        <span className="toon-badge shrink-0" data-state="on">
                          <ToonIcon name={PILLAR_ICONS[id]} />
                        </span>
                        <span className="min-w-0 flex-1 group-hover:underline group-hover:underline-offset-4">{ui.habits[id]}</span>
                        <span aria-hidden="true" className="h-6 w-6 shrink-0 rounded-full border-[2.5px] border-[#3B2314] bg-white group-hover:bg-[#01EA75]" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        ) : (
          <>
            <p className="mx-auto mt-2 max-w-[46ch] text-balance text-[14.5px] font-bold leading-[1.3] sm:text-[16.5px]">{ui.endDescLeft}</p>
            <ul className="toon-paper mt-3 divide-y-2 divide-dashed divide-[#DFBD85] px-3 py-1 sm:mt-4 sm:px-4">
              {IDS.map((id) => (
                <li key={id} className={row}>
                  <span className="toon-badge shrink-0" data-state={applied[id] ? 'on' : 'risk'}>
                    <ToonIcon name={PILLAR_ICONS[id]} />
                  </span>
                  <span className="min-w-0 flex-1">{ui.pillars[id]}</span>
                  {applied[id] ? (
                    <ToonIcon name="check" className="h-6 w-6 shrink-0" role="img" aria-label={ui.statusHealthy} aria-hidden={undefined} />
                  ) : (
                    <ToonButton size="sm" tone="leaf" onClick={() => onGo(id)}>
                      {ui.actions[id]}
                    </ToonButton>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="mt-3 text-balance text-[14px] font-bold leading-[1.3] sm:text-[15.5px]">{ui.endHealth}</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2.5 sm:gap-3.5">
          <ToonButton tone={done ? 'leaf' : undefined} icon="home" onClick={onCheck}>
            {ui.endCheckBtn}
          </ToonButton>
          <ToonButton icon="eye" onClick={onClose}>
            {ui.endExploreBtn}
          </ToonButton>
        </div>
      </div>
    </div>
  )
}
