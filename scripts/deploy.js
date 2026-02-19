const hre = require("hardhat");

async function main() {
  const NFT = await hre.ethers.getContractFactory("MyNFT");
  const nft = await NFT.deploy("MyNFT", "MNFT", 10000);

  await nft.waitForDeployment();

  const addr = await nft.getAddress();
  console.log("Contract deployed:", addr);
}

main();
