
/* Compro Fest ’26 – shared settings and helpers.
   Edit CONFIG, EVENTS, LIMITS and TERMS here. */

/* ===== Configuration ===== */
var CONFIG = {
  event: "Compro Fest ’26",
  dept: "B.Com Professional Accounting",
  college: "Thiagarajar College, Madurai",
  date: "30 December 2026",
  fee: 200,

  deadline: "2026-12-24T23:59:59+05:30",
  deadlineText: "24 December 2026",

  upiId: "keerthivasanb@fam",
  payee: "Compro Fest 26",
  qrImage: "",

  whatsapp: "",
  contact: "",

  // Replace with your actual Render backend endpoint.
  // Never put your API key here.
  sheetUrl: "https://YOUR-COMPRO-FEST-BACKEND.onrender.com/api/compro/complete-registration",

  brochure: "assets/COMPRO_FEST_26_Brochure_FINAL.pdf"
};

var MIN_EVENTS = 4;


/* ===== Events ===== */
var EVENTS = [
  {
    n: "A Silent Bond (Photography)",
    k: "Individual",
    s: "1 per college",
    i: "📸",
    d: "Capture the moment and tell your story through your lens.",
    rules: [
      "Only one participant per college is allowed to participate.",
      "Photographs must be original and captured by the participants themselves.",
      "The photograph must be based on the given theme.",
      "Only one photograph per participant is allowed.",
      "Photographs must be captured directly using a camera and remain completely unedited.",
      "Filters, AI tools, effects, retouching, and photo manipulation are strictly prohibited.",
      "Offensive or inappropriate content is not permitted.",
      "Participants must complete and submit their photographs within the 1-hour time limit.",
      "Submissions must be in JPEG or PNG format.",
      "Participants must mention their Name, Department, and College while submitting.",
      "Late submissions will not be accepted.",
      "The judges’ decision will be final."
    ],
    important: [
      "Ensure the photograph is clear, original, and theme-based.",
      "Any editing or manipulation will result in disqualification.",
      "Strictly adhere to the 1-hour time limit and all competition rules."
    ],
    tagline: "Capture the Moment, Freeze the Memories, and Tell a Story Through Your Lens!",
    contactLinks: [["Muthuvel", "9042587352"], ["Gokul", "8428389945"]]
  },

  {
    n: "Venture Vogue (Corporate Walk)",
    k: "Team",
    s: "5–6 members",
    i: "🏢",
    d: "Build a startup identity and showcase it with confidence.",
    rules: [
      "The competition is open to all registered participants.",
      "Each team must consist of 5 to 6 participants.",
      "Each team must represent a startup company that focuses on solving current real-world problems.",
      "The startup concept must be innovative, creative, and relevant to the given theme.",
      "Participants must perform a Corporate Walk representing their startup company, brand, and product.",
      "Each team will be given 10 minutes, 5 minutes for walk and 5 minutes for Q&A.",
      "Participants must wear formal or professional outfits relevant to the theme.",
      "Each team must display their brand name, logo during the event.",
      "Teams are encouraged to use promotional materials to represent their startup company.",
      "Vulgarity in any form, including songs, music, gestures, and movements, is strictly prohibited.",
      "Exceeding the allotted time limit will result in negative marking.",
      "A preliminary round will be conducted, and selected teams will proceed to the Corporate Walk.",
      "Teams will be judged based on innovation, presentation, theme relevance, and team coordination.",
      "The decision of the judges will be final and binding."
    ],
    tagline: "Think Innovative, Walk with Confidence, and Showcase the Future of Your Startup!",
    contactLinks: [["Ameer", "9159111546"], ["Mahaveer", "7397782706"]]
  },

  {
    n: "BIZVERSE (Business Quiz)",
    k: "Team",
    s: "2 participants",
    i: "🌐",
    d: "Test your knowledge of current affairs, general knowledge, and commerce.",
    meta: [["Participants", "2 per team"], ["Time", "12:00"]],
    rounds: [["Round 1", "Prelims"], ["Round 2", "Business Decode"], ["Round 3", "Rapid Fire"]],
    rules: [
      "No. of participants: 2.",
      "Three rounds will be conducted based on the topic of current affairs, general knowledge and commerce.",
      "Round-wise elimination will take place.",
      "Time: 12:00.",
      "Any form of malpractice will result in disqualification."
    ],
    contactLinks: [["Rishi", "9500181106"], ["Kiruthika", "9487764808"]]
  },

  {
    n: "Vanguard (Best Manager)",
    k: "Individual",
    s: "Up to 2 per department",
    i: "🏆",
    d: "Demonstrate leadership, communication and decision-making skills under pressure.",
    rules: [
      "This is an individual event testing leadership, communication, and decision-making skills under pressure.",
      "A maximum of two participants is allowed per department.",
      "Participants cannot take part in any other event, as this is a day-long event.",
      "Participants must wear formal attire.",
      "The event will consist of three rounds in total, with a tie-breaker round in case of a tie in any round.",
      "Participants must bring a laptop with adequate charge for the competition.",
      "Use of AI or any other external resource will lead to disqualification.",
      "The judges’ decision is final.",
      "Judging criteria are based on creativity, communication and analytical skills."
    ],
    contactLinks: [["Krithika", "9952142628"]]
  },

  {
    n: "Cine Comverse (Short Film)",
    k: "Team",
    s: "Up to 5 members",
    i: "🎥",
    d: "Create an original short film on the theme SCAM 360 Degree.",
    rules: [
      "Theme: SCAM 360 Degree.",
      "Time: 3:00 PM to 5:00 PM.",
      "Each team may consist of a maximum of 5 members.",
      "Film duration must be 3–5 minutes.",
      "Films must be original creations.",
      "Submission format: MP4 video file only (maximum file size: 1.5 GB).",
      "Language: English or Tamil.",
      "Vulgar or inappropriate content is strictly prohibited.",
      "Submission deadline: 26/12/2026.",
      "Submit films to the official event email address (it will be provided before the event)."
    ],
    contactLinks: [["Dirisha", "9345283969"], ["Aruni", "7695809411"]]
  },

  {
    n: "Cold Craft (Fireless Cooking)",
    k: "Team",
    s: "2 participants",
    i: "🍳",
    d: "Create delicious dishes without using fire, showcasing creativity and hygiene.",
    rules: [
      "Each team must have 2 participants.",
      "Participants must bring their own ingredients, utensils and materials.",
      "Pre-cut ingredients are not allowed. All cutting and preparation must be done at the venue.",
      "The competition consists of two rounds – Preliminary (Elimination) and Final Round.",
      "Preliminary Round duration: 30 minutes. Shortlisted teams will proceed to the Final Round.",
      "Judging will be based on taste, creativity, presentation and hygiene. Judges’ decision is final."
    ],
    contactLinks: [["Pooja Shree", "8531853110"]]
  },

  {
    n: "Shark Tank (Presentation)",
    k: "Team",
    s: "2 members",
    i: "🦈",
    d: "Pitch an innovative eco-friendly start-up idea that addresses a real-world problem.",
    rules: [
      "Each team must consist of exactly 2 members.",
      "Participants must present an innovative ECO-FRIENDLY START-UP business idea that addresses a real-world problem.",
      "The presentation must explain the problem and the proposed eco-friendly solution.",
      "Participants should include investment requirements, revenue generation and financial feasibility.",
      "Each team will be given 3 minutes for pitching, followed by a Q&A by the judges.",
      "Please submit your presentation on or before December 29. If applicable, you may send your presentation file to the following number: 63791 85135.",
      "PPT presentation is permitted, and prototypes or live demonstrations are optional.",
      "Originality is mandatory, and the judges’ decision will be final."
    ],
    contactLinks: [["Balaji Pandi", "6379185135"]]
  },

  {
    n: "Clash of Spotlight (Fusion Dance)",
    k: "Team",
    s: "5–8 participants",
    i: "💃",
    d: "A high-energy fusion performance blending dance styles and music.",
    rules: [
      "Time: 3:00 – 5:00 PM.",
      "Only one team per college is allowed, with a minimum of 5 and a maximum of 8 participants per team.",
      "Any form of vulgarity should be avoided.",
      "Political songs are not allowed.",
      "Costumes should be decent and appropriate.",
      "Dangerous stunts, fire, sharp objects, and harmful props are not allowed.",
      "Maximum duration of the event is 5 minutes.",
      "Songs must be submitted on 28/12/2026 itself."
    ],
    contactLinks: [["Jaganivaza", "8940528179"], ["Narmadha", "9025609036"]]
  }
];


/* ===== Participant limits ===== */
var LIMITS = {
  "A Silent Bond (Photography)": [1, 1],
  "Venture Vogue (Corporate Walk)": [5, 6],
  "BIZVERSE (Business Quiz)": [2, 2],
  "Vanguard (Best Manager)": [1, 2],
  "Cine Comverse (Short Film)": [1, 5],
  "Cold Craft (Fireless Cooking)": [2, 2],
  "Shark Tank (Presentation)": [2, 2],
  "Clash of Spotlight (Fusion Dance)": [5, 8]
};


/* ===== Terms and conditions ===== */
var TERMS = [
  {
    h: "Registration and eligibility",
    items: [
      "Registration must be completed on this website, with the fee paid, on or before " + CONFIG.deadlineText + ".",
      "A maximum of one team per college is allowed.",
      "The registration fee is ₹" + CONFIG.fee + " per participant. It is non-refundable, except when the organisers cancel the event.",
      "Each college must register for at least " + MIN_EVENTS + " events.",
      "Students should participate in only one event. The same register number cannot appear in two events.",
      "Lunch tokens will be provided at the registration desk."
    ]
  },
  {
    h: "Payment",
    items: [
      "The fee is paid through the UPI QR code on the payment page.",
      "Your registration is confirmed only after the transaction ID you enter matches a payment received by the organisers. Enter the ID exactly as your UPI app shows it."
    ]
  },
  {
    h: "Reporting and requirements",
    items: [
      "All participants must report on or before 9:00 a.m.",
      "Participants must carry their college ID card."
    ]
  },
  {
    h: "Event rules",
    items: [
      "Follow the instructions of the organising committee and faculty. Ragging, drugs and any form of misconduct are strictly prohibited and lead to removal from the event.",
      "Participants must dress neatly and maintain the decorum of the event.",
      "Participants must bring all required materials for their events.",
      "Every detail in the application must be true. Entries with wrong or incomplete details can be cancelled without notice."
    ]
  },
  {
    h: "Facilities and support",
    items: [
      "Lunch will be provided to all participants.",
      "Participants must take care of their personal belongings.",
      "Participants must maintain cleanliness and keep the campus premises neat.",
      "Any damage to college property will be the responsibility of the concerned participants."
    ]
  },
  {
    h: "General",
    items: [
      "Dates, timings and the list of events may change. Updates will be sent to the contact details you provide.",
      "The fest will be photographed and recorded. By registering you agree that these may be used in college publicity.",
      "Your details are used only to run this fest and to contact you about it.",
      "The organisers’ decision is final on any matter related to registration, participation and results."
    ]
  }
];


/* ===== Shared helpers ===== */
var SOLO_EVENT = "Vanguard (Best Manager)";
var IMG = "assets/img/";

var S = {
  terms: false,
  app: null,
  draft: null,
  pick: "",
  txn: "",
  rid: "",
  synced: false,
  collegeId: "",
  paymentId: "",
  participantIds: [],
  registrationResult: null
};

try {
  var saved = sessionStorage.getItem("cpf26");
  if (saved) S = Object.assign(S, JSON.parse(saved));
} catch (e) {}

function save() {
  try {
    sessionStorage.setItem("cpf26", JSON.stringify(S));
  } catch (e) {}
}

function resetReg() {
  S = {
    terms: false,
    app: null,
    draft: null,
    pick: "",
    txn: "",
    rid: "",
    synced: false,
    collegeId: "",
    paymentId: "",
    participantIds: [],
    registrationResult: null
  };
  save();
}

function go(url) {
  location.href = url;
}

function flash(msg, type) {
  try {
    sessionStorage.setItem("cpf26flash", JSON.stringify([msg, type || "info"]));
  } catch (e) {}
}

function esc(t) {
  return String(t == null ? "" : t).replace(/[&<>"']/g, function(c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c];
  });
}

function lim(e) {
  return LIMITS[e.n] || [1, 1];
}

function limText(L) {
  return L[0] === L[1]
    ? (L[0] === 1 ? "1 participant" : L[0] + " participants")
    : L[0] + " to " + L[1] + " participants";
}

function amountDue() {
  var a = S.app;
  return CONFIG.fee * ((a && +a.total) || 0);
}

function stepper(n) {
  var L = ["Terms", "Application", "Payment", "Done"];

  return '<ol class="stepper" aria-label="Progress">' +
    L.map(function(t, i) {
      return '<li class="' +
        (i < n ? "done" : i === n ? "now" : "") +
        '">' + t + '</li>';
    }).join("") +
    '</ol>';
}


/* ===== Toast messages ===== */
function toast(msg, type) {
  type = type || "info";

  var box = document.getElementById("toasts");

  if (!box) {
    box = document.createElement("div");
    box.id = "toasts";
    box.setAttribute("aria-live", "polite");
    document.body.appendChild(box);
  }

  var t = document.createElement("div");
  t.className = "toast " + type;
  t.setAttribute("role", type === "err" ? "alert" : "status");

  t.innerHTML =
    '<span class="ti" aria-hidden="true">' +
    ({ err: "!", ok: "✓", info: "i" }[type]) +
    '</span><span class="tm"></span>' +
    '<button type="button" aria-label="Dismiss message">×</button>';

  t.querySelector(".tm").textContent = msg;

  var gone = false;

  function rm() {
    if (gone) return;
    gone = true;
    t.classList.add("out");
    setTimeout(function() {
      t.remove();
    }, 260);
  }

  t.querySelector("button").onclick = rm;
  box.appendChild(t);

  while (box.children.length > 3) {
    box.removeChild(box.firstChild);
  }

  setTimeout(rm, type === "err" ? 8000 : 4500);
}


/* ===== Registration countdown ===== */
var DEADLINE = new Date(CONFIG.deadline).getTime();

function regOpen() {
  return Date.now() < DEADLINE;
}

function pad2(n) {
  return n < 10 ? "0" + n : "" + n;
}

function cdHTML(compact) {
  return '<div class="cd' + (compact ? " compact" : "") +
    '" role="timer" aria-label="Time left to register">' +
    '<div class="cdh">Last date to register: ' +
    esc(CONFIG.deadlineText) + ', 11:59 PM</div>' +
    '<div class="cdg">' +
    '<div><b data-u="d">--</b><small>Days</small></div>' +
    '<div><b data-u="h">--</b><small>Hours</small></div>' +
    '<div><b data-u="m">--</b><small>Minutes</small></div>' +
    '<div><b data-u="s">--</b><small>Seconds</small></div>' +
    '</div></div>';
}

function tick() {
  var left = DEADLINE - Date.now();

  document.querySelectorAll(".cd").forEach(function(el) {
    var g = el.querySelector(".cdg");
    var h = el.querySelector(".cdh");

    if (left <= 0) {
      el.classList.add("closed");
      g.hidden = true;
      h.textContent = "Registration closed on " + CONFIG.deadlineText;
      return;
    }

    var s = Math.floor(left / 1000);
    var v = {
      d: Math.floor(s / 86400),
      h: pad2(Math.floor(s % 86400 / 3600)),
      m: pad2(Math.floor(s % 3600 / 60)),
      s: pad2(s % 60)
    };

    for (var k in v) {
      var b = el.querySelector('[data-u="' + k + '"]');
      if (b && b.textContent !== String(v[k])) {
        b.textContent = v[k];
      }
    }
  });
}

function startCountdown() {
  tick();
  setInterval(tick, 1000);
}


/* ===== Application summary ===== */
function summary(a) {
  var evs = a.events.map(function(e) {
    return '<details class="pdet"><summary>' +
      esc(e.n) + ' <span class="muted">(' +
      e.participants.length + ')</span></summary><ol>' +
      e.participants.map(function(p) {
        return '<li>' + esc(p.name) + ' · ' +
          esc(p.reg) + ' · ' + esc(p.phone) + '</li>';
      }).join("") +
      '</ol></details>';
  }).join("");

  return '<dl class="sum">' +
    '<dt>College</dt><dd>' + esc(a.college) + '</dd>' +
    '<dt>Department</dt><dd>' + esc(a.dept) + '</dd>' +
    '<dt>Email</dt><dd>' + esc(a.email) + '</dd>' +
    '<dt>Student rep.</dt><dd>' + esc(a.repName) +
    ' · ' + esc(a.repPhone) + '</dd>' +
    '<dt>Staff escort</dt><dd>' + esc(a.escortName) +
    ' · ' + esc(a.escortPhone) + '</dd>' +
    '<dt>Total participants</dt><dd>' + esc(a.total) + '</dd>' +
    '<dt>Events</dt><dd>' + a.events.length +
    ' selected</dd></dl><div class="pdets">' + evs + '</div>';
}


/* ===== Header, footer and menu ===== */
function buildLayout() {
  var page = document.body.getAttribute("data-page") || "";
  var app = document.getElementById("app");

  var links = [
    ["index.html", "home", "Home"],
    ["events.html", "events", "Events"],
    ["terms.html", "terms", "Terms"]
  ];

  var hd = document.createElement("header");
  hd.className = "top";

  hd.innerHTML =
    '<div class="wrap bar">' +
    '<a class="logos" href="index.html" aria-label="Compro Fest ’26 home">' +
    '<span class="chip"><img src="' + IMG + 'emblem.png" alt="Thiagarajar College emblem"></span>' +
    '<img class="wm" src="' + IMG + 'wordmark.png" alt="Thiagarajar College, Madurai">' +
    '<span class="chip"><img src="' + IMG + 'since1949.png" alt="78 years, since 1949"></span>' +
    '<img class="fl" src="' + IMG + 'fest-logo.png" alt="Compro Fest ’26 logo"></a>' +

    '<button type="button" class="menu" id="menu" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span><span></span><span></span></button>' +

    '<nav id="nav" aria-label="Main">' +
    links.map(function(l) {
      return '<a href="' + l[0] + '"' +
        (page === l[1] ? ' aria-current="page"' : '') +
        '>' + l[2] + '</a>';
    }).join("") +

    '<a class="nbtn" href="' + CONFIG.brochure + '" download>Brochure</a>' +
    '<a class="reg" href="terms.html">Register</a></nav></div>';

  document.body.insertBefore(hd, app);

  var ft = document.createElement("footer");

  ft.innerHTML =
    '<div class="wrap"><div class="logos">' +
    '<span class="chip"><img src="' + IMG + 'emblem.png" alt=""></span>' +
    '<span class="chip"><img src="' + IMG + 'since1949.png" alt=""></span>' +
    '<img class="fl" src="' + IMG + 'fest-logo.png" alt=""></div>' +
    '<div><div class="fbrand">COMPRO FEST’26</div><div>' +
    esc(CONFIG.dept) + ' · ' + esc(CONFIG.college) + '</div>' +
    (CONFIG.contact ? '<div>' + esc(CONFIG.contact) + '</div>' : '') +
    '</div></div>';

  document.body.appendChild(ft);

  var m = document.getElementById("menu");
  var n = document.getElementById("nav");

  m.onclick = function() {
    var o = n.classList.toggle("open");
    m.setAttribute("aria-expanded", o);
    m.setAttribute("aria-label", o ? "Close menu" : "Open menu");
  };

  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && n.classList.contains("open")) {
      m.click();
      m.focus();
    }
  });

  if (!document.getElementById("toasts")) {
    var tb = document.createElement("div");
    tb.id = "toasts";
    tb.setAttribute("aria-live", "polite");
    document.body.appendChild(tb);
  }

  try {
    var f = sessionStorage.getItem("cpf26flash");

    if (f) {
      sessionStorage.removeItem("cpf26flash");
      f = JSON.parse(f);
      toast(f[0], f[1]);
    }
  } catch (e) {}
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", buildLayout);
} else {
  buildLayout();
}
