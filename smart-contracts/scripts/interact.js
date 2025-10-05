const hre = require("hardhat");

async function main() {
  // 👇 Replace with your deployed contract address
  const contractAddress = "0x088B014847a9a13E7fAB0750c9bD33017645dfB6";

  // Load the contract ABI + address
  const TripStorage = await hre.ethers.getContractFactory("TripStorage");
  const tripStorage = TripStorage.attach(contractAddress);

  // Example trip data (replace with your real values)
  const UUID = "123e4567-e89b-12d3-a456-426614174000";
  const CID = "bafybeigdyrzt5vpxq2z3qblablablaipfs"; // fake IPFS hash
  const Trip_ID = "TRIP-001";

  console.log("Sending transaction to createTrip...");
  const tx = await tripStorage.createTrip(UUID, CID, Trip_ID);

  console.log("Transaction hash:", tx.hash);

  // Wait for confirmation
  const receipt = await tx.wait();
  console.log("✅ Transaction confirmed in block:", receipt.blockNumber);

  // Now fetch it back
  const storedTrip = await tripStorage.getTrip(UUID);
  console.log("Stored Trip:", storedTrip);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
