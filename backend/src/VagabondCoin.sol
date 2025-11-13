// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "openzeppelin-contracts/token/ERC20/ERC20.sol";
import "openzeppelin-contracts/access/Ownable.sol";

/**
 * @title VagabondCoin
 * @author EtherVault Team
 * @notice ERC20 token used as rewards for staking ETH
 * @dev This token can only be minted by the staking contract
 */
contract VagabondCoin is ERC20, Ownable {
    /// @notice Address of the staking contract that can mint tokens
    address public stakingContract;

    /**
     * @notice Emitted when the staking contract address is updated
     * @param oldStakingContract The previous staking contract address
     * @param newStakingContract The new staking contract address
     */
    event StakingContractUpdated(address indexed oldStakingContract, address indexed newStakingContract);

    /**
     * @notice Constructor that initializes the token and sets the staking contract
     * @param _stakingContract The address of the staking contract (can be zero initially)
     */
    constructor(address _stakingContract) ERC20("Vagabond", "VGB") {
        stakingContract = _stakingContract;
    }

    /**
     * @notice Mints VGB tokens to a specified address
     * @dev Only callable by the staking contract
     * @param to The address to mint tokens to
     * @param amount The amount of tokens to mint
     */
    function mint(address to, uint256 amount) public {
        require(msg.sender == stakingContract, "Only staking contract can mint");
        require(to != address(0), "Cannot mint to zero address");
        require(amount > 0, "Amount must be greater than 0");
        _mint(to, amount);
    }

    /**
     * @notice Updates the staking contract address
     * @dev Only callable by the contract owner
     * @param _stakingContract The new staking contract address
     */
    function updateStakingContract(address _stakingContract) public onlyOwner {
        require(_stakingContract != address(0), "Invalid staking contract address");
        address oldStakingContract = stakingContract;
        stakingContract = _stakingContract;
        emit StakingContractUpdated(oldStakingContract, _stakingContract);
    }
}
