import {
  BusinessEnquiry, ContactEnquiry, Gallery, LaunchNotification, NewsletterSubscriber, Product,
} from '../models/index.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import { toCSV } from '../utils/csv.js';
import { findOrThrow, listDocuments, pick } from '../services/crudService.js';

/** Resource registry: keeps the enquiry/subscriber endpoints generic and easy to extend. */
const RESOURCES = {
  'contact-enquiries': {
    Model: ContactEnquiry,
    label: 'Enquiry',
    searchFields: ['name', 'email', 'subject', 'message'],
    filterFields: ['status'],
    updatable: ['status', 'internalNotes'],
    csv: [
      { label: 'Received', key: 'createdAt' }, { label: 'Name', key: 'name' }, { label: 'Email', key: 'email' },
      { label: 'Phone', key: 'phone' }, { label: 'Subject', key: 'subject' }, { label: 'Message', key: 'message' },
      { label: 'Status', key: 'status' },
    ],
  },
  'business-enquiries': {
    Model: BusinessEnquiry,
    label: 'Enquiry',
    searchFields: ['fullName', 'companyName', 'email', 'message'],
    filterFields: ['status', 'enquiryType'],
    updatable: ['status', 'internalNotes'],
    csv: [
      { label: 'Received', key: 'createdAt' }, { label: 'Full name', key: 'fullName' }, { label: 'Company', key: 'companyName' },
      { label: 'Email', key: 'email' }, { label: 'Phone', key: 'phone' }, { label: 'Type', key: 'enquiryType' },
      { label: 'Message', key: 'message' }, { label: 'Status', key: 'status' },
    ],
  },
  'newsletter-subscribers': {
    Model: NewsletterSubscriber,
    label: 'Subscriber',
    searchFields: ['email'],
    filterFields: ['status'],
    updatable: ['status'],
    csv: [{ label: 'Subscribed', key: 'createdAt' }, { label: 'Email', key: 'email' }, { label: 'Status', key: 'status' }, { label: 'Source', key: 'source' }],
  },
  'launch-notifications': {
    Model: LaunchNotification,
    label: 'Signup',
    searchFields: ['email', 'name'],
    filterFields: [],
    updatable: ['notified'],
    csv: [
      { label: 'Signed up', key: 'createdAt' }, { label: 'Name', key: 'name' }, { label: 'Email', key: 'email' },
      { label: 'Interests', key: 'interests' }, { label: 'Notified', key: 'notified' },
    ],
  },
};

function resource(req) {
  const config = RESOURCES[req.params.resource];
  if (!config) throw ApiError.notFound('Unknown resource');
  return config;
}

export const stats = asyncHandler(async (_req, res) => {
  const [contactNew, contactTotal, businessNew, businessTotal, newsletter, launch, products, gallery, recentContact, recentBusiness] =
    await Promise.all([
      ContactEnquiry.countDocuments({ status: 'new' }),
      ContactEnquiry.countDocuments(),
      BusinessEnquiry.countDocuments({ status: 'new' }),
      BusinessEnquiry.countDocuments(),
      NewsletterSubscriber.countDocuments({ status: 'subscribed' }),
      LaunchNotification.countDocuments(),
      Product.countDocuments(),
      Gallery.countDocuments(),
      ContactEnquiry.find().sort({ createdAt: -1 }).limit(5),
      BusinessEnquiry.find().sort({ createdAt: -1 }).limit(5),
    ]);

  res.json({
    success: true,
    stats: {
      contactEnquiries: { total: contactTotal, new: contactNew },
      businessEnquiries: { total: businessTotal, new: businessNew },
      newsletterSubscribers: newsletter,
      launchNotifications: launch,
      products,
      gallery,
    },
    recent: { contact: recentContact, business: recentBusiness },
  });
});

export const listResource = asyncHandler(async (req, res) => {
  const { Model, searchFields, filterFields } = resource(req);
  const result = await listDocuments(Model, req.query, { searchFields, filterFields });
  res.json({ success: true, ...result });
});

export const getResource = asyncHandler(async (req, res) => {
  const { Model, label } = resource(req);
  res.json({ success: true, item: await findOrThrow(Model, req.params.id, label) });
});

export const updateResource = asyncHandler(async (req, res) => {
  const { Model, label, updatable } = resource(req);
  const doc = await findOrThrow(Model, req.params.id, label);
  const data = pick(req.body, updatable);
  if (Object.keys(data).length === 0) throw ApiError.badRequest('Nothing to update');
  if (data.status === 'unsubscribed') data.unsubscribedAt = new Date();
  doc.set(data);
  await doc.save();
  res.json({ success: true, item: doc });
});

export const deleteResource = asyncHandler(async (req, res) => {
  const { Model, label } = resource(req);
  const doc = await findOrThrow(Model, req.params.id, label);
  await doc.deleteOne();
  res.json({ success: true });
});

export const exportResource = asyncHandler(async (req, res) => {
  const { Model, csv } = resource(req);
  const rows = await Model.find().sort({ createdAt: -1 }).lean();
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${req.params.resource}-${new Date().toISOString().slice(0, 10)}.csv"`);
  res.send(`\uFEFF${toCSV(rows, csv)}`);
});

export const uploadImage = (req, res) => {
  if (!req.file) throw ApiError.badRequest('No image received');
  res.status(201).json({ success: true, url: `/uploads/${req.file.filename}` });
};
