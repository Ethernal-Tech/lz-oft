require("dotenv").config();
const { ethers, utils } = require("ethers");
const NativeOFTAdapterArtifact = require("../artifacts/contracts/MyNativeOFTAdapter.sol/MyNativeOFTAdapter.json");
const OFTArtifact = require("../artifacts/contracts/MyOFT.sol/MyOFT.json");
const { Options } = require("@layerzerolabs/lz-v2-utilities");

// Minimal ABIs (OFT v2-ish)
const NATIVE_OFT_ADAPTER_ABI = NativeOFTAdapterArtifact.abi;
const OFT_ABI = OFTArtifact.abi;

const toBytes32Address = (addr) =>
  ethers.utils.hexZeroPad(ethers.utils.getAddress(addr), 32);
const fmt = (bn, d = 18) => ethers.utils.formatUnits(bn, d);

async function main() {
  const {
    OWNER_ADDRESS,
    PRIVATE_KEY,
    RPC_URL_NEXUS_MAINNET,
    RPC_URL_BASE_MAINNET,
    RPC_URL_BNB_MAINNET,
    // ADDR_NEXUS_NATIVE_OFT,
    ADDR_NEXUS_OFT,
    ADDR_BASE_OFT,
    // ADDR_BNB_OFT,
    EID_NEXUS,
    EID_BASE,
    EID_BNB,
  } = process.env;

  if (
    !OWNER_ADDRESS ||
    !PRIVATE_KEY ||
    !RPC_URL_NEXUS_MAINNET ||
    !RPC_URL_BASE_MAINNET ||
    !RPC_URL_BNB_MAINNET ||
    // !ADDR_NEXUS_NATIVE_OFT ||
    !ADDR_NEXUS_OFT ||
    !ADDR_BASE_OFT ||
    // !ADDR_BNB_OFT ||
    !EID_NEXUS ||
    !EID_BASE ||
    !EID_BNB
  ) {
    throw new Error("Missing one of the required env vars");
  }

  // const amount = ethers.utils.parseUnits(SEND_AMOUNT || "0.5", 18);

  const provBase = new ethers.providers.JsonRpcProvider(RPC_URL_BASE_MAINNET);
  // const provBnb = new ethers.providers.JsonRpcProvider(RPC_URL_BNB_MAINNET);
  const provNexus = new ethers.providers.JsonRpcProvider(RPC_URL_NEXUS_MAINNET);

  const walletBase = new ethers.Wallet(PRIVATE_KEY, provBase);
  // const walletBnb = new ethers.Wallet(PRIVATE_KEY, provBnb);
  const walletNexus = new ethers.Wallet(PRIVATE_KEY, provNexus);

  const oft_Base = new ethers.Contract(ADDR_BASE_OFT, OFT_ABI, walletBase);
  // const oft_Bnb = new ethers.Contract(ADDR_BNB_OFT, OFT_ABI, walletBnb);
  const oft_Nexus = new ethers.Contract(ADDR_NEXUS_OFT, OFT_ABI, walletNexus);

  // console.log("Nexus NativeOFTAdapter:", nativeOFT_Nexus.address);
  // console.log("Base OFT:", oft_Base.address);
  // console.log("BNB OFT:", oft_Bnb.address);

  // console.log(Object.keys(oft_Base.functions));

  // Update owner
  try {
    baseOwner = await oft_Base.owner();
    basePeers = await oft_Base.peers(30384);
    console.log("BASE OWNER", baseOwner);
    console.log("BASE PEER", basePeers);
    nexusOwner = await oft_Nexus.owner();
    nexusPeers = await oft_Nexus.peers(30184);
    console.log("NEXUS OWNER", nexusOwner);
    console.log("NEXUS PEER", nexusPeers);
    // tx = await oft_Base.transferOwnership(
    //   "0x64dA2B6168cc1EFa20Cc6e6de70C6a9A8e932Ed6" // New owner test multisig
    // );
    // const receipt1 = await tx.wait();
    // newOwner = await oft_Base.owner();
    // console.log("OWNER AFTER UPDATE BASE", newOwner);
    // tx = await oft_Nexus.transferOwnership(
    //   "0x3de84a6Cf49c6Ad73B7dCDD2E33BC557Fb5286E2" // New owner test multisig
    // );
    // const receipt2 = await tx.wait();
    // newOwner = await oft_Nexus.owner();
    // console.log("OWNER AFTER UPDATE NEXUS", newOwner);
    // await txUpdateOwner1.wait();
    // txUpdateOwner2 = await oft_Bnb.owner();
    // console.log("BEFORE AFTER UPDATE", txUpdateOwner2);
    // txUpdateOwner2 = await oft_Bnb.transferOwnership(
    //   "0x64dA2B6168cc1EFa20Cc6e6de70C6a9A8e932Ed6" // New owner test multisig
    // );
    // await txUpdateOwner2.wait();
    // txUpdateOwner2 = await oft_Bnb.owner();
    // console.log("OWNER AFTER UPDATE", txUpdateOwner2);
  } catch (e) {
    console.error("Update owner failed:", e);
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
