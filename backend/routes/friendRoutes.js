const express = require('express');
const router = express.Router();
const {
  sendFriendRequest,
  getFriendRequests,
  respondToFriendRequest,
  getFriends,
  removeFriend
} = require('../controllers/friendController'); // acceptInvite removed
const { protect } = require('../middleware/authMiddleware');
const { validateFriendRequest } = require('../middleware/validationMiddleware');

// All routes protected
router.use(protect);

// Get all friends & send friend request
router.route('/')
  .get(getFriends)
  .post(validateFriendRequest, sendFriendRequest);

// Remove friend
router.route('/:friendId')
  .delete(removeFriend);

module.exports = router;
