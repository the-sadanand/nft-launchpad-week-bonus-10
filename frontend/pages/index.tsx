import { useEffect, useState } from "react";
import MintPanel from "../components/MintPanel";
import { getReadContract } from "../hooks/useContract";

export default function Home() {
  const [account, setAccount] = useState("");
  const [minted, setMinted] = useState(0);
  const [sale, setSale] = useState(0);

  async function connect() {
    const accs = await window.ethereum.request({
      method: "eth_requestAccounts"
    });
    setAccount(accs[0]);
  }

  async function load() {
    const c = getReadContract();
    setMinted(Number(await c.totalMinted()));
    setSale(Number(await c.saleState()));
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      {!account && (
        <button data-testid="connect-wallet-button" onClick={connect}>
          Connect Wallet
        </button>
      )}

      {account && (
        <div data-testid="connected-address">{account}</div>
      )}

      <div data-testid="mint-count">{minted}</div>
      <div data-testid="total-supply">10000</div>
      <div data-testid="sale-status">{sale}</div>

      <MintPanel />
    </div>
  );
}
