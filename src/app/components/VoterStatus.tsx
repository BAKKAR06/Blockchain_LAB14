"use client";

type VoterStatusProps = {
  account: string;
};

export default function VoterStatus({ account }: VoterStatusProps) {
  return (
    <div className="card">
      <h2>Статус голосующего</h2>

      {account ? (
        <p>Адрес: {account}</p>
      ) : (
        <p>Кошелек не подключен</p>
      )}
    </div>
  );
}