import type { Exercise } from '../../db/db'
import { TECHNIQUES, videoUrl } from '../../db/technique'
import { Sheet } from '../../components/Sheet'
import { IconCheck, IconClose, IconPlay } from '../../components/Icons'

/** Fiche technique d'un exercice + lien vers des vidéos de démonstration. */
export function TechniqueSheet({ ex, onClose }: { ex: Exercise; onClose: () => void }) {
  const t = TECHNIQUES[ex.id]
  return (
    <Sheet open onClose={onClose} label={`Technique : ${ex.name}`}>
      <div className="flex items-start justify-between gap-3 px-5 pt-1 pb-2">
        <div>
          <h2 className="text-[22px] leading-tight font-extrabold tracking-tight">{ex.name}</h2>
          {t && <p className="mt-1 text-[14px] text-muted">{t.muscles}</p>}
        </div>
        <button type="button" onClick={onClose} className="press -mr-1 h-11 shrink-0 px-2 text-[16px] font-bold text-accent">
          OK
        </button>
      </div>
      <div className="scroll-area flex flex-col gap-4 px-4 pb-3">
        {t ? (
          <>
            <section aria-labelledby="tech-how" className="flex flex-col gap-2 rounded-[18px] bg-raised p-4">
              <h3 id="tech-how" className="text-[13px] font-bold tracking-[0.06em] text-muted uppercase">
                Comment faire
              </h3>
              <ol className="flex flex-col gap-2.5">
                {t.steps.map((step, i) => (
                  <li key={i} className="flex gap-3 text-[16px] leading-snug">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-extrabold text-accent-ink">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
            <section aria-labelledby="tech-err" className="flex flex-col gap-2 rounded-[18px] border border-[#4a2a27] bg-[#1c1312] p-4">
              <h3 id="tech-err" className="text-[13px] font-bold tracking-[0.06em] text-danger uppercase">
                Erreurs à éviter
              </h3>
              <ul className="flex flex-col gap-2">
                {t.mistakes.map((m, i) => (
                  <li key={i} className="flex gap-2.5 text-[15px] leading-snug text-soft">
                    <IconClose size={18} className="mt-0.5 shrink-0 text-danger" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </section>
            <p className="flex gap-2 px-1 text-[13px] leading-relaxed text-muted">
              <IconCheck size={16} className="mt-0.5 shrink-0 text-accent" />
              Commence léger pour bien sentir le mouvement. En cas de douleur, arrête et demande conseil.
            </p>
          </>
        ) : (
          <p className="px-1 py-2 text-[15px] leading-relaxed text-muted">
            Pas de fiche technique pour cet exercice ajouté par toi, mais tu peux regarder des vidéos de démonstration.
          </p>
        )}
      </div>
      <div className="flex shrink-0 flex-col gap-1.5 px-4 pt-1">
        <a
          href={videoUrl(ex.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="press flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-[#e5484d] text-[17px] font-extrabold text-white"
        >
          <IconPlay size={18} />
          Voir des vidéos
        </a>
        <p className="text-center text-[12px] text-muted">Ouvre YouTube (connexion Internet nécessaire)</p>
      </div>
    </Sheet>
  )
}
