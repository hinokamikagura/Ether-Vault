// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "openzeppelin-contracts/security/ReentrancyGuard.sol";
import "openzeppelin-contracts/security/Pausable.sol";
import "openzeppelin-contracts/access/Ownable.sol";
import "openzeppelin-contracts/utils/math/SafeMath.sol";

/**
 * @title StakingContract
 * @author EtherVault Team
 * @notice Alternative staking contract implementation with pause functionality
 * @dev This contract allows single stake per user and pays rewards in ETH
 */
contract StakingContract is ReentrancyGuard, Pausable, Ownable {
    using SafeMath for uint256;

    /// @notice Reward rate percentage (10% APR)
    uint256 public constant REWARD_RATE = 10;
    
    /// @notice Minimum stake amount (0.01 ETH)
    uint256 public constant MINIMUM_STAKE = 0.01 ether;
    
    /**
     * @notice Struct to store user stake information
     * @param amount The amount of ETH staked
     * @param timestamp The timestamp when the stake was made
     */
    struct Stake {
        uint256 amount;
        uint256 timestamp;
    }
    
    /// @notice Mapping of user addresses to their stake information
    mapping(address => Stake) public stakes;
    
    /// @notice Total amount of ETH staked across all users
    uint256 public totalStaked;
    
    /**
     * @notice Emitted when a user stakes ETH
     * @param user The address of the user who staked
     * @param amount The amount of ETH staked
     */
    event Staked(address indexed user, uint256 amount);
    
    /**
     * @notice Emitted when a user unstakes ETH
     * @param user The address of the user who unstaked
     * @param amount The amount of ETH unstaked
     * @param reward The reward amount paid
     */
    event Unstaked(address indexed user, uint256 amount, uint256 reward);
    
    /**
     * @notice Emitted when rewards are paid
     * @param user The address of the user who received rewards
     * @param reward The reward amount paid
     */
    event RewardPaid(address indexed user, uint256 reward);
    
    /**
     * @notice Constructor initializes the contract
     * @dev Contract starts unpaused by default
     */
    constructor() {
        // Contract starts unpaused by default, no need to call _unpause()
    }
    
    /**
     * @notice Allows users to stake ETH
     * @dev Requires minimum stake amount and user must not already have a stake
     */
    function stake() external payable nonReentrant whenNotPaused {
        require(msg.value >= MINIMUM_STAKE, "Stake amount too low");
        require(stakes[msg.sender].amount == 0, "Already staking");
        
        stakes[msg.sender] = Stake({
            amount: msg.value,
            timestamp: block.timestamp
        });
        
        totalStaked = totalStaked.add(msg.value);
        emit Staked(msg.sender, msg.value);
    }
    
    /**
     * @notice Allows users to unstake their ETH and receive rewards
     * @dev Calculates rewards based on staking duration and transfers ETH + rewards
     */
    function unstake() external nonReentrant {
        Stake memory userStake = stakes[msg.sender];
        require(userStake.amount > 0, "No stake found");
        
        uint256 reward = calculateReward(msg.sender);
        uint256 totalAmount = userStake.amount.add(reward);
        
        require(address(this).balance >= totalAmount, "Insufficient contract balance");
        
        delete stakes[msg.sender];
        totalStaked = totalStaked.sub(userStake.amount);
        
        (bool success, ) = payable(msg.sender).call{value: totalAmount}("");
        require(success, "Transfer failed");
        
        emit Unstaked(msg.sender, userStake.amount, reward);
        emit RewardPaid(msg.sender, reward);
    }
    
    /**
     * @notice Calculates the reward for a given user based on their stake
     * @param user The address of the user to calculate rewards for
     * @return The calculated reward amount
     */
    function calculateReward(address user) public view returns (uint256) {
        Stake memory userStake = stakes[user];
        if (userStake.amount == 0) return 0;
        
        uint256 stakingDuration = block.timestamp.sub(userStake.timestamp);
        return userStake.amount.mul(REWARD_RATE).mul(stakingDuration).div(365 days * 100);
    }
    
    /**
     * @notice Gets the staked balance for a user
     * @param user The address of the user
     * @return The amount of ETH staked by the user
     */
    function getStakedBalance(address user) external view returns (uint256) {
        return stakes[user].amount;
    }
    
    /**
     * @notice Gets the current reward for a user
     * @param user The address of the user
     * @return The current reward amount
     */
    function getReward(address user) external view returns (uint256) {
        return calculateReward(user);
    }
    
    /**
     * @notice Gets the total amount staked across all users
     * @return The total amount of ETH staked
     */
    function getTotalStaked() external view returns (uint256) {
        return totalStaked;
    }
    
    /**
     * @notice Pauses the contract (emergency stop)
     * @dev Only callable by the owner
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @notice Unpauses the contract
     * @dev Only callable by the owner
     */
    function unpause() external onlyOwner {
        _unpause();
    }
    
    /**
     * @notice Allows the contract to receive ETH
     * @dev Required for the contract to accept ETH deposits
     */
    receive() external payable {
        // Allow the contract to receive ETH
    }
    
    /**
     * @notice Emergency function to recover stuck ETH (only owner)
     * @dev Can only withdraw ETH that exceeds the total staked amount
     */
    function emergencyWithdraw() external onlyOwner {
        require(address(this).balance > totalStaked, "Cannot withdraw staked amounts");
        uint256 withdrawableAmount = address(this).balance.sub(totalStaked);
        (bool success, ) = payable(owner()).call{value: withdrawableAmount}("");
        require(success, "Transfer failed");
    }
} 