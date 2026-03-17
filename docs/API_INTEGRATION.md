# Backend & API Integration Guide

This guide provides technical specifications for integrating the VeetouchEvents contact form with a backend service.

## 📥 Contact Form Overview

The contact form is located at the bottom of `index.html` with the ID `contactFormElement`. It captures the following fields:

- **Full Name**: `id="name"` (Required)
- **Email Address**: `id="email"` (Required)
- **Phone Number**: `id="phone"` (Required)
- **Event Type**: `id="eventType"` (Optional)
- **Event Date**: `id="eventDate"` (Optional)
- **Message**: `id="message"` (Required)

## 📡 Backend Integration

### Recommended Architecture
We recommend a RESTful API endpoint that accepts JSON payloads.

**Example Endpoint Specification:**
- **URL**: `POST /api/v1/contact`
- **Content-Type**: `application/json`

**Payload Example:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+234 703 606 0000",
  "eventType": "wedding",
  "eventDate": "2026-06-15",
  "message": "I'm looking for a premium wedding planner in Abuja."
}
```

### Authentication
For standard deployments, we recommend using a **CSRF token** or a **CORS policy** that restricts submissions to the `veetouchevents.com` domain.

---

## 🛠️ Implementation Examples

### Node.js (Express)
```javascript
app.post('/api/v1/contact', async (req, res) => {
  const { name, email, phone, message } = req.body;
  
  // 1. Validate Input
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // 2. Process (e.g., Save to Database, Send Email)
  await database.save({ name, email, phone, message });
  await emailService.sendNotification(name, message);

  res.status(200).json({ success: 'Message received' });
});
```

---

## 📧 Email Integration
We recommend integrating one of the following services to handle notification emails:
- **SendGrid**: Best for high-reliability transactional emails.
- **Resend**: Modern, developer-friendly email API.
- **Mailgun**: Scalable solution for larger event platforms.

---

## 🛡️ Security Best Practices
1. **Rate Limiting**: Implement rate limiting (e.g., 5 submissions per hour per IP) to prevent spam.
2. **Sanitization**: Always sanitize form inputs on the server side to prevent XSS and SQL injection.
3. **Encryption**: Ensure all form data is transmitted via HTTPS.

**VeetouchEvents** - *Built for excellence • Designed for impact • Ready for launch*
