import hardhatToolboxMochaEthers from "@nomicfoundation/hardhat-toolbox-mocha-ethers";
import { defineConfig } from "hardhat/config";
import dotenv from "dotenv";

dotenv.config();

const rawPrivateKey = process.env.PRIVATE_KEY || "";
const accounts = rawPrivateKey && /^0x[0-9a-fA-F]{64}$/.test(rawPrivateKey)
  ? [rawPrivateKey]
  : [];

export default defineConfig({
  plugins: [hardhatToolboxMochaEthers],
  solidity: "0.8.20",
  networks: {
    vibenet: {
      type: "http",
      chainType: "op",
      url: "https://rpc.vibes.base.org",
      accounts,
    },
    baseSepolia: {
      type: "http",
      chainType: "op",
      url: process.env.BASE_SEPOLIA_RPC || "https://sepolia.base.org",
      accounts,
    },
    baseMainnet: {
      type: "http",
      chainType: "op",
      url: process.env.BASE_MAINNET_RPC || "https://mainnet.base.org",
      accounts,
    },
  },
  verify: {
    etherscan: {
      apiKey: process.env.BASESCAN_API_KEY || "",
    },
  },
});