"use client";

type Props = {
  winner: string;
  getWinner: () => void;
};

export default function WinnerCard({ winner, getWinner }: Props) {
  return (
    <div className="card">
      <h2>Победитель</h2>

      <button onClick={getWinner}>
        Определить победителя
      </button>

      <p>
        {winner ? winner : "Пока нет данных"}
      </p>
    </div>
  );
}