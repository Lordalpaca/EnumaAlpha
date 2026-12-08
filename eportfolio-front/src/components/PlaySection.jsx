import { Link } from "react-router-dom";
import { Gamepad2, Sparkles, ExternalLink } from "lucide-react";
import { projects } from "../content/projects";

const playLinks = {
  shomyo: { href: "https://lordalpaca.github.io/shomyo/", label: "Play live" },
  "alpha-first-light": { href: "/play/alpha/index.html", label: "Play now" },
};

export function PlaySection() {
  const games = projects.filter((p) => p.category === "games");
  const featured = projects.find((p) => p.featured);

  return (
    <section id="play" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Play <span className="text-primary">Zone</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Interactive things I made that you can try right now, in your
          browser. No installs.
        </p>

        {featured && (
          <Link
            to={`/projects/${featured.slug}`}
            className="group block gradient-border p-1 rounded-xl card-hover mb-8"
          >
            <div className="grid md:grid-cols-2 bg-card rounded-lg overflow-hidden">
              <div className="aspect-video md:aspect-auto overflow-hidden">
                <img
                  src={featured.thumbnail}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-center">
                <span className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-primary mb-3">
                  <Sparkles className="h-4 w-4" /> Featured: AI in every stage
                </span>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {featured.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {featured.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Character design", "Scene + video production", "Birth-chart calculation"].map(
                    (t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary"
                      >
                        {t}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </Link>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {games.map((g) => {
            const play = playLinks[g.slug];
            return (
              <div key={g.slug} className="gradient-border p-1 rounded-xl card-hover">
                <div className="bg-card rounded-lg overflow-hidden h-full flex flex-col">
                  <Link to={`/projects/${g.slug}`} className="aspect-video overflow-hidden block">
                    <img
                      src={g.thumbnail}
                      alt={g.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-semibold text-lg mb-2">{g.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {g.description}
                    </p>
                    <div className="mt-auto flex gap-3">
                      {play && (
                        <a
                          href={play.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cosmic-button inline-flex items-center gap-2 text-sm"
                        >
                          <Gamepad2 className="h-4 w-4" /> {play.label}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <Link
                        to={`/projects/${g.slug}`}
                        className="text-sm text-primary hover:underline self-center"
                      >
                        Read the story
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
