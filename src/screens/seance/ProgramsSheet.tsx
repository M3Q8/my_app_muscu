import { useState } from 'react'
import { addProgramToTemplates, startSession } from '../../db/actions'
import { PROGRAMS, planOf, type Program } from '../../db/programs'
import { useData } from '../../hooks/useData'
import { useNav } from '../../hooks/useNav'
import { useToast } from '../../components/Toast'
import { Sheet } from '../../components/Sheet'
import { IconChevronLeft, IconChevronRight, IconPlay, IconPlus } from '../../components/Icons'
import { fmtSeconds, fmtTarget, plural } from '../../lib/format'

/** Programmes proposés : on peut lancer une séance tout de suite ou les ajouter à « Mes séances types ». */
export function ProgramsSheet({ onClose }: { onClose: () => void }) {
  const { exMap, active } = useData()
  const toast = useToast()
  const nav = useNav()
  const [program, setProgram] = useState<Program | null>(null)

  const start = async (p: Program, i: number) => {
    const { exerciseIds, plan } = planOf(p.sessions[i])
    await startSession(exerciseIds, plan)
    onClose()
    nav.goTo('seance')
  }

  return (
    <Sheet open full onClose={onClose} label="Programmes proposés">
      {!program ? (
        <>
          <div className="flex items-center justify-between px-5 pt-1 pb-2">
            <h2 className="text-[22px] font-extrabold tracking-tight">Programmes proposés</h2>
            <button type="button" onClick={onClose} className="press -mr-1 h-11 px-2 text-[16px] font-bold text-accent">
              Fermer
            </button>
          </div>
          <div className="scroll-area flex flex-1 flex-col gap-2.5 px-4 pb-4">
            <p className="px-1 pb-1 text-[14px] leading-relaxed text-muted">
              Des programmes classiques et éprouvés. Chaque exercice a un objectif (séries × répétitions) et un temps de
              repos conseillé, utilisé par le minuteur.
            </p>
            {PROGRAMS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProgram(p)}
                className="press flex items-center gap-3 rounded-[18px] border border-[#24262b] bg-raised px-4 py-3.5 text-left active:bg-control"
              >
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="flex items-center gap-2">
                    <strong className="text-[18px] font-extrabold">{p.name}</strong>
                    <span className="rounded-md bg-control px-1.5 py-0.5 text-[12px] font-bold text-soft">{p.level}</span>
                  </span>
                  <span className="text-[14px] text-accent">{p.frequency}</span>
                  <span className="text-[14px] leading-snug text-muted">{p.description}</span>
                </span>
                <IconChevronRight size={20} className="shrink-0 text-muted" />
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="px-4 pt-1">
            <button
              type="button"
              onClick={() => setProgram(null)}
              className="press -ml-1 flex h-11 items-center gap-0.5 pr-3 text-[16px] font-semibold text-accent"
            >
              <IconChevronLeft size={22} />
              Programmes
            </button>
            <h2 className="px-1 text-[26px] font-extrabold tracking-tight">{program.name}</h2>
            <p className="px-1 pt-0.5 pb-2 text-[14px] text-accent">{program.frequency}</p>
          </div>
          <div className="scroll-area flex flex-1 flex-col gap-3 px-4 pb-4">
            {program.sessions.map((s, i) => (
              <section key={s.name} aria-label={s.name} className="flex flex-col gap-2 rounded-[18px] bg-raised p-3.5">
                <div className="flex items-center justify-between gap-3 pl-1">
                  <h3 className="text-[18px] font-extrabold">{s.name}</h3>
                  <button
                    type="button"
                    disabled={!!active}
                    onClick={() => start(program, i)}
                    className="press flex h-11 shrink-0 items-center gap-2 rounded-xl bg-accent px-3.5 text-[15px] font-extrabold text-accent-ink disabled:opacity-40"
                  >
                    <IconPlay size={15} />
                    Démarrer
                  </button>
                </div>
                <ol className="flex flex-col gap-px overflow-hidden rounded-xl bg-line">
                  {s.items.map(([id, sets, repsMin, repsMax, rest]) => {
                    const ex = exMap.get(id)
                    if (!ex) return null
                    return (
                      <li key={id} className="flex items-baseline justify-between gap-3 bg-surface px-3 py-2.5">
                        <span className="min-w-0 text-[15px] font-semibold">{ex.name}</span>
                        <span className="shrink-0 text-right text-[14px] text-soft">
                          {fmtTarget({ sets, repsMin, repsMax }, ex)}
                          <span className="block text-[12px] text-muted">repos {fmtSeconds(rest)}</span>
                        </span>
                      </li>
                    )
                  })}
                </ol>
              </section>
            ))}
            {active && <p className="px-1 text-center text-[13px] text-muted">Termine d’abord la séance en cours pour en démarrer une autre.</p>}
          </div>
          <div className="shrink-0 px-4 pt-2">
            <button
              type="button"
              onClick={async () => {
                const n = await addProgramToTemplates(program)
                toast.show(`${plural(n, 'séance ajoutée', 'séances ajoutées')} à « Mes séances types »`)
                onClose()
              }}
              className="press flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-control text-[16px] font-bold"
            >
              <IconPlus size={20} className="text-accent" />
              {program.sessions.length > 1 ? `Ajouter les ${program.sessions.length} séances à « Mes séances »` : 'Ajouter à « Mes séances »'}
            </button>
          </div>
        </>
      )}
    </Sheet>
  )
}
