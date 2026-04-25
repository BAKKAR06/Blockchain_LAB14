"use client";

type WalletPanelProps = {
  account: string;
  status: string;
  connectWallet: () => void;
};

export default function WalletPanel({
  account,
  status,
  connectWallet,
}: WalletPanelProps) {
  return (
    <div className="card">
      <h2>Кошелек</h2>

      <p>
        <b>Статус:</b> {status}
      </p>

      <p>
        <b>Аккаунт:</b>{" "}
        {account ? account : "Кошелек не подключен"}
      </p>

      <button onClick={connectWallet}>
        Подключить MetaMask
      </button>
    </div>
  );
}