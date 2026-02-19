const fs = require("fs");
const { MerkleTree } = require("merkletreejs");
const keccak256 = require("keccak256");

const addresses = JSON.parse(fs.readFileSync("allowlist.json"));

const leaves = addresses.map(a => keccak256(a.toLowerCase()));
const tree = new MerkleTree(leaves, keccak256, { sortPairs: true });

console.log("Merkle Root:", tree.getHexRoot());
