const Claim = require('../models/Claim');
const Item = require('../models/Item');

// Create Claim
exports.createClaim = async (req, res) => {
  try {
    const { itemId, message, proofDescription } = req.body;

    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    if (item.postedBy.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot claim your own item' });
    }

    const existingClaim = await Claim.findOne({
      item: itemId,
      claimedBy: req.user._id
    });

    if (existingClaim) {
      return res.status(400).json({ message: 'You have already claimed this item' });
    }

    const claim = await Claim.create({
      item: itemId,
      claimedBy: req.user._id,
      message,
      proofDescription
    });

    await claim.populate('claimedBy', 'name email');
    await claim.populate('item', 'title type');

    res.status(201).json(claim);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Claims for an Item
exports.getItemClaims = async (req, res) => {
  try {
    const item = await Item.findById(req.params.itemId);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    if (item.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const claims = await Claim.find({ item: req.params.itemId })
      .populate('claimedBy', 'name email phone')
      .sort({ createdAt: -1 });

    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Claim Status
exports.updateClaimStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const claim = await Claim.findById(req.params.id).populate('item');

    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    if (claim.item.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    claim.status = status;
    await claim.save();

    if (status === 'approved') {
      await Item.findByIdAndUpdate(claim.item._id, { status: 'resolved' });
    }

    res.json(claim);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get User's Claims
exports.getUserClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ claimedBy: req.user._id })
      .populate('item', 'title type status image')
      .sort({ createdAt: -1 });
    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};