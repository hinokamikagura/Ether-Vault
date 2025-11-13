// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {Script} from "forge-std/Script.sol";
import {StakingContract} from "../src/StakingContract.sol";

/**
 * @title DeployStaking
 * @notice Deployment script for the alternative StakingContract
 * @dev Deploys the StakingContract which pays rewards in ETH instead of tokens
 */
contract DeployStaking is Script {
    /**
     * @notice Main deployment function
     * @dev Deploys the StakingContract (alternative implementation)
     * @return staking The deployed StakingContract instance
     */
    function run() public returns (StakingContract) {
        vm.startBroadcast();
        
        // Deploy StakingContract (self-contained, no token dependency)
        StakingContract staking = new StakingContract();
        
        vm.stopBroadcast();
        return staking;
    }
} 