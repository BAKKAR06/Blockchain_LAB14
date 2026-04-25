"use client";

import { useEffect, useState } from "react";
import { ethers, Contract } from "ethers";
import { CONTRACT_ABI, CONTRACT_ADDRESS } from "../lib/contract";

export const useWallet = () => {
  const [account, setAccount] = useState<string>("");
  const [status, setStatus] = useState<string>("Ожидание подключения");
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [contract, setContract] = useState<Contract | null>(null);

  const connectWallet = async () => {
    if (!window.ethereum) {
      setStatus("MetaMask не найден");
      alert("Установи MetaMask");
      return;
    }

    try {
      const prov = new ethers.BrowserProvider(window.ethereum);

      const accounts = (await window.ethereum.request({
        method: "eth_requestAccounts",
      })) as string[];

      const signer = await prov.getSigner();
      const cont = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      setAccount(accounts[0]);
      setProvider(prov);
      setContract(cont);
      setStatus("Кошелек подключен");
    } catch (error) {
      console.error(error);
      setStatus("Ошибка подключения");
    }
  };

  useEffect(() => {
    const checkConnection = async () => {
      if (!window.ethereum) return;

      try {
        const prov = new ethers.BrowserProvider(window.ethereum);

        const accounts = (await window.ethereum.request({
          method: "eth_accounts",
        })) as string[];

        if (accounts.length > 0) {
          const signer = await prov.getSigner();
          const cont = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

          setAccount(accounts[0]);
          setProvider(prov);
          setContract(cont);
          setStatus("Кошелек подключен");
        }
      } catch (error) {
        console.error(error);
      }
    };

    checkConnection();
  }, []);

  return {
    account,
    status,
    provider,
    contract,
    connectWallet,
  };
};