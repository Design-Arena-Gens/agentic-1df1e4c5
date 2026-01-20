type ProgressStepperProps = {
  steps: { id: string; title: string }[];
  currentStepIndex: number;
};

export function ProgressStepper({
  steps,
  currentStepIndex
}: ProgressStepperProps) {
  return (
    <ol className="stepper">
      {steps.map((step, index) => {
        const isActive = index === currentStepIndex;
        const isCompleted = index < currentStepIndex;

        return (
          <li
            key={step.id}
            className={[
              "stepper__item",
              isActive ? "stepper__item--active" : "",
              isCompleted ? "stepper__item--done" : ""
            ]
              .join(" ")
              .trim()}
          >
            <span className="stepper__index">{index + 1}</span>
            <span className="stepper__title">{step.title}</span>
          </li>
        );
      })}
      <style jsx>{`
        .stepper {
          list-style: none;
          padding: 0;
          margin: 0 0 2rem;
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .stepper__item {
          flex: 1 1 150px;
          min-width: 140px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 14px;
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          transition: border 0.2s ease, transform 0.2s ease,
            background 0.2s ease;
        }

        .stepper__item--active {
          border: 1px solid rgba(96, 123, 255, 0.8);
          background: rgba(96, 123, 255, 0.12);
          transform: translateY(-2px);
        }

        .stepper__item--done {
          border: 1px solid rgba(64, 255, 196, 0.4);
          background: rgba(64, 255, 196, 0.1);
        }

        .stepper__index {
          width: 28px;
          height: 28px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-size: 0.85rem;
          font-weight: 500;
          background: rgba(96, 123, 255, 0.5);
        }

        .stepper__item--done .stepper__index {
          background: rgba(64, 255, 196, 0.7);
        }

        .stepper__title {
          font-size: 0.9rem;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .stepper {
            gap: 0.75rem;
          }
          .stepper__item {
            min-width: auto;
          }
        }
      `}</style>
    </ol>
  );
}
