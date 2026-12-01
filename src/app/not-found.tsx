import Link from "next/link";
export default function NotFound() {
  return (
    <div className="page">
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 20, alignItems: "flex-start", minHeight: "50vh", justifyContent: "center" }}>
        <p className="eyebrow">Erreur 404</p>
        <h1 className="display" style={{ fontSize: "clamp(36px, 5vw, 64px)" }}>
          Cette salle de la forge n&apos;existe pas.
        </h1>
        <Link className="btn btn-primary" href="/">
          Retour à la forge
        </Link>
      </div>
    </div>
  );
}
