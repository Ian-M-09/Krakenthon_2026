// Créditos + aviso legal. El disclaimer de Riot es obligatorio según sus políticas (docs/04-riot-api.md).
const PORTFOLIO_AUTOR = "https://ian-m-09.github.io/";
const ANIO = 2026; // fijo: con cacheComponents, new Date() en el layout obligaría a renderizarlo por request

export default function Footer() {
  return (
    <footer className="space-y-2 border-t border-border px-4 py-6 text-center text-xs text-muted">
      <p>
        Desarrollado por{" "}
        <a
          href={PORTFOLIO_AUTOR}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-text underline-offset-2 hover:text-accent hover:underline"
        >
          Ian Miño
        </a>{" "}
        · © {ANIO} RankedPass. Todos los derechos reservados.
      </p>
      <p>
        RankedPass conecta a jugadores y equipos de esports para descubrir talento y competir en torneos, desde las ligas amateur hasta el circuito profesional.
        {" "}Proyecto ganador de Krakethon 2026.
      </p>
      <p className="mx-auto max-w-3xl">
        RankedPass es un desarrollo personal e independiente. No está respaldado por Riot Games y no
        refleja las opiniones de Riot Games ni de nadie oficialmente involucrado en la producción o
        gestión de las propiedades de Riot Games. Riot Games y todas las propiedades asociadas son
        marcas comerciales o marcas registradas de Riot Games, Inc.
      </p>
    </footer>
  );
}
