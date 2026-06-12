import type { Marks } from "../types/Marks";

type ResultCardProps = {
  marks: Marks;
};

function ResultCard({ marks }: ResultCardProps) {
  const total =
    Number(marks.dataScience) +
    Number(marks.artificialIntelligence) +
    Number(marks.databaseManagement) +
    Number(marks.computerArchitecture) +
    Number(marks.computerNetworks);

  const percentage = (total / 500) * 100;

  return (
    <div className="result-card">
      <h2>Result</h2>

      <p>Total: {total}</p>
      <p>
        Percentage:
        {percentage.toFixed(2)}%
      </p>
    </div>
  );
}

export default ResultCard;
