"use client";

import { useState } from "react";

type Props = {
  giveRight: (address: string) => void;
};

export default function GiveRightForm({ giveRight }: Props) {
  const [address, setAddress] = useState("");

  const handleSubmit = () => {
    if (!address) {
      alert("Введите адрес кошелька");
      return;
    }

    giveRight(address);
    setAddress("");
  };

  return (
    <div className="card">
      <h2>Выдать право голоса</h2>

      <input
        type="text"
        placeholder="Адрес voter"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Выдать право
      </button>
    </div>
  );
}