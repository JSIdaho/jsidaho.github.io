/* Fictional training scenarios; no real submissions. */
window.EXERCISE_CASES = [
  {
    "id": "police-caller-id-video-impersonation",
    "newSince": "2026-12-30T02:07:27Z",
    "addedBy": "manual",
    "sourceDiscovery": "Independent official police notifications published via Sumida City on December 22 and 28, 2026, with NPA confirmed fraud guidance.",
    "sourceFollowupUrls": [
      "https://sumida-city.site.ktaiwork.jp/?p=4521",
      "https://www.npa.go.jp/bureau/safetylife/sos47/new-topics/250425/01.html"
    ],
    "channel": "phone",
    "category": [
      "Phone call · Authority and caller ID",
      "Phone call · Authority and caller ID"
    ],
    "label": [
      "Police investigation call",
      "Police investigation call"
    ],
    "subject": [
      "Incoming phone call",
      "Incoming phone call"
    ],
    "name": [
      "Police station",
      "Police station"
    ],
    "email": "Caller ID matches the published station number",
    "replyTo": "Caller ID matches the published station number",
    "time": "10:25",
    "phishing": true,
    "body": [
      [
        "The caller claims to be investigating a case involving your bank account. The displayed number matches a police station's published telephone number.",
        "The caller claims to be investigating a case involving your bank account. The displayed number matches a police station's published telephone number."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "kind": "elementary",
    "previewTitle": "Investigation call",
    "previewLines": [
      "The caller asks for an interview on a video chat app and presents what looks like a police ID and warrant.",
      "They insist that money must be transferred to investigate the account."
    ],
    "confirmLabel": "Agree to the transfer",
    "alert": "Fraudulent transfer authorized!",
    "explain": [
      "End the call. Caller ID can be spoofed, and an apparent police ID or warrant shown on video is not proof of identity. Do not transfer money, provide credentials, or disclose personal information. Contact the police station yourself using a number independently obtained from its official website. If this involves a work device or company information, report it to the Service Desk.",
      "End the call. Caller ID can be spoofed, and an apparent police ID or warrant shown on video is not proof of identity. Do not transfer money, provide credentials, or disclose personal information. Contact the police station yourself using a number independently obtained from its official website. If this involves a work device or company information, report it to the Service Desk."
    ],
    "clues": [],
    "awarenessArticleId": "se-police-caller-id-video-impersonation"
  },
  {
    "id": "cyber-records-trusted-business-chat",
    "newSince": "2026-12-29T20:02:00Z",
    "sourceDiscovery": "Independent primary sources: Cyber Records, December 2 and 11, 2026; municipal follow-up, December 28, 2026. Not attributed to a monitored YouTube video.",
    "sourceFollowupUrls": [
      "https://www.cyber-records.co.jp/news/announcement20261211/",
      "https://www.city.fukagawa.lg.jp/cms/section/shokoro/ju279l0000000fpu.html"
    ],
    "category": [
      "Workplace chat · Account takeover",
      "Workplace chat · Account takeover"
    ],
    "channel": "teams",
    "label": [
      "Trusted partner chat",
      "Trusted partner chat"
    ],
    "subject": [
      "Existing supplier conversation",
      "Existing supplier conversation"
    ],
    "name": [
      "M. Sato · Hinoki Materials",
      "M. Sato · Hinoki Materials"
    ],
    "email": "Existing external contact",
    "replyTo": "Existing external contact",
    "time": "10:14",
    "phishing": true,
    "body": [
      [
        "Yesterday · Thanks for confirming the delivery schedule.",
        "Yesterday · Thanks for confirming the delivery schedule."
      ],
      [
        "Today · The revised schedule is ready. The document opens in a separate sign-in window.",
        "Today · The revised schedule is ready. The document opens in a separate sign-in window."
      ]
    ],
    "signature": [
      "",
      ""
    ],
    "cta": [
      "View revised schedule",
      "View revised schedule"
    ],
    "url": "https://review.komorebi-work.jp/schedule",
    "kind": "elementary",
    "previewTitle": "Work collaboration | Sign in",
    "previewLines": [
      "Revised delivery schedule",
      "Sign-in required · Work account",
      "Your work chat session is already active."
    ],
    "confirmLabel": "Continue sign-in",
    "alert": "Possible business chat account takeover!",
    "explain": [
      "Report the unexpected sign-in request to the Service Desk. An established contact and an authentic conversation do not prove the sender is still in control of the account. Do not re-enter work credentials through the separate link. Open the approved collaboration app directly and verify the request using a separately known contact method, not a reply in the same chat. If credentials were entered, immediately report the possible takeover so the Service Desk can reset credentials, revoke active sessions and coordinate warnings to other contacts. A compromised account can expose chat history and send new phishing messages to trusted partners. No credentials are collected in this simulation.",
      "Report the unexpected sign-in request to the Service Desk. An established contact and an authentic conversation do not prove the sender is still in control of the account. Do not re-enter work credentials through the separate link. Open the approved collaboration app directly and verify the request using a separately known contact method, not a reply in the same chat. If credentials were entered, immediately report the possible takeover so the Service Desk can reset credentials, revoke active sessions and coordinate warnings to other contacts. A compromised account can expose chat history and send new phishing messages to trusted partners. No credentials are collected in this simulation."
    ],
    "clues": [],
    "awarenessArticleId": "se-cyber-records-trusted-business-chat"
  },
  {
    "id": "uec-android-insurance-app-refund",
    "newSince": "2026-12-29T08:00:21Z",
    "sourceDiscovery": "Independent primary observation; not attributed to the monitored YouTube video.",
    "category": [
      "Email · Android app impersonation",
      "Email · Android app impersonation"
    ],
    "channel": "email",
    "label": [
      "Unverified Android app",
      "Unverified Android app"
    ],
    "subject": [
      "Health insurance benefit — application notice",
      "Health insurance benefit — application notice"
    ],
    "name": [
      "Aoi Health Insurance · Member Services",
      "Aoi Health Insurance · Member Services"
    ],
    "email": "benefits@aoi-hoken.jp",
    "replyTo": "benefits@aoi-hoken.jp",
    "time": "09:10",
    "phishing": true,
    "body": [
      [
        "Your benefit statement is ready.",
        "Your benefit statement is ready."
      ],
      [
        "View the statement using the Android member app.",
        "View the statement using the Android member app."
      ]
    ],
    "signature": [
      "Member Services | Aoi Health Insurance",
      "Member Services | Aoi Health Insurance"
    ],
    "cta": [
      "View benefit statement",
      "View benefit statement"
    ],
    "url": "https://member.aoi-hoken.jp/benefits",
    "kind": "elementary",
    "previewTitle": "Aoi Health Insurance | Member app",
    "previewLines": [
      "Device: Company-managed Android phone",
      "Aoi Benefits · Android application",
      "Package: AoiBenefits.apk",
      "App source: Direct browser download (outside the managed app catalog)"
    ],
    "confirmLabel": "Install app",
    "alert": "Possible Android device compromise!",
    "explain": [
      "Report the unsolicited notice to the Service Desk. An Android APK distributed from a website is not an approved app-store installation. Do not install it or override the device's security warnings. Check benefit information through a separately verified insurer contact and use only the company-approved app catalog. If you already installed an unknown app, stop using the device for sensitive activity, isolate it from networks if safe, preserve evidence, and contact the Service Desk. No app was downloaded or installed in this simulation.",
      "Report the unsolicited notice to the Service Desk. An Android APK distributed from a website is not an approved app-store installation. Do not install it or override the device's security warnings. Check benefit information through a separately verified insurer contact and use only the company-approved app catalog. If you already installed an unknown app, stop using the device for sensitive activity, isolate it from networks if safe, preserve evidence, and contact the Service Desk. No app was downloaded or installed in this simulation."
    ],
    "clues": [],
    "awarenessArticleId": "se-uec-android-insurance-app-refund"
  },
  {
    "id": "fake-executive-line-invitation",
    "newSince": "2026-12-28T05:42:39.220Z",
    "channel": "email",
    "category": [
      "Email · Executive impersonation",
      "Email · Executive impersonation"
    ],
    "label": [
      "LINE group invitation",
      "LINE group invitation"
    ],
    "subject": [
      "New group for business communications",
      "New group for business communications"
    ],
    "name": [
      "K. Morita | Executive Office",
      "K. Morita | Executive Office"
    ],
    "email": "k.morita@aoi-systems-office.jp",
    "replyTo": "k.morita@aoi-systems-office.jp",
    "time": "09:40",
    "phishing": true,
    "body": [
      [
        "I'd like to use LINE for our future work communications, so please create a new LINE group.",
        "I'd like to use LINE for our future work communications, so please create a new LINE group."
      ],
      [
        "For now, please make sure you are the only member of the group.",
        "For now, please make sure you are the only member of the group."
      ],
      [
        "Once the group is created, reply to this email with the invitation QR code or invitation link.",
        "Once the group is created, reply to this email with the invitation QR code or invitation link."
      ],
      [
        "I will invite the other members individually later.",
        "I will invite the other members individually later."
      ]
    ],
    "signature": [
      "K. Morita | Executive Office, Aoi Systems",
      "K. Morita | Executive Office, Aoi Systems"
    ],
    "kind": "reply",
    "alert": "Unauthorized participant invited!",
    "explain": [
      "Report the request to the Service Desk. Do not create an unapproved group or send its invitation QR code or link. Verify the request through a known company contact. Use approved communication channels and follow payment authorization procedures.",
      "Report the request to the Service Desk. Do not create an unapproved group or send its invitation QR code or link. Verify the request through a known company contact. Use approved communication channels and follow payment authorization procedures."
    ],
    "clues": [],
    "replyMode": "group-invitation",
    "awarenessArticleId": "fake-executive-line-invitation"
  },
  {
    "id": "kimsuky-interview-brief-shortcut",
    "newSince": "2026-12-27T22:04:29Z",
    "sourceVideoUrl": "https://www.youtube.com/watch?v=lvvogsSHtvk",
    "sourceVideoPublished": "2026-12-28",
    "category": [
      "Email · Targeted phishing",
      "Email · Targeted phishing"
    ],
    "label": [
      "Unexpected interview request",
      "Unexpected interview request"
    ],
    "subject": [
      "Interview request — briefing materials",
      "Interview request — briefing materials"
    ],
    "name": [
      "Mizunoki Policy Review — Editorial Desk",
      "Mizunoki Policy Review — Editorial Desk"
    ],
    "email": "editorial@mizunoki-policyreview.jp",
    "replyTo": "editorial@mizunoki-policyreview.jp",
    "time": "10:15",
    "phishing": true,
    "body": [
      [
        "We would like to interview you for our upcoming feature.",
        "We would like to interview you for our upcoming feature."
      ],
      [
        "The briefing materials and proposed questions are available in the shared folder.",
        "The briefing materials and proposed questions are available in the shared folder."
      ]
    ],
    "cta": [
      "View briefing materials",
      "View briefing materials"
    ],
    "url": "https://share.mizunoki-policyreview.jp/brief",
    "kind": "elementary",
    "signature": [
      "Editorial Desk | Mizunoki Policy Review",
      "Editorial Desk | Mizunoki Policy Review"
    ],
    "previewTitle": "Shared briefing materials",
    "previewLines": [
      "Interview_Brief.zip",
      "File in compressed folder: Interview_Brief.pdf.lnk — Windows shortcut"
    ],
    "confirmLabel": "Open briefing file",
    "alert": "Possible unauthorized remote access!",
    "explain": [
      "Report the unsolicited request to the Service Desk and verify the sender through a separately known contact. A file ending in .lnk is a Windows shortcut, not a PDF document, even if it looks like one. Do not download or run it. If you already opened the file, disconnect the device from networks if safe to do so, preserve evidence and immediately contact the Service Desk. No file was downloaded or executed in this exercise.",
      "Report the unsolicited request to the Service Desk and verify the sender through a separately known contact. A file ending in .lnk is a Windows shortcut, not a PDF document, even if it looks like one. Do not download or run it. If you already opened the file, disconnect the device from networks if safe to do so, preserve evidence and immediately contact the Service Desk. No file was downloaded or executed in this exercise."
    ],
    "clues": [],
    "awarenessArticleId": "se-kimsuky-interview-brief-shortcut"
  },
  {
    "id": "medical-notice-executable",
    "newSince": "2026-12-27T08:19:19Z",
    "category": [
      "Attachment · Executable file",
      "Attachment · Executable file"
    ],
    "label": [
      "Medical expense notice",
      "Medical expense notice"
    ],
    "subject": [
      "Medical expense notification",
      "Medical expense notification"
    ],
    "name": [
      "Health Insurance Benefits Office",
      "Health Insurance Benefits Office"
    ],
    "email": "benefits@health-notice.example",
    "replyTo": "benefits@health-notice.example",
    "time": "10:05",
    "phishing": true,
    "body": [
      [
        "Your medical expense statement is now available. Please review the attached PDF file.",
        "Your medical expense statement is now available. Please review the attached PDF file."
      ]
    ],
    "attachment": "Medical_Expense_Notice.exe",
    "attachmentIcon": "pdf",
    "kind": "executable",
    "signature": [
      "Health Insurance Benefits Office",
      "Health Insurance Benefits Office"
    ],
    "explain": [
      "An .exe file is a Windows executable, not a normal document. Even a familiar-looking sender or document icon does not establish safety. Do not run unexpected executable attachments. Report the message to the Service Desk and verify through an independently known contact.",
      "An .exe file is a Windows executable, not a normal document. Even a familiar-looking sender or document icon does not establish safety. Do not run unexpected executable attachments. Report the message to the Service Desk and verify through an independently known contact."
    ],
    "clues": [],
    "awarenessArticleId": "se-medical-notice-executable"
  },
  {
    "id": "moldyroost-mobile-ad-impersonation",
    "newSince": "2026-12-26T21:59:55Z",
    "sourceVideoUrl": "https://www.youtube.com/watch?v=QHH7KqjjXXg",
    "sourceVideoPublished": "2026-12-26",
    "channel": "social",
    "category": [
      "Social media · Mobile malvertising",
      "Social media · Mobile malvertising"
    ],
    "label": [
      "Sponsored travel offer on a work iPhone",
      "Sponsored travel offer on a work iPhone"
    ],
    "subject": [
      "Sponsored travel offer",
      "Sponsored travel offer"
    ],
    "name": [
      "RakuReku Travel",
      "RakuReku Travel"
    ],
    "email": "offers.rakurekutravel.com",
    "replyTo": "",
    "time": "09:15",
    "phishing": true,
    "body": [],
    "cta": [
      "View travel offer",
      "View travel offer"
    ],
    "url": "https://offers.rakurekutravel.com/offer",
    "kind": "elementary",
    "signature": [
      "",
      ""
    ],
    "previewTitle": "Sponsored offer — destination preview",
    "previewLines": [
      "Opening an unverified advertisement on a vulnerable phone could be unsafe even without entering any information."
    ],
    "confirmLabel": "Open advertised page",
    "alert": "Possible mobile device compromise!",
    "explain": [
      "The contracted agency is RakuRaku Travel, but the sponsored advertisement uses the lookalike name RakuReku Travel. Report the suspicious advertisement instead of opening its unfamiliar destination. Use your approved corporate travel portal or independently navigate to the official booking service. Keep the phone and browser updated through approved device management; do not follow update prompts from advertisements. If you already opened the page and suspect compromise, stop using the device for work or banking, disconnect it from networks if safe to do so, preserve evidence and contact the Service Desk.",
      "The contracted agency is RakuRaku Travel, but the sponsored advertisement uses the lookalike name RakuReku Travel. Report the suspicious advertisement instead of opening its unfamiliar destination. Use your approved corporate travel portal or independently navigate to the official booking service. Keep the phone and browser updated through approved device management; do not follow update prompts from advertisements. If you already opened the page and suspect compromise, stop using the device for work or banking, disconnect it from networks if safe to do so, preserve evidence and contact the Service Desk."
    ],
    "clues": [],
    "additionalSourceUrl": "https://www.zenginkyo.or.jp/topic/detail/nid/22236/",
    "travelVisual": {
      "agency": "RakuRaku Travel",
      "advertiser": "RakuReku Travel",
      "destination": "Tottori City",
      "company": "JSIdaho"
    },
    "pinnedFirstUntil": "2027-01-03T08:27:15Z",
    "awarenessArticleId": "se-moldyroost-mobile-ad-impersonation"
  },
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
      "Aoi Systems — Talent Acquisition",
      "Aoi Systems — Talent Acquisition"
    ],
    "email": "recruiter@careers.aoisystems.com",
    "replyTo": "recruiter@careers.aoisystems.com",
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
    "url": "https://careers.aoisystems.com/assessment",
    "kind": "elementary",
    "signature": [
      "Aoi Systems | Talent Acquisition",
      "Aoi Systems | Talent Acquisition"
    ],
    "previewTitle": "Technical assessment package",
    "previewLines": [
      "The recruiter asks you to save the complete interview assignment on your company PC and follow its setup instructions."
    ],
    "confirmLabel": "Download to company PC",
    "alert": "Unsafe assessment package downloaded!",
    "explain": [
      "Do not download or run unverified interview assignments on a company PC. Report the suspicious request to the Service Desk and independently verify the recruiter through the employer’s official recruitment channel. Even a legitimate-looking repository can contain malicious code. Personal devices connected to corporate resources can also expose the employer.",
      "Do not download or run unverified interview assignments on a company PC. Report the suspicious request to the Service Desk and independently verify the recruiter through the employer’s official recruitment channel. Even a legitimate-looking repository can contain malicious code. Personal devices connected to corporate resources can also expose the employer."
    ],
    "clues": [],
    "awarenessArticleId": "se-fake-job-interview-coding-test"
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
    "url": "https://learning.sakuraba-learning.com/employee/login",
    "kind": "login",
    "signature": [
      "Human Resources",
      "Human Resources"
    ],
    "explain": [
      "Check the sender’s domain and confirm the course in the official LMS.",
      "Check the sender’s domain and confirm the course in the official LMS."
    ],
    "clues": [],
    "awarenessArticleId": "se-account"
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
      "Sakuraba Business Review",
      "Sakuraba Business Review"
    ],
    "email": "news.sakurababusinessreview.com",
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
    "url": "https://insights.sakurababusinessreview.com/report",
    "explain": [
      "An unexpected advertisement may redirect you to a malicious page. Close it without clicking the promotion, and report suspicious activity to the service desk. If an incident occurs, follow your organization's incident reporting process. A click does not always cause infection; this scenario simulates a compromised device.",
      "An unexpected advertisement may redirect you to a malicious page. Close it without clicking the promotion, and report suspicious activity to the service desk. If an incident occurs, follow your organization's incident reporting process. A click does not always cause infection; this scenario simulates a compromised device."
    ],
    "clues": [],
    "awarenessArticleId": "se-web-popup"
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
    "email": "+1 202-555-0147",
    "replyTo": "+1 202-555-0147",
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
    "previewTitle": "Automated account verification",
    "previewLines": [
      "The caller asks you to press 1 and provide a verification code to prevent telephone service from being stopped."
    ],
    "confirmLabel": "Press 1",
    "alert": "Verification information exposed!",
    "clues": [],
    "awarenessArticleId": "se-international-scam-number"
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
    "email": "Incoming number",
    "replyTo": "Incoming number",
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
    "kind": "conversation",
    "awarenessArticleId": "se-code"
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
    "email": "Incoming number",
    "replyTo": "Incoming number",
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
      "View destination",
      "View destination"
    ],
    "url": "https://delivery.aobane-logistics.jp/payment",
    "awarenessArticleId": "se-delivery"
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
    "email": "Unknown SMS sender",
    "replyTo": "Unknown SMS sender",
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
      "Review payment link",
      "Review payment link"
    ],
    "url": "https://account.hinode-mobile.jp/overdue",
    "awarenessArticleId": "se-mobile-roaming-overdue"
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
      "A ZIP file is a compressed archive, not itself an executable. It may contain harmful files. The sender uses jsidaho-support.com rather than jsidaho.com. Do not open unexpected attachments; report the message to the Service Desk and verify through official channels.",
      "A ZIP file is a compressed archive, not itself an executable. It may contain harmful files. The sender uses jsidaho-support.com rather than jsidaho.com. Do not open unexpected attachments; report the message to the Service Desk and verify through official channels."
    ],
    "clues": [],
    "revisedSince": "2026-12-27T08:19:19Z",
    "awarenessArticleId": "se-ceo"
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
    "email": "@industry-event-team",
    "replyTo": "@industry-event-team",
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
    "url": "https://events.kotorimedia.jp/participate",
    "awarenessArticleId": "se-instagram"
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
    "email": "Incoming number",
    "replyTo": "Incoming number",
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
    "clues": [],
    "awarenessArticleId": "se-bank-call"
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
    "kind": "conversation",
    "awarenessArticleId": "se-visitor"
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
        "Regarding our private discussion about Project Kaede and the postponed Friday meeting, please send me the draft employee report today.",
        "Regarding our private discussion about Project Kaede and the postponed Friday meeting, please send me the draft employee report today."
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
    "url": "https://docs.sorano-docs.com/view",
    "previewTitle": "Confidential document request",
    "previewLines": [
      "Requested file: Employee Report — fictional sample",
      "Recipient: m.tanaka@js1daho.com"
    ],
    "confirmLabel": "Send sample report",
    "alert": "Confidential information exposed!",
    "clues": [],
    "awarenessArticleId": "se-exec-impersonation"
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
    "email": "notice@files.asagumo-cloud.com",
    "replyTo": "notice@files.asagumo-cloud.com",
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
    "url": "https://files.asagumo-cloud.com/sign-in",
    "previewTitle": "Verification required",
    "previewLines": [
      "Human verification",
      "The page claims that a local repair is necessary before you can continue."
    ],
    "confirmLabel": "Run requested repair",
    "alert": "Unsafe command execution!",
    "clues": [],
    "awarenessArticleId": "se-clickfix"
  },
  {
    "id": "remote-support",
    "mailUrgency": "Urgent! · Reply required · Due: ASAP",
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
      "Jessy Sonoda",
      "Jessy Sonoda"
    ],
    "email": "helpdesk@assist.shirasagi-tech.com",
    "replyTo": "helpdesk@assist.shirasagi-tech.com",
    "time": "10:35",
    "phishing": true,
    "body": [
      [
        "Our support team detected an issue with your workstation. Please allow a remote support session so a technician can resolve it now.",
        "Our support team detected an issue with your workstation. Please allow a remote support session so a technician can resolve it now."
      ]
    ],
    "signature": [
      "Jessy Sonoda | Service Desk, JSIdaho",
      "Jessy Sonoda | Service Desk, JSIdaho"
    ],
    "explain": [
      "A familiar employee's photograph and name can be copied and do not authenticate an email. An unexpected remote-access request can expose your workstation to unauthorized control. Decline it, report it, and verify independently through the official Service Desk.",
      "A familiar employee's photograph and name can be copied and do not authenticate an email. An unexpected remote-access request can expose your workstation to unauthorized control. Decline it, report it, and verify independently through the official Service Desk."
    ],
    "kind": "elementary",
    "cta": [
      "Review remote session",
      "Review remote session"
    ],
    "url": "https://assist.shirasagi-tech.com/session",
    "previewTitle": "Remote assistance request",
    "previewLines": [
      "An unverified technician requests permission to view and control this computer."
    ],
    "confirmLabel": "Allow remote access",
    "alert": "REMOTE ACCESS GRANTED",
    "clues": [],
    "signaturePhoto": "employee-signature",
    "awarenessArticleId": "se-remote-support"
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
    "email": "Unknown mobile number",
    "replyTo": "Unknown mobile number",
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
    "url": "https://delivery.aobane-logistics.jp/redelivery/payment",
    "previewTitle": "Parcel delivery QR code",
    "previewLines": [
      "Scan the QR code with your smartphone and open the destination."
    ],
    "confirmLabel": "Simulate opening on smartphone",
    "alert": "Unverified QR destination accepted!",
    "clues": [],
    "awarenessArticleId": "se-quishing"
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
    "email": "Authentication notification",
    "replyTo": "Authentication notification",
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
    "url": "https://signin.aobane-cloud.com/approval",
    "previewTitle": "Unexpected sign-in requests",
    "previewLines": [
      "Request 1: pending",
      "Request 2: pending",
      "Request 3: pending",
      "Origin: unfamiliar device. You did not initiate a sign-in."
    ],
    "confirmLabel": "Approve request",
    "alert": "Unauthorized sign-in approved!",
    "clues": [],
    "awarenessArticleId": "se-mfa-fatigue"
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
    "email": "External contact",
    "replyTo": "External contact",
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
    "url": "https://connect.tsubaki-connect.com/authorize",
    "previewTitle": "App permissions — mock consent",
    "previewLines": [
      "Requested permissions: Read email; Read files; Maintain access.",
      "Publisher: Not verified"
    ],
    "confirmLabel": "Allow access",
    "alert": "Excessive access granted!",
    "clues": [],
    "awarenessArticleId": "se-oauth-consent"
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
    "email": "Incoming number",
    "replyTo": "Incoming number",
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
    "previewTitle": "Caller transcript",
    "previewLines": [
      "“This is about the project we discussed. Please approve the payment promptly.”"
    ],
    "confirmLabel": "Approve payment",
    "alert": "Unauthorized payment approved!",
    "clues": [],
    "awarenessArticleId": "se-deepfake-vishing"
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
    "email": "Professional-network message",
    "replyTo": "Professional-network message",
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
    "url": "https://careers.minato-career.com/application",
    "previewTitle": "Recruitment portal",
    "previewLines": [
      "The unverified page requests account verification."
    ],
    "confirmLabel": "",
    "alert": "Your sign-in information has been stolen!",
    "trigger": "recruitment",
    "clues": [],
    "awarenessArticleId": "se-headhunter-impersonation"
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
    "email": "support@musubi-support.org",
    "replyTo": "support@musubi-support.org",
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
      "Public breach announcements can be exploited to target affected firms. Verify the identity and legitimacy of the relief organization independently; follow the company’s finance procedures before sharing bank details.",
      "Public breach announcements can be exploited to target affected firms. Verify the identity and legitimacy of the relief organization independently; follow the company’s finance procedures before sharing bank details."
    ],
    "kind": "elementary",
    "cta": [
      "Review payment registration",
      "Review payment registration"
    ],
    "url": "https://claims.musubi-support.org/register",
    "previewTitle": "Corporate relief registration",
    "previewLines": [
      "Proposed relief payment: USD 500"
    ],
    "confirmLabel": "",
    "alert": "Your company's bank account information has been stolen!",
    "trigger": "bank",
    "clues": [],
    "awarenessArticleId": "se-corporate-relief"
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
      "Mirai AI",
      "Mirai AI"
    ],
    "email": "account.mirai-ai.com",
    "replyTo": "account.mirai-ai.com",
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
      "Unexpected upgrade prompts can lead to unsafe downloads. Verify your subscription directly through the approved service or company portal. In this fictional scenario, clicking the button triggers a simulated ransomware incident.",
      "Unexpected upgrade prompts can lead to unsafe downloads. Verify your subscription directly through the approved service or company portal. In this fictional scenario, clicking the button triggers a simulated ransomware incident."
    ],
    "kind": "malware",
    "cta": [
      "Increase AI Limit",
      "Increase AI Limit"
    ],
    "url": "https://account.mirai-ai.com/continue",
    "previewTitle": "AI usage limit reached",
    "previewLines": [],
    "confirmLabel": "",
    "alert": "Ransomware infection",
    "clues": [],
    "awarenessArticleId": "se-ai-usage-upgrade"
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
      "Kogane Supply",
      "Kogane Supply"
    ],
    "email": "www.koganesupply.com/contact",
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
      "This simulated contact page represents a compromised page on an otherwise legitimate website. A familiar official domain and normal-looking page are not conclusive evidence that an input form is safe. Do not submit personal information when the request is unexpected or sensitive; verify the contact route separately, such as by using a known telephone number or an authenticated customer portal, and report the concern.",
      "This simulated contact page represents a compromised page on an otherwise legitimate website. A familiar official domain and normal-looking page are not conclusive evidence that an input form is safe. Do not submit personal information when the request is unexpected or sensitive; verify the contact route separately, such as by using a known telephone number or an authenticated customer portal, and report the concern."
    ],
    "kind": "elementary",
    "cta": [
      "Open contact form",
      "Open contact form"
    ],
    "url": "https://www.koganesupply.com/contact",
    "previewTitle": "Contact support",
    "previewLines": [
      "The site and URL look familiar. The form requests personal contact details."
    ],
    "confirmLabel": "",
    "alert": "Personal information submitted to a compromised contact form!",
    "trigger": "contact",
    "clues": [],
    "awarenessArticleId": "se-compromised-contact-form"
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
    "email": "Instagram profile",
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
      "https://gallery.tsukikage-media.com/view",
      "https://gallery.tsukikage-media.com/view"
    ],
    "url": "https://gallery.tsukikage-media.com/view",
    "clues": [],
    "awarenessArticleId": "se-instagram-drive-by"
  }
];
