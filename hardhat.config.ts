// Get the environment configuration from .env file
//
// To make use of automatic environment setup:
// - Duplicate .env.example file and name it .env
// - Fill in the environment variables
import "dotenv/config";

import "hardhat-deploy";
import "hardhat-contract-sizer";
import "@nomiclabs/hardhat-ethers";
import "@layerzerolabs/toolbox-hardhat";
import {
  HardhatUserConfig,
  HttpNetworkAccountsUserConfig,
} from "hardhat/types";

import { EndpointId } from "@layerzerolabs/lz-definitions";

// Set your preferred authentication method
//
// If you prefer using a mnemonic, set a MNEMONIC environment variable
// to a valid mnemonic
const MNEMONIC = process.env.MNEMONIC;

// If you prefer to be authenticated using a private key, set a PRIVATE_KEY environment variable
const PRIVATE_KEY = process.env.PRIVATE_KEY;

const accounts: HttpNetworkAccountsUserConfig | undefined = MNEMONIC
  ? { mnemonic: MNEMONIC }
  : PRIVATE_KEY
    ? [PRIVATE_KEY]
    : undefined;

if (accounts == null) {
  console.warn(
    "Could not find MNEMONIC or PRIVATE_KEY environment variables. It will not be possible to execute transactions in your example."
  );
}

const config: HardhatUserConfig = {
  paths: {
    cache: "cache/hardhat",
  },
  solidity: {
    compilers: [
      {
        version: "0.8.22",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
        },
      },
    ],
  },
  networks: {
    "nexus-mainnet": {
      eid: EndpointId.APEXFUSIONNEXUS_V2_MAINNET,
      url:
        process.env.RPC_URL_NEXUS_MAINNET ||
        "https://rpc.nexus.mainnet.apexfusion.org",
      accounts,
      safeConfig: {
        safeUrl: "http://localhost:8000/", // URL of the Safe Transaction Service for the network
        safeAddress: "0x3de84a6Cf49c6Ad73B7dCDD2E33BC557Fb5286E2", // Address of the Safe wallet for the network
      },
    },
    "base-mainnet": {
      eid: EndpointId.BASE_V2_MAINNET,
      url: process.env.RPC_URL_BASE_MAINNET || "https://mainnet.base.org",
      accounts,
      safeConfig: {
        safeUrl: "https://api.safe.global/tx-service/base", // URL of the Safe Transaction Service for the network
        safeAddress: "0x64dA2B6168cc1EFa20Cc6e6de70C6a9A8e932Ed6", // Address of the Safe wallet for the network
      },
    },
    "bnb-mainnet": {
      eid: EndpointId.BSC_V2_MAINNET,
      url:
        process.env.RPC_URL_BNB_MAINNET || "https://bsc-dataseed.bnbchain.org",
      accounts,
      safeConfig: {
        safeUrl: "https://api.safe.global/tx-service/bnb", // URL of the Safe Transaction Service for the network
        safeAddress: "0x64dA2B6168cc1EFa20Cc6e6de70C6a9A8e932Ed6", // Address of the Safe wallet for the network
      },
    },

    hardhat: {
      // Need this for testing because TestHelperOz5.sol is exceeding the compiled contract size limit
      allowUnlimitedContractSize: true,
    },
  },
  namedAccounts: {
    deployer: {
      default: 0, // wallet address of index[0], of the mnemonic in .env
    },
  },
};

export default config;
