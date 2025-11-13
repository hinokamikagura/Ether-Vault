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
import { useAccount, useContractWrite, useWaitForTransaction } from 'wagmi';
import { parseEther } from 'viem';
import { contractABI, contractAddress } from '../config/contract';

/**
 * WithdrawCard Component
 * Handles ETH withdrawal functionality
 */
export default function WithdrawCard({ onSuccess, onError }) {
  const { address, isConnected } = useAccount();
  const [withdrawAmount, setWithdrawAmount] = useState('');

  // Withdraw function
  const { write: withdraw, data: withdrawData, isLoading: isWithdrawing } = useContractWrite({
    address: contractAddress,
    abi: contractABI,
    functionName: 'unstake',
    onError: (error) => {
      console.error('Withdrawal error:', error);
      onError?.(error?.message || 'Failed to withdraw tokens. Please try again.');
    },
  });

  // Wait for transaction
  useWaitForTransaction({
    hash: withdrawData?.hash,
    onSuccess: () => {
      onSuccess?.('Successfully withdrew tokens!');
      setWithdrawAmount('');
    },
  });

  const handleWithdraw = () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      onError?.('Please enter a valid amount to withdraw');
      return;
    }
    try {
      withdraw({
        args: [parseEther(withdrawAmount)],
      });
    } catch (error) {
      console.error('Withdraw error:', error);
      onError?.('Failed to withdraw tokens');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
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
          Withdraw ETH
          <motion.div
            animate={{
              y: [0, 5, 0],
              x: [0, -2, 2, 0]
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
              height: '34px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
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
            label="Amount to Withdraw"
            type="number"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
            disabled={!isConnected || isWithdrawing}
            InputProps={{
              inputProps: { min: 0, step: "0.000000000000000001" }
            }}
          />
          <Button
            fullWidth
            variant="contained"
            color="secondary"
            onClick={handleWithdraw}
            disabled={!isConnected || !withdrawAmount || isWithdrawing}
            sx={{
              position: 'relative',
              overflow: 'hidden',
              background: 'linear-gradient(45deg, #627EEA, #8294ea)',
              '&:hover': {
                background: 'linear-gradient(45deg, #5470ea, #7084ea)',
              },
            }}
          >
            {isWithdrawing ? <CircularProgress size={24} /> : 'Withdraw'}
          </Button>
        </Stack>
      </Paper>
    </motion.div>
  );
}

