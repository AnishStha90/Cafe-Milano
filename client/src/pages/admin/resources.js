import { titleCase } from '../../utils/format.js';

const ENQUIRY_STATUSES = ['new', 'in-progress', 'resolved', 'archived'];

/** Column/field configuration for the generic enquiry & subscriber screens. */
export const RESOURCES = {
  'contact-enquiries': {
    title: 'Contact enquiries',
    singular: 'Contact enquiry',
    description: 'Messages sent through the contact form.',
    statuses: ENQUIRY_STATUSES,
    columns: [
      { label: 'Name', render: (i) => i.name },
      { label: 'Email', render: (i) => i.email },
      { label: 'Subject', render: (i) => i.subject || '—' },
    ],
    detail: [
      ['Name', 'name'], ['Email', 'email'], ['Phone', 'phone'], ['Subject', 'subject'], ['Message', 'message'],
    ],
    editable: { status: true, notes: true },
  },
  'business-enquiries': {
    title: 'Business enquiries',
    singular: 'Business enquiry',
    description: 'Wholesale, distribution, partnership and general business enquiries.',
    statuses: ENQUIRY_STATUSES,
    filters: [{ key: 'enquiryType', label: 'Type', options: ['wholesale', 'distribution', 'partnership', 'general'] }],
    columns: [
      { label: 'Name', render: (i) => i.fullName },
      { label: 'Company', render: (i) => i.companyName || '—' },
      { label: 'Type', render: (i) => titleCase(i.enquiryType) },
    ],
    detail: [
      ['Full name', 'fullName'], ['Company', 'companyName'], ['Email', 'email'], ['Phone', 'phone'], ['Enquiry type', 'enquiryType'], ['Message', 'message'],
    ],
    editable: { status: true, notes: true },
  },
  'newsletter-subscribers': {
    title: 'Newsletter subscribers',
    singular: 'Subscriber',
    description: 'People who subscribed to Cafe Milano updates.',
    statuses: ['subscribed', 'unsubscribed'],
    columns: [
      { label: 'Email', render: (i) => i.email },
      { label: 'Source', render: (i) => i.source || '—' },
    ],
    detail: [['Email', 'email'], ['Source', 'source']],
    editable: { status: true },
  },
  'launch-notifications': {
    title: 'Experience Center launch list',
    singular: 'Launch signup',
    description: 'People waiting to hear when the Experience Center opens.',
    statuses: null,
    statusKey: 'notified',
    columns: [
      { label: 'Email', render: (i) => i.email },
      { label: 'Name', render: (i) => i.name || '—' },
      { label: 'Interests', render: (i) => (i.interests?.length ? i.interests.map(titleCase).join(', ') : '—') },
    ],
    detail: [['Name', 'name'], ['Email', 'email'], ['Interests', 'interests']],
    editable: { notified: true },
  },
};
