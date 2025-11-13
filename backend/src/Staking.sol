// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "./VagabondCoin.sol";
import "openzeppelin-contracts/security/ReentrancyGuard.sol";
import "openzeppelin-contracts/utils/math/SafeMath.sol";

/**
 * @title Staking
 * @author EtherVault Team
 * @notice A staking contract that allows users to stake ETH and earn VGB token rewards
 * @dev This contract handles ETH staking with time-weighted reward calculations
 */
contract Staking is ReentrancyGuard {
    using SafeMath for uint256;

    /// @notice Minimum staking amount (0.01 ETH)
    uint256 public constant MINIMUM_STAKE = 0.01 ether;
    
    /// @notice Reward rate percentage (10% APR)
    uint256 public constant REWARD_RATE = 10;

    /// @notice Mapping of user addresses to their staked balances
    mapping(address => uint256) public Balances;
    
    /// @notice Mapping of user addresses to their unclaimed rewards
    mapping(address => uint256) public unclaimedRewards;
    
    /// @notice Mapping of user addresses to their last staking update timestamp
    mapping(address => uint256) public lastStakedTime;

    /// @notice Reference to the VGB token contract
    VagabondCoin public vagabondCoin;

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
     */
    event Unstaked(address indexed user, uint256 amount);

    /**
     * @notice Emitted when rewards are claimed
     * @param user The address of the user who claimed rewards
     * @param amount The amount of VGB tokens claimed
     */
    event RewardsClaimed(address indexed user, uint256 amount);

    /**
     * @notice Constructor that sets the VGB token contract address
     * @param _vagabondCoinAddress The address of the VagabondCoin contract
     */
    constructor(address _vagabondCoinAddress) {
        require(_vagabondCoinAddress != address(0), "Invalid token address");
        vagabondCoin = VagabondCoin(_vagabondCoinAddress);
    }

    /**
     * @notice Allows users to stake ETH
     * @dev Updates unclaimed rewards before adding new stake, prevents reentrancy
     */
    function stake() public payable nonReentrant {
        require(msg.value >= MINIMUM_STAKE, "Amount below minimum stake");
        
        // Update unclaimed rewards if user already has a stake
        if (lastStakedTime[msg.sender] != 0 && Balances[msg.sender] > 0) {
            uint256 timeElapsed = block.timestamp.sub(lastStakedTime[msg.sender]);
            uint256 newReward = Balances[msg.sender].mul(REWARD_RATE).mul(timeElapsed).div(365 days * 100);
            unclaimedRewards[msg.sender] = unclaimedRewards[msg.sender].add(newReward);
        }
        
        // Update staking time and balance
        lastStakedTime[msg.sender] = block.timestamp;
        Balances[msg.sender] = Balances[msg.sender].add(msg.value);
        totalStaked = totalStaked.add(msg.value);

        emit Staked(msg.sender, msg.value);
    }

    /**
     * @notice Allows users to unstake a specified amount of ETH
     * @param _amount The amount of ETH to unstake
     * @dev Updates rewards before unstaking, uses safe transfer
     */
    function unstake(uint256 _amount) public nonReentrant {
        require(_amount > 0, "Amount must be greater than 0");
        require(Balances[msg.sender] >= _amount, "Insufficient balance");
        
        // Update unclaimed rewards before unstaking
        if (lastStakedTime[msg.sender] != 0 && Balances[msg.sender] > 0) {
            uint256 timeElapsed = block.timestamp.sub(lastStakedTime[msg.sender]);
            uint256 newReward = Balances[msg.sender].mul(REWARD_RATE).mul(timeElapsed).div(365 days * 100);
            unclaimedRewards[msg.sender] = unclaimedRewards[msg.sender].add(newReward);
        }
        
        // Update balances
        lastStakedTime[msg.sender] = block.timestamp;
        Balances[msg.sender] = Balances[msg.sender].sub(_amount);
        totalStaked = totalStaked.sub(_amount);

        // Transfer ETH using safe transfer pattern
        (bool success, ) = payable(msg.sender).call{value: _amount}("");
        require(success, "Transfer failed");

        emit Unstaked(msg.sender, _amount);
    }

    /**
     * @notice Calculates the total rewards for a given address
     * @param _address The address to check rewards for
     * @return The total amount of rewards (unclaimed + pending)
     */
    function getRewards(address _address) public view returns(uint256) {
        uint256 currentReward = unclaimedRewards[_address];
        
        // Calculate pending rewards since last update
        if (lastStakedTime[_address] != 0 && Balances[_address] > 0) {
            uint256 timeElapsed = block.timestamp.sub(lastStakedTime[_address]);
            uint256 newReward = Balances[_address].mul(REWARD_RATE).mul(timeElapsed).div(365 days * 100);
            return currentReward.add(newReward);
        }
        
        return currentReward;
    }

    /**
     * @notice Allows users to claim their accumulated VGB token rewards
     * @dev Mints VGB tokens to the user and resets their unclaimed rewards
     */
    function claimRewards() public nonReentrant {
        // Calculate total rewards (unclaimed + pending)
        uint256 currentReward = unclaimedRewards[msg.sender];
        uint256 lastUpdateTime = lastStakedTime[msg.sender];
        
        if (lastUpdateTime != 0 && Balances[msg.sender] > 0) {
            uint256 timeElapsed = block.timestamp.sub(lastUpdateTime);
            uint256 newReward = Balances[msg.sender].mul(REWARD_RATE).mul(timeElapsed).div(365 days * 100);
            currentReward = currentReward.add(newReward);
        }
        
        require(currentReward > 0, "No rewards to claim");
        
        // Reset unclaimed rewards and update timestamp
        unclaimedRewards[msg.sender] = 0;
        lastStakedTime[msg.sender] = block.timestamp;

        // Mint VGB tokens to user
        vagabondCoin.mint(msg.sender, currentReward);

        emit RewardsClaimed(msg.sender, currentReward);
    }

    /**
     * @notice Allows the contract to receive ETH
     * @dev Required for the contract to accept ETH deposits
     */
    receive() external payable {
        // Contract can receive ETH for staking
    }
}
