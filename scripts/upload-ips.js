require("dotenv").config();
const pinataSDK = require("@pinata/sdk");
const fs = require("fs");

const pinata = new pinataSDK(
  process.env.PINATA_API_KEY,
  process.env.PINATA_SECRET_API_KEY
);

async function uploadFolder() {
  const res = await pinata.pinFromFS("./metadata");
  console.log("IPFS CID:", res.IpfsHash);
}

uploadFolder();
