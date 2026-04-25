"use client";

import { useState } from "react";
import { Contract } from "ethers";

export const useBallot = (contract: Contract | null) => {
  const [proposals, setProposals] = useState<any[]>([]);
  const [winner, setWinner] = useState<string>("");

  const loadProposals = async () => {
    if (!contract) return;

    try {
      const data = await contract.getProposals();
      setProposals(data);
    } catch (error) {
      console.error(error);
    }
  };

  const vote = async (index: number) => {
    if (!contract) return;

    try {
      const tx = await contract.vote(index);
      await tx.wait();
      alert("Голос отправлен");
    } catch (error) {
      console.error(error);
    }
  };

  const delegate = async (address: string) => {
    if (!contract) return;

    try {
      const tx = await contract.delegate(address);
      await tx.wait();
      alert("Делегировано");
    } catch (error) {
      console.error(error);
    }
  };

  const giveRight = async (address: string) => {
    if (!contract) return;

    try {
      const tx = await contract.giveRightToVote(address);
      await tx.wait();
      alert("Право выдано");
    } catch (error) {
      console.error(error);
    }
  };

  const getWinner = async () => {
    if (!contract) return;

    try {
      const name = await contract.winnerName();
      setWinner(name);
    } catch (error) {
      console.error(error);
    }
  };

  return {
    proposals,
    winner,
    loadProposals,
    vote,
    delegate,
    giveRight,
    getWinner,
  };
};