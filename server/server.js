
'use strict';

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = Number(process.env.PORT || 3000);

// Private environment variables
const GOOGLE_SCRIPT_URL =
  String(process.env.GOOGLE_SCRIPT_URL || '').trim();

const GOOGLE_SCRIPT_API_KEY =
  String(process.env.GOOGLE_SCRIPT_API_KEY || '').trim();

const ALLOWED_ORIGIN =
  String(process.env.ALLOWED_ORIGIN || '').trim();

const REGISTRATION_FEE =
  Number(process.env.REGISTRATION_FEE || 200);


// Security middleware
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(helmet({
  crossOriginResourcePolicy: {
    policy: 'cross-origin'
  }
}));

app.use(express.json({
  limit: '150kb',
  strict: true
}));


// CORS configuration
const allowedOrigins = ALLOWED_ORIGIN
  .split(',')
  .map(value => value.trim().replace(/\/$/, ''))
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ''))) {
      return callback(null, true);
    }

    return callback(
      new Error('This website origin is not allowed.')
    );
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
  maxAge: 600
}));


// Registration rate limit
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


// Health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    service: 'COMPRO FEST 26 backend',
    status: 'running'
  });
});

app.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'ok'
  });
});


// Complete registration endpoint
app.post(
  '/api/compro/complete-registration',
  registrationLimiter,
  async (req, res) => {

    try {

      // Check backend configuration
      if (!GOOGLE_SCRIPT_URL || !GOOGLE_SCRIPT_API_KEY) {
        return res.status(503).json({
          success: false,
          error: 'Registration service is not configured.'
        });
      }

      // Validate Google Apps Script URL
      if (
        !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(?:\?.*)?$/
          .test(GOOGLE_SCRIPT_URL)
      ) {
        return res.status(500).json({
          success: false,
          error: 'Invalid Google Apps Script URL.'
        });
      }

      const input = req.body || {};

      const college = input.college || {};
      const events = Array.isArray(input.events)
        ? input.events
        : [];

      const payment = input.payment || {};


      // Validate college information
      const requiredCollegeFields = [
        'collegeName',
        'officialAddress',
        'officialEmail',
        'departmentName',
        'representativeName',
        'representativeContact',
        'staffEscortName',
        'staffEscortContact'
      ];

      for (const field of requiredCollegeFields) {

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

      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
          .test(college.officialEmail.trim())
      ) {
        return res.status(400).json({
          success: false,
          error: 'Enter a valid official email address.'
        });
      }

      if (
        !/^[6-9]\d{9}$/.test(
          college.representativeContact.trim()
        ) ||
        !/^[6-9]\d{9}$/.test(
          college.staffEscortContact.trim()
        )
      ) {
        return res.status(400).json({
          success: false,
          error: 'Enter valid 10-digit contact numbers.'
        });
      }


      // At least four events
      if (events.length < 4 || events.length > 8) {
        return res.status(400).json({
          success: false,
          error: 'Select between 4 and 8 events.'
        });
      }


      // Event IDs and participant limits
      const allowedEventIds = new Set([
        'EVT-01',
        'EVT-02',
        'EVT-03',
        'EVT-04',
        'EVT-05',
        'EVT-06',
        'EVT-07',
        'EVT-08'
      ]);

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

      let totalParticipants = 0;

      const cleanEvents = [];

      for (const event of events) {

        const eventId = String(
          event.eventId || ''
        ).trim();

        if (!allowedEventIds.has(eventId)) {
          return res.status(400).json({
            success: false,
            error: 'An invalid event was selected.'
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

        if (
          participants.length < min ||
          participants.length > max
        ) {
          return res.status(400).json({
            success: false,
            error: `Invalid participant count for ${eventId}.`
          });
        }

        const cleanParticipants = [];

        for (const person of participants) {

          const studentName = String(
            person.studentName || ''
          ).trim();

          const registerNumber = String(
            person.registerNumber || ''
          ).trim();

          const contactNumber = String(
            person.contactNumber || ''
          ).trim();

          if (
            !studentName ||
            !registerNumber ||
            !/^[6-9]\d{9}$/.test(contactNumber)
          ) {
            return res.status(400).json({
              success: false,
              error: 'Check every participant name, register number and phone number.'
            });
          }

          const registerKey = registerNumber.toLowerCase();

          if (seenRegisters.has(registerKey)) {
            return res.status(400).json({
              success: false,
              error: `Register number ${registerNumber} is duplicated.`
            });
          }

          seenRegisters.add(registerKey);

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


      // Validate payment
      const utrNumber = String(
        payment.utrNumber || ''
      ).trim().toUpperCase();

      if (!/^[A-Z0-9]{10,22}$/.test(utrNumber)) {
        return res.status(400).json({
          success: false,
          error: 'Enter a valid UTR / transaction reference.'
        });
      }

      // Calculate amount on backend
      const amountPayable =
        totalParticipants * REGISTRATION_FEE;

      const amountPaid = Number(payment.amountPaid);

      if (
        !Number.isFinite(amountPaid) ||
        amountPaid !== amountPayable
      ) {
        return res.status(400).json({
          success: false,
          error: `The required payment is ₹${amountPayable}.`
        });
      }


      // Prepare Apps Script request
      const appsScriptPayload = {

        action: 'completeRegistration',

        apiKey: GOOGLE_SCRIPT_API_KEY,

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
      };


      // Forward request to Google Apps Script
      const controller = new AbortController();

      const timeout = setTimeout(() => {
        controller.abort();
      }, 25000);

      let upstreamResponse;

      try {

        upstreamResponse = await fetch(
          GOOGLE_SCRIPT_URL,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'text/plain;charset=utf-8'
            },
            body: JSON.stringify(appsScriptPayload),
            redirect: 'follow',
            signal: controller.signal
          }
        );

      } finally {
        clearTimeout(timeout);
      }


      // Read Apps Script response
      console.log('========== APPS SCRIPT RESPONSE ==========');
      console.log('HTTP Status:', upstreamResponse.status);
      console.log('Final URL:', upstreamResponse.url);
      console.log('Redirected:', upstreamResponse.redirected);
      console.log('Content-Type:', upstreamResponse.headers.get('content-type'));
      
      const responseText = await upstreamResponse.text();
      console.log('Response Preview:', responseText.slice(0, 1000));
      console.log('==========================================');

      let result;

      try {
        result = JSON.parse(responseText);
      } catch (error) {

        console.error(
          'Apps Script response:',
          responseText.slice(0, 500)
        );

        return res.status(502).json({
          success: false,
          error: 'Google Apps Script returned an invalid response.'
        });
      }


      if (!upstreamResponse.ok || !result.success) {

        return res.status(400).json({
          success: false,
          error: result.error ||
            'Google Sheets could not save this registration.'
        });
      }


      // Verify returned IDs
      const data = result.data || {};

      if (!data.collegeId || !data.paymentId) {

        console.error(
          'Incomplete registration response:',
          result
        );

        return res.status(502).json({
          success: false,
          error: 'Registration response is incomplete. Contact the organisers.'
        });
      }


      // Successful response to website
      return res.status(200).json({
        success: true,
        data: data
      });

    } catch (error) {

      console.error('Registration error:', error);

      if (error.name === 'AbortError') {
        return res.status(504).json({
          success: false,
          error: 'Request timed out. Check with the organisers before retrying.'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Unable to complete registration. Please try again later.'
      });
    }
  }
);


// Global error handler
app.use((err, req, res, next) => {

  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({
      success: false,
      error: 'Invalid JSON request.'
    });
  }

  if (
    err &&
    err.message === 'This website origin is not allowed.'
  ) {
    return res.status(403).json({
      success: false,
      error: err.message
    });
  }

  console.error('Server error:', err);

  return res.status(500).json({
    success: false,
    error: 'Unexpected server error.'
  });
});


// Start server
app.listen(PORT, () => {
  console.log(
    `COMPRO FEST backend listening on port ${PORT}`
  );
});
