/**
 * Main Entry Point
 * Initializes React application with Wagmi and React Query providers
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import { WagmiConfig, createConfig, configureChains } from 'wagmi'
import { publicProvider } from 'wagmi/providers/public'
import { alchemyProvider } from 'wagmi/providers/alchemy'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App'
import { sepolia } from 'wagmi/chains'

// Import Inter font weights
import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import './index.css'

// Buffer polyfill for Node.js compatibility in browser
import { Buffer } from 'buffer'
window.Buffer = Buffer

// Get Alchemy API key from environment variable
const ALCHEMY_API_KEY = import.meta.env.VITE_ALCHEMY_API_KEY
if (!ALCHEMY_API_KEY) {
  throw new Error('Missing VITE_ALCHEMY_API_KEY environment variable')
}

// Configure blockchain providers (Alchemy primary, public fallback)
const { chains, publicClient, webSocketPublicClient } = configureChains(
  [sepolia],
  [
    alchemyProvider({ apiKey: ALCHEMY_API_KEY }),
    publicProvider() // Fallback provider
  ]
)

// Create Wagmi configuration for Ethereum interactions
const config = createConfig({
  autoConnect: true, // Automatically reconnect to previously connected wallet
  publicClient,
  webSocketPublicClient,
  chains,
})

// Configure React Query for data fetching and caching
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3, // Retry failed requests 3 times
      retryDelay: 1000, // Wait 1 second between retries
      staleTime: 5000, // Consider data stale after 5 seconds
    },
  },
})

// Render the application
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WagmiConfig config={config}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </WagmiConfig>
  </React.StrictMode>,
)
