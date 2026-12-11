COMPRO FEST '26 - registration website (separate pages)

Upload the whole folder to your host (Netlify, etc.). Keep the folder structure as it is.

Pages
  index.html     Home, countdown, brochure download
  events.html    All 8 events with rules and organiser contacts
  terms.html     Terms and conditions (must be accepted)
  register.html  Registration form (college details, events, participants)
  payment.html   UPI QR and transaction ID
  success.html   Confirmation

Things you will want to edit (assets/common.js, top of the file)
  CONFIG.upiId, CONFIG.payee   your UPI ID and payee name (the QR is generated from these)
  CONFIG.whatsapp, CONFIG.contact, CONFIG.sheetUrl
  CONFIG.fee, CONFIG.deadline  fee per participant and the registration deadline (countdown)
  MIN_EVENTS                   minimum events per college (4)
  EVENTS, LIMITS, TERMS        event details, participants per event, terms text

The brochure PDF is assets/COMPRO_FEST_26_Brochure_FINAL.pdf.
