"use client";

import { useEffect } from "react";

import { useWallet } from "./hooks/useWallet";
import { useBallot } from "./hooks/useBallot";

import WalletPanel from "./components/WalletPanel";
import VoterStatus from "./components/VoterStatus";
import ProposalsList from "./components/ProposalsList";
import GiveRightForm from "./components/GiveRightForm";
import DelegateForm from "./components/DelegateForm";
import VoteForm from "./components/VoteForm";
import WinnerCard from "./components/WinnerCard";

export default function Home() {
  const { account, status, contract, connectWallet } = useWallet();

  const {
    proposals,
    winner,
    loadProposals,
    vote,
    delegate,
    giveRight,
    getWinner,
  } = useBallot(contract);

  useEffect(() => {
    if (contract) {
      loadProposals();
    }
  }, [contract]);

  return (
    <main className="container">
      <h1>Ballot DApp</h1>

      <WalletPanel
        account={account}
        status={status}
        connectWallet={connectWallet}
      />

      <VoterStatus account={account} />

      <button onClick={loadProposals}>
        Обновить список кандидатов
      </button>

      <ProposalsList proposals={proposals} vote={vote} />

      <VoteForm vote={vote} />

      <GiveRightForm giveRight={giveRight} />

      <DelegateForm delegate={delegate} />

      <WinnerCard winner={winner} getWinner={getWinner} />
    </main>
  );
}