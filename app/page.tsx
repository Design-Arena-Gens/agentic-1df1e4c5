"use client";

import { useMemo, useState } from "react";
import { ProgressStepper } from "../components/ProgressStepper";
import { QuestionSlider } from "../components/QuestionSlider";
import { InsightCard } from "../components/InsightCard";
import { ActionPlanView } from "../components/ActionPlan";
import { questionGroups } from "../lib/questions";
import {
  analyzeDimensions,
  buildActionPlan,
  calculateScores
} from "../lib/analysis";

const initialAnswers = Object.fromEntries(
  questionGroups.flatMap((group) =>
    group.questions.map((question) => [question.id, 5])
  )
) as Record<string, number>;

export default function Home() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({
    ...initialAnswers
  });
  const [isFinished, setFinished] = useState(false);

  const currentGroup = questionGroups[stepIndex];

  const dimensionAnalyses = useMemo(() => {
    if (!isFinished) {
      return [];
    }
    const scores = calculateScores(answers);
    return analyzeDimensions(scores);
  }, [answers, isFinished]);

  const actionPlan = useMemo(() => {
    if (dimensionAnalyses.length === 0) {
      return null;
    }
    return buildActionPlan(dimensionAnalyses);
  }, [dimensionAnalyses]);

  const handleNext = () => {
    if (stepIndex < questionGroups.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const handlePrev = () => {
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setAnswers({ ...initialAnswers });
    setStepIndex(0);
    setFinished(false);
  };

  return (
    <main className="container">
      <section className="hero">
        <div>
          <span className="hero__tag">Персональный антивыгорающий план</span>
          <h1>Разблокируем старт твоего бизнеса за 30 минут</h1>
          <p>
            Проходи диагностику, чтобы увидеть свои реальные стоп-факторы и
            получить конкретный план: быстрые шаги, глубокую работу и систему
            поддержки. Язык — честный и бережный, результат — ясность и действие.
          </p>
        </div>
        <aside>
          <ul>
            <li>Поймёшь, что по-настоящему тормозит запуск.</li>
            <li>Получишь фокус на ближайшие 2 недели.</li>
            <li>Соберёшь систему поддержки, чтобы не сойти с дистанции.</li>
          </ul>
        </aside>
      </section>

      {!isFinished && (
        <section className="diagnostic">
          <ProgressStepper
            steps={questionGroups.map((group) => ({
              id: group.id,
              title: group.title
            }))}
            currentStepIndex={stepIndex}
          />

          <div className="diagnostic__header">
            <h2>{currentGroup.title}</h2>
            <p>{currentGroup.description}</p>
          </div>

          <div className="diagnostic__grid">
            {currentGroup.questions.map((question) => (
              <QuestionSlider
                key={question.id}
                question={question}
                value={answers[question.id]}
                onChange={(value) =>
                  setAnswers((prev) => ({ ...prev, [question.id]: value }))
                }
              />
            ))}
          </div>

          <div className="diagnostic__controls">
            <button
              type="button"
              className="button button--ghost"
              onClick={handlePrev}
              disabled={stepIndex === 0}
            >
              Назад
            </button>
            <button type="button" className="button" onClick={handleNext}>
              {stepIndex === questionGroups.length - 1
                ? "Сформировать план"
                : "Дальше"}
            </button>
          </div>
        </section>
      )}

      {isFinished && (
        <section className="results">
          <div className="results__header">
            <h2>Твоя карта бизнеса</h2>
            <p>
              Внизу — зоны, где теряется скорость. Вверху — ресурс, который уже
              работает. Используем их вместе, чтобы старт стал неизбежным.
            </p>
            <button
              type="button"
              className="button button--ghost"
              onClick={handleReset}
            >
              Перепройти диагностику
            </button>
          </div>

          <div className="results__grid">
            {dimensionAnalyses.map((analysis, index) => (
              <InsightCard
                key={analysis.id}
                analysis={analysis}
                isPrimary={index === 0}
              />
            ))}
          </div>

          {actionPlan && <ActionPlanView plan={actionPlan} />}
        </section>
      )}
      <footer className="footer">
        <p>
          Помни: запуск — это не один рывок, а серия маленьких встреч с
          реальностью. Начни сегодня с первого шага из плана.
        </p>
      </footer>

      <style jsx>{`
        .container {
          max-width: 1080px;
          margin: 0 auto;
          padding: 3rem 1.5rem 4rem;
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        .hero {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
          padding: 2.5rem;
          border-radius: 32px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: linear-gradient(
            135deg,
            rgba(96, 123, 255, 0.26),
            rgba(6, 9, 18, 0.85)
          );
        }

        .hero__tag {
          display: inline-block;
          padding: 0.45rem 0.9rem;
          margin-bottom: 1.5rem;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.12);
          font-size: 0.85rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        h1 {
          margin: 0 0 1rem;
          font-size: clamp(2.2rem, 4vw, 3rem);
          line-height: 1.1;
        }

        .hero p {
          margin: 0;
          font-size: 1.05rem;
          color: rgba(255, 255, 255, 0.78);
          line-height: 1.6;
        }

        .hero aside {
          padding: 1rem 1.5rem;
          border-radius: 24px;
          background: rgba(6, 9, 18, 0.55);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .hero aside ul {
          margin: 0;
          padding-left: 1.1rem;
          color: rgba(255, 255, 255, 0.8);
        }

        .diagnostic {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .diagnostic__header h2 {
          margin: 0 0 0.5rem;
          font-size: 1.5rem;
        }

        .diagnostic__header p {
          margin: 0;
          color: rgba(255, 255, 255, 0.7);
          max-width: 540px;
          line-height: 1.6;
        }

        .diagnostic__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1.5rem;
        }

        .diagnostic__controls {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
        }

        .button {
          padding: 0.85rem 1.6rem;
          border-radius: 16px;
          border: none;
          background: linear-gradient(135deg, #607bff, #4356ff);
          color: #fff;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(96, 123, 255, 0.35);
        }

        .button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        .button--ghost {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.15);
        }

        .results {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .results__header {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .results__header h2 {
          margin: 0;
          font-size: 1.6rem;
        }

        .results__header p {
          margin: 0;
          color: rgba(255, 255, 255, 0.72);
        }

        .results__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .footer {
          padding: 1.5rem;
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(6, 9, 18, 0.75);
          text-align: center;
        }

        .footer p {
          margin: 0;
          color: rgba(255, 255, 255, 0.65);
        }

        @media (max-width: 900px) {
          .hero {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .container {
            padding: 2.5rem 1rem 3rem;
            gap: 2.5rem;
          }

          .hero {
            padding: 1.8rem;
          }

          .diagnostic__controls {
            flex-direction: column;
            align-items: stretch;
          }

          .button {
            width: 100%;
          }
        }
      `}</style>
    </main>
  );
}
