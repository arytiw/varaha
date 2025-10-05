require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.24",
  networks: {
    sepolia: {
      url: "https://eth-sepolia.g.alchemy.com/v2/WbodHRBZlgmJ0AmnN0iT9", 
      accounts: ["000870f281c29e32462680cf47e1a64feb8bad35089b90b627ed3e5035e66cda"],
    },
  },
  
};
