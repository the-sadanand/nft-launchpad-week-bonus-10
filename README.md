# 🚀 NFT Launchpad (Full‑Stack Web3 dApp)

A production‑ready NFT minting launchpad built with Solidity, Hardhat, Next.js, Ethers, and IPFS. This project enables users to connect a wallet and mint ERC‑721 NFTs with public/allowlist sale phases and metadata hosted on IPFS.

---

# ✨ Features

* ERC‑721 NFT smart contract
* Public mint + Allowlist mint (Merkle proof)
* Wallet mint limits
* Reveal / hidden metadata
* Royalty support (ERC‑2981)
* Hardhat local + testnet deployment
* Next.js frontend with wallet connect
* IPFS metadata (Pinata)
* Fully typed ABI integration
* Production‑grade project structure

---

# 🧱 Tech Stack

## Smart Contract

* Solidity ^0.8.20
* OpenZeppelin v5
* Hardhat v2

## Frontend

* Next.js 14 (pages router)
* Ethers v6
* Wagmi + RainbowKit
* TypeScript

## Web3 & Storage

* IPFS (Pinata)
* Merkle Tree (merkletreejs)

## DevOps

* Docker
* Hardhat Node
* Sepolia Testnet

---

# 📁 Project Structure

```
nft-launchpad/
│
├── contracts/
│   └── MyNFT.sol
│
├── scripts/
│   ├── deploy.js
│   ├── generate-merkle.js
│   └── upload-ipfs.js
│
├── test/
│   └── MyNFT.test.js
│
├── frontend/
│   ├── components/
│   │   └── MintPanel.tsx
│   ├── hooks/
│   │   └── useContract.ts
│   ├── lib/
│   │   └── wagmi.ts
│   ├── contracts/
│   │   └── MyNFT.json
│   ├── pages/
│   │   └── index.tsx
│   ├── .env.local
│   └── package.json
│
├── hardhat.config.js
├── docker-compose.yml
├── Dockerfile
├── allowlist.json
├── .env.example
└── README.md
```

---

# ⚙️ Prerequisites

Install before running:

* Node.js 18+ (recommended 20 LTS)
* npm or pnpm
* MetaMask browser wallet
* Git

Optional (production):

* Infura or Alchemy account
* Pinata IPFS account

---

# 🧪 Local Development (Full Flow)

## 1️⃣ Install dependencies

Root:

```
npm install
```

Frontend:

```
cd frontend
npm install
```

---

# 🧾 Smart Contract Setup

## 2️⃣ Compile contract

```
npx hardhat compile
```

Artifacts generated:

```
artifacts/contracts/MyNFT.sol/MyNFT.json
```

---

## 3️⃣ Copy ABI to frontend

Copy ABI array only into:

```
frontend/contracts/MyNFT.json
```

OR auto‑copy:

```
node -e "const fs=require('fs');const a=require('./artifacts/contracts/MyNFT.sol/MyNFT.json');fs.writeFileSync('./frontend/contracts/MyNFT.json',JSON.stringify(a.abi,null,2));"
```

---

# ⛓️ Local Blockchain

## 4️⃣ Start Hardhat node

```
npx hardhat node
```

RPC:

```
http://127.0.0.1:8545
ChainId: 31337
```

---

## 5️⃣ Deploy contract

```
npx hardhat run scripts/deploy.js --network localhost
```

Output:

```
MyNFT deployed to: 0xABC...
```

Save this address.

---

# 🌐 Frontend Setup

## 6️⃣ Create env file

Create:

```
frontend/.env.local
```

Add:

```
NEXT_PUBLIC_CONTRACT_ADDRESS=0xDEPLOYED_ADDRESS
NEXT_PUBLIC_RPC_URL=http://127.0.0.1:8545
```

Restart dev server after editing.

---

## 7️⃣ Start frontend

```
cd frontend
npm run dev
```

Open:

```
http://localhost:3000
```

---

# 🦊 MetaMask Setup (Local)

Add network:

```
Name: Hardhat
RPC: http://127.0.0.1:8545
ChainId: 31337
Currency: ETH
```

Import account from Hardhat node private key.

---

# 🎨 Mint Flow

1. Connect wallet
2. Set sale state = Public
3. Enter quantity
4. Click Mint
5. Confirm transaction
6. NFT minted

---

# 🔓 Enable Public Mint

Hardhat console:

```
npx hardhat console --network localhost
```

```
const c = await ethers.getContractAt("MyNFT","DEPLOYED_ADDRESS")
await c.setSaleState(2)
```

States:

```
0 = Paused
1 = Allowlist
2 = Public
```

---

# 🧾 Metadata & IPFS

Upload JSON metadata via script:

```
node scripts/upload-ipfs.js
```

Set base URI:

```
ipfs://CID/
```

Update contract:

```
await c.setBaseURI("ipfs://CID/")
```

---

# 🌍 Testnet Deployment (Sepolia)

## Env

Root `.env`:

```
PRIVATE_KEY=wallet_private_key
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/API_KEY
```

## Deploy

```
npx hardhat run scripts/deploy.js --network sepolia
```

Update frontend env with Sepolia address + RPC.

---

# 🧪 Testing

```
npx hardhat test
```

Tests cover:

* mint limits
* sale state
* supply cap
* allowlist

---

# 🐳 Docker (Optional)

```
docker compose up --build
```

---

# 🔐 Security Notes

* Never commit private keys
* Use env variables
* Use testnet first
* Audit before mainnet

---

# 🚀 Production Checklist

* Deploy to Sepolia
* Verify contract
* Upload metadata IPFS
* Set baseURI
* Enable public sale
* Test mint
* Deploy frontend (Vercel)

---

# 🧾 License

MIT

---

# 👨‍💻 Author

NFT Launchpad Project

---

# ⭐ Summary

Full‑stack NFT minting dApp with smart contract, frontend, IPFS, and deployment pipeline ready for production or portfolio showcase.
