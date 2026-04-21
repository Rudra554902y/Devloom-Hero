import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'

const app = express()
const PORT = process.env.PORT || 5000
const recipientEmail = process.env.CONTACT_RECIPIENT || 'kanhaiyajaiswal1812@gmail.com'

app.use(cors())
app.use(express.json())

const createTransporter = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    return null
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_SECURE === 'true',
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  })
}

const escapeHtml = (value = '') =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const validatePayload = (payload) => {
  const errors = {}

  if (!payload.fullName?.trim()) errors.fullName = 'Full name is required.'
  if (!payload.email?.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^\S+@\S+\.\S+$/.test(payload.email)) {
    errors.email = 'Invalid email format.'
  }
  if (!payload.company?.trim()) errors.company = 'Company is required.'
  if (!payload.subject?.trim()) errors.subject = 'Subject is required.'
  if (!payload.message?.trim() || payload.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters.'
  }

  return errors
}

app.post('/api/contact', async (req, res) => {
  const errors = validatePayload(req.body)
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Validation failed.', errors })
  }

  const transporter = createTransporter()
  if (!transporter) {
    return res.status(500).json({
      message:
        'Email service is not configured. Add SMTP settings in your .env file before submitting.',
    })
  }

  const safe = {
    fullName: escapeHtml(req.body.fullName.trim()),
    email: escapeHtml(req.body.email.trim()),
    company: escapeHtml(req.body.company.trim()),
    phone: escapeHtml(req.body.phone?.trim() || 'Not provided'),
    subject: escapeHtml(req.body.subject.trim()),
    message: escapeHtml(req.body.message.trim()),
  }

  try {
    await transporter.sendMail({
      from: `DevLoom Contact <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to: recipientEmail,
      replyTo: safe.email,
      subject: `[DevLoom Inquiry] ${safe.subject}`,
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111827;">
          <h2 style="margin-bottom:8px;">New DevLoom Inquiry</h2>
          <p style="margin-top:0;color:#374151;">A new contact request has been submitted.</p>
          <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;border:1px solid #e5e7eb;">
            <tr><td><strong>Full Name</strong></td><td>${safe.fullName}</td></tr>
            <tr><td><strong>Email</strong></td><td>${safe.email}</td></tr>
            <tr><td><strong>Company</strong></td><td>${safe.company}</td></tr>
            <tr><td><strong>Phone</strong></td><td>${safe.phone}</td></tr>
            <tr><td><strong>Subject</strong></td><td>${safe.subject}</td></tr>
          </table>
          <h3 style="margin:20px 0 8px;">Project Description</h3>
          <p style="white-space:pre-line;border:1px solid #e5e7eb;padding:12px;border-radius:8px;">${safe.message}</p>
        </div>
      `,
    })

    await transporter.sendMail({
      from: `DevLoom Technologies <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to: safe.email,
      subject: 'We received your message - DevLoom Technologies',
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111827;">
          <h2 style="margin-bottom:8px;">Thanks for contacting DevLoom Technologies</h2>
          <p>Hi ${safe.fullName},</p>
          <p>
            We have received your inquiry and our team will review your requirements.
            You can expect a response soon with next steps.
          </p>
          <p><strong>Your subject:</strong> ${safe.subject}</p>
          <p style="margin-top:20px;">Best regards,<br/>DevLoom Technologies Team</p>
        </div>
      `,
    })

    return res.status(200).json({ message: 'Message submitted successfully.' })
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to send emails. Please try again later.',
      details: error.message,
    })
  }
})

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.listen(PORT, () => {
  console.log(`DevLoom mail server listening on port ${PORT}`)
})
