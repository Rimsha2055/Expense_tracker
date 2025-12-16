const Friendship = require('../models/Friendship');
const User = require('../models/User');
const { Op } = require('sequelize');

// Send friend request (direct add)

const sendFriendRequest = async (req, res) => {
  try {
    const { friendId } = req.body;

    // Prevent user from adding themselves
    if (friendId === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot add yourself as a friend'
      });
    }

    // Ensure the friend user exists
    const friendUser = await User.findByPk(friendId);
    if (!friendUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if friendship already exists in any direction
    const existingFriendship = await Friendship.findOne({
      where: {
        [Op.or]: [
          { userId: req.user.id, friendId },
          { userId: friendId, friendId: req.user.id }
        ]
      }
    });

    // If already friends, return success (idempotent behavior)
    if (existingFriendship && existingFriendship.status === 'accepted') {
      return res.json({
        success: true,
        message: 'Already friends'
      });
    }

    // Create mutual friendship entries
    await Friendship.create({
      userId: req.user.id,
      friendId,
      status: 'accepted'
    });

    await Friendship.create({
      userId: friendId,
      friendId: req.user.id,
      status: 'accepted'
    });

    res.status(201).json({
      success: true,
      message: 'Friend added successfully'
    });
  } catch (error) {
    console.error('Send friend request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Get all pending friend requests for logged-in user

const getFriendRequests = async (req, res) => {
  try {
    const requests = await Friendship.findAll({
      where: {
        friendId: req.user.id,
        status: 'pending'
      },
      include: [
        {
          model: User,
          as: 'requester',
          attributes: ['id', 'username', 'email', 'fullName']
        }
      ]
    });

    res.json({
      success: true,
      data: requests
    });
  } catch (error) {
    console.error('Get friend requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Accept or reject a friend request

const respondToFriendRequest = async (req, res) => {
  try {
    const { status } = req.body; // accepted | rejected

    const request = await Friendship.findOne({
      where: {
        id: req.params.id,
        friendId: req.user.id,
        status: 'pending'
      }
    });

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Friend request not found'
      });
    }

    // Update request status
    await request.update({ status });

    // If accepted, create reverse friendship entry
    if (status === 'accepted') {
      await Friendship.create({
        userId: req.user.id,
        friendId: request.userId,
        status: 'accepted'
      });
    }

    res.json({
      success: true,
      message: `Friend request ${status}`
    });
  } catch (error) {
    console.error('Respond to friend request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};


// Get all accepted friends of logged-in user

const getFriends = async (req, res) => {
  try {
    const friends = await Friendship.findAll({
      where: {
        userId: req.user.id,
        status: 'accepted'
      },
      include: [
        {
          model: User,
          as: 'receiver',
          attributes: ['id', 'username', 'email', 'fullName']
        }
      ]
    });

    res.json({
      success: true,
      data: friends
    });
  } catch (error) {
    console.error('Get friends error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};


// Remove friend (delete friendship from both sides)

const removeFriend = async (req, res) => {
  try {
    const { friendId } = req.params;

    // Remove friendship in both directions
    await Friendship.destroy({
      where: {
        [Op.or]: [
          { userId: req.user.id, friendId },
          { userId: friendId, friendId: req.user.id }
        ]
      }
    });

    res.json({
      success: true,
      message: 'Friend removed successfully'
    });
  } catch (error) {
    console.error('Remove friend error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};


// Export only direct friendship features

module.exports = {
  sendFriendRequest,
  getFriendRequests,
  respondToFriendRequest,
  getFriends,
  removeFriend
};
