/* Fictional training scenarios; no real submissions. */
window.EXERCISE_CASES = [
  {
    "id": "pension-malicious-attachment-2015",
    "newSince": "2027-01-02T00:44:16.350Z",
    "category": [
      "Email · Malicious attachment",
      "Email · Malicious attachment"
    ],
    "label": [
      "Unexpected work attachment",
      "Unexpected work attachment"
    ],
    "subject": [
      "Updated business records — please review",
      "Updated business records — please review"
    ],
    "name": [
      "Aoi Office Services",
      "Aoi Office Services"
    ],
    "email": "office@aoi-support.example",
    "replyTo": "office@aoi-support.example",
    "time": "10:05",
    "phishing": true,
    "body": [
      [
        "Please review the attached records before processing the request.",
        "Please review the attached records before processing the request."
      ]
    ],
    "attachment": "Updated_Records.exe",
    "attachmentIcon": "pdf",
    "kind": "executable",
    "signature": [
      "Aoi Office Services",
      "Aoi Office Services"
    ],
    "explain": [
      "This is a fictional example of an unexpected work email attachment. Do not run an executable disguised as an office document; verify requests using known contact details and report suspicious mail to the Service Desk. If already opened, follow the organization's incident-response procedure.",
      "This is a fictional example of an unexpected work email attachment. Do not run an executable disguised as an office document; verify requests using known contact details and report suspicious mail to the Service Desk. If already opened, follow the organization's incident-response procedure."
    ],
    "clues": [],
    "awarenessArticleId": "japan-pension-service-breach-2015",
    "relatedIncident": {
      "title": "Japan Pension Service — malicious email attachment",
      "date": "June 1, 2015 (published)",
      "kind": "Documented actual incident",
      "summary": "The Japan Pension Service reported that opening a malicious email attachment enabled unauthorized access and personal information leakage.",
      "relevance": "The fictional business email illustrates the risk of opening an unexpected attachment; its file name and extension are illustrative, not a reproduction of the actual email.",
      "sourceLabel": "Japan Pension Service / MHLW — Initial announcement (Japanese)",
      "sourceUrl": "https://www.mhlw.go.jp/kinkyu/dl/houdouhappyou_jps_150601-01.pdf#page=1",
      "location": "Japan"
    }
  },
  {
    "id": "weins-hotel-booking-impersonation",
    "newSince": "2027-01-02T00:28:05.159Z",
    "addedBy": "manual",
    "sourceDiscovery": "WeIns official Jan. 1, 2027 follow-up confirms monetary losses from fraudulent messages impersonating hotels or booking services; link to data breach under investigation.",
    "sourceFollowupUrls": [
      "https://co-reception.com/%E3%80%90%E7%B6%9A%E5%A0%B1%E3%80%91%E4%B8%8D%E6%AD%A3%E3%82%A2%E3%82%AF%E3%82%BB%E3%82%B9%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E4%BA%8C%E6%AC%A1%E8%A2%AB%E5%AE%B3%E3%81%AE%E7%A2%BA%E8%AA%8D%E3%81%8A/"
    ],
    "channel": "email",
    "category": [
      "Email · Hotel booking impersonation",
      "Email · Hotel booking impersonation"
    ],
    "label": [
      "Hotel booking verification",
      "Hotel booking verification"
    ],
    "subject": [
      "Action required: verify your hotel reservation",
      "Action required: verify your hotel reservation"
    ],
    "name": [
      "Aoi Stay Reservation Desk",
      "Aoi Stay Reservation Desk"
    ],
    "email": "reservations@aoi-stay.invalid",
    "replyTo": "reservations@aoi-stay.invalid",
    "time": "09:15",
    "phishing": true,
    "body": [
      [
        "Thank you for your reservation in Kanazawa City. We need you to confirm your payment details to keep your booking.",
        "Thank you for your reservation in Kanazawa City. We need you to confirm your payment details to keep your booking."
      ],
      [
        "Please use the verification link. Do not reply with your card details.",
        "Please use the verification link. Do not reply with your card details."
      ]
    ],
    "signature": [
      "Aoi Stay Reservation Desk",
      "Aoi Stay Reservation Desk"
    ],
    "kind": "elementary",
    "previewTitle": "Reservation verification",
    "previewLines": [
      "The sender claims to represent your accommodation and asks you to verify payment details through a message link.",
      "The simulated page asks for card information. No real information is collected."
    ],
    "confirmLabel": "Verify my card",
    "alert": "Payment details requested by an unverified sender!",
    "explain": [
      "Do not use links or make payments in unexpected reservation messages. Open the original booking app or contact the hotel through a number you independently verify. If you already entered payment information, contact your card issuer and police promptly. Report the suspicious message.",
      "Do not use links or make payments in unexpected reservation messages. Open the original booking app or contact the hotel through a number you independently verify. If you already entered payment information, contact your card issuer and police promptly. Report the suspicious message."
    ],
    "clues": [],
    "awarenessArticleId": "weins-beds24-guest-data-breach",
    "relatedIncident": {
      "title": "WeIns / Beds24 — Secondary fraud involving hotel and booking-site impersonation",
      "date": "Jan. 1, 2027 (follow-up publication)",
      "kind": "Confirmed impersonation fraud with financial losses; connection to breach under investigation",
      "location": "Japan",
      "summary": "WeIns confirmed that guests suffered financial loss after receiving suspicious messages that impersonated hotels or booking services. The relationship to the earlier unauthorized access remains under investigation.",
      "relevance": "This simulated message teaches users to verify booking-related payment requests through independently accessed official channels.",
      "sourceLabel": "WeIns — Official follow-up, Jan. 1, 2027",
      "sourceUrl": "https://co-reception.com/%E3%80%90%E7%B6%9A%E5%A0%B1%E3%80%91%E4%B8%8D%E6%AD%A3%E3%82%A2%E3%82%AF%E3%82%BB%E3%82%B9%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E4%BA%8C%E6%AC%A1%E8%A2%AB%E5%AE%B3%E3%81%AE%E7%A2%BA%E8%AA%8D%E3%81%8A/"
    }
  },
  {
    "id": "digital-agency-mynaportal-phishing",
    "newSince": "2026-12-31T07:58:18Z",
    "addedBy": "automatic",
    "sourceDiscovery": "Digital Agency official warning updated December 28, 2026; the agency reported observed emails impersonating the Digital Agency and Myna Portal and directing recipients to lookalike sites.",
    "sourceFollowupUrls": [
      "https://services.digital.go.jp/mynaportal/news/88492d419c2a902c4f27f"
    ],
    "channel": "email",
    "category": [
      "Email · Government-service impersonation",
      "Email · Government-service impersonation"
    ],
    "label": [
      "Digital certificate expiry notice",
      "Digital certificate expiry notice"
    ],
    "subject": [
      "Your digital certificate is nearing expiration",
      "Your digital certificate is nearing expiration"
    ],
    "name": [
      "Mina Portal Support",
      "Mina Portal Support"
    ],
    "email": "notice@myna-support.jp",
    "replyTo": "notice@myna-support.jp",
    "time": "08:45",
    "phishing": true,
    "body": [
      [
        "Your digital certificate is nearing expiration. Confirm your identity to keep online government services available.",
        "Your digital certificate is nearing expiration. Confirm your identity to keep online government services available."
      ]
    ],
    "signature": [
      "Mina Portal Support",
      "Mina Portal Support"
    ],
    "kind": "elementary",
    "previewTitle": "Government-service certificate notice",
    "previewLines": [
      "The message uses a public-service name and an urgent certificate-expiration deadline.",
      "Its button opens a sign-in page asking for identity details and a PIN."
    ],
    "confirmLabel": "Enter identity details",
    "alert": "Identity details submitted!",
    "explain": [
      "Do not click the message link or enter a My Number, PIN, password or bank detail. Open the official Myna Portal through your approved bookmark or official app and verify the notice there. Report the message to the Service Desk or your organization’s security contact. If any information was entered, report it immediately so sessions and credentials can be reviewed.",
      "Do not click the message link or enter a My Number, PIN, password or bank detail. Open the official Myna Portal through your approved bookmark or official app and verify the notice there. Report the message to the Service Desk or your organization’s security contact. If any information was entered, report it immediately so sessions and credentials can be reviewed."
    ],
    "clues": [],
    "awarenessArticleId": "mynaportal-phishing-campaign-dec2026",
    "relatedIncident": {
      "title": "Digital Agency / Myna Portal phishing emails and lookalike sites",
      "date": "First notice November 30, 2026; update December 28, 2026 (publication dates)",
      "kind": "Observed phishing campaign (official warning; no specific victim or financial loss confirmed)",
      "location": "Japan",
      "summary": "The Digital Agency reported observed emails impersonating the agency and Myna Portal, using digital-certificate expiration claims to direct recipients to lookalike sites. The December 28 update repeated the warning; it does not establish a specific victim or financial loss.",
      "relevance": "This exercise teaches recipients to verify public-service notices through the official portal or app rather than use links in impersonation emails.",
      "sourceLabel": "Digital Agency — Myna Portal phishing warning (updated Dec. 28, 2026)",
      "sourceUrl": "https://services.digital.go.jp/mynaportal/news/88492d419c2a902c4f27f"
    }
  },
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
    "awarenessArticleId": "se-police-caller-id-video-impersonation",
    "relatedIncident": {
      "title": "Japan — Police impersonation and spoofed caller ID",
      "date": "December 22 and 28, 2026 (police notices)",
      "kind": "Observed scam attempts",
      "location": "Japan",
      "summary": "Tokyo police reported numerous calls impersonating officers. The notices describe pressure to move to video chat, apparent official credentials or warrants, and demands for money. They also warn that a police station's phone number may be spoofed. No specific financial loss is established by these two notices.",
      "relevance": "This exercise demonstrates why even a matching caller ID and official-looking credentials cannot authenticate a caller. Verify independently rather than complying with payment requests.",
      "sourceLabel": "Azabu Police Station — official notice via Sumida City, Dec. 22 (Japanese)",
      "sourceUrl": "https://sumida-city.site.ktaiwork.jp/?p=4517"
    }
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
    "awarenessArticleId": "se-cyber-records-trusted-business-chat",
    "relatedIncident": {
      "title": "Cyber Records — Chatwork account compromise and onward suspicious messages",
      "date": "November 17–18, 2026 (incident); December 2, 2026 (initial disclosure); December 28, 2026 (municipal follow-up)",
      "kind": "Confirmed phishing and account takeover",
      "location": "Japan",
      "summary": "Cyber Records confirmed that one employee entered credentials on a fake Chatwork sign-in page reached through a message impersonating a business partner. An unauthorized party gained access to the account, making chat contents and attachments accessible. Messages containing suspicious URLs were actually sent from the compromised account to some business partners and municipalities. Actual file downloads were not established; the December 11 investigation did not confirm misuse. Fukagawa City published an update on December 28.",
      "relevance": "This fictional workplace-chat exercise places the learner on the receiving side of an established partner conversation. The original attack involved a fake sign-in page; the company confirmed onward suspicious URLs, but did not establish that those onward links used the same page. The fictional contact, link and screen illustrate the risk of propagation through a compromised trusted account.",
      "sourceLabel": "Cyber Records — official incident disclosure (December 2, Japanese)",
      "sourceUrl": "https://www.cyber-records.co.jp/news/announcement20261202/"
    }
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
    "awarenessArticleId": "se-uec-android-insurance-app-refund",
    "relatedIncident": {
      "title": "Japan — National Health Insurance impersonation delivering Android malware",
      "date": "December 28, 2026 (observed and published)",
      "kind": "Observed malware-delivery campaign",
      "location": "Japan",
      "summary": "The University of Electro-Communications Information Technology Center confirmed that fraudulent emails impersonating Japan's National Health Insurance had reached university email addresses. The messages used refund and payment-account pretexts; the links led to malware distribution sites intended to induce Android malware installation. The notice did not report confirmed device infections or financial losses.",
      "relevance": "This fictional insurer notice focuses on the decision not to install an Android package from an unverified website or bypass managed-device app approval. The app, sender and preview are fictional; the notice does not identify the actual package or confirm its installation.",
      "sourceLabel": "The University of Electro-Communications — observed Android malware emails (Japanese)",
      "sourceUrl": "https://www.cc.uec.ac.jp/blogs/news/2026/12/20261228kokuhomalspam.html"
    }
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
    "awarenessArticleId": "fake-executive-line-invitation",
    "relatedIncident": {
      "title": "Japan — executive impersonation via LINE group invitations",
      "date": "December 10, 2026 (Sendai case); December 19, 2026 (reported); December 22, 2026 (municipal alert)",
      "kind": "Confirmed fraud incident and observed impersonation campaign",
      "location": "Japan",
      "summary": "The Sendai High School alumni association reported a loss of JPY 3.2 million after an impersonator obtained a LINE group invitation QR code by email and then instructed the victim to transfer money. Tome City also confirmed emails purporting to be its mayor and asking recipients to create a group and reply with a QR code or invitation link.",
      "relevance": "This fictional corporate scenario teaches employees to avoid unapproved communication channels and independently verify executive requests before granting access or authorizing payments.",
      "sourceLabel": "Tome City — official impersonation email warning and example (Japanese)",
      "sourceUrl": "https://www.city.tome.miyagi.jp/koshitu/kurashi/anzen/bouhan/caution_phishing_mail.html"
    }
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
    "awarenessArticleId": "se-kimsuky-interview-brief-shortcut",
    "relatedIncident": {
      "title": "Kimsuky — spear-phishing targeting Japanese organizations",
      "date": "October 2026 (observed); December 8, 2026 (published)",
      "kind": "Observed cyberattack campaign",
      "location": "Japan",
      "summary": "JPCERT/CC observed targeted emails with spoofed senders and links to cloud-hosted archives. The archives contained shortcuts disguised with PDF icons; executing a shortcut could install malware and enable unauthorized remote access. The report does not identify individual victims.",
      "relevance": "This fictional interview invitation demonstrates how a deceptive sender and apparently routine briefing documents can lure a recipient into opening a dangerous shortcut. The fictional message does not reproduce actual attack infrastructure.",
      "sourceLabel": "JPCERT/CC — Attack activity by Kimsuky observed in 2026 (Japanese)",
      "sourceUrl": "https://blogs.jpcert.or.jp/ja/2026/12/kimsuky.html"
    }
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
    "awarenessArticleId": "se-medical-notice-executable",
    "relatedIncident": {
      "title": "Health insurance notice impersonation — malicious executable attachment",
      "date": "Guide published March 26, 2021 (incident date undisclosed)",
      "kind": "Documented real incident",
      "summary": "An employee at a company opened an attachment appearing to be a medical expense notice from its health insurance association. The attachment was an executable (.exe), disguised with a Word icon; a remote-control tool ran.",
      "relevance": "This fictional email models the same risk: running an executable masquerading as a routine document. The Tokyo Metropolitan Government does not identify the affected company.",
      "sourceLabel": "Tokyo Metropolitan Government — Cybersecurity Guidebook (Japanese)",
      "sourceUrl": "https://www.cybersecurity.metro.tokyo.lg.jp/security/guidebook/194/index.html",
      "location": "Japan"
    }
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
    "awarenessArticleId": "se-moldyroost-mobile-ad-impersonation",
    "relatedIncident": {
      "title": "MoldyRoost — malicious advertising targeting iPhones",
      "date": "May 12–November 17, 2026 (observed); November 20, 2026 (published)",
      "kind": "Observed cyberattack campaign",
      "summary": "Confiant documented a malvertising campaign using deceptive advertisements, including imitations of established brands, to lead users to pages capable of compromising vulnerable iPhones. Japan was among the targeted markets. The Japanese Bankers Association issued a broader smartphone malware and phishing advisory on December 21, 2026; neither that warning nor the campaign report establishes a link to particular unauthorized bank transfers in Japan.",
      "relevance": "The fictional sponsored offer illustrates how brand impersonation and a plausible advertisement can lure a user to a dangerous page. A vulnerable phone may be compromised by loading such a page without entering credentials. The exercise does not recreate the actual advertisement or exploit.",
      "sourceLabel": "Confiant — MoldyRoost primary threat research",
      "sourceUrl": "https://blog.confiant.com/p/moldyroost-a-malvertising-machine",
      "location": "Japan and global"
    }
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
    "awarenessArticleId": "se-fake-job-interview-coding-test",
    "relatedIncident": {
      "title": "1Password — fraudulent coding interview",
      "date": "November 2026 (disclosed December 17, 2026)",
      "kind": "Confirmed incident",
      "summary": "A fake recruitment assessment compromised a developer’s device. 1Password reported unauthorized access to source code, deployment of malicious backend code and exposure of some U.S. account records; its investigation found no evidence that vault data was taken.",
      "relevance": "The real incident demonstrates why recruitment assignments must never be executed on an unapproved work device or a device connected to corporate resources.",
      "sourceLabel": "1Password incident report",
      "sourceUrl": "https://1password.com/blog/security-incident-root-cause-remediation-nov-2026",
      "location": "Canada and global"
    }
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
    "awarenessArticleId": "se-account",
    "relatedIncident": {
      "title": "HR self-service portal phishing",
      "date": "June 13, 2017 (FBI report)",
      "kind": "Observed fraud campaign",
      "summary": "The FBI described phishing messages impersonating HR and directing employees toward fraudulent self-service login pages in a scheme intended to steal employee and payroll information.",
      "relevance": "The training reminder in this exercise uses a different pretext but the same trust in HR communications. Confirm training in the known LMS.",
      "sourceLabel": "FBI — Building a Digital Defense Against PII (Part 2)",
      "sourceUrl": "https://www.fbi.gov/contact-us/field-offices/portland/news/press-releases/fbi-tech-tuesday---building-a-digital-defense-against-pii-part-2",
      "location": "United States"
    }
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
    "awarenessArticleId": "se-web-popup",
    "relatedIncident": {
      "title": "Large-scale malvertising campaign",
      "date": "December 2024 (reported March 6, 2025)",
      "kind": "Observed cyberattack campaign",
      "summary": "Microsoft identified malicious advertising redirects on streaming sites in a campaign targeting nearly one million devices globally for information theft.",
      "relevance": "This scenario illustrates the danger of unexpected promotional content. The particular pop-up and simulated infection here are fictional.",
      "sourceLabel": "Microsoft Threat Intelligence",
      "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2025/03/06/malvertising-campaign-leads-to-info-stealers-hosted-on-github/",
      "location": "Global"
    }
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
    "awarenessArticleId": "se-international-scam-number",
    "relatedIncident": {
      "title": "Automated calls impersonating a mobile carrier",
      "date": "September 2023 (official advisory)",
      "kind": "Reported scam attempts",
      "summary": "NTT DOCOMO reported suspicious automated calls claiming unpaid telephone charges or imminent service suspension.",
      "relevance": "Urgency and a claimed familiar organization are warning signs; use the carrier’s official contact channel instead. The number and exact timing in the exercise are fictional.",
      "sourceLabel": "NTT DOCOMO official warning",
      "sourceUrl": "https://www.docomo.ne.jp/info/notice/page/230908_00_m.html",
      "location": "Japan"
    }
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
    "awarenessArticleId": "se-code",
    "relatedIncident": {
      "title": "Scattered Spider — helpdesk impersonation",
      "date": "November 2023 (joint advisory)",
      "kind": "Observed cybercrime campaign",
      "summary": "CISA and the FBI documented social engineering by Scattered Spider, including impersonation of company IT or helpdesk staff to obtain employee credentials and gain unauthorized access.",
      "relevance": "A caller claiming to be IT does not establish authority. Never disclose your login password; independently verify through the Service Desk.",
      "sourceLabel": "CISA / FBI joint advisory AA23-320A",
      "sourceUrl": "https://www.cisa.gov/sites/default/files/2023-11/aa23-320a_scattered_spider_0.pdf",
      "location": "United States"
    }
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
    "awarenessArticleId": "se-delivery",
    "relatedIncident": {
      "title": "Japan Post impersonation via SMS",
      "date": "Undated official warning",
      "kind": "Reported phishing campaign",
      "summary": "Japan Post has reported fraudulent messages and websites impersonating parcel delivery services, including requests aimed at acquiring personal or payment information.",
      "relevance": "Verify a parcel through the carrier’s known website or app. The specific fictional delivery fee is not a reported incident amount.",
      "sourceLabel": "Japan Post Group official fraud alert",
      "sourceUrl": "https://www.japanpost.jp/news/fraud-mail/",
      "location": "Japan"
    }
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
    "awarenessArticleId": "se-mobile-roaming-overdue",
    "relatedIncident": {
      "title": "NTT DOCOMO — fraudulent billing messages",
      "date": "October 2, 2021",
      "kind": "Confirmed fraud incidents",
      "summary": "NTT DOCOMO reported phishing texts falsely claiming unpaid bills and confirmed unauthorized purchases made through its online shop after customers were deceived.",
      "relevance": "The scenario uses a similar unpaid-bill threat. Verify charges through the genuine carrier service rather than a message link; the roaming claim is fictional.",
      "sourceLabel": "NTT DOCOMO official incident notice",
      "sourceUrl": "https://www.docomo.ne.jp/info/notice/page/211002_00.html",
      "location": "Japan"
    }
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
    "awarenessArticleId": "se-ceo",
    "relatedIncident": {
      "title": "SINEI (新鋭株式会社) — Emotet infection via ZIP attachment",
      "date": "October 22, 2020 (official report)",
      "kind": "Confirmed malware infection",
      "summary": "An employee opened a password-protected ZIP attachment in an email impersonating a business partner. The company confirmed Emotet infection of one employee computer and later detected suspicious emails sent in its name.",
      "relevance": "The fictional benefits-guide ZIP illustrates the same risk of trusting a routine-looking compressed attachment. The ZIP archive itself is not an executable file.",
      "sourceLabel": "SINEI / SecuSTATION — Official investigation report (Japanese)",
      "sourceUrl": "https://secu.jp/news/?p=592",
      "location": "Japan"
    }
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
    "awarenessArticleId": "se-instagram",
    "relatedIncident": {
      "title": "SSA impersonation using fake badge images",
      "date": "April 28, 2026",
      "kind": "Reported impersonation campaign",
      "summary": "The U.S. Social Security Administration OIG reported fraud involving real employee names, fabricated credential images and fraudulent social-media profiles.",
      "relevance": "Badge imagery and employee identity can facilitate impersonation. The advisory does not establish that an Instagram badge-photo request caused a physical breach; this exercise is a preventive simulation.",
      "sourceLabel": "SSA Office of Inspector General scam alert",
      "sourceUrl": "https://oig.ssa.gov/scam-alerts/2026-04-28-new-wave-of-imposter-scams-criminals-using-real-ssa-employee-names-and-fake-badges/",
      "location": "United States"
    }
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
    "awarenessArticleId": "se-bank-call",
    "relatedIncident": {
      "title": "Financial institution support impersonation",
      "date": "2025 (FBI public alert)",
      "kind": "Reported account-takeover fraud",
      "summary": "The FBI warned about criminals impersonating financial institution support personnel and obtaining authentication information, including one-time passcodes, to take over accounts.",
      "relevance": "A real bank security team should not require you to read a one-time sign-in code to an unsolicited caller. Contact the bank independently.",
      "sourceLabel": "FBI — Account Takeover Fraud via Impersonation of Financial Institution Support",
      "sourceUrl": "https://www.fbi.gov/investigate/cyber/alerts/2025/account-takeover-fraud-via-impersonation-of-financial-institution-support",
      "location": "United States"
    }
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
    "awarenessArticleId": "se-visitor",
    "relatedIncident": {
      "title": "U.S. Postal Service physical security audit",
      "date": "2017 (OIG audit report)",
      "kind": "Documented control failure — not a malicious breach",
      "summary": "The U.S. Postal Service OIG documented gaps in facility access controls that allowed employees and unauthorized individuals to follow others through an access gate without independent verification.",
      "relevance": "The finding illustrates tailgating risk. The office-door encounter shown here is fictional; every entrant should be authorized individually.",
      "sourceLabel": "USPS OIG Report IT-AR-17-005",
      "sourceUrl": "https://www.uspsoig.gov/sites/default/files/reports/2023-01/IT-AR-17-005.pdf",
      "location": "United States"
    }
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
    "awarenessArticleId": "se-exec-impersonation",
    "relatedIncident": {
      "title": "Executive impersonation and employee PII theft",
      "date": "June 13, 2017 (FBI report)",
      "kind": "Observed business-email-compromise scheme",
      "summary": "The FBI described fraudsters impersonating corporate executives and persuading HR or finance staff to disclose employee personal information under plausible business pretexts.",
      "relevance": "The fictional confidential report request has a similar objective. Independently verify unusual requests, especially when sensitive employee information is involved.",
      "sourceLabel": "FBI — Building a Digital Defense Against PII (Part 2)",
      "sourceUrl": "https://www.fbi.gov/contact-us/field-offices/portland/news/press-releases/fbi-tech-tuesday---building-a-digital-defense-against-pii-part-2",
      "location": "United States"
    }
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
    "awarenessArticleId": "se-clickfix",
    "relatedIncident": {
      "title": "ClickFix — fake verification prompts",
      "date": "August 21, 2025 (Microsoft research)",
      "kind": "Observed cyberattack campaigns",
      "summary": "Microsoft documented ClickFix campaigns using deceptive verification prompts, including fake CAPTCHA pages, to persuade users to perform unsafe actions that could lead to malware or unauthorized access.",
      "relevance": "Do not execute unfamiliar commands to access documents or complete website verification. The document in this exercise is fictional.",
      "sourceLabel": "Microsoft Threat Intelligence",
      "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/",
      "location": "Global"
    }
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
    "awarenessArticleId": "se-remote-support",
    "relatedIncident": {
      "title": "Storm-1811 — misuse of Quick Assist",
      "date": "April–May 2024 (reported May 15, 2024)",
      "kind": "Observed ransomware campaign",
      "summary": "Microsoft observed attackers impersonating IT support and abusing remote-assistance software in attacks that led to malware and Black Basta ransomware.",
      "relevance": "Unsolicited remote assistance must be refused and independently verified with the official Service Desk.",
      "sourceLabel": "Microsoft Threat Intelligence",
      "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2024/05/15/threat-actors-misusing-quick-assist-in-social-engineering-attacks-leading-to-ransomware/",
      "location": "Country not disclosed"
    }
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
    "awarenessArticleId": "se-quishing",
    "relatedIncident": {
      "title": "Unsolicited packages containing QR codes",
      "date": "July 31, 2025 (FBI public alert)",
      "kind": "Reported fraud scheme",
      "summary": "The FBI warned about unsolicited packages containing QR codes used to solicit personal or financial information or lead recipients toward unsafe downloads.",
      "relevance": "The QR delivery notice in this exercise is a fictional variation. Use the carrier’s official app instead of scanning an unexpected code.",
      "sourceLabel": "FBI public service announcement I-073125-PSA",
      "sourceUrl": "https://www.fbi.gov/investigate/cyber/alerts/2025/unsolicited-packages-containing-qr-codes-used-to-initiate-fraud-schemes",
      "location": "United States"
    }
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
    "awarenessArticleId": "se-mfa-fatigue",
    "relatedIncident": {
      "title": "Uber — contractor account compromise",
      "date": "September 2022 (disclosed September 19)",
      "kind": "Confirmed incident",
      "summary": "Uber reported that an attacker used compromised contractor credentials and repeatedly triggered two-factor authentication requests. One request was accepted, allowing unauthorized access to internal tools.",
      "relevance": "This incident illustrates MFA fatigue. Reject every approval you did not initiate and report it immediately.",
      "sourceLabel": "Uber security update filed with the SEC",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1543151/000155278122000558/e22427_ex99-1.htm",
      "location": "United States and global"
    }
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
    "awarenessArticleId": "se-oauth-consent",
    "relatedIncident": {
      "title": "Verified publisher impersonation and OAuth consent phishing",
      "date": "December 2022 (reported January 31, 2023)",
      "kind": "Confirmed cyberattack campaign",
      "summary": "Microsoft found that fraudulent third-party applications exploited users’ trust in apparently verified publishers, obtaining consent and then using granted access to extract email.",
      "relevance": "Even a legitimate-looking consent screen can be dangerous. Approve only authorized applications and the minimum permissions required.",
      "sourceLabel": "Microsoft Security Response Center",
      "sourceUrl": "https://www.microsoft.com/en-us/msrc/blog/2023/01/threat-actor-consent-phishing-campaign-abusing-the-verified-publisher-process",
      "location": "United Kingdom and Ireland"
    }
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
    "awarenessArticleId": "se-deepfake-vishing",
    "relatedIncident": {
      "title": "Hong Kong — deepfake financial impersonation fraud",
      "date": "January 2024 (government disclosure June 26)",
      "kind": "Confirmed fraud incident",
      "summary": "Hong Kong authorities reported that a finance employee authorized transfers totaling about HK$200 million following a fabricated video conference impersonating a senior executive.",
      "relevance": "This was a video-conference fraud rather than the voice-only phone call simulated here. Both illustrate why a recognizable face or voice must not replace an independent payment approval process.",
      "sourceLabel": "Hong Kong Government — Legislative Council reply",
      "sourceUrl": "https://www.info.gov.hk/gia/general/202406/26/P2024062600192.htm",
      "location": "United Kingdom and global"
    }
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
    "awarenessArticleId": "se-headhunter-impersonation",
    "relatedIncident": {
      "title": "Contagious Interview — fake recruitment campaign",
      "date": "September 22, 2026 (joint advisory)",
      "kind": "Observed cybercrime campaign",
      "summary": "Australia’s cyber security authority and partners documented fake job offers and interviews targeting IT professionals to obtain sensitive data and credentials and distribute malware.",
      "relevance": "Professional details can make recruiter outreach convincing. Independently verify the recruiter and use the employer’s established application process.",
      "sourceLabel": "Australian Cyber Security Centre joint advisory",
      "sourceUrl": "https://www.cyber.gov.au/advisory/north-korean-waterplum-commonly-referred-to-as-contagious-interview-cyber-actor-group-targeting-it-professionals",
      "location": "Japan and global"
    }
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
    "awarenessArticleId": "se-corporate-relief",
    "relatedIncident": {
      "title": "Equifax breach — imitation settlement website warning",
      "date": "2017 breach; FTC warning July 2019",
      "kind": "Confirmed breach; related fraud warning",
      "summary": "Following the Equifax breach and settlement, the FTC warned that fraudulent websites could imitate the official claims process. Legitimate settlement benefits were real.",
      "relevance": "The FTC warning relates to imitation compensation schemes; it does not establish that the fictional USD 500 corporate relief offer occurred. Confirm any relief request through trusted channels.",
      "sourceLabel": "FTC consumer alert",
      "sourceUrl": "https://consumer.ftc.gov/consumer-alerts/2019/07/equifax-data-breach-beware-fake-settlement-websites",
      "location": "United States and global"
    }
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
    "awarenessArticleId": "se-ai-usage-upgrade",
    "relatedIncident": {
      "title": "Fake generative-AI tools distributing malware",
      "date": "May 2023 (Meta report)",
      "kind": "Observed malware campaigns",
      "summary": "Meta reported malicious software families and browser extensions masquerading as ChatGPT or similar AI tools, attempting to compromise user accounts.",
      "relevance": "The exact AI usage-limit prompt and ransomware consequence in this exercise are fictional. Obtain upgrades only through the approved service.",
      "sourceLabel": "Meta Q1 2023 security reports",
      "sourceUrl": "https://about.fb.com/news/2023/05/metas-q1-2023-security-reports/",
      "location": "Country not disclosed"
    }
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
    "awarenessArticleId": "se-compromised-contact-form",
    "relatedIncident": {
      "title": "British Airways — compromised website",
      "date": "June–September 2018 (ICO decision October 2020)",
      "kind": "Confirmed data breach",
      "summary": "The UK Information Commissioner documented unauthorized modification of code on the airline’s legitimate website to capture payment card data.",
      "relevance": "The real incident involved payment data, not this exercise’s fictional contact form. It illustrates that a familiar official domain is not sufficient proof that a form is safe.",
      "sourceLabel": "UK ICO penalty notice, October 16, 2020",
      "sourceUrl": "https://ico.org.uk/media/action-weve-taken/mpns/2618421/ba-penalty-20201016.pdf",
      "location": "United Kingdom and global"
    }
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
    "awarenessArticleId": "se-instagram-drive-by",
    "relatedIncident": {
      "title": "Hong Kong watering-hole website attacks",
      "date": "2021 (Google Threat Analysis Group report)",
      "kind": "Observed cyberattack campaign",
      "summary": "Google’s Threat Analysis Group documented compromised websites carrying exploit code targeting vulnerable systems in a watering-hole campaign.",
      "relevance": "The related campaign demonstrates website exploitation without assuming that Instagram itself or all link clicks lead to infection. Browser updates and careful handling of unfamiliar links reduce risk.",
      "sourceLabel": "Google Threat Analysis Group",
      "sourceUrl": "https://blog.google/threat-analysis-group/analyzing-watering-hole-campaign-using-macos-exploits/",
      "location": "Hong Kong SAR, China"
    }
  }
];
