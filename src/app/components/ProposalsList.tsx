"use client";

type Proposal = {
  name: string;
  voteCount: bigint;
};

type Props = {
  proposals: Proposal[];
  vote: (index: number) => void;
};

export default function ProposalsList({ proposals, vote }: Props) {
  return (
    <div className="card">
      <h2>Кандидаты</h2>

      {proposals.length === 0 && <p>Нет данных</p>}

      {proposals.map((p, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <p>
            {p.name} — {p.voteCount.toString()}
          </p>

          <button onClick={() => vote(i)}>
            Голосовать
          </button>
        </div>
      ))}
    </div>
  );
}