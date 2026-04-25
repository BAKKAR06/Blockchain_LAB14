"use client";

import { useState } from "react";

type Props = {
  vote: (index: number) => void;
};

export default function VoteForm({ vote }: Props) {
  const [index, setIndex] = useState("");

  const handleSubmit = () => {
    if (index === "") {
      alert("Введите номер кандидата");
      return;
    }

    vote(Number(index));
    setIndex("");
  };

  return (
    <div className="card">
      <h2>Голосовать</h2>

      <input
        type="number"
        placeholder="Номер кандидата (0,1,2...)"
        value={index}
        onChange={(e) => setIndex(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Голосовать
      </button>
    </div>
  );
}