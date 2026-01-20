import type { ActionPlan } from "../lib/analysis";

type ActionPlanProps = {
  plan: ActionPlan;
};

export function ActionPlanView({ plan }: ActionPlanProps) {
  return (
    <section className="plan">
      <header>
        <h2>План выхода в действие</h2>
        <p>
          Сфокусируйся на первых двух зонах. Делай короткие циклы: шаг →
          обратная связь → улучшение.
        </p>
      </header>

      <div className="plan__focus">
        {plan.focus.map((dimension) => (
          <div key={dimension.id} className="plan__focus-block">
            <div className="plan__focus-header">
              <span>{dimension.title}</span>
              <span className="plan__focus-score">{dimension.score}/10</span>
            </div>
            <p>{dimension.summary}</p>

            <div className="plan__lists">
              <div>
                <h3>Три быстрых шага</h3>
                <ul>
                  {dimension.quickWins.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Глубокая работа</h3>
                <ul>
                  {dimension.deepWork.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="plan__system">
        <div>
          <h3>Еженедельный ритуал</h3>
          <ul>
            {plan.weeklyRitual.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Отслеживание</h3>
          <ul>
            {plan.tracking.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <footer>
        <span>Мантра периода:</span>
        <strong>{plan.mantra}</strong>
      </footer>

      <style jsx>{`
        .plan {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          padding: 2rem;
          border-radius: 26px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: linear-gradient(
            130deg,
            rgba(46, 55, 122, 0.5),
            rgba(6, 9, 18, 0.92)
          );
        }

        header h2 {
          margin: 0 0 0.5rem;
          font-size: 1.6rem;
        }

        header p {
          margin: 0;
          color: rgba(255, 255, 255, 0.7);
        }

        .plan__focus {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1.5rem;
        }

        .plan__focus-block {
          padding: 1.5rem;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(6, 9, 18, 0.65);
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .plan__focus-header {
          display: flex;
          justify-content: space-between;
          font-size: 1.05rem;
          font-weight: 600;
        }

        .plan__focus-score {
          color: rgba(64, 255, 196, 0.9);
        }

        .plan__lists {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        }

        h3 {
          margin: 0 0 0.5rem;
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.75);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        ul {
          margin: 0;
          padding-left: 1.1rem;
          color: rgba(255, 255, 255, 0.85);
        }

        li + li {
          margin-top: 0.4rem;
        }

        .plan__system {
          display: grid;
          gap: 1.5rem;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        }

        footer {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.8);
        }

        footer strong {
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.95);
        }

        @media (max-width: 768px) {
          .plan {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
