const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyNFT", function () {
  let nft, owner, user;

  beforeEach(async () => {
    [owner, user] = await ethers.getSigners();
    const NFT = await ethers.getContractFactory("MyNFT");
    nft = await NFT.deploy("MyNFT", "MNFT", 100);
    await nft.waitForDeployment();
  });

  it("public mint", async () => {
    await nft.setSaleState(2);
    await nft.connect(user).publicMint(1, { value: ethers.parseEther("0.01") });
    expect(await nft.totalMinted()).to.equal(1);
  });

  it("wallet limit", async () => {
    await nft.setSaleState(2);
    await expect(
      nft.connect(user).publicMint(6, { value: ethers.parseEther("0.06") })
    ).to.be.reverted;
  });

  it("pause blocks mint", async () => {
    await nft.setSaleState(0);
    await expect(
      nft.connect(user).publicMint(1, { value: ethers.parseEther("0.01") })
    ).to.be.reverted;
  });

  it("reveal", async () => {
    await nft.setBaseURI("ipfs://hidden/");
    await nft.setRevealedURI("ipfs://real/");
    await nft.setSaleState(2);

    await nft.publicMint(1, { value: ethers.parseEther("0.01") });

    expect(await nft.tokenURI(1)).to.equal("ipfs://hidden/1.json");

    await nft.reveal();

    expect(await nft.tokenURI(1)).to.equal("ipfs://real/1.json");
  });
});
