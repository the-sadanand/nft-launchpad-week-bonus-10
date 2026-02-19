import { useState } from "react";
import { getWriteContract } from "../hooks/useContract";

export default function MintPanel() {
  const [qty, setQty] = useState(1);

  async function mint() {
    const c = await getWriteContract();
    const price = await c.price();

    const tx = await c.publicMint(qty, {
      value: price * BigInt(qty)
    });

    await tx.wait();
    alert("Mint success");
  }

  return (
    <div>
      <input
        data-testid="quantity-input"
        type="number"
        value={qty}
        onChange={e => setQty(Number(e.target.value))}
      />

      <button data-testid="mint-button" onClick={mint}>
        Mint
      </button>
    </div>
  );
}
