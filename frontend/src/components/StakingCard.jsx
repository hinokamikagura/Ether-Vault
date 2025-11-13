import { useState } from 'react';
import {
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Box,
  CircularProgress,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useAccount, useContractWrite, useWaitForTransaction, useContractRead } from 'wagmi';
import { parseEther, formatEther } from 'viem';
import { contractABI, contractAddress } from '../config/contract';

/**
 * StakingCard Component
 * Handles ETH staking functionality
 */
export default function StakingCard({ onSuccess, onError }) {
  const { address, isConnected } = useAccount();
  const [stakeAmount, setStakeAmount] = useState('');

  // Get staked balance
  const { data: stakedBalance, isLoading: isLoadingStakedBalance } = useContractRead({
    address: contractAddress,
    abi: contractABI,
    functionName: 'Balances',
    args: [address],
    watch: true,
    enabled: !!address && !!contractAddress,
  });

  // Stake function
  const { write: stake, data: stakeData, isLoading: isStaking } = useContractWrite({
    address: contractAddress,
    abi: contractABI,
    functionName: 'stake',
    onError: (error) => {
      console.error('Staking error:', error);
      onError?.(error?.message || 'Failed to stake tokens. Please try again.');
    },
  });

  // Wait for transaction
  useWaitForTransaction({
    hash: stakeData?.hash,
    onSuccess: () => {
      onSuccess?.('Successfully staked tokens!');
      setStakeAmount('');
    },
  });

  const handleStake = () => {
    if (!stakeAmount || parseFloat(stakeAmount) <= 0) {
      onError?.('Please enter a valid amount to stake');
      return;
    }
    try {
      stake({
        value: parseEther(stakeAmount),
      });
    } catch (error) {
      console.error('Stake error:', error);
      onError?.('Failed to stake tokens. Please check your balance and try again.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: 'rgba(26, 26, 26, 0.7)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(98,126,234,0.2)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            color: '#627EEA',
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}
        >
          Stake ETH
          <motion.div
            animate={{
              y: [0, -5, 0],
              rotateZ: [0, 5, 0, -5, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Box sx={{
              position: 'relative',
              width: '34px',
              height: '34px'
            }}>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ethereum-icon-purple.svg/2048px-Ethereum-icon-purple.svg.png"
                alt="ETH"
                style={{ width: '34px', height: '34px' }}
              />
            </Box>
          </motion.div>
        </Typography>
        <Stack spacing={3} sx={{ flex: 1 }}>
          <TextField
            fullWidth
            label="Amount to Stake"
            type="number"
            value={stakeAmount}
            onChange={(e) => setStakeAmount(e.target.value)}
            disabled={!isConnected || isStaking}
            InputProps={{
              inputProps: { min: 0, step: "0.000000000000000001" }
            }}
          />
          <Button
            fullWidth
            variant="contained"
            onClick={handleStake}
            disabled={!isConnected || !stakeAmount || isStaking}
            sx={{
              position: 'relative',
              overflow: 'hidden',
              background: 'linear-gradient(45deg, #627EEA, #8294ea)',
              '&:hover': {
                background: 'linear-gradient(45deg, #5470ea, #7084ea)',
              },
            }}
          >
            {isStaking ? <CircularProgress size={24} /> : 'Stake'}
          </Button>
          {isConnected && (
            <Typography variant="body1" color="text.secondary">
              {isLoadingStakedBalance ? (
                <CircularProgress size={16} />
              ) : (
                `Staked Balance: ${formatEther(stakedBalance || 0n)} ETH`
              )}
            </Typography>
          )}
        </Stack>
      </Paper>
    </motion.div>
  );
}

