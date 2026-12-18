/* Fictional training scenarios. No real requests or data collection. */
window.EXERCISE_CASES = [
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
