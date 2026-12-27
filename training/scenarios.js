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
      "Two issues: (1) The sender uses js1daho.com (digit 1), not the official jsidaho.com (letter i). (2) Opening the unfamiliar training-portal.test link before verifying it is unsafe. Check the course directly in the official LMS.",
      "Two issues: (1) The sender uses js1daho.com (digit 1), not the official jsidaho.com (letter i). (2) Opening the unfamiliar training-portal.test link before verifying it is unsafe. Check the course directly in the official LMS."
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
      "Check the delivery using the carrier’s official app or website.",
      "Check the delivery using the carrier’s official app or website."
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
        "You scan your access badge at the automatic office door. A person carrying several heavy boxes behind you calls out, “Excuse me, could you let me in, please?”",
        "You scan your access badge at the automatic office door. A person carrying several heavy boxes behind you calls out, “Excuse me, could you let me in, please?”"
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
