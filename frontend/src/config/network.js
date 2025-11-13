import { sepolia } from 'wagmi/chains';

/**
 * Network Configuration
 * Defines supported blockchain networks and custom RPC endpoints
 */

// List of supported chains for the application
export const supportedChains = [sepolia];

/**
 * Custom Sepolia network configuration with Alchemy RPC endpoint
 * Optional: Add custom RPC configuration if needed
 */
export const customSepolia = {
  ...sepolia,
  rpcUrls: {
    ...sepolia.rpcUrls,
    default: {
      http: [`https://eth-sepolia.g.alchemy.com/v2/${import.meta.env.VITE_ALCHEMY_API_KEY}`],
    },
    public: {
      http: [`https://eth-sepolia.g.alchemy.com/v2/${import.meta.env.VITE_ALCHEMY_API_KEY}`],
    },
  },
}; 