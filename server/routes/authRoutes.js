import { Router } from 'express';
import { captchaLimiter, loginLimiter } from '../middleware/rateLimiters.js';
import { requireAuth } from '../middleware/auth.js';
import validate from '../middleware/validate.js';
import { changePasswordRules, loginRules } from '../validators/auth.js';
import { captcha, changePassword, login, logout, me } from '../controllers/authController.js';

const router = Router();

router.get('/captcha', captchaLimiter, captcha);
router.post('/login', loginLimiter, loginRules, validate, login);
router.post('/logout', logout);
router.get('/me', requireAuth, me);
router.patch('/password', requireAuth, changePasswordRules, validate, changePassword);

export default router;
