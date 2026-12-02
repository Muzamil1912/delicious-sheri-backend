const prisma = require('../utils/db');
const { asId } = require('../utils/ids');
const { emitToAdmin, emitAll } = require('../realtime');

// Customer: Submit a new review
exports.addReview = async (req, res) => {
  try {
    const { productId, rating, comment, user_info, images } = req.body;

    const newReview = await prisma.review.create({
      data: {
        productId: asId(productId) || '',
        rating: Number(rating) || 5,
        comment: comment || '',
        user_info: user_info || {},
        images: Array.isArray(images) ? images : [],
        status: 'pending',
      },
    });

    emitToAdmin('newReviewPending', newReview);

    res.status(201).json({
      success: true,
      message: 'Your review has been submitted successfully and will be visible after admin approval.',
      newReview,
    });
  } catch (error) {
    console.error('DETAILED REVIEW ERROR:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error occurred',
    });
  }
};

// Admin: Get all pending reviews
exports.getPendingReviews = async (req, res) => {
  try {
    const pendingReviews = await prisma.review.findMany({
      where: { status: 'pending' },
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json({ success: true, pendingReviews });
  } catch (error) {
    console.error('Error fetching pending reviews:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Approve a pending review
exports.approveReview = async (req, res) => {
  try {
    const id = asId(req.params.id);
    const updatedReview = await prisma.review.update({
      where: { id },
      data: { status: 'approved' },
    });

    emitAll('reviewApproved', updatedReview);

    res.status(200).json({ success: true, message: 'Review approved successfully.', updatedReview });
  } catch (error) {
    console.error('Error approving review:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Delete a review
exports.deleteReview = async (req, res) => {
  try {
    const id = asId(req.params.id);
    await prisma.review.delete({
      where: { id },
    });

    emitAll('reviewDeleted', id);

    res.status(200).json({ success: true, message: 'Review deleted successfully.' });
  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Customer: Get approved reviews for a specific product
exports.getProductReviews = async (req, res) => {
  try {
    const productId = asId(req.params.productId);
    const reviews = await prisma.review.findMany({
      where: {
        productId,
        status: 'approved',
      },
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json({ success: true, reviews });
  } catch (error) {
    console.error('Error fetching product reviews:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};