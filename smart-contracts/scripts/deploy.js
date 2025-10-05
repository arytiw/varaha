const hre = require("hardhat");

async function main() {
  const TripStorage = await hre.ethers.getContractFactory("TripStorage");
  const tripStorage = await TripStorage.deploy();

  await tripStorage.deployed();
  console.log(`TripStorage deployed to: ${tripStorage.address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
