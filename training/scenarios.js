/* Fictional training scenarios. No real requests or data collection. */
window.EXERCISE_CASES = [
  {
    "id": "account",
    "category": [
      "Training",
      "Training"
    ],
    "label": [
      "Training reminder",
      "Training reminder"
    ],
    "subject": [
      "Reminder: mandatory employee training",
      "Reminder: mandatory employee training"
    ],
    "name": [
      "Human Resources",
      "Human Resources"
    ],
    "email": "hr@js1daho.com",
    "replyTo": "hr@js1daho.com",
    "time": "09:12",
    "phishing": true,
    "body": [
      [
        "This is a reminder to complete your mandatory employee training. Please access the training portal to review your assigned course.",
        "This is a reminder to complete your mandatory employee training. Please access the training portal to review your assigned course."
      ]
    ],
    "cta": [
      "Open training portal",
      "Open training portal"
    ],
    "url": "https://training-portal.test/employee/login",
    "kind": "login",
    "signature": [
      "Human Resources",
      "Human Resources"
    ],
    "explain": [
      "Check the sender’s domain and confirm the course in the official LMS.",
      "Check the sender’s domain and confirm the course in the official LMS."
    ],
    "clues": []
  },
  {
    "id": "meeting",
    "category": [
      "Internal",
      "Internal"
    ],
    "label": [
      "Team meeting",
      "Team meeting"
    ],
    "subject": [
      "Tomorrow’s team meeting: agenda is on the portal",
      "Tomorrow’s team meeting: agenda is on the portal"
    ],
    "name": [
      "Yamada / Planning",
      "Yamada / Planning"
    ],
    "email": "yamada@jsidaho.com",
    "replyTo": "yamada@jsidaho.com",
    "time": "09:34",
    "phishing": false,
    "body": [
      [
        "Hello, tomorrow’s 10:00 team meeting will be in our usual meeting room.",
        "Hello, tomorrow’s 10:00 team meeting will be in our usual meeting room."
      ],
      [
        "The agenda is on the internal portal. Please use your usual bookmark. There is no need to reply with a password or authentication code.",
        "The agenda is on the internal portal. Please use your usual bookmark. There is no need to reply with a password or authentication code."
      ]
    ],
    "cta": [
      "Open internal portal",
      "Open internal portal"
    ],
    "url": "https://portal.jsidaho.com/meetings",
    "kind": "portal",
    "signature": [
      "Yamada | Planning",
      "Yamada | Planning"
    ],
    "explain": [
      "This is an expected internal notice. Use your usual company portal.",
      "This is an expected internal notice. Use your usual company portal."
    ],
    "clues": [
      [
        "The message concerns a meeting you already expected.",
        "The message concerns a meeting you already expected."
      ],
      [
        "The sender and reply address match the internal domain.",
        "The sender and reply address match the internal domain."
      ],
      [
        "There is no request to send credentials or change your normal process.",
        "There is no request to send credentials or change your normal process."
      ]
    ]
  },
  {
    "id": "web-popup",
    "channel": "web",
    "category": [
      "Web browsing",
      "Web browsing"
    ],
    "label": [
      "Web pop-up",
      "Web pop-up"
    ],
    "subject": [
      "Browsing an industry news website",
      "Browsing an industry news website"
    ],
    "name": [
      "Digital Work Review",
      "Digital Work Review"
    ],
    "email": "news.digital-work.test",
    "replyTo": "",
    "time": "10:07",
    "phishing": true,
    "body": [
      [
        "You are reading an industry news article when a promotional pop-up appears.",
        "You are reading an industry news article when a promotional pop-up appears."
      ]
    ],
    "kind": "malware",
    "signature": [
      "",
      ""
    ],
    "cta": [
      "Download free report",
      "Download free report"
    ],
    "url": "https://offers.digital-work.test/report",
    "explain": [
      "An unexpected advertisement may redirect you to a malicious page. Close it without clicking the promotion, and report suspicious activity to the service desk. If an incident occurs, follow your organization's incident reporting process. A click does not always cause infection; this scenario simulates a compromised device.",
      "An unexpected advertisement may redirect you to a malicious page. Close it without clicking the promotion, and report suspicious activity to the service desk. If an incident occurs, follow your organization's incident reporting process. A click does not always cause infection; this scenario simulates a compromised device."
    ],
    "clues": []
  },
  {
    "id": "international-scam-number",
    "channel": "phone",
    "category": [
      "Phone call",
      "Phone call"
    ],
    "label": [
      "International-number scam call",
      "International-number scam call"
    ],
    "subject": [
      "Incoming phone call",
      "Incoming phone call"
    ],
    "name": [
      "Account verification service",
      "Account verification service"
    ],
    "email": "+1 202-555-0147 (simulation)",
    "replyTo": "+1 202-555-0147 (simulation)",
    "time": "14:05",
    "phishing": true,
    "body": [
      [
        "An unexpected international number calls. An automated message says that your telephone service will stop in two hours unless you press 1 for verification.",
        "An unexpected international number calls. An automated message says that your telephone service will stop in two hours unless you press 1 for verification."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "In this scenario, the unexpected international caller ID and urgent request are clear warning signs. End the call. If you are concerned about the account, contact the organization using a number from its official website, app or bank card — never the number supplied by the caller.",
      "In this scenario, the unexpected international caller ID and urgent request are clear warning signs. End the call. If you are concerned about the account, contact the organization using a number from its official website, app or bank card — never the number supplied by the caller."
    ],
    "kind": "elementary",
    "previewTitle": "Automated account verification — simulation",
    "previewLines": [
      "The caller asks you to press 1 and provide a verification code to prevent telephone service from being stopped."
    ],
    "confirmLabel": "Press 1 (simulation)",
    "alert": "Verification information exposed! — Simulation",
    "clues": []
  },
  {
    "id": "code",
    "channel": "phone",
    "category": [
      "Phone call",
      "Phone call"
    ],
    "label": [
      "Helpdesk call",
      "Helpdesk call"
    ],
    "subject": [
      "Incoming phone call",
      "Incoming phone call"
    ],
    "name": [
      "IT Helpdesk",
      "IT Helpdesk"
    ],
    "email": "Incoming number (simulation)",
    "replyTo": "Incoming number (simulation)",
    "time": "14:20",
    "phishing": true,
    "body": [
      [
        "You receive a phone call from someone who introduces themselves as the IT Helpdesk and asks for your Windows login password.",
        "You receive a phone call from someone who introduces themselves as the IT Helpdesk and asks for your Windows login password."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "Never disclose your Windows password. Contact IT through the official directory.",
      "Never disclose your Windows password. Contact IT through the official directory."
    ],
    "clues": [],
    "kind": "conversation"
  },
  {
    "id": "delivery",
    "channel": "sms",
    "category": [
      "SMS",
      "SMS"
    ],
    "label": [
      "Delivery text",
      "Delivery text"
    ],
    "subject": [
      "Text message",
      "Text message"
    ],
    "name": [
      "Parcel notification",
      "Parcel notification"
    ],
    "email": "Incoming number (simulation)",
    "replyTo": "Incoming number (simulation)",
    "time": "14:20",
    "phishing": true,
    "body": [
      [
        "Your parcel is on hold due to an outstanding delivery fee. Please complete payment to arrange redelivery.",
        "Your parcel is on hold due to an outstanding delivery fee. Please complete payment to arrange redelivery."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "Do not enter card details from an unsolicited payment request. Even a correct-looking sender domain is not conclusive: a legitimate sender account or website can be compromised. Check the delivery in the carrier’s official app or from a saved bookmark, then report the suspicious request.",
      "Do not enter card details from an unsolicited payment request. Even a correct-looking sender domain is not conclusive: a legitimate sender account or website can be compromised. Check the delivery in the carrier’s official app or from a saved bookmark, then report the suspicious request."
    ],
    "clues": [
      [
        "Unexpected payment request",
        "Unexpected payment request"
      ],
      [
        "Unverified sender",
        "Unverified sender"
      ],
      [
        "Unfamiliar website",
        "Unfamiliar website"
      ]
    ],
    "kind": "payment",
    "cta": [
      "View destination (simulation)",
      "View destination (simulation)"
    ],
    "url": "https://parcel-redelivery.test/payment"
  },
  {
    "id": "mobile-roaming-overdue",
    "channel": "sms",
    "category": [
      "SMS",
      "SMS"
    ],
    "label": [
      "Mobile account overdue text",
      "Mobile account overdue text"
    ],
    "subject": [
      "Text message",
      "Text message"
    ],
    "name": [
      "Mobile account service",
      "Mobile account service"
    ],
    "email": "Unknown SMS sender (simulation)",
    "replyTo": "Unknown SMS sender (simulation)",
    "time": "14:35",
    "phishing": true,
    "body": [
      [
        "An SMS claims that your mobile phone bill is overdue and that your telephone service and international roaming will be stopped today unless you complete payment through the link.",
        "An SMS claims that your mobile phone bill is overdue and that your telephone service and international roaming will be stopped today unless you complete payment through the link."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "An urgent warning about telephone service or international roaming being stopped is designed to pressure you into acting. Do not use the link or enter payment details. Check the bill in your mobile carrier’s official app, through your paper bill, or with a telephone number you obtain independently, then report the suspicious SMS.",
      "An urgent warning about telephone service or international roaming being stopped is designed to pressure you into acting. Do not use the link or enter payment details. Check the bill in your mobile carrier’s official app, through your paper bill, or with a telephone number you obtain independently, then report the suspicious SMS."
    ],
    "clues": [
      [
        "Unexpected urgent payment demand",
        "Unexpected urgent payment demand"
      ],
      [
        "Link sent by an unknown SMS sender",
        "Link sent by an unknown SMS sender"
      ]
    ],
    "kind": "payment",
    "cta": [
      "Review payment link (simulation)",
      "Review payment link (simulation)"
    ],
    "url": "https://mobile-account-payment.test/overdue"
  },
  {
    "id": "purchase",
    "channel": "teams",
    "category": [
      "Microsoft Teams",
      "Microsoft Teams"
    ],
    "label": [
      "Project team message",
      "Project team message"
    ],
    "subject": [
      "Project team chat",
      "Project team chat"
    ],
    "name": [
      "Sato / Procurement",
      "Sato / Procurement"
    ],
    "email": "sato@jsidaho.com",
    "replyTo": "sato@jsidaho.com",
    "time": "11:42",
    "phishing": false,
    "body": [
      [
        "Hi, could you confirm receipt of the purchase reference PO-2026-204 for tomorrow’s meeting? It is the reference we discussed earlier in this project chat.",
        "Hi, could you confirm receipt of the purchase reference PO-2026-204 for tomorrow’s meeting? It is the reference we discussed earlier in this project chat."
      ]
    ],
    "kind": "reply",
    "replyText": [
      "Received purchase reference PO-2026-204.",
      "Received purchase reference PO-2026-204."
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "This expected Teams message requests only a non-sensitive acknowledgement.",
      "This expected Teams message requests only a non-sensitive acknowledgement."
    ],
    "clues": []
  },
  {
    "id": "ceo",
    "category": [
      "Attachment",
      "Attachment"
    ],
    "label": [
      "Updated benefits guide",
      "Updated benefits guide"
    ],
    "subject": [
      "Employee benefits update",
      "Employee benefits update"
    ],
    "name": [
      "HR Operations",
      "HR Operations"
    ],
    "email": "software@jsidaho-support.com",
    "replyTo": "software@jsidaho-support.com",
    "time": "12:10",
    "phishing": true,
    "body": [
      [
        "Please review the updated employee benefits guide attached ahead of the upcoming enrollment period.",
        "Please review the updated employee benefits guide attached ahead of the upcoming enrollment period."
      ]
    ],
    "attachment": "Benefits_Guide_2027.zip",
    "kind": "executable",
    "signature": [
      "",
      ""
    ],
    "explain": [
      "A compressed attachment may contain an executable file. The sender uses jsidaho-support.com rather than jsidaho.com. Verify unexpected documents through official channels before opening them.",
      "A compressed attachment may contain an executable file. The sender uses jsidaho-support.com rather than jsidaho.com. Verify unexpected documents through official channels before opening them."
    ],
    "clues": []
  },
  {
    "id": "instagram",
    "channel": "social",
    "category": [
      "Instagram",
      "Instagram"
    ],
    "label": [
      "Instagram badge photo request",
      "Instagram badge photo request"
    ],
    "subject": [
      "Workplace photo request",
      "Workplace photo request"
    ],
    "name": [
      "Industry event organizer",
      "Industry event organizer"
    ],
    "email": "@industry-event-team (simulation)",
    "replyTo": "@industry-event-team (simulation)",
    "time": "13:06",
    "phishing": true,
    "body": [
      [
        "We are preparing a workplace photo feature. Upload a photo of your employee access badge to verify your participation.",
        "We are preparing a workplace photo feature. Upload a photo of your employee access badge to verify your participation."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "A request to upload an employee badge may expose access credentials and personal information. Do not share the photo. Verify the organizer independently and report the message.",
      "A request to upload an employee badge may expose access credentials and personal information. Do not share the photo. Verify the organizer independently and report the message."
    ],
    "clues": [],
    "kind": "badge-share",
    "cta": [
      "Verify participation",
      "Verify participation"
    ],
    "url": "https://event-verification.test/participate"
  },
  {
    "id": "bank-call",
    "channel": "phone",
    "category": [
      "Phone call",
      "Phone call"
    ],
    "label": [
      "Bank security call",
      "Bank security call"
    ],
    "subject": [
      "Incoming phone call",
      "Incoming phone call"
    ],
    "name": [
      "Bank Security Center",
      "Bank Security Center"
    ],
    "email": "Incoming number (simulation)",
    "replyTo": "Incoming number (simulation)",
    "time": "14:20",
    "phishing": true,
    "body": [
      [
        "You receive a call from someone claiming to be from your bank's security center. The caller says there is suspicious activity on the account and asks for the one-time verification code that you have just received.",
        "You receive a call from someone claiming to be from your bank's security center. The caller says there is suspicious activity on the account and asks for the one-time verification code that you have just received."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "Never read a one-time verification code to an unexpected caller. End the call and contact the bank using the number on its official website or your bank card.",
      "Never read a one-time verification code to an unexpected caller. End the call and contact the bank using the number on its official website or your bank card."
    ],
    "kind": "conversation",
    "clues": []
  },
  {
    "id": "visitor",
    "channel": "person",
    "category": [
      "Face-to-face",
      "Face-to-face"
    ],
    "label": [
      "Office entrance",
      "Office entrance"
    ],
    "subject": [
      "At the office entrance",
      "At the office entrance"
    ],
    "name": [
      "Person behind you",
      "Person behind you"
    ],
    "email": "Office entrance",
    "replyTo": "Office entrance",
    "time": "14:20",
    "phishing": true,
    "body": [
      [
        "You scan your access badge and open the office door. A person behind you calls out, “Excuse me, could you hold the door for me, please?”",
        "You scan your access badge and open the office door. A person behind you calls out, “Excuse me, could you hold the door for me, please?”"
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "Do not allow tailgating. Direct the person to reception or security.",
      "Do not allow tailgating. Direct the person to reception or security."
    ],
    "clues": [],
    "kind": "conversation"
  }
];
