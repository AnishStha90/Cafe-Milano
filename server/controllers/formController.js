import { BusinessEnquiry, ContactEnquiry, LaunchNotification, NewsletterSubscriber } from '../models/index.js';
import asyncHandler from '../utils/asyncHandler.js';
import { pick } from '../services/crudService.js';
import { notifyTeam } from '../services/notificationService.js';

const requestMeta = (req) => ({ ip: req.ip, userAgent: String(req.get('user-agent') || '').slice(0, 300) });

export const submitContact = asyncHandler(async (req, res) => {
  const enquiry = await ContactEnquiry.create({
    ...pick(req.body, ['name', 'email', 'phone', 'subject', 'message']),
    meta: requestMeta(req),
  });
  notifyTeam('contact enquiry', enquiry);
  res.status(201).json({ success: true, message: 'Thank you. Your message has been received and our team will be in touch.' });
});

export const submitBusinessEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await BusinessEnquiry.create({
    ...pick(req.body, ['fullName', 'companyName', 'email', 'phone', 'enquiryType', 'message']),
    meta: requestMeta(req),
  });
  notifyTeam('business enquiry', enquiry);
  res.status(201).json({ success: true, message: 'Thank you for reaching out. Our business team will respond to your enquiry shortly.' });
});

// Subscriptions are idempotent: re-subscribing never leaks whether an email already exists.
export const subscribeNewsletter = asyncHandler(async (req, res) => {
  await NewsletterSubscriber.findOneAndUpdate(
    { email: req.body.email },
    { $set: { status: 'subscribed', source: req.body.source || 'website' }, $unset: { unsubscribedAt: 1 } },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  );
  res.status(201).json({ success: true, message: 'You are on the list. Thank you for subscribing.' });
});

export const subscribeLaunch = asyncHandler(async (req, res) => {
  const update = { $set: {} };
  if (req.body.name) update.$set.name = req.body.name;
  if (Array.isArray(req.body.interests)) update.$set.interests = [...new Set(req.body.interests)];
  const record = await LaunchNotification.findOneAndUpdate({ email: req.body.email }, update, {
    upsert: true,
    new: true,
    runValidators: true,
    setDefaultsOnInsert: true,
  });
  notifyTeam('launch notification signup', record);
  res.status(201).json({ success: true, message: 'Thank you. We will let you know as soon as the Experience Center opens.' });
});
