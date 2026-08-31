import express from 'express';
import {
  getPosts,
  createPost,
  likePost,
  addComment,
  deletePost
} from '../controllers/postController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getPosts);
router.post('/', protect, createPost);
router.put('/:id/like', protect, likePost);
router.post('/:id/comments', protect, addComment);
router.delete('/:id', protect, deletePost);

export default router;
