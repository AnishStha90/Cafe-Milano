import { Router } from 'express';
import { body } from 'express-validator';
import { requireAuth, requireRole } from '../middleware/auth.js';
import validate from '../middleware/validate.js';
import { imageUpload } from '../middleware/upload.js';
import { listQuery, mongoIdParam } from '../validators/common.js';
import { createGalleryRules, createProductRules, updateGalleryRules, updateProductRules } from '../validators/content.js';
import {
  deleteResource, exportResource, getResource, listResource, stats, updateResource, uploadImage,
} from '../controllers/adminController.js';
import { createProduct, deleteProduct, listAllProducts, updateProduct } from '../controllers/productController.js';
import { createGalleryItem, deleteGalleryItem, listAllGallery, updateGalleryItem } from '../controllers/galleryController.js';
import { createUser, deleteUser, listUsers, updateUser } from '../controllers/userController.js';
import { ADMIN_ROLES } from '../config/constants.js';
import { getAdminContent, resetContentSection, saveContentSection } from '../controllers/contentController.js';

const router = Router();
const adminOnly = requireRole('admin');

// Every route below requires a signed-in admin or editor.
router.use(requireAuth);

router.get('/stats', stats);
router.post('/uploads', imageUpload.single('image'), uploadImage);

// Content management
router.get('/products', listAllProducts);
router.post('/products', createProductRules, validate, createProduct);
router.patch('/products/:id', mongoIdParam(), updateProductRules, validate, updateProduct);
router.delete('/products/:id', adminOnly, mongoIdParam(), validate, deleteProduct);

router.get('/gallery', listAllGallery);
router.post('/gallery', createGalleryRules, validate, createGalleryItem);
router.patch('/gallery/:id', mongoIdParam(), updateGalleryRules, validate, updateGalleryItem);
router.delete('/gallery/:id', adminOnly, mongoIdParam(), validate, deleteGalleryItem);

// Website content (all page text, contact details, menu and photos)
router.get('/content', getAdminContent);
router.patch('/content/:key', saveContentSection);
router.delete('/content/:key', adminOnly, resetContentSection);

// Team accounts (admin role only)
router.get('/users', adminOnly, listUsers);
router.post(
  '/users',
  adminOnly,
  body('name').trim().isLength({ min: 2, max: 80 }),
  body('email').trim().isEmail().normalizeEmail({ gmail_remove_dots: false }),
  body('password').isString().isLength({ min: 10, max: 200 }).withMessage('Password must be at least 10 characters'),
  body('role').isIn(ADMIN_ROLES),
  validate,
  createUser
);
router.patch(
  '/users/:id',
  adminOnly,
  mongoIdParam(),
  body('name').optional().trim().isLength({ min: 2, max: 80 }),
  body('role').optional().isIn(ADMIN_ROLES),
  body('isActive').optional().isBoolean().toBoolean(),
  validate,
  updateUser
);
router.delete('/users/:id', adminOnly, mongoIdParam(), validate, deleteUser);

// Enquiries & subscriptions (generic resource endpoints)
const resourceParam = '/:resource(contact-enquiries|business-enquiries|newsletter-subscribers|launch-notifications)';
router.get(resourceParam, listQuery, validate, listResource);
router.get(`${resourceParam}/export`, adminOnly, exportResource);
router.get(`${resourceParam}/:id`, mongoIdParam(), validate, getResource);
router.patch(
  `${resourceParam}/:id`,
  mongoIdParam(),
  body('status').optional().isString().isLength({ max: 30 }),
  body('internalNotes').optional().isString().trim().isLength({ max: 2000 }),
  body('notified').optional().isBoolean().toBoolean(),
  validate,
  updateResource
);
router.delete(`${resourceParam}/:id`, adminOnly, mongoIdParam(), validate, deleteResource);

export default router;
