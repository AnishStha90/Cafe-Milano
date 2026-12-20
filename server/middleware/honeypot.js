// Silently accept-and-drop submissions that fill the hidden "website" field (bots).
export default function honeypot(req, res, next) {
  if (req.body?.website) {
    return res.status(201).json({ success: true, message: 'Thank you. We have received your message.' });
  }
  if (req.body) delete req.body.website;
  next();
}
