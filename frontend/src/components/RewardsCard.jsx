import {
  Paper,
  Typography,
  Button,
  Stack,
  Box,
  CircularProgress,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useAccount, useContractRead, useContractWrite, useWaitForTransaction } from 'wagmi';
import { formatEther } from 'viem';
import { contractABI, contractAddress } from '../config/contract';

/**
 * RewardsCard Component
 * Displays and handles VGB token reward claiming
 */
export default function RewardsCard({ onSuccess, onError }) {
  const { address, isConnected } = useAccount();

  // Get rewards
  const { data: rewards, isLoading: isLoadingRewards } = useContractRead({
    address: contractAddress,
    abi: contractABI,
    functionName: 'getRewards',
    args: [address],
    watch: true,
    enabled: !!address && !!contractAddress,
  });

  // Claim rewards function
  const { write: claimRewards, data: claimData, isLoading: isClaiming } = useContractWrite({
    address: contractAddress,
    abi: contractABI,
    functionName: 'claimRewards',
    onError: (error) => {
      console.error('Claim rewards error:', error);
      onError?.(error?.message || 'Failed to claim rewards. Please try again.');
    },
  });

  // Wait for transaction
  useWaitForTransaction({
    hash: claimData?.hash,
    onSuccess: () => {
      onSuccess?.('Successfully claimed rewards!');
    },
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          background: 'linear-gradient(135deg, rgba(0,255,157,0.05), rgba(255,0,255,0.05))',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,0,255,0.1)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Stack spacing={3} alignItems="center">
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              background: 'linear-gradient(45deg, #00ff9d, #ff00ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}
          >
            VGB Rewards
            <motion.div style={{ position: 'relative' }}>
              <motion.div
                animate={{
                  opacity: [0.2, 0.6, 0.2],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{
                  position: 'absolute',
                  top: -5,
                  left: -5,
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundImage: 'linear-gradient(45deg, #00ff9d, #ff00ff)',
                  filter: 'blur(8px)'
                }}
              />
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                style={{ position: 'relative' }}
              >
                <Box
                  component="div"
                  sx={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #00ff9d, #ff00ff)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    color: 'white',
                    position: 'relative'
                  }}
                >
                  VGB
                </Box>
              </motion.div>
            </motion.div>
          </Typography>
          {isConnected && (
            <Typography
              variant="h5"
              sx={{
                background: 'linear-gradient(45deg, #00ff9d, #ff00ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
              gutterBottom
            >
              {isLoadingRewards ? (
                <CircularProgress size={24} />
              ) : (
                `${formatEther(rewards || 0n)} VGB`
              )}
            </Typography>
          )}
          <Button
            variant="contained"
            color="primary"
            onClick={() => claimRewards()}
            disabled={!isConnected || !rewards || rewards === 0n || isClaiming}
            sx={{
              minWidth: 200,
              position: 'relative',
              overflow: 'hidden',
              background: 'linear-gradient(45deg, #00ff9d, #ff00ff)',
              '&:hover': {
                background: 'linear-gradient(45deg, #00e090, #e600e6)',
              },
            }}
          >
            {isClaiming ? <CircularProgress size={24} /> : 'Claim Rewards'}
          </Button>
        </Stack>
      </Paper>
    </motion.div>
  );
}

