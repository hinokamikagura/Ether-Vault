<div align="center">

# ⚡ EtherVault

> Stake ETH, Earn VGB - A Modern DeFi Staking Platform

[![Contract](https://img.shields.io/badge/Sepolia-Verified-2ea44f?style=for-the-badge&logo=ethereum)](https://sepolia.etherscan.io/address/0xd01c85418F6Bf3b945ea1668E4Dfd4D4361Ab58D)
[![Demo](https://img.shields.io/badge/Demo-Watch_Now-FF0000?style=for-the-badge&logo=youtube)](https://www.youtube.com/watch?v=XYssCK5NHHk)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

</div>

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Smart Contract Architecture](#-smart-contract-architecture)
- [Reward System](#-reward-system)
- [Security Features](#-security-features)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Development](#-development)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## 🚀 Project Overview

EtherVault is a decentralized finance (DeFi) platform that allows users to stake Ethereum (ETH) and earn Vagabond (VGB) tokens as rewards. The project demonstrates a complete staking ecosystem with a modern React frontend and secure Solidity smart contracts deployed on the Sepolia testnet.

### Key Features:

- 🔒 **Secure ETH Staking**: Stake your ETH securely with minimum 0.01 ETH
- 💎 **VGB Token Rewards**: Earn VGB tokens at 10% APR
- ⏱️ **No Lock-up Period**: Withdraw your ETH anytime
- 📈 **Time-weighted Rewards**: Longer stakes = Higher rewards
- 🎨 **Modern UI**: Clean, responsive interface with real-time updates
- 🛡️ **Security First**: Built with OpenZeppelin contracts and best practices

## 💻 Technology Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **Wagmi/Viem** - Ethereum React hooks and utilities
- **Material UI** - Component library
- **Framer Motion** - Smooth animations
- **React Query** - Data fetching and caching

### Backend (Smart Contracts)
- **Solidity ^0.8.28** - Smart contract language
- **OpenZeppelin Contracts** - Security-focused contract library
- **Foundry** - Development framework and testing
- **Hardhat** - Alternative development environment

## 📊 Smart Contract Architecture

### Staking Contract (`Staking.sol`)

The main staking contract that handles ETH deposits and VGB token rewards.

```solidity
contract Staking is ReentrancyGuard {
    // Core state variables
    mapping(address => uint256) public Balances;
    mapping(address => uint256) public unclaimedRewards;
    mapping(address => uint256) public lastStakedTime;
    
    // Core Functions
    function stake() external payable;
    function unstake(uint256 _amount) external;
    function getRewards(address _address) external view returns (uint256);
    function claimRewards() external;
}
```

**Key Features:**
- Reentrancy protection using OpenZeppelin's `ReentrancyGuard`
- Safe math operations to prevent overflow
- Time-weighted reward calculations
- Event emissions for all major actions

### VGB Token Contract (`VagabondCoin.sol`)

ERC20 token contract for reward distribution.

```solidity
contract VagabondCoin is ERC20, Ownable {
    address public stakingContract;
    
    function mint(address to, uint256 amount) public;
    function updateStakingContract(address _stakingContract) public onlyOwner;
}
```

**Key Features:**
- Standard ERC20 implementation
- Minting restricted to staking contract
- Owner can update staking contract address
- Event emissions for contract updates

## 💰 Reward System

Rewards are calculated using a time-weighted formula based on 10% APR:

```
Reward = (Staked Amount × 10% × Staking Duration) / (365 days × 100)
```

### Example Rewards

| Stake Amount | Duration | VGB Reward    |
|-------------|---------|---------------|
| 1 ETH        | 30 days | ~0.0082 VGB   |
| 5 ETH        | 90 days | ~0.123 VGB    |
| 10 ETH       | 180 days| ~0.493 VGB    |

**Note:** Rewards accumulate continuously and can be claimed at any time without affecting the staked amount.

## 🛡️ Security Features

- ✅ **Reentrancy Protection**: Guards against reentrant attacks using OpenZeppelin's `ReentrancyGuard`
- ✅ **Safe Math**: Overflow protection using SafeMath library (Solidity 0.8+ has built-in overflow protection)
- ✅ **Input Validation**: All functions validate inputs before execution
- ✅ **Access Control**: Owner-only functions for sensitive operations
- ✅ **Event Logging**: Comprehensive event emissions for transparency
- ✅ **Zero Address Checks**: Prevents minting/transfers to zero address

## 📁 Project Structure

```
Ether-Vault/
├── backend/                 # Smart contracts and Foundry setup
│   ├── src/
│   │   ├── Staking.sol      # Main staking contract
│   │   ├── VagabondCoin.sol # VGB token contract
│   │   └── StakingContract.sol # Alternative implementation
│   ├── script/
│   │   ├── Deploy.s.sol     # Deployment script
│   │   └── DeployStaking.s.sol
│   ├── lib/                 # Dependencies (OpenZeppelin, Forge-std)
│   └── foundry.toml         # Foundry configuration
│
├── frontend/                # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── WalletConnection.jsx
│   │   │   ├── StatsCards.jsx
│   │   │   ├── StakingCard.jsx
│   │   │   ├── WithdrawCard.jsx
│   │   │   └── RewardsCard.jsx
│   │   ├── config/          # Configuration files
│   │   │   ├── contract.js
│   │   │   ├── contracts.js
│   │   │   └── network.js
│   │   ├── App.jsx          # Main application component
│   │   ├── main.jsx         # Application entry point
│   │   └── theme.js         # Material-UI theme
│   └── package.json
│
└── README.md
```

## 🔧 Getting Started

### Prerequisites

- **Node.js** >= 16.x
- **npm** or **yarn**
- **Foundry** (for smart contract development)
- **MetaMask** or compatible Web3 wallet
- **Sepolia ETH** (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YourUsername/EtherVault.git
   cd EtherVault
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Setup backend (Foundry)**
   ```bash
   cd backend
   forge install
   ```

### Environment Variables

Create a `.env` file in the `frontend` directory:

```env
VITE_ALCHEMY_API_KEY=your_alchemy_api_key_here
```

Get your Alchemy API key from [Alchemy](https://www.alchemy.com/).

## 🚀 Development

### Frontend Development

Start the development server:

```bash
cd frontend
npm run dev
```

The application will be available at `http://localhost:5173`

### Backend Development

Compile contracts:

```bash
cd backend
forge build
```

Run tests:

```bash
forge test
```

Deploy to Sepolia:

```bash
forge script script/Deploy.s.sol --rpc-url $SEPOLIA_RPC_URL --broadcast --verify
```

## 🧪 Testing

### Smart Contract Tests

Run Foundry tests:

```bash
cd backend
forge test
```

Run tests with verbosity:

```bash
forge test -vvv
```

### Frontend Testing

Run linting:

```bash
cd frontend
npm run lint
```

## 🌐 Deployment

### Smart Contracts

The contracts are deployed on Sepolia testnet:

- **Staking Contract**: [`0xd01c85418F6Bf3b945ea1668E4Dfd4D4361Ab58D`](https://sepolia.etherscan.io/address/0xd01c85418F6Bf3b945ea1668E4Dfd4D4361Ab58D)
- **VGB Token**: [`0xA685c85311B78C9319c397252d6CCDcd58EdcB59`](https://sepolia.etherscan.io/address/0xA685c85311B78C9319c397252d6CCDcd58EdcB59)

### Frontend Deployment

Build for production:

```bash
cd frontend
npm run build
```

Deploy the `dist` folder to your preferred hosting service (Vercel, Netlify, etc.).

## 📝 Code Quality

This project follows best practices:

- **Solidity**: NatSpec documentation, security patterns, gas optimization
- **React**: Component-based architecture, custom hooks, error handling
- **TypeScript**: Type safety (can be migrated from JavaScript)
- **ESLint**: Code linting and formatting
- **Comments**: Comprehensive inline documentation

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style Guidelines

- Follow Solidity style guide for smart contracts
- Use ESLint for JavaScript/React code
- Add comments for complex logic
- Write tests for new features
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenZeppelin](https://openzeppelin.com/) for secure contract libraries
- [Foundry](https://book.getfoundry.sh/) for the development framework
- [Wagmi](https://wagmi.sh/) for Ethereum React hooks
- [Material UI](https://mui.com/) for the component library

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

<div align="center">
  Made with ❤️ by the EtherVault Team
</div>
