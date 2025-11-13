import { useState } from 'react';
import {
  Box,
  Button,
  Stack,
  Menu,
  MenuItem,
  Typography,
  Divider,
  CircularProgress,
} from '@mui/material';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import LogoutIcon from '@mui/icons-material/Logout';
import { useBalance } from 'wagmi';

/**
 * WalletConnection Component
 * Handles wallet connection and displays connected wallet information
 */
export default function WalletConnection() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isLoading: isConnecting, pendingConnector } = useConnect();
  const { disconnect } = useDisconnect();
  const [anchorEl, setAnchorEl] = useState(null);
  
  // Get wallet balance
  const { data: walletBalance } = useBalance({
    address,
    watch: true,
  });

  const handleWalletClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  if (!isConnected) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 4 }}>
        <Stack direction="row" spacing={2}>
          {connectors.map((connector) => (
            <Button
              key={connector.id}
              variant="contained"
              onClick={() => connect({ connector })}
              disabled={!connector.ready || isConnecting}
              sx={{
                borderRadius: '20px',
                px: 3,
                backdropFilter: 'blur(10px)',
                background: 'rgba(255, 255, 255, 0.05)',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.1)',
                }
              }}
            >
              {isConnecting && connector.id === pendingConnector?.id ? (
                <CircularProgress size={20} sx={{ mr: 1 }} />
              ) : (
                <AccountBalanceWalletIcon sx={{ mr: 1 }} />
              )}
              Connect {connector.name}
            </Button>
          ))}
        </Stack>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 4 }}>
      <Button
        variant="outlined"
        color="primary"
        onClick={handleWalletClick}
        startIcon={<AccountBalanceWalletIcon />}
        sx={{
          borderRadius: '20px',
          px: 3,
          backdropFilter: 'blur(10px)',
          background: 'rgba(255, 255, 255, 0.05)',
        }}
      >
        {`${address.slice(0, 6)}...${address.slice(-4)}`}
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          sx: {
            background: 'rgba(26, 26, 26, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }
        }}
      >
        <MenuItem>
          <Typography variant="body2" color="text.secondary">
            Balance: {walletBalance?.formatted || '0'} {walletBalance?.symbol}
          </Typography>
        </MenuItem>
        <Divider sx={{ my: 1 }} />
        <MenuItem onClick={() => { disconnect(); handleClose(); }}>
          <LogoutIcon sx={{ mr: 1 }} /> Disconnect
        </MenuItem>
      </Menu>
    </Box>
  );
}

