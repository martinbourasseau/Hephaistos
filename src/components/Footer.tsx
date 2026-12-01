import Link from "next/link";
import { ecosystem, sections, site } from "@/content/site";
import { Mark } from "./Mark";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Link className="brand" href="/#forge">
              <Mark />
              <span className="brand-name">HÉPHAÏSTOS</span>
            </Link>
            <p className="display" style={{ fontSize: 24, color: "var(--texte-2)" }}>
              {site.promise[0]}
              <br />
              {site.promise[1]}
            </p>
            <p className="muted" style={{ margin: 0, fontSize: 14, maxWidth: 360 }}>
              Automatisation, ingénierie numérique et production créative. Un pôle du {site.group}.
            </p>
          </div>
          <nav aria-labelledby="f-sommaire">
            <h2 id="f-sommaire">Sommaire</h2>
            <ul>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`/#${s.id}`}>
                    {s.num} · {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="f-groupe">
            <h2 id="f-groupe">Le groupe</h2>
            <ul>
              {ecosystem
                .filter((e) => !e.current)
                .map((e) => (
                  <li key={e.name}>
                    <a href={e.url} target="_blank" rel="noopener">
                      {e.name} — {e.role.split(" et ")[0]}
                    </a>
                  </li>
                ))}
            </ul>
          </nav>
          <nav aria-labelledby="f-infos">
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
          <span>© {new Date().getFullYear()} Héphaïstos · {site.group}</span>
          <span>Forgé à Nantes</span>
        </div>
      </div>
    </footer>
  );
}
