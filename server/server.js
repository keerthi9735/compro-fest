
'use strict';

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const crypto = require('crypto');

const app = express();
const PORT = Number(process.env.PORT || 3000);

// Environment configuration
const GOOGLE_SCRIPT_URL = String(process.env.GOOGLE_SCRIPT_URL || '').trim();
const GOOGLE_SCRIPT_API_KEY = String(process.env.GOOGLE_SCRIPT_API_KEY || '').trim();
const ALLOWED_ORIGIN = String(process.env.ALLOWED_ORIGIN || '').trim();
const REGISTRATION_FEE = Number(process.env.REGISTRATION_FEE || 200);
const ADMIN_API_KEY = String(process.env.ADMIN_API_KEY || '').trim();

// Security
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

app.use(express.json({
  limit: '150kb',
  strict: true
}));

// CORS
const allowedOrigins = ALLOWED_ORIGIN
  .split(',')
  .map(value => value.trim().replace(/\/$/, ''))
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ''))) {
      return callback(null, true);
    }
    return callback(new Error('This website origin is not allowed.'));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'X-Admin-Key'],
  maxAge: 600
}));

// Rate limiting
const registrationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 12,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many registration attempts. Please wait and try again.'
  }
});

const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false
});

// Health checks
app.get('/', (_req, res) => {
  res.json({
    success: true,
    service: 'COMPRO FEST 26 backend',
    status: 'running'
  });
});

app.get('/health', (_req, res) => {
  res.json({ success: true, status: 'ok' });
});

// ======================================================
// GOOGLE APPS SCRIPT COMMUNICATION
// ======================================================

async function callAppsScript(action, extra = {}) {
  if (!GOOGLE_SCRIPT_URL || !GOOGLE_SCRIPT_API_KEY) {
    throw new Error('Google Apps Script is not configured.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);

  let response;

  try {
    response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify({
        action,
        apiKey: GOOGLE_SCRIPT_API_KEY,
        ...extra
      }),
      redirect: 'follow',
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeout);
  }

  const raw = await response.text();

  console.log('Apps Script action:', action);
  console.log('HTTP status:', response.status);
  console.log('Final URL:', response.url);
  console.log('Redirected:', response.redirected);
  console.log('Content-Type:', response.headers.get('content-type'));

  let result;

  try {
    result = JSON.parse(raw);
  } catch (_) {
    console.error('Apps Script non-JSON response:', raw.slice(0, 500));

    const error = new Error(
      'Google Apps Script returned HTML instead of JSON. Check Web App deployment permissions.'
    );
    error.status = 502;
    throw error;
  }

  if (!response.ok || !result.success) {
    const error = new Error(
      result.error || 'Google Apps Script request failed.'
    );
    error.status = response.status >= 400 ? response.status : 400;
    throw error;
  }

  return result.data;
}

// ======================================================
// COMPLETE REGISTRATION
// ======================================================

app.post(
  '/api/compro/complete-registration',
  registrationLimiter,
  async (req, res) => {
    try {
      if (!GOOGLE_SCRIPT_URL || !GOOGLE_SCRIPT_API_KEY) {
        return res.status(503).json({
          success: false,
          error: 'Registration service is not configured.'
        });
      }

      const input = req.body || {};
      const college = input.college || {};
      const events = Array.isArray(input.events) ? input.events : [];
      const payment = input.payment || {};

      const requiredFields = [
        'collegeName',
        'officialAddress',
        'officialEmail',
        'departmentName',
        'representativeName',
        'representativeContact',
        'staffEscortName',
        'staffEscortContact'
      ];

      for (const field of requiredFields) {
        if (
          typeof college[field] !== 'string' ||
          !college[field].trim()
        ) {
          return res.status(400).json({
            success: false,
            error: `Missing required college field: ${field}`
          });
        }
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(college.officialEmail.trim())) {
        return res.status(400).json({
          success: false,
          error: 'Enter a valid official email address.'
        });
      }

      if (
        !/^[6-9]\d{9}$/.test(college.representativeContact.trim()) ||
        !/^[6-9]\d{9}$/.test(college.staffEscortContact.trim())
      ) {
        return res.status(400).json({
          success: false,
          error: 'Enter valid 10-digit contact numbers.'
        });
      }

      if (events.length < 4 || events.length > 8) {
        return res.status(400).json({
          success: false,
          error: 'Select between 4 and 8 events.'
        });
      }

      const limits = {
        'EVT-01': [1, 1],
        'EVT-02': [5, 6],
        'EVT-03': [2, 2],
        'EVT-04': [1, 2],
        'EVT-05': [1, 5],
        'EVT-06': [2, 2],
        'EVT-07': [2, 2],
        'EVT-08': [5, 8]
      };

      const seenEvents = new Set();
      const seenRegisters = new Set();
      const cleanEvents = [];
      let totalParticipants = 0;

      for (const event of events) {
        const eventId = String(event.eventId || '').trim();

        if (!Object.prototype.hasOwnProperty.call(limits, eventId)) {
          return res.status(400).json({
            success: false,
            error: 'Invalid event selected.'
          });
        }

        if (seenEvents.has(eventId)) {
          return res.status(400).json({
            success: false,
            error: 'The same event cannot be selected twice.'
          });
        }

        seenEvents.add(eventId);

        const participants = Array.isArray(event.participants)
          ? event.participants
          : [];

        const [min, max] = limits[eventId];

        if (participants.length < min || participants.length > max) {
          return res.status(400).json({
            success: false,
            error: `Invalid participant count for ${eventId}.`
          });
        }

        const cleanParticipants = [];

        for (const person of participants) {
          const studentName = String(person.studentName || '').trim();
          const registerNumber = String(person.registerNumber || '').trim();
          const contactNumber = String(person.contactNumber || '').trim();

          if (
            !studentName ||
            !registerNumber ||
            !/^[6-9]\d{9}$/.test(contactNumber)
          ) {
            return res.status(400).json({
              success: false,
              error: 'Check participant names, register numbers and mobile numbers.'
            });
          }

          const key = registerNumber.toLowerCase();

          if (seenRegisters.has(key)) {
            return res.status(400).json({
              success: false,
              error: `Duplicate register number: ${registerNumber}`
            });
          }

          seenRegisters.add(key);

          cleanParticipants.push({
            studentName,
            registerNumber,
            contactNumber
          });
        }

        totalParticipants += cleanParticipants.length;

        cleanEvents.push({
          eventId,
          participants: cleanParticipants
        });
      }

      const utrNumber = String(payment.utrNumber || '')
        .trim()
        .toUpperCase();

      if (!/^[A-Z0-9]{10,22}$/.test(utrNumber)) {
        return res.status(400).json({
          success: false,
          error: 'Enter a valid UTR number.'
        });
      }

      const amountPayable = totalParticipants * REGISTRATION_FEE;
      const amountPaid = Number(payment.amountPaid);

      if (
        !Number.isFinite(amountPaid) ||
        amountPaid !== amountPayable
      ) {
        return res.status(400).json({
          success: false,
          error: `Required payment is ₹${amountPayable}.`
        });
      }

      const data = await callAppsScript('completeRegistration', {
        college: {
          collegeName: college.collegeName.trim(),
          officialAddress: college.officialAddress.trim(),
          officialEmail: college.officialEmail.trim().toLowerCase(),
          departmentName: college.departmentName.trim(),
          representativeName: college.representativeName.trim(),
          representativeContact: college.representativeContact.trim(),
          staffEscortName: college.staffEscortName.trim(),
          staffEscortContact: college.staffEscortContact.trim()
        },
        events: cleanEvents,
        payment: {
          amountPayable,
          amountPaid,
          paymentMethod: 'UPI',
          upiId: String(payment.upiId || '').trim(),
          utrNumber,
          transactionDate: new Date().toISOString()
        }
      });

      if (!data || !data.collegeId || !data.paymentId) {
        return res.status(502).json({
          success: false,
          error: 'Registration response is incomplete.'
        });
      }

      return res.status(200).json({
        success: true,
        data
      });

    } catch (error) {
      console.error('Registration error:', error);

      return res.status(error.status || 500).json({
        success: false,
        error: error.name === 'AbortError'
          ? 'Registration request timed out. Check with organisers before retrying.'
          : error.message || 'Unable to complete registration.'
      });
    }
  }
);

// ======================================================
// ADMIN AUTHENTICATION
// ======================================================

function requireAdmin(req, res, next) {
  if (!ADMIN_API_KEY) {
    return res.status(503).json({
      success: false,
      error: 'Admin access is not configured on the server.'
    });
  }

  const supplied = String(req.get('X-Admin-Key') || '');

  const a = Buffer.from(supplied);
  const b = Buffer.from(ADMIN_API_KEY);

  if (
    a.length !== b.length ||
    !crypto.timingSafeEqual(a, b)
  ) {
    return res.status(401).json({
      success: false,
      error: 'Invalid admin key.'
    });
  }

  next();
}

// ======================================================
// ADMIN DASHBOARD DATA
// ======================================================

app.post(
  '/api/admin/data',
  adminLimiter,
  requireAdmin,
  async (_req, res) => {
    try {
      const data = await callAppsScript('adminListData');

      return res.json({
        success: true,
        data
      });

    } catch (error) {
      console.error('Admin dashboard error:', error);

      return res.status(error.status || 500).json({
        success: false,
        error: error.message
      });
    }
  }
);

// ======================================================
// VERIFY OR REJECT PAYMENT
// ======================================================

app.post(
  '/api/admin/verify-payment',
  adminLimiter,
  requireAdmin,
  async (req, res) => {
    try {
      const {
        paymentId,
        status,
        verifiedBy,
        remarks
      } = req.body || {};

      if (
        !paymentId ||
        !['Verified', 'Failed', 'Refunded'].includes(status)
      ) {
        return res.status(400).json({
          success: false,
          error: 'Payment ID and valid payment status are required.'
        });
      }

      const data = await callAppsScript('verifyPayment', {
        paymentId,
        status,
        verifiedBy: verifiedBy || 'Admin',
        remarks: remarks || ''
      });

      return res.json({
        success: true,
        data
      });

    } catch (error) {
      console.error('Payment verification error:', error);

      return res.status(error.status || 500).json({
        success: false,
        error: error.message
      });
    }
  }
);

// ======================================================
// UPDATE PAYMENT DETAILS
// ======================================================

app.post(
  '/api/admin/update-payment',
  adminLimiter,
  requireAdmin,
  async (req, res) => {
    try {
      const {
        paymentId,
        utrNumber,
        amountPaid,
        paymentMethod,
        upiId,
        remarks
      } = req.body || {};

      if (!paymentId) {
        return res.status(400).json({
          success: false,
          error: 'Payment ID is required.'
        });
      }

      if (
        utrNumber !== undefined &&
        !/^[A-Z0-9]{10,22}$/i.test(String(utrNumber).trim())
      ) {
        return res.status(400).json({
          success: false,
          error: 'Invalid UTR number.'
        });
      }

      if (
        amountPaid !== undefined &&
        (!Number.isFinite(Number(amountPaid)) || Number(amountPaid) <= 0)
      ) {
        return res.status(400).json({
          success: false,
          error: 'Enter a valid payment amount.'
        });
      }

      const data = await callAppsScript('updatePaymentDetails', {
        paymentId,
        utrNumber,
        amountPaid,
        paymentMethod,
        upiId,
        remarks,
        updatedBy: 'Admin',
        updatedAt: new Date().toISOString()
      });

      return res.json({
        success: true,
        data
      });

    } catch (error) {
      console.error('Payment details update error:', error);

      return res.status(error.status || 500).json({
        success: false,
        error: error.message
      });
    }
  }
);

// ======================================================
// GLOBAL ERROR HANDLER
// ======================================================

app.use((err, _req, res, _next) => {
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({
      success: false,
      error: 'Invalid JSON request.'
    });
  }

  if (err && err.message === 'This website origin is not allowed.') {
    return res.status(403).json({
      success: false,
      error: err.message
    });
  }

  console.error('Unhandled server error:', err);

  return res.status(500).json({
    success: false,
    error: 'Unexpected server error.'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`COMPRO FEST backend listening on port ${PORT}`);
});
