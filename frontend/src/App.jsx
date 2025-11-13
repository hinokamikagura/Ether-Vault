import { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid,
  ThemeProvider,
  CssBaseline,
  Alert,
  Snackbar,
  Button,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useAccount, useNetwork } from 'wagmi';
import { contractAddress } from './config/contract';
import { theme } from './theme';
import WalletConnection from './components/WalletConnection';
import StatsCards from './components/StatsCards';
import StakingCard from './components/StakingCard';
import WithdrawCard from './components/WithdrawCard';
import RewardsCard from './components/RewardsCard';

/**
 * Main App Component
 * EtherVault - A DeFi staking platform for ETH with VGB token rewards
 */
function App() {
  const { isConnected } = useAccount();
  const { chain } = useNetwork();
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Handle success notifications
  const handleSuccess = (message) => {
      setSnackbar({
        open: true,
      message,
        severity: 'success',
      });
  };

  // Handle error notifications
  const handleError = (message) => {
      setSnackbar({
        open: true,
      message,
        severity: 'error',
      });
  };

  // Log chain and contract info for debugging
  useEffect(() => {
    if (chain && contractAddress) {
      console.log('Connected to chain:', chain.name);
      console.log('Contract address:', contractAddress);
    }
  }, [chain, contractAddress]);

  // Show network warning if not on Sepolia
  if (chain && chain.id !== 11155111) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box 
          sx={{ 
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
            py: { xs: 4, md: 8 },
          }}
        >
          <Container maxWidth="lg">
            <Alert 
              severity="error" 
              sx={{ 
                mt: 4,
                backdropFilter: 'blur(10px)',
                background: 'rgba(211, 47, 47, 0.1)',
                border: '1px solid rgba(211, 47, 47, 0.3)',
                borderRadius: 2,
              }}
              action={
                <Button 
                  color="error" 
                  size="small" 
                  variant="outlined"
                  onClick={() => {
                    // Request network switch to Sepolia
                    if (window.ethereum) {
                      window.ethereum.request({
                        method: 'wallet_switchEthereumChain',
                        params: [{ chainId: '0xaa36a7' }], // Sepolia chain ID in hex
                      }).catch((error) => {
                        console.error('Error switching network:', error);
                      });
                    }
                  }}
                >
                  Switch to Sepolia
                </Button>
              }
            >
              Please connect to the Sepolia network to use this application.
            </Alert>
          </Container>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box 
        sx={{ 
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
          py: { xs: 4, md: 8 },
        }}
      >
        <Container maxWidth="lg">
          {/* Wallet Connection Header */}
          <WalletConnection />

          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h1"
              align="center"
              sx={{
                background: 'linear-gradient(45deg, #00ff9d, #ff00ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2,
              }}
            >
              EtherVault
            </Typography>
            <Typography 
              variant="h5" 
              align="center" 
              color="text.secondary" 
              sx={{ mb: { xs: 4, md: 6 }, maxWidth: '800px', mx: 'auto' }}
            >
              {isConnected
                ? 'Stake your ETH to earn VGB rewards in a secure, decentralized platform'
                : 'Connect your wallet to start staking ETH and earn VGB rewards'}
            </Typography>
          </motion.div>

          {/* Stats Cards */}
          {isConnected && <StatsCards />}

          {/* Main Staking Interface */}
          <Grid container spacing={4} ref={ref}>
            {/* Staking Section */}
            <Grid item xs={12} md={6}>
              <StakingCard onSuccess={handleSuccess} onError={handleError} />
            </Grid>

            {/* Withdraw Section */}
            <Grid item xs={12} md={6}>
              <WithdrawCard onSuccess={handleSuccess} onError={handleError} />
            </Grid>

            {/* Rewards Section */}
            <Grid item xs={12}>
              <RewardsCard onSuccess={handleSuccess} onError={handleError} />
            </Grid>
          </Grid>
        </Container>

        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
            variant="filled"
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
}

export default App;
