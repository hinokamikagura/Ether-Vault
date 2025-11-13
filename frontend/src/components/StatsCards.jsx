import { Grid, Paper, Typography, Box, CircularProgress } from '@mui/material';
import { motion } from 'framer-motion';
import { formatEther } from 'viem';
import { useAccount, useBalance } from 'wagmi';
import { useContractRead } from 'wagmi';
import { contractABI, contractAddress } from '../config/contract';

/**
 * StatsCards Component
 * Displays wallet balance, staked balance, and available rewards
 */
export default function StatsCards() {
  const { address } = useAccount();
  
  // Get wallet balance
  const { data: walletBalance } = useBalance({
    address,
    watch: true,
  });

  // Get staked balance
  const { data: stakedBalance, isLoading: isLoadingStakedBalance } = useContractRead({
    address: contractAddress,
    abi: contractABI,
    functionName: 'Balances',
    args: [address],
    watch: true,
    enabled: !!address && !!contractAddress,
  });

  // Get rewards
  const { data: rewards, isLoading: isLoadingRewards } = useContractRead({
    address: contractAddress,
    abi: contractABI,
    functionName: 'getRewards',
    args: [address],
    watch: true,
    enabled: !!address && !!contractAddress,
  });

  if (!address) return null;

  return (
    <Grid container spacing={2} sx={{ mb: 6 }}>
      {/* Wallet Balance Card */}
      <Grid item xs={12} md={4}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <Paper
            elevation={3}
            sx={{
              p: 3,
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(98,126,234,0.08), rgba(98,126,234,0.2))',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ mb: 1, display: 'flex', justifyContent: 'center' }}>
              <motion.div
                animate={{ rotateY: [0, 360] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ethereum-icon-purple.svg/2048px-Ethereum-icon-purple.svg.png"
                  alt="ETH"
                  style={{ width: '40px', height: '40px' }}
                />
              </motion.div>
            </Box>
            <Typography variant="h6" gutterBottom>
              Wallet Balance (ETH)
            </Typography>
            <Typography variant="h4" sx={{ color: '#627EEA' }}>
              {walletBalance?.formatted || '0'} ETH
            </Typography>
          </Paper>
        </motion.div>
      </Grid>

      {/* Staked Balance Card */}
      <Grid item xs={12} md={4}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <Paper
            elevation={3}
            sx={{
              p: 3,
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(98,126,234,0.08), rgba(98,126,234,0.2))',
            }}
          >
            <Box sx={{ mb: 1, display: 'flex', justifyContent: 'center' }}>
              <motion.div
                animate={{ scale: [0.8, 1.2, 0.8], rotateZ: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'rgba(98,126,234,0.2)',
                    boxShadow: '0 0 15px rgba(98,126,234,0.5)'
                  }}
                >
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ethereum-icon-purple.svg/2048px-Ethereum-icon-purple.svg.png"
                    alt="ETH"
                    style={{ width: '30px', height: '30px' }}
                  />
                </Box>
              </motion.div>
            </Box>
            <Typography variant="h6" gutterBottom>
              Total Staked (ETH)
            </Typography>
            <Typography variant="h4" sx={{ color: '#627EEA' }}>
              {isLoadingStakedBalance ? (
                <CircularProgress size={24} />
              ) : (
                `${formatEther(stakedBalance || 0n)} ETH`
              )}
            </Typography>
          </Paper>
        </motion.div>
      </Grid>

      {/* Rewards Card */}
      <Grid item xs={12} md={4}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <Paper
            elevation={3}
            sx={{
              p: 3,
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(0,255,157,0.1), rgba(255,0,255,0.1))',
            }}
          >
            <Box sx={{ mb: 1, display: 'flex', justifyContent: 'center' }}>
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 5px rgba(0,255,157,0.5)',
                    '0 0 20px rgba(255,0,255,0.5)',
                    '0 0 5px rgba(0,255,157,0.5)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  borderRadius: '50%',
                  padding: '8px'
                }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  <Box
                    component="div"
                    sx={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'linear-gradient(45deg, #00ff9d, #ff00ff)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      fontWeight: 'bold',
                      color: 'white'
                    }}
                  >
                    VGB
                  </Box>
                </motion.div>
              </motion.div>
            </Box>
            <Typography variant="h6" gutterBottom>
              Available Rewards (VGB)
            </Typography>
            <Typography
              variant="h4"
              sx={{
                background: 'linear-gradient(45deg, #00ff9d, #ff00ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {isLoadingRewards ? (
                <CircularProgress size={24} />
              ) : (
                `${formatEther(rewards || 0n)} VGB`
              )}
            </Typography>
          </Paper>
        </motion.div>
      </Grid>
    </Grid>
  );
}

