import type { Dictionary } from "@/content/dictionaries";
import type { DemoAccess as DemoAccessData } from "@/content/projects";
import type { Locale } from "@/lib/i18n";

/**
 * Cuentas de la demo pública. Usuario y clave van en texto seleccionable,
 * no en una imagen ni detrás de un botón: el que llega desde el celular
 * tiene que poder copiarlos sin pensar.
 *
 * El link a la demo no va acá: ya está en `project.links`, junto a los demás.
 * `compact` es la versión de la card de la home, sin la nota larga.
 */
export function DemoAccess({
  demo,
  lang,
  dict,
  compact = false,
}: {
  demo: DemoAccessData;
  lang: Locale;
  dict: Dictionary;
  compact?: boolean;
}) {
  return (
    <div className="rounded-lg border border-line bg-bg/40 p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="label">{dict.projects.demoLabel}</p>
        {!compact && (
          <p className="text-xs text-ink-3">{dict.projects.demoLede}</p>
        )}
      </div>

      <dl className="mt-3 grid gap-2 sm:grid-cols-2">
        {demo.accounts.map((account) => (
          <div
            key={account.username}
            className="rounded-md border border-line bg-surface/50 px-3 py-2.5"
          >
            <dt className="text-xs text-ink-3">{account.role[lang]}</dt>
            <dd className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-sm">
              <span className="text-2xs uppercase leading-5 tracking-widest text-ink-3">
                {dict.projects.demoUser}
              </span>
              <span className="select-all font-mono text-ink">{account.username}</span>
              <span className="text-2xs uppercase leading-5 tracking-widest text-ink-3">
                {dict.projects.demoPassword}
              </span>
              <span className="select-all font-mono text-ink-2">{account.password}</span>
            </dd>
          </div>
        ))}
      </dl>

      {!compact && (
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-2">
          {demo.note[lang]}
        </p>
      )}
    </div>
  );
}
