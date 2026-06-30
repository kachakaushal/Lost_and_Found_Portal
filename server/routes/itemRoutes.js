const express = require('express');
const router = express.Router();
const {
  createItem,
  getItems,
  getItem,
  updateItem,
  deleteItem,
  getUserItems,
  getStats
} = require('../controllers/itemController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/stats', getStats);
router.get('/my-items', protect, getUserItems);
router.route('/')
  .get(getItems)
  .post(protect, upload.single('image'), createItem);
router.route('/:id')
  .get(getItem)
  .put(protect, upload.single('image'), updateItem)
  .delete(protect, deleteItem);

module.exports = router;