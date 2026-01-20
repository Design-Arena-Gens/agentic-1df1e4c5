import type { DimensionAnalysis } from "../lib/analysis";

type InsightCardProps = {
  analysis: DimensionAnalysis;
  isPrimary?: boolean;
};

export function InsightCard({ analysis, isPrimary }: InsightCardProps) {
  const badgeColor =
    analysis.level === "критично"
      ? "rgba(255, 99, 132, 0.25)"
      : analysis.level === "средне"
      ? "rgba(255, 198, 93, 0.25)"
      : "rgba(64, 255, 196, 0.25)";

  return (
    <article className="insight-card" data-primary={isPrimary}>
      <header>
        <div className="insight-card__badge" style={{ background: badgeColor }}>
          {analysis.level}
        </div>
        <h3>{analysis.title}</h3>
        <p className="insight-card__score">{analysis.score.toFixed(1)} / 10</p>
      </header>
      <p className="insight-card__summary">{analysis.summary}</p>

      <section>
        <h4>Что стопорит:</h4>
        <ul>
          {analysis.blockers.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h4>Как использовать в плюс:</h4>
        <ul>
          {analysis.leverage.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h4>Ментальный разворот:</h4>
        <p>{analysis.mindsetShift}</p>
      </section>

      <style jsx>{`
        .insight-card {
          padding: 1.8rem;
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(10, 13, 22, 0.85);
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }

        .insight-card[data-primary="true"] {
          border: 1px solid rgba(96, 123, 255, 0.8);
          background: linear-gradient(
            135deg,
            rgba(96, 123, 255, 0.25),
            rgba(6, 9, 18, 0.9)
          );
        }

        header {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 0.75rem;
        }

        h3 {
          margin: 0;
          font-size: 1.2rem;
        }

        .insight-card__badge {
          padding: 0.3rem 0.8rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .insight-card__score {
          margin: 0;
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.7);
        }

        .insight-card__summary {
          margin: 0;
          color: rgba(255, 255, 255, 0.82);
          font-size: 1rem;
        }

        section h4 {
          margin: 0 0 0.5rem;
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.75);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        ul {
          margin: 0;
          padding-left: 1.1rem;
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.95rem;
        }

        li + li {
          margin-top: 0.4rem;
        }

        section p {
          margin: 0;
          color: rgba(255, 255, 255, 0.85);
          font-size: 0.95rem;
          line-height: 1.6;
        }
      `}</style>
    </article>
  );
}
