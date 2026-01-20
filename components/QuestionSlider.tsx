import { useId } from "react";
import type { Question } from "../lib/questions";

type QuestionSliderProps = {
  question: Question;
  value: number;
  onChange: (value: number) => void;
};

export function QuestionSlider({
  question,
  value,
  onChange
}: QuestionSliderProps) {
  const sliderId = useId();

  return (
    <div className="question-card">
      <div className="question-card__header">
        <h3>{question.prompt}</h3>
        <p>{question.helper}</p>
      </div>
      <div className="question-card__controls">
        <span>{question.minLabel}</span>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={10}
          step={1}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        <span>{question.maxLabel}</span>
      </div>
      <div className="question-card__value">
        Текущий уровень: <strong>{value}</strong> из 10
      </div>

      <style jsx>{`
        .question-card {
          padding: 1.5rem;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(12, 18, 31, 0.65);
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          transition: transform 0.15s ease;
        }

        .question-card:hover {
          transform: translateY(-2px);
        }

        .question-card__header h3 {
          margin: 0 0 0.5rem;
          font-size: 1.05rem;
          line-height: 1.4;
        }

        .question-card__header p {
          margin: 0;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
        }

        .question-card__controls {
          display: grid;
          grid-template-columns: auto 1fr auto;
          gap: 1rem;
          align-items: center;
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.65);
        }

        input[type="range"] {
          width: 100%;
          accent-color: #607bff;
        }

        .question-card__value {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.75);
        }
      `}</style>
    </div>
  );
}
