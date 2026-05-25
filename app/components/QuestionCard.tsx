"use client";

interface QuestionCardProps {
  number: number;
  text: string;
  /** Stagger the entrance animation by delaying based on card index */
  animationDelay?: string;
}

export default function QuestionCard({
  number,
  text,
  animationDelay = "0ms",
}: QuestionCardProps) {
  return (
    <div
      className="question-card"
      style={{ animationDelay }}
    >
      <span className="question-number">{number}</span>
      <p className="question-text">{text}</p>

      <style jsx>{`
        .question-card {
          display: flex;
          gap: 16px;
          align-items: flex-start;
          padding: 20px 24px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          animation: slideUp 400ms ease both;
          transition: border-color var(--transition), background var(--transition);
        }

        .question-card:hover {
          border-color: var(--accent);
          background: var(--surface-elevated);
        }

        .question-number {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--accent-dim);
          border: 1px solid var(--accent);
          border-radius: 50%;
          color: var(--accent);
          font-size: 12px;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          margin-top: 1px;
        }

        .question-text {
          color: var(--text-primary);
          font-size: 15px;
          line-height: 1.65;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
