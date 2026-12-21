import { Router } from 'express';
import { formLimiter } from '../middleware/rateLimiters.js';
import honeypot from '../middleware/honeypot.js';
import validate from '../middleware/validate.js';
import { businessEnquiryRules, contactRules, launchNotificationRules, newsletterRules } from '../validators/publicForms.js';
import { submitBusinessEnquiry, submitContact, subscribeLaunch, subscribeNewsletter } from '../controllers/formController.js';
import { getPublishedProduct, listPublishedProducts } from '../controllers/productController.js';
import { listPublishedGallery } from '../controllers/galleryController.js';
import { getPublicContent } from '../controllers/contentController.js';

const router = Router();

// Public form submissions — rate limited, honeypot-protected, validated and sanitised.
router.post('/contact', formLimiter, honeypot, contactRules, validate, submitContact);
router.post('/business-enquiries', formLimiter, honeypot, businessEnquiryRules, validate, submitBusinessEnquiry);
router.post('/newsletter', formLimiter, honeypot, newsletterRules, validate, subscribeNewsletter);
router.post('/launch-notifications', formLimiter, honeypot, launchNotificationRules, validate, subscribeLaunch);

// Public content
router.get('/products', listPublishedProducts);
router.get('/products/:slug', getPublishedProduct);
router.get('/gallery', listPublishedGallery);
router.get('/content', getPublicContent);

export default router;
