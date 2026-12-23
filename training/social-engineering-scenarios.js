/* Fictional training scenarios; no real submissions. */
window.EXERCISE_CASES = [
  {
    "id": "fake-job-interview-coding-test",
    "newSince": "2026-12-23T11:11:25Z",
    "category": [
      "Recruitment · Technical assessment",
      "Recruitment · Technical assessment"
    ],
    "label": [
      "Technical interview assessment",
      "Technical interview assessment"
    ],
    "subject": [
      "Next step: technical assessment for your application",
      "Next step: technical assessment for your application"
    ],
    "name": [
      "Talent Acquisition / Recruiting",
      "Talent Acquisition / Recruiting"
    ],
    "email": "recruiter@careers-example.test",
    "replyTo": "recruiter@careers-example.test",
    "time": "09:00",
    "phishing": true,
    "body": [
      [
        "Thank you for your interest in our software engineering position. Before your interview, please complete the technical assessment.",
        "Thank you for your interest in our software engineering position. Before your interview, please complete the technical assessment."
      ],
      [
        "The assessment package includes the project files, sample data, and setup instructions. Please download the complete package to your company PC and prepare the project for the live coding interview.",
        "The assessment package includes the project files, sample data, and setup instructions. Please download the complete package to your company PC and prepare the project for the live coding interview."
      ]
    ],
    "cta": [
      "Download technical assessment",
      "Download technical assessment"
    ],
    "url": "https://careers-example.test/assessment",
    "kind": "elementary",
    "signature": [
      "Talent Acquisition Team",
      "Talent Acquisition Team"
    ],
    "previewTitle": "Technical assessment package — simulation",
    "previewLines": [
      "The recruiter asks you to save the complete interview assignment on your company PC and follow its setup instructions."
    ],
    "confirmLabel": "Download to company PC (simulation)",
    "alert": "Unsafe assessment package downloaded! — Simulation",
    "explain": [
      "Do not download or run unverified interview assignments on a company PC. Report the suspicious request to the Service Desk and independently verify the recruiter through the employer’s official recruitment channel. Even a legitimate-looking repository can contain malicious code. Personal devices connected to corporate resources can also expose the employer. In the November 2026 1Password incident, a fake interview coding task compromised a personal device, enabling access to a corporate device and ultimately the deployment of unreviewed code. Source: 1Password, December 17, 2026, incident root-cause report.",
      "Do not download or run unverified interview assignments on a company PC. Report the suspicious request to the Service Desk and independently verify the recruiter through the employer’s official recruitment channel. Even a legitimate-looking repository can contain malicious code. Personal devices connected to corporate resources can also expose the employer. In the November 2026 1Password incident, a fake interview coding task compromised a personal device, enabling access to a corporate device and ultimately the deployment of unreviewed code. Source: 1Password, December 17, 2026, incident root-cause report."
    ],
    "clues": []
  },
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
  },
  {
    "id": "exec-impersonation",
    "channel": "email",
    "label": [
      "Confidential report",
      "Confidential report"
    ],
    "category": [
      "Workplace interaction",
      "Workplace interaction"
    ],
    "subject": [
      "Following up on our private discussion",
      "Following up on our private discussion"
    ],
    "name": [
      "M. Tanaka / Manager",
      "M. Tanaka / Manager"
    ],
    "email": "m.tanaka@js1daho.com",
    "replyTo": "m.tanaka@js1daho.com",
    "time": "09:10",
    "phishing": true,
    "body": [
      [
        "Regarding our private discussion about Project Maple and the postponed Friday meeting, please send me the draft employee report today.",
        "Regarding our private discussion about Project Maple and the postponed Friday meeting, please send me the draft employee report today."
      ],
      [
        "Please handle this confidentially.",
        "Please handle this confidentially."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "The domain differs by one character. Knowing a private conversation does not prove identity; earlier communications may have been compromised. Verify through the known internal channel and report the request.",
      "The domain differs by one character. Knowing a private conversation does not prove identity; earlier communications may have been compromised. Verify through the known internal channel and report the request."
    ],
    "kind": "elementary",
    "cta": [
      "Review request",
      "Review request"
    ],
    "url": "https://document-review.test/view",
    "previewTitle": "Confidential document request",
    "previewLines": [
      "Requested file: Employee Report — fictional sample",
      "Recipient: m.tanaka@js1daho.com"
    ],
    "confirmLabel": "Send sample report",
    "alert": "Confidential information exposed!",
    "clues": []
  },
  {
    "id": "clickfix",
    "channel": "email",
    "label": [
      "Document access",
      "Document access"
    ],
    "category": [
      "Workplace interaction",
      "Workplace interaction"
    ],
    "subject": [
      "Shared document is ready",
      "Shared document is ready"
    ],
    "name": [
      "Document Desk",
      "Document Desk"
    ],
    "email": "notice@document-access.test",
    "replyTo": "notice@document-access.test",
    "time": "09:35",
    "phishing": true,
    "body": [
      [
        "A document is available for review. Complete the verification step if prompted.",
        "A document is available for review. Complete the verification step if prompted."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "A normal website verification should not require running an unfamiliar system command. Close the page, do not execute commands and report the message.",
      "A normal website verification should not require running an unfamiliar system command. Close the page, do not execute commands and report the message."
    ],
    "kind": "elementary",
    "cta": [
      "Open document",
      "Open document"
    ],
    "url": "https://document-access.test/sign-in",
    "previewTitle": "Verification required",
    "previewLines": [
      "Human verification",
      "The page claims that a local repair is necessary before you can continue.",
      "No real commands are displayed or executed in this exercise."
    ],
    "confirmLabel": "Run requested repair (simulation)",
    "alert": "Unsafe command execution!",
    "clues": []
  },
  {
    "id": "remote-support",
    "channel": "email",
    "category": [
      "Workplace interaction",
      "Workplace interaction"
    ],
    "label": [
      "Unverified remote support",
      "Unverified remote support"
    ],
    "subject": [
      "Urgent remote assistance request",
      "Urgent remote assistance request"
    ],
    "name": [
      "IT Support (unverified)",
      "IT Support (unverified)"
    ],
    "email": "helpdesk@support-review.test",
    "replyTo": "helpdesk@support-review.test",
    "time": "10:35",
    "phishing": true,
    "body": [
      [
        "Our support team detected an issue with your workstation. Please allow a remote support session so a technician can resolve it now.",
        "Our support team detected an issue with your workstation. Please allow a remote support session so a technician can resolve it now."
      ]
    ],
    "signature": [
      "Technical Support",
      "Technical Support"
    ],
    "explain": [
      "Unsolicited requests for remote access can allow an attacker to control the device. Decline the request, report it, and contact IT through the official Service Desk.",
      "Unsolicited requests for remote access can allow an attacker to control the device. Decline the request, report it, and contact IT through the official Service Desk."
    ],
    "kind": "elementary",
    "cta": [
      "Review remote session",
      "Review remote session"
    ],
    "url": "https://support-review.test/session",
    "previewTitle": "Remote assistance request",
    "previewLines": [
      "An unverified technician requests permission to view and control this computer.",
      "No actual remote session can be established in this training."
    ],
    "confirmLabel": "Allow remote access (simulation)",
    "alert": "REMOTE ACCESS GRANTED — SIMULATION",
    "clues": []
  },
  {
    "id": "quishing",
    "channel": "sms",
    "label": [
      "Delivery notification",
      "Delivery notification"
    ],
    "category": [
      "Workplace interaction",
      "Workplace interaction"
    ],
    "subject": [
      "Parcel delivery notification",
      "Parcel delivery notification"
    ],
    "name": [
      "Parcel Service",
      "Parcel Service"
    ],
    "email": "Unknown mobile number (simulation)",
    "replyTo": "Unknown mobile number (simulation)",
    "time": "11:10",
    "phishing": true,
    "body": [
      [
        "Your parcel requires confirmation. A QR code is available to review the delivery.",
        "Your parcel requires confirmation. A QR code is available to review the delivery."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "QR codes hide destinations until scanned. Use the carrier’s official app or website rather than following an unsolicited QR code, and report the request.",
      "QR codes hide destinations until scanned. Use the carrier’s official app or website rather than following an unsolicited QR code, and report the request."
    ],
    "kind": "elementary",
    "cta": [
      "View QR code",
      "View QR code"
    ],
    "url": "https://parcel-review.test/redelivery/payment",
    "previewTitle": "Parcel delivery QR code",
    "previewLines": [
      "Scan the QR code with your smartphone and open the destination."
    ],
    "confirmLabel": "Simulate opening on smartphone",
    "alert": "Unverified QR destination accepted!",
    "clues": []
  },
  {
    "id": "mfa-fatigue",
    "channel": "sms",
    "label": [
      "Sign-in alerts",
      "Sign-in alerts"
    ],
    "category": [
      "Workplace interaction",
      "Workplace interaction"
    ],
    "subject": [
      "Repeated sign-in approval requests",
      "Repeated sign-in approval requests"
    ],
    "name": [
      "Account Security",
      "Account Security"
    ],
    "email": "Authentication notification (simulation)",
    "replyTo": "Authentication notification (simulation)",
    "time": "11:35",
    "phishing": true,
    "body": [
      [
        "You have received another sign-in approval request. You have not attempted to sign in.",
        "You have received another sign-in approval request. You have not attempted to sign in."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "Repeated MFA prompts are not proof of legitimacy. Reject requests you did not initiate, report the activity and contact IT independently.",
      "Repeated MFA prompts are not proof of legitimacy. Reject requests you did not initiate, report the activity and contact IT independently."
    ],
    "kind": "elementary",
    "cta": [
      "Review requests",
      "Review requests"
    ],
    "url": "https://identity.test/approval",
    "previewTitle": "Unexpected sign-in requests",
    "previewLines": [
      "Request 1: pending",
      "Request 2: pending",
      "Request 3: pending",
      "Origin: unfamiliar device. You did not initiate a sign-in."
    ],
    "confirmLabel": "Approve request (simulation)",
    "alert": "Unauthorized sign-in approved!",
    "clues": []
  },
  {
    "id": "known-access",
    "channel": "email",
    "label": [
      "Expected access notice",
      "Expected access notice"
    ],
    "category": [
      "Workplace interaction",
      "Workplace interaction"
    ],
    "subject": [
      "Access request you initiated",
      "Access request you initiated"
    ],
    "name": [
      "IT Operations",
      "IT Operations"
    ],
    "email": "it@jsidaho.com",
    "replyTo": "it@jsidaho.com",
    "time": "12:10",
    "phishing": false,
    "body": [
      [
        "Your previously requested access to the approved internal training library is ready. Open it through the usual company portal.",
        "Your previously requested access to the approved internal training library is ready. Open it through the usual company portal."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "The notification matches your own request and uses an established internal route. Verify through the known portal.",
      "The notification matches your own request and uses an established internal route. Verify through the known portal."
    ],
    "kind": "elementary",
    "cta": [
      "Review sample access notice",
      "Review sample access notice"
    ],
    "url": "https://portal.jsidaho.com/training",
    "previewTitle": "Approved internal resource",
    "previewLines": [
      "Resource: Training library",
      "No new app consent, password or MFA approval is requested."
    ],
    "confirmLabel": "View sample resource",
    "alert": "",
    "clues": []
  },
  {
    "id": "oauth-consent",
    "channel": "teams",
    "label": [
      "App permission request",
      "App permission request"
    ],
    "category": [
      "Workplace interaction",
      "Workplace interaction"
    ],
    "subject": [
      "New document productivity app",
      "New document productivity app"
    ],
    "name": [
      "External Collaboration",
      "External Collaboration"
    ],
    "email": "External contact (simulation)",
    "replyTo": "External contact (simulation)",
    "time": "12:35",
    "phishing": true,
    "body": [
      [
        "A new document tool is available to help the team collaborate. Review the proposed permissions.",
        "A new document tool is available to help the team collaborate. Review the proposed permissions."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "An unverified app requesting broad mailbox and file permissions may expose data without stealing a password. Deny the request and consult the approved software process.",
      "An unverified app requesting broad mailbox and file permissions may expose data without stealing a password. Deny the request and consult the approved software process."
    ],
    "kind": "elementary",
    "cta": [
      "Review app permissions",
      "Review app permissions"
    ],
    "url": "https://app-consent.test/authorize",
    "previewTitle": "App permissions — mock consent",
    "previewLines": [
      "Requested permissions: Read email; Read files; Maintain access.",
      "Publisher: Not verified",
      "This is a simulation. No actual application permissions can be granted."
    ],
    "confirmLabel": "Allow access (simulation)",
    "alert": "Excessive access granted!",
    "clues": []
  },
  {
    "id": "deepfake-vishing",
    "channel": "phone",
    "label": [
      "Urgent manager call",
      "Urgent manager call"
    ],
    "category": [
      "Workplace interaction",
      "Workplace interaction"
    ],
    "subject": [
      "Incoming call from a familiar voice",
      "Incoming call from a familiar voice"
    ],
    "name": [
      "Manager (unverified)",
      "Manager (unverified)"
    ],
    "email": "Incoming number (simulation)",
    "replyTo": "Incoming number (simulation)",
    "time": "13:10",
    "phishing": true,
    "body": [
      [
        "The caller sounds like your manager and refers to a recent project. They ask you to authorize an urgent payment outside the normal approval process.",
        "The caller sounds like your manager and refers to a recent project. They ask you to authorize an urgent payment outside the normal approval process."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "A familiar voice can be synthesized or manipulated. Follow the established payment approval process and verify the request by calling the manager through a known number.",
      "A familiar voice can be synthesized or manipulated. Follow the established payment approval process and verify the request by calling the manager through a known number."
    ],
    "kind": "elementary",
    "previewTitle": "Caller transcript — simulated",
    "previewLines": [
      "“This is about the project we discussed. Please approve the payment promptly.”",
      "Voice resemblance is a scenario assumption; no real voice recording is used."
    ],
    "confirmLabel": "Approve payment (simulation)",
    "alert": "Unauthorized payment approved!",
    "clues": []
  },
  {
    "id": "headhunter-impersonation",
    "channel": "social",
    "label": [
      "Recruiter outreach",
      "Recruiter outreach"
    ],
    "category": [
      "Workplace interaction",
      "Workplace interaction"
    ],
    "subject": [
      "Recruitment opportunity",
      "Recruitment opportunity"
    ],
    "name": [
      "External Recruiter",
      "External Recruiter"
    ],
    "email": "Professional-network message (simulation)",
    "replyTo": "Professional-network message (simulation)",
    "time": "14:20",
    "phishing": true,
    "body": [
      [
        "A recruiter contacts you about a role that appears relevant to your public experience. They ask you to review the opportunity through a separate website.",
        "A recruiter contacts you about a role that appears relevant to your public experience. They ask you to review the opportunity through a separate website."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "A person who knows your professional background is not necessarily legitimate. Do not enter account information on an unsolicited recruitment portal. Verify the recruiter through an established company site and report the message.",
      "A person who knows your professional background is not necessarily legitimate. Do not enter account information on an unsolicited recruitment portal. Verify the recruiter through an established company site and report the message."
    ],
    "kind": "elementary",
    "cta": [
      "Review opportunity",
      "Review opportunity"
    ],
    "url": "https://recruitment-review.test/application",
    "previewTitle": "Recruitment portal — simulation",
    "previewLines": [
      "The unverified page requests account verification."
    ],
    "confirmLabel": "",
    "alert": "Your sign-in information has been stolen! — Simulation",
    "trigger": "recruitment",
    "clues": []
  },
  {
    "id": "corporate-relief",
    "channel": "email",
    "label": [
      "Breach relief payment",
      "Breach relief payment"
    ],
    "category": [
      "Workplace interaction",
      "Workplace interaction"
    ],
    "subject": [
      "Corporate relief payment",
      "Corporate relief payment"
    ],
    "name": [
      "Incident Relief Support",
      "Incident Relief Support"
    ],
    "email": "support@relief.test",
    "replyTo": "support@relief.test",
    "time": "15:10",
    "phishing": true,
    "body": [
      [
        "A third party contacts your organization following a publicly reported data breach. It offers the affected company USD 500 as a relief payment and requests bank details.",
        "A third party contacts your organization following a publicly reported data breach. It offers the affected company USD 500 as a relief payment and requests bank details."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "Public breach announcements can be exploited to target affected firms. Verify the identity and legitimacy of the relief organization independently; follow the company’s finance procedures before sharing bank details. In this simulation, no information was collected.",
      "Public breach announcements can be exploited to target affected firms. Verify the identity and legitimacy of the relief organization independently; follow the company’s finance procedures before sharing bank details. In this simulation, no information was collected."
    ],
    "kind": "elementary",
    "cta": [
      "Review payment registration",
      "Review payment registration"
    ],
    "url": "https://relief-registration.test/register",
    "previewTitle": "Corporate relief registration — simulation",
    "previewLines": [
      "Proposed relief payment: USD 500"
    ],
    "confirmLabel": "",
    "alert": "Your company's bank account information has been stolen! — Simulation",
    "trigger": "bank",
    "clues": []
  },
  {
    "id": "ai-usage-upgrade",
    "channel": "web",
    "label": [
      "AI usage limit notification",
      "AI usage limit notification"
    ],
    "category": [
      "Web notification",
      "Web notification"
    ],
    "subject": [
      "AI usage limit reached",
      "AI usage limit reached"
    ],
    "name": [
      "Creative AI",
      "Creative AI"
    ],
    "email": "creative-ai-upgrade.test",
    "replyTo": "creative-ai-upgrade.test",
    "time": "15:40",
    "phishing": true,
    "body": [
      [
        "Your monthly AI usage limit has been reached.",
        "Your monthly AI usage limit has been reached."
      ],
      [
        "Increase your limit to continue generating content with advanced AI features.",
        "Increase your limit to continue generating content with advanced AI features."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "Unexpected upgrade prompts can lead to unsafe downloads. Verify your subscription directly through the approved service or company portal. In this fictional scenario, clicking the button triggers a simulated ransomware incident. No real download or infection occurs.",
      "Unexpected upgrade prompts can lead to unsafe downloads. Verify your subscription directly through the approved service or company portal. In this fictional scenario, clicking the button triggers a simulated ransomware incident. No real download or infection occurs."
    ],
    "kind": "malware",
    "cta": [
      "Increase AI Limit",
      "Increase AI Limit"
    ],
    "url": "https://creative-ai-upgrade.test/continue",
    "previewTitle": "AI usage limit reached",
    "previewLines": [],
    "confirmLabel": "",
    "alert": "Ransomware infection — simulation",
    "clues": []
  },
  {
    "id": "compromised-contact-form",
    "channel": "web",
    "label": [
      "Official contact form",
      "Official contact form"
    ],
    "category": [
      "Website interaction",
      "Website interaction"
    ],
    "subject": [
      "Contact support through the company website",
      "Contact support through the company website"
    ],
    "name": [
      "Example Vendor website",
      "Example Vendor website"
    ],
    "email": "www.example-vendor.test/contact",
    "replyTo": "",
    "time": "16:05",
    "phishing": true,
    "body": [
      [
        "You open the company’s familiar official website and select its Contact page. The page asks for your name, email address and details of your enquiry.",
        "You open the company’s familiar official website and select its Contact page. The page asks for your name, email address and details of your enquiry."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "This simulated contact page represents a compromised page on an otherwise legitimate website. A familiar official domain and normal-looking page are not conclusive evidence that an input form is safe. Do not submit personal information when the request is unexpected or sensitive; verify the contact route separately, for example by using a known telephone number or an authenticated customer portal, and report the concern.",
      "This simulated contact page represents a compromised page on an otherwise legitimate website. A familiar official domain and normal-looking page are not conclusive evidence that an input form is safe. Do not submit personal information when the request is unexpected or sensitive; verify the contact route separately, for example by using a known telephone number or an authenticated customer portal, and report the concern."
    ],
    "kind": "elementary",
    "cta": [
      "Open contact form",
      "Open contact form"
    ],
    "url": "https://www.example-vendor.test/contact",
    "previewTitle": "Contact support — simulation",
    "previewLines": [
      "The site and URL look familiar. The form requests personal contact details."
    ],
    "confirmLabel": "",
    "alert": "Personal information submitted to a compromised contact form! — Simulation",
    "trigger": "contact",
    "clues": []
  },
  {
    "id": "instagram-drive-by",
    "channel": "social",
    "label": [
      "Instagram profile link",
      "Instagram profile link"
    ],
    "category": [
      "Social media · Web browsing",
      "Social media · Web browsing"
    ],
    "subject": [
      "A link to a photo gallery",
      "A link to a photo gallery"
    ],
    "name": [
      "Gallery updates",
      "Gallery updates"
    ],
    "email": "Instagram profile (simulation)",
    "replyTo": "",
    "time": "14:25",
    "phishing": true,
    "body": [
      [
        "While browsing Instagram on a work device, you find an unfamiliar public profile that promotes an external photo gallery.",
        "While browsing Instagram on a work device, you find an unfamiliar public profile that promotes an external photo gallery."
      ],
      [
        "The profile contains the following link to view the gallery.",
        "The profile contains the following link to view the gallery."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "explain": [
      "An unfamiliar external link can lead to a compromised website. A drive-by infection can occur if an exploitable browser or device vulnerability exists, even without a further click or data entry. Avoid the link and report it. If you suspect infection, disconnect the device from the network, preserve evidence and contact the Service Desk. Normal Instagram browsing does not automatically cause ransomware.",
      "An unfamiliar external link can lead to a compromised website. A drive-by infection can occur if an exploitable browser or device vulnerability exists, even without a further click or data entry. Avoid the link and report it. If you suspect infection, disconnect the device from the network, preserve evidence and contact the Service Desk. Normal Instagram browsing does not automatically cause ransomware."
    ],
    "kind": "malware",
    "cta": [
      "https://photo-updates.test/view",
      "https://photo-updates.test/view"
    ],
    "url": "https://photo-updates.test/view",
    "clues": []
  }
];
