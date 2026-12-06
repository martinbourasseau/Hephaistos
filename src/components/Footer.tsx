import Link from "next/link";
import { ecosystem, sections, site } from "@/content/site";

/**
 * Pied de page en mât : le nom gravé en grand au-dessus des liens réels
 * (le sommaire, les pôles du groupe, les informations légales).
 */
export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="mast">
          <p className="mast-word">Héphaïstos</p>
          <p className="mast-line">
            {site.promise[0]} {site.promise[1]}
          </p>
        </div>
        <div className="foot-rows">
          <nav className="foot-row" aria-labelledby="f-sommaire">
            <h2 id="f-sommaire">Sommaire</h2>
            <ul>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`/#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="foot-row" aria-labelledby="f-groupe">
            <h2 id="f-groupe">Le groupe</h2>
            <ul>
              {ecosystem
                .filter((e) => !e.current)
                .map((e) => (
                  <li key={e.name}>
                    <a href={e.url} target="_blank" rel="noopener">
                      {e.name}
                      <span className="sr-only"> (nouvel onglet)</span>
                    </a>
                  </li>
                ))}
            </ul>
          </nav>
          <nav className="foot-row" aria-labelledby="f-infos">
            <h2 id="f-infos">Informations</h2>
            <ul>
              <li>
                <Link href="/#contact">Présenter mon projet</Link>
              </li>
              <li>
                <Link href="/mentions-legales">Mentions légales</Link>
              </li>
              <li>
                <Link href="/confidentialite">Confidentialité</Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Héphaïstos, un pôle du {site.group}</span>
          <span>Forgé à Nantes</span>
        </div>
      </div>
    </footer>
  );
}
