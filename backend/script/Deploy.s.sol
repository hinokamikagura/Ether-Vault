// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {Script} from "forge-std/Script.sol";
import {Staking} from "../src/Staking.sol";
import {VagabondCoin} from "../src/VagabondCoin.sol";

/**
 * @title Deploy
 * @notice Deployment script for Staking and VagabondCoin contracts
 * @dev This script handles the deployment order and contract initialization
 */
contract Deploy is Script {
    /**
     * @notice Main deployment function
     * @dev Deploys VagabondCoin first, then Staking, and links them together
     * @return staking The deployed Staking contract instance
     * @return token The deployed VagabondCoin contract instance
     */
    function run() public returns (Staking, VagabondCoin) {
        vm.startBroadcast();
        
        // Deploy VagabondCoin first with a temporary address (zero address)
        // This allows us to deploy the token before the staking contract exists
        VagabondCoin token = new VagabondCoin(address(0));
        
        // Deploy Staking contract with the VagabondCoin address
        Staking staking = new Staking(address(token));
        
        // Update VagabondCoin's staking contract address to enable minting
        // This completes the circular dependency setup
        token.updateStakingContract(address(staking));
        
        vm.stopBroadcast();
        return (staking, token);
    }
} 