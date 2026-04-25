"use client";

import { useState } from "react";

type Props = {
  delegate: (address: string) => void;
};

export default function DelegateForm({ delegate }: Props) {
  const [address, setAddress] = useState("");

  const handleSubmit = () => {
    if (!address) {
      alert("Введите адрес");
      return;
    }

    delegate(address);
    setAddress("");
  };

  return (
    <div className="card">
      <h2>Делегировать голос</h2>

      <input
        type="text"
        placeholder="Адрес получателя"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Делегировать
      </button>
    </div>
  );
}