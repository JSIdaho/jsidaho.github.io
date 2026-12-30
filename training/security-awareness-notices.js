/* Security Awareness notices. No exercises, forms, or external network requests. */
window.SECURITY_AWARENESS_NOTICES = [
  {
    "id": "aeon-net-supermarket-unauthorized-access",
    "relatedExercises": [{"id":"corporate-relief","label":"Breach relief payment"},{"id":"mobile-roaming-overdue","label":"Mobile account overdue text"}],
    "title": "AEON Net Supermarket — Service Suspension",
    "country": "Japan",
    "published": "Dec. 28, 2026",
    "initialDisclosure": "Dec. 28, 2026",
    "releaseDate": "Dec. 28, 2026",
    "releaseSortDate": "2026-12-28",
    "eventDate": "Dec. 26, 2026 (unauthorized access detected)",
    "eventSortDate": "2026-12-26",
    "addedBy": "manual",
    "summary": "AEON Retail disclosed unauthorized access to its online supermarket and suspended the site for investigation and recovery. The scope is under investigation; it does not hold credit card information on the affected site. PPC reporting was not stated in the announcement.",
    "risk": "An unavailable service can disrupt shopping, while fake recovery notices can lead to phishing.",
    "actions": [
      "Check updates through the official website.",
      "Do not disclose payment details in response to unsolicited messages."
    ],
    "sources": [
      {
        "label": "AEON Retail — Official incident notice (Japanese)",
        "url": "https://www.aeonretail.jp/pdf/261228R_0.pdf"
      }
    ],
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: securing e-commerce and member websites (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/1903_warning.pdf#page=6"
      }
    ],
    "followUps": [
      {
        "date": "2026-12-29",
        "summary": "New orders remain suspended in the affected regions; previously confirmed orders are still being delivered. The date of restoration and whether personal data leaked remain unknown.",
        "sources": [
          {
            "label": "AEON Net Supermarket — Customer service notice (Japanese)",
            "url": "https://shop.aeon.com/netsuper/01050000002620/010500000026204549414652666.html"
          },
          {
            "label": "FNN — Service interruption, Dec. 29 (Japanese)",
            "url": "https://www.fnn.jp/articles/-/1180548"
          }
        ]
      }
    ]
  },
  {
    "id": "growi-missing-authorization",
    "title": "GROWI — Missing Authorization Vulnerability",
    "country": "Japan",
    "published": "Dec. 28, 2026",
    "initialDisclosure": "Dec. 28, 2026",
    "releaseDate": "Dec. 28, 2026",
    "releaseSortDate": "2026-12-28",
    "eventDate": "Dec. 28, 2026 (advisory)",
    "eventSortDate": "2026-12-28",
    "addedBy": "manual",
    "summary": "Japan Vulnerability Notes disclosed a missing authorization vulnerability in GROWI versions 1.0.0 through 8.0.11. Exploitation is suspected but not confirmed.",
    "risk": "An authenticated user may gain access to pages that should be restricted.",
    "actions": [
      "Update to version 8.0.12 or later.",
      "Review user permissions and report unexpected changes."
    ],
    "sources": [
      {
        "label": "JVN — Official vulnerability advisory (English)",
        "url": "https://jvn.jp/en/vu/JVNVU91629745/index.html"
      }
    ],
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: keeping operating systems and software updated (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/260330_chuushou_leaflet.pdf"
      }
    ]
  },
  {
    "id": "jetro-outsourced-survey-data-breach",
    "relatedExercises": [{"id":"compromised-contact-form","label":"Official contact form"},{"id":"exec-impersonation","label":"Confidential report"}],
    "addedAt": "2026-12-29T00:28:33.670Z",
    "addedBy": "manual",
    "title": "JETRO — Third-Party Data Breach",
    "country": "Japan",
    "eventDate": "Dec. 20–21, 2026 (unauthorized access)",
    "eventSortDate": "2026-12-21",
    "published": "Dec. 28, 2026",
    "initialDisclosure": "Dec. 28, 2026",
    "summary": "The Japan External Trade Organization (JETRO) confirmed that a contractor's survey server was breached on Dec. 20–21. Data on 29,122 people and survey responses from 6,358 companies were leaked, including contact details and survey passwords. The server was shut down on Dec. 21. JETRO reported the breach to Japan's privacy regulator (PPC) and police.",
    "risk": "Stolen passwords and personal data can enable phishing and account theft. No misuse was confirmed as of Dec. 28; the attack method was not disclosed.",
    "actions": [
      "Change affected or reused passwords.",
      "Verify unexpected survey messages and report suspicious requests.",
      "Review supplier security and data retention."
    ],
    "sources": [
      {
        "label": "CyberSIXT — JETRO data breach, Dec. 28, 2026 (English)",
        "url": "https://cybersixt.com/originals/jetro-data-breach"
      },
      {
        "label": "JETRO — Official data breach announcement, Dec. 28, 2026 (Japanese)",
        "url": "https://www.jetro.go.jp/news/announcement/2026/91f00e0185a5b19a.html"
      }
    ],
    "releaseDate": "Dec. 28, 2026",
    "releaseSortDate": "2026-12-28",
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: outsourced data breach response and supplier oversight (Japanese)",
        "url": "https://www.ppc.go.jp/all_fad_index/fad2-1-2-q4/"
      },
      {
        "label": "PPC — Related guidance: password reuse after a breach (Japanese)",
        "url": "https://www.ppc.go.jp/news/careful_information/pw_chuui/"
      }
    ]
  },
  {
    "id": "hama-gakuen-member-site-breach",
    "relatedExercises": [{"id":"code","label":"Helpdesk call"},{"id":"exec-impersonation","label":"Confidential report"}],
    "title": "Hama Gakuen — Member Data Breach",
    "country": "Japan",
    "published": "Dec. 27, 2026",
    "initialDisclosure": "Dec. 27, 2026",
    "releaseDate": "Dec. 27, 2026",
    "releaseSortDate": "2026-12-27",
    "eventDate": "Dec. 24, 2026",
    "eventSortDate": "2026-12-24",
    "addedBy": "manual",
    "summary": "Hama Gakuen, a Japanese tutoring school, confirmed a member portal breach affecting up to 270,000 people. Exposed data included phone numbers and family relationships; about 66,000 also had names and login IDs exposed. Some records included grades and payment history. The company reported the incident to the PPC.",
    "risk": "Criminals may impersonate school staff and target families with convincing calls or messages.",
    "actions": [
      "Call the school using a known number to verify requests.",
      "Never provide passwords or banking details to unexpected callers.",
      "Report suspicious requests promptly."
    ],
    "sources": [
      {
        "label": "Hama Gakuen — Official incident and PPC report notice (Japanese)",
        "url": "https://www.hamagakuen.co.jp/member/press/press-39837/"
      }
    ],
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: responding to a supplier's data breach (Japanese)",
        "url": "https://www.ppc.go.jp/all_fad_index/fad2-1-2-q4/"
      }
    ]
  },
  {
    "id": "springer-nature-cybersecurity-outage",
    "relatedExercises": [{"id":"account","label":"Training reminder"},{"id":"cyber-records-trusted-business-chat","label":"Trusted partner chat"}],
    "title": "Springer Nature — Publishing Platform Outage",
    "country": "Germany / Japan (service impact)",
    "published": "Dec. 27, 2026",
    "initialDisclosure": "Dec. 27, 2026",
    "releaseDate": "Dec. 27, 2026",
    "releaseSortDate": "2026-12-27",
    "eventDate": "Dec. 24, 2026",
    "eventSortDate": "2026-12-24",
    "addedBy": "manual",
    "summary": "Springer Nature detected a cybersecurity incident and took systems offline. Its Dec. 27 notice said there was no evidence of impact on research records. Japanese universities reported access disruption. No PPC report was stated.",
    "risk": "Service disruptions can impede access to research and create opportunities for fraudulent login pages.",
    "actions": [
      "Check library and publisher notices.",
      "Use authorized alternative access channels.",
      "Prepare continuity plans for unavailable third-party services."
    ],
    "sources": [
      {
        "label": "Springer Nature — Official incident announcement (English)",
        "url": "https://ir.springernature.com/news/notice-of-cybersecurity-incident-at-springer-nature/7c5854e5-6f40-4c69-bc29-2ec9c372b592"
      },
      {
        "label": "Kyoto University Library — Access disruption (English)",
        "url": "https://www.kulib.kyoto-u.ac.jp/bulletin/1410514?lang=en"
      }
    ]
  },
  {
    "id": "japan-post-bank-remittance-data-breach",
    "relatedExercises": [{"id":"bank-call","label":"Bank security call"},{"id":"compromised-contact-form","label":"Official contact form"}],
    "title": "Japan Post Bank — International Remittance Data Breach",
    "country": "Japan",
    "published": "Dec. 25, 2026",
    "summary": "Japan Post Bank's online international money transfer service was breached on Dec. 20–21. The bank shut down the site on Dec. 24 and confirmed exposure of data on 379 senders and 360 recipients on Dec. 25. The investigation continues.",
    "risk": "Stolen personal and bank details can be used for phishing. No fraudulent transfers or impact on other bank services had been confirmed as of Dec. 25. Transfers require app-based authentication.",
    "actions": [
      "Do not open unexpected links or attachments.",
      "Check transactions through the bank's official channels.",
      "Follow official updates and use approved authentication."
    ],
    "remittanceDiagram": true,
    "newUntil": "2027-01-01T00:00:00+09:00",
    "sources": [
      {
        "label": "KX3 — International remittance data exposure, Dec. 26, 2026 (English)",
        "url": "https://kx3.jp/2026/12/26/japan-post-bank-remittance-data-exposure-dec-26-en/"
      },
      {
        "label": "Japan Post Bank — Official announcement, Dec. 25, 2026 (Japanese)",
        "url": "https://www.jp-bank.japanpost.jp/news/2026/news_id002656.html"
      },
      {
        "label": "Japan Post Bank — Official press release, Dec. 25, 2026 (Japanese)",
        "url": "https://www.jp-bank.japanpost.jp/aboutus/press/2026/pdf/pr26122501.pdf"
      }
    ],
    "eventDate": "Dec. 20–21, 2026 (incident)",
    "eventSortDate": "2026-12-21",
    "initialDisclosure": "Dec. 25, 2026",
    "releaseDate": "Dec. 25, 2026",
    "releaseSortDate": "2026-12-25",
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: precautions against suspicious messages (Japanese)",
        "url": "https://www.ppc.go.jp/news/careful_information/cyberattack_for_personal/"
      }
    ]
  },
  {
    "id": "mynaportal-personal-data-possible-leak",
    "relatedExercises": [{"id":"uec-android-insurance-app-refund","label":"Unverified Android app"},{"id":"compromised-contact-form","label":"Official contact form"}],
    "title": "Mynaportal — Potential My Number Data Leak",
    "country": "Japan",
    "published": "Dec. 25, 2026",
    "eventDate": "Dec. 19, 2026 (detected)",
    "eventSortDate": "2026-12-19",
    "addedAt": "2026-12-27T10:31:59.948Z",
    "addedBy": "manual",
    "newUntil": "2027-01-03T10:31:59.948Z",
    "summary": "Japan's Digital Agency detected unauthorized access to online government application systems on Dec. 19, including services linked to Mynaportal, Japan's government services portal. Data on about 300,000 people may have been exposed, including My Numbers for 9,000 people and bank account numbers for 11,000. My Number is Japan's 12-digit personal identifier, comparable to a U.S. Social Security number (SSN), used for tax, social security and disaster response. Unfinished applications may be affected. The core portal and public authentication system were not compromised; the investigation continues.",
    "risk": "The data could enable phishing and impersonation. My Number alone does not grant access to tax or pension records. No misuse was confirmed as of Dec. 25.",
    "actions": [
      "Verify notices through official government channels.",
      "Never share passwords, PINs or bank details in unsolicited messages.",
      "Use local government offices or mail while services are suspended."
    ],
    "securityDiagram": {
      "steps": [
        [
          "⚠",
          "Potentially affected",
          "About 300,000 people",
          "#eed0c8"
        ],
        [
          "ID",
          "My Number (Japan’s Social Security and Tax Number)",
          "About 9,000 people",
          "#efdca9"
        ],
        [
          "🏦",
          "Bank account numbers",
          "About 11,000 people",
          "#c7e4d8"
        ]
      ],
      "caption": "Potential exposure reported by the Digital Agency on Dec. 25, 2026; figures may change."
    },
    "sources": [
      {
        "label": "Digital Agency — Official announcement, Dec. 25, 2026 (English)",
        "url": "https://www.digital.go.jp/en/press/20261225_01"
      },
      {
        "label": "Digital Agency — Official incident FAQ (English; agency-provided translation)",
        "url": "https://www.digital.go.jp/en/press/20261225_01/FAQ"
      },
      {
        "label": "The Japan Times — Dec. 25, 2026 (English)",
        "url": "https://www.japantimes.co.jp/news/2026/12/25/japan/society/mynumber-cyberattack-personal-info/"
      }
    ],
    "initialDisclosure": "Dec. 25, 2026",
    "followUps": [
      {
        "date": "2026-12-28",
        "summary": "The My Number help line is open 09:30–17:30 Japan time, Dec. 29–Jan. 3. Individual exposure cannot yet be confirmed. Recovery is targeted for January. Online passport applications remain suspended; urgent applicants can use passport offices, while existing applicants can check status through Passken. For urgent applications use mail or in-person counters. The agency asked ministries and local governments to apply eligible deadline-extension rules flexibly; extensions are not automatic. Separately, scheduled maintenance takes the entire portal offline from Dec. 29 until Jan. 4 at 08:30 Japan time; affected application services are expected to remain unavailable after that maintenance.",
        "sources": [
          {
            "label": "Digital Agency — Updated incident notice (English)",
            "url": "https://www.digital.go.jp/en/press/20261225_01"
          },
          {
            "label": "Digital Agency — Alternative applications and deadline handling (English)",
            "url": "https://www.digital.go.jp/en/press/20261228_01"
          },
          {
            "label": "Ministry of Foreign Affairs — Passport service update (Dec. 28, Japanese)",
            "url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
          }
        ]
      }
    ],
    "releaseDate": "Dec. 25, 2026",
    "releaseSortDate": "2026-12-25",
    "relatedReferences": [
      {
        "label": "Digital Agency — About My Number (English)",
        "url": "https://www.digital.go.jp/en/policies/mynumber/explanation"
      },
      {
        "label": "PPC — Related guidance: protecting My Number data against unauthorized access (Japanese)",
        "url": "https://www.ppc.go.jp/all_faq_index/faq5-q11-4/"
      }
    ]
  },
  {
    "id": "estore-shopserve-dec-2026",
    "relatedExercises": [{"id":"corporate-relief","label":"Breach relief payment"},{"id":"cyber-records-trusted-business-chat","label":"Trusted partner chat"}],
    "title": "Estore / Shopserve — Possible Data Breach",
    "country": "Japan",
    "published": "Dec. 24, 2026",
    "initialDisclosure": "Dec. 24, 2026",
    "releaseDate": "Dec. 24, 2026",
    "releaseSortDate": "2026-12-24",
    "eventDate": "Dec. 24, 2026 (service suspension)",
    "eventSortDate": "2026-12-24",
    "addedBy": "manual",
    "summary": "Estore suspended its online commerce services, including Shopserve, after detecting an external attack. The incident affected merchants and their customers.",
    "risk": "An e-commerce provider's outage can interrupt many businesses; fraudulent payment requests may follow.",
    "actions": [
      "Verify communications directly with the provider.",
      "Never re-enter payment details or passwords through unsolicited links.",
      "Prepare alternative service and recovery plans."
    ],
    "sources": [
      {
        "label": "Shopserve — Initial service suspension notice (Japanese)",
        "url": "https://help.shopserve.jp/htmlmail/maintenance/20261224.html"
      }
    ],
    "followUps": [
      {
        "date": "2026-12-28",
        "summary": "Estore confirmed possible unauthorized data disclosure and submission of a report to the PPC. The number of affected people and restart date remain unknown. Merchants with unshipped orders can retrieve order data until Jan. 15, 2027 at 18:00 JST. Monthly fees will be reduced for the outage; migrating existing data to the suggested alternative service is not currently possible.",
        "sources": [
          {
            "label": "Estore — Official PPC reporting and investigation update (Japanese)",
            "url": "https://estore.jp/press/20261228/"
          },
          {
            "label": "Shopserve — Merchant recovery and support notice, Dec. 28 (Japanese)",
            "url": "https://help.shopserve.jp/htmlmail/maintenance/20261224.html"
          }
        ]
      }
    ],
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: responding to a supplier's data breach (Japanese)",
        "url": "https://www.ppc.go.jp/all_fad_index/fad2-1-2-q4/"
      }
    ]
  },
  {
    "id": "2nd-street-checkout-payment-data-breach",
    "addedAt": "2026-12-27T22:07:12Z",
    "addedBy": "automatic",
    "title": "2nd STREET — Payment Data in System Logs",
    "country": "Japan",
    "eventDate": "Dec. 21, 2026 (unauthorized access confirmed)",
    "eventSortDate": "2026-12-21",
    "published": "Dec. 25, 2026",
    "initialDisclosure": "Dec. 23, 2026",
    "summary": "Japanese retailer 2nd STREET confirmed a breach of its online store on Dec. 21. Its Dec. 25 report identified 54,059 affected checkout records, potentially including full card numbers, expiry dates, security codes and contact details. Checkout data was stored in logs for six months (June 22–Dec. 21). The investigation continues.",
    "risk": "Exposed card data can lead to fraud. PCI DSS 3.3.1.2 prohibits storing card security codes after authorization, even when encrypted.",
    "actions": [
      "Contact your card issuer and check transactions.",
      "Keep sensitive card data out of system logs.",
      "Test logging controls and securely remove prohibited data."
    ],
    "securityDiagram": {
      "steps": [
        [
          "⚠",
          "Checkout data retained",
          "Card details entered into system logs",
          "#eed0c8"
        ],
        [
          "🔒",
          "54,059 records exposed",
          "Full card numbers and security codes",
          "#efdca9"
        ],
        [
          "✓",
          "Prevention",
          "Exclude sensitive data from logs",
          "#c7e4d8"
        ]
      ],
      "caption": "Illustration: payment-data minimization and logging controls."
    },
    "sources": [
      {
        "label": "YouTube — Video analysis: payment-card data retained in system logs (Japanese)",
        "url": "https://www.youtube.com/watch?v=KehE-vVnZ0M"
      },
      {
        "label": "2nd RETAILING — Official Dec. 25 disclosure (English translation; TDnet distribution)",
        "url": "https://finance.stockweather.co.jp/contents/dispPDF.aspx?disclosure=20261225503581"
      },
      {
        "label": "Japan Cyber Watch — Dec. 25, 2026 (English)",
        "url": "https://japancyberwatch.com/articles/2nd-street-online-store-card-data-system-logs-2026"
      },
      {
        "label": "2nd RETAILING — Official initial incident announcement, Dec. 23, 2026 (Japanese)",
        "url": "https://2nd-rtl.com/news/82753/"
      }
    ],
    "releaseDate": "Dec. 23, 2026",
    "releaseSortDate": "2026-12-23",
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: reportable payment-card data breaches (Japanese)",
        "url": "https://www.ppc.go.jp/personalinfo/legal/leakAction/"
      },
      {
        "label": "PPC — Related guidance: securing e-commerce and member websites (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/1903_warning.pdf#page=6"
      }
    ]
  },
  {
    "id": "kfc-japan-analytics-data-exposure",
    "relatedExercises": [{"id":"corporate-relief","label":"Breach relief payment"}],
    "addedAt": "2026-12-28T08:04:42Z",
    "addedBy": "automatic",
    "title": "KFC Japan — Possible Data Exposure",
    "country": "Japan",
    "eventDate": "Dec. 18, 2026 (unauthorized access)",
    "eventSortDate": "2026-12-18",
    "published": "Dec. 23, 2026",
    "initialDisclosure": "Dec. 23, 2026",
    "summary": "KFC Japan reported unauthorized access to an external analytics service on Dec. 18, detected on Dec. 19. Up to 17.45 million app members are under investigation; this is not a confirmed breach count. Names, contact details and prepaid card numbers and PINs may have leaked. Credit card numbers and app passwords were not stored. Some prepaid card functions were suspended.",
    "risk": "Stolen prepaid card details could enable fraud. Personal information may be used for phishing.",
    "actions": [
      "Check prepaid card activity and contact KFC if needed.",
      "Do not share PINs or follow suspicious compensation links.",
      "Limit and monitor sensitive data shared with suppliers."
    ],
    "sources": [
      {
        "label": "Japan Cyber Watch — KFC Japan analytics breach (Dec. 24, English)",
        "url": "https://japancyberwatch.com/articles/kfc-japan-app-data-analytics-service-prepaid-card-pins-2026"
      },
      {
        "label": "KFC Japan — official incident notice (Dec. 23, Japanese)",
        "url": "https://japan.kfc.co.jp/news_release/8208"
      }
    ],
    "releaseDate": "Dec. 23, 2026",
    "releaseSortDate": "2026-12-23",
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: protecting personal data in outsourced cloud services (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/240325_alert_cloud_service_provider.pdf?v=20261017193526#page=1"
      }
    ]
  },
  {
    "id": "polimill-qommonsai-surfvote-cloud-breach",
    "addedAt": "2026-12-29T08:04:12Z",
    "addedBy": "automatic",
    "title": "Polimill — Government AI Service Data Breach",
    "country": "Japan",
    "published": "Dec. 22, 2026",
    "initialDisclosure": "Dec. 22, 2026",
    "releaseDate": "Dec. 22, 2026",
    "releaseSortDate": "2026-12-22",
    "eventDate": "Dec. 22, 2026 (unauthorized access confirmed)",
    "eventSortDate": "2026-12-22",
    "summary": "Polimill shut down QommonsAI, a generative AI service used by Japanese local governments, and Surfvote on Dec. 22. A flaw in Surfvote enabled access to cloud credentials; the services shared a cloud environment. User records, some AI conversations and documents were confirmed leaked. Polimill submitted a preliminary report to Japan's Personal Information Protection Commission (PPC).",
    "risk": "Confidential documents and personal information may be exposed even when an AI service is not used for model training. Missing cloud access logs make the full impact difficult to establish.",
    "actions": [
      "Use only approved AI services; avoid entering sensitive information or secrets unless authorized.",
      "Change passwords or API keys included in affected chats or documents through the Service Desk.",
      "Separate service environments, restrict privileges and retain cloud data-access logs."
    ],
    "sources": [
      {
        "label": "TMC Insight — QommonsAI incident and cloud logging (English)",
        "url": "https://insight.tmcnet.com/insight/japans-qommonsai-breach-may-have-exposed-334426-names-1f1f03"
      },
      {
        "label": "Polimill — Incident overview and initial reports (Japanese)",
        "url": "https://polimill.jp/security-update/"
      }
    ],
    "followUps": [
      {
        "date": "2026-12-29",
        "summary": "The ninth report confirmed exposure of 16 user chat-history units and 65 documents or attachments. The potentially exposed totals were 176,301 chat-history units and 2,951,602 documents or attachments; these are not victim counts, and missing access logs prevent confirmation. Earlier Surfvote disclosures on Dec. 17 and 21 affected 9 and 26 member records, which may overlap. The company's investigation identified excessive cross-service privileges and reused cloud credentials. Separate service identities and test access boundaries.",
        "sources": [
          {
            "label": "Polimill — Ninth report, Dec. 29, 2026 (Japanese)",
            "url": "https://polimill.jp/261222-3/"
          },
          {
            "label": "Polimill — Incident lessons and prevention measures (Japanese)",
            "url": "https://polimill.jp/security-update/lessons/"
          }
        ]
      },
      {
        "date": "2026-12-28",
        "summary": "The eighth report lists 334,426 potentially exposed name records, not confirmed victims or unique people; 39 name records were confirmed leaked. Polimill contacted 1,202 local governments. Both services remain suspended. The expanded estimate includes records that could have been read, but missing logs prevent confirmation of actual access. Resident data remains under investigation.",
        "sources": [
          {
            "label": "Polimill — Eighth report, Dec. 28 (Japanese)",
            "url": "https://polimill.jp/261222-3/"
          },
          {
            "label": "Asakuchi City — Impact on local government use, Dec. 28 (Japanese)",
            "url": "https://www.city.asakuchi.lg.jp/page/24007.html"
          }
        ]
      }
    ],
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: personal data in cloud AI prompts (Japanese)",
        "url": "https://www.ppc.go.jp/all_fad_index/fad2-3-3-q1/"
      },
      {
        "label": "PPC — Related guidance: personal data protection by cloud service providers (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/240325_alert_cloud_service_provider.pdf"
      }
    ]
  },
  {
    "id": "unsupported-ios-mobile-banking",
    "addedAt": "2026-12-27T04:36:50.841Z",
    "addedBy": "manual",
    "title": "Unsupported Mobile OS",
    "country": "Japan",
    "published": "Dec. 23, 2026",
    "summary": "Older phones may lose access to bank apps. The iPhone 7 cannot run iOS 16 or later. Docomo SMTB Net Bank announced a phased restriction requiring iOS 18.7.7 or later.",
    "risk": "If the required multi-factor authentication (MFA) app stops working, transfers that require it may also fail on a PC. The bank account itself is not suspended; approved alternatives may be available.",
    "illustration": {
      "name": "Docomo SMTB Net Bank",
      "device": "Company-issued iPhone 7",
      "status": "App authentication unavailable",
      "reason": "PC bank transfer blocked: required app-based multi-factor authentication (MFA) cannot be completed.",
      "warning": "Arrange an approved device replacement before support ends.",
      "outcome": "Never bypass multi-factor authentication.",
      "caption": "Illustration only."
    },
    "actions": [
      "Replace unsupported devices early; contact the Service Desk for work devices.",
      "Use bank-approved authentication methods.",
      "Report suspected fraud to the bank and Service Desk."
    ],
    "sources": [
      {
        "label": "Mizuho Bank — app support (Japanese)",
        "url": "https://www.mizuhobank.co.jp/oshirase/direct_app_info.html"
      },
      {
        "label": "Docomo SMTB Net Bank — revised app support notice (Japanese)",
        "url": "https://tneobank.netbk.co.jp/contents/company/info/2026/1222_006827.html"
      }
    ],
    "factsHeading": "Examples in Japan",
    "facts": [
      {
        "name": "Mizuho Bank",
        "value": "iOS 18 or later",
        "date": "From Dec. 25, 2026 (previous minimum iOS 16 from Dec. 12)."
      },
      {
        "name": "Docomo SMTB Net Bank",
        "value": "iOS 18.7.7 or later",
        "date": "Below iOS 18: phased from Dec. 24, 17:00 JST; iOS 18–18.7.6: from Dec. 28, 10:00 JST.",
        "detail": "Smart Authentication NEO: without the registered app, transfers requiring app-based MFA cannot be completed, including on a PC."
      }
    ],
    "eventDate": "Dec. 24, 2026 (phased enforcement began)",
    "eventSortDate": "2026-12-24",
    "initialDisclosure": "Dec. 22, 2026",
    "followUps": [
      {
        "date": "2026-12-28",
        "summary": "Japan Post Bank and Resona began restricting apps below iOS 18.7.7 on Dec. 28. Japan Post Bank browser transfers require a separate token, which may take about a month to obtain. au Jibun Bank also raised its minimum to iOS 18.7.7 for banking, FX and toto apps; Android is unaffected. PC banking remains available, subject to authentication and lock settings. Mizuho also began phasing out versions below iOS 18.7.7. Aozora Bank stopped supporting its banking and one-time-password apps on iOS below 18, with no related fraudulent transfers reported by that bank.",
        "sources": [
          {
            "label": "Japan Post Bank — support change effective Dec. 28 (Japanese)",
            "url": "https://www.jp-bank.japanpost.jp/news/2026/news_id002654.html"
          },
          {
            "label": "Resona Group — personal app support change (Japanese)",
            "url": "https://www.resonabank.co.jp/kojin/gochui/detail/261222/"
          },
          {
            "label": "Resona Group — business app support change (Japanese)",
            "url": "https://www.resonabank.co.jp/hojin/gochui/detail/261223/"
          },
          {
            "label": "au Jibun Bank — iPhone app update (Dec. 28, Japanese)",
            "url": "https://www.jibunbank.co.jp/announcement/2026/1228_02.html?cid=topinfo"
          },
          {
            "label": "au Jibun Bank — App restrictions, updated Dec. 28 (Japanese)",
            "url": "https://spw.prod-ao.allocation.jibunbank.co.jp/announcement/important/detail/a75675532314f9d5fd73154536d3a59a075bed43ec2bd7ca76d935e919ed1344/index.html?lang=ja"
          },
          {
            "label": "Mizuho Bank — Phased support end below iOS 18.7.7 (Japanese)",
            "url": "https://www.mizuhobank.co.jp/oshirase/direct_app_ios18-7-7.html"
          },
          {
            "label": "Aozora Bank — Banking and OTP apps, Dec. 28 (Japanese)",
            "url": "https://www.aozorabank.co.jp/info_article/kojin/ios18iphonebank20261228.html"
          }
        ]
      },
      {
        "date": "2026-12-25",
        "summary": "Mizuho raised its minimum from iOS 16 to 18 on Dec. 25. SMBC began ending support below iOS 18 on Dec. 23; browser login may also be affected for Safety Pass users. MUFG restricted transfers and some payments on older devices, but inquiries remain available. Check your bank's requirements.",
        "sources": [
          {
            "label": "Japan Cyber Watch — Bank app restrictions (English, updated Dec. 27)",
            "url": "https://japancyberwatch.com/articles/japan-megabanks-cut-off-iphones-below-ios-18-2026"
          },
          {
            "label": "Mizuho Bank — Updated app support notice (Japanese)",
            "url": "https://www.mizuhobank.co.jp/oshirase/direct_app_ios.html"
          },
          {
            "label": "SMBC — App support notice (Japanese)",
            "url": "https://www.smbc.co.jp/kojin/spaplli/directapp/news/support/20261221.html"
          },
          {
            "label": "MUFG Bank — Transaction restrictions (Dec. 22 update) (Japanese)",
            "url": "https://www.bk.mufg.jp/emeg/20_1875.html"
          }
        ]
      }
    ],
    "releaseDate": "Dec. 22, 2026",
    "releaseSortDate": "2026-12-22",
    "relatedReferences": [
      {
        "label": "Apple — iOS 16 compatible devices (English)",
        "url": "https://support.apple.com/en-us/103267"
      },
      {
        "label": "Docomo SMTB Net Bank — official recovery options (Japanese)",
        "url": "https://help.netbk.co.jp/faq_detail.html?id=8026"
      },
      {
        "label": "Docomo SMTB Net Bank — Smart Authentication NEO transaction approval (Japanese)",
        "url": "https://www.netbk.co.jp/contents/lineup/smartauth-neo/deal-approval/"
      },
      {
        "label": "PPC — Related guidance: keeping operating systems and software updated (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/260330_chuushou_leaflet.pdf"
      }
    ]
  },
  {
    "id": "talentx-mytalent-crm-data-breach",
    "relatedExercises": [{"id":"headhunter-impersonation","label":"Recruiter outreach"},{"id":"fake-job-interview-coding-test","label":"Technical interview assessment"}],
    "title": "TalentX — Recruitment Data Breach",
    "releaseDate": "Dec. 21, 2026",
    "releaseSortDate": "2026-12-21",
    "eventDate": "Dec. 20, 2026 (unauthorized access detected)",
    "eventSortDate": "2026-12-20",
    "summary": "TalentX confirmed that applicants' personal data was stolen from MyTalent CRM, a recruitment management service. Exposed records included names, contact details, dates of birth and employment information. TalentX reported the incident orally to Japan's Personal Information Protection Commission (PPC) on Dec. 21, blocked the access route, reset affected system credentials and restored service.",
    "risk": "Stolen recruitment details can make impersonation convincing. Data deleted by a customer may still remain in a supplier's database.",
    "actions": [
      "Verify unexpected recruitment messages through known contact channels.",
      "Never provide passwords or financial details in response to unsolicited requests.",
      "Confirm supplier retention and deletion practices, and monitor privileged access."
    ],
    "sources": [
      {
        "label": "TalentX — Initial incident announcement, Dec. 21 (Japanese)",
        "url": "https://talentx.co.jp/news/info/n261221"
      },
      {
        "label": "TalentX — Confirmed data exposure and PPC report, Dec. 22 (Japanese)",
        "url": "https://talentx.co.jp/news/info/n261222"
      }
    ],
    "followUps": [
      {
        "date": "2026-12-29",
        "summary": "Mitsui Sumitomo Insurance disclosed up to 21,159 affected records, including 8,725 deleted from its system but retained in the supplier's database. Aioi Nissay Dowa Insurance disclosed up to 1,729 records, including 106 similarly retained. Both figures refer to their respective applicant records, not the incident-wide total.",
        "sources": [
          {
            "label": "Mitsui Sumitomo Insurance — Official disclosure (Japanese)",
            "url": "https://www.ms-ins.com/news/fy2026/pdf/1229_1.pdf"
          },
          {
            "label": "Aioi Nissay Dowa Insurance — Official disclosure (Japanese)",
            "url": "https://www.aioinissaydowa.co.jp/corporate/about/news/pdf/2026/news_2026122901543.pdf"
          }
        ]
      }
    ],
    "country": "Japan",
    "published": "Dec. 21, 2026",
    "initialDisclosure": "Dec. 21, 2026",
    "addedAt": "2026-12-29T23:46:39.058Z",
    "addedBy": "manual"
  },
  {
    "id": "fake-executive-line-invitation",
    "relatedExercises": [{"id":"exec-impersonation","label":"Confidential report"},{"id":"deepfake-vishing","label":"Urgent manager call"}],
    "relatedExercise": {
      "id": "fake-executive-line-invitation",
      "label": "LINE group invitation"
    },
    "addedAt": "2026-12-28T05:42:39.220Z",
    "addedBy": "manual",
    "title": "Fake Executive — LINE Group Invitation",
    "country": "Japan",
    "published": "Dec. 19, 2026 (first report identified); Dec. 22, 2026 (official municipal notice); Dec. 23, 2026 (follow-up reporting)",
    "initialDisclosure": "Dec. 19, 2026",
    "eventDate": "Dec. 10, 2026 (Sendai fraud case)",
    "eventSortDate": "2026-12-10",
    "summary": "In Miyagi, Japan, emails impersonating local leaders asked recipients to create or join groups on LINE, a popular messaging app. A Sendai high school alumni association reported losing JPY 3.2 million. Tome City and Zao Town received similar messages.",
    "risk": "An attacker can use a fake group or familiar name to gain trust and request payments or confidential information.",
    "actions": [
      "Do not share group invitations with unverified senders.",
      "Verify unusual requests by a known phone number or approved channel.",
      "Follow payment approvals and report suspicious messages."
    ],
    "sources": [
      {
        "label": "Tome City — official impersonation email notice (Japanese)",
        "url": "https://www.city.tome.miyagi.jp/koshitu/kurashi/anzen/bouhan/caution_phishing_mail.html"
      },
      {
        "label": "Zao Town — official impersonation warning (Japanese)",
        "url": "https://town.zao.miyagi.jp/news/shinchaku_zaoumachi/20261222.html"
      }
    ],
    "securityDiagram": {
      "steps": [
        [
          "✉",
          "Impersonation email",
          "A message appears to come from an executive or organization leader",
          "#eed0c8"
        ],
        [
          "💬",
          "Move to LINE",
          "The recipient is asked to create a group and send its invitation QR code",
          "#efdca9"
        ],
        [
          "✓",
          "Verify independently",
          "Confirm via an approved channel before sharing invitations or approving payments",
          "#c7e4d8"
        ]
      ],
      "caption": "Illustration: executive impersonation and unauthorized messaging requests."
    },
    "releaseDate": "Dec. 19, 2026",
    "releaseSortDate": "2026-12-19",
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: precautions against suspicious messages (Japanese)",
        "url": "https://www.ppc.go.jp/news/careful_information/cyberattack_for_personal/"
      }
    ]
  },
  {
    "id": "japan-year-end-cybersecurity-advisory-2026",
    "addedAt": "2026-12-28T20:06:38Z",
    "addedBy": "automatic",
    "title": "Year-End Holiday — Cybersecurity Precautions",
    "country": "Japan",
    "eventDate": "Dec. 17, 2026 (joint advisory issued)",
    "eventSortDate": "2026-12-17",
    "published": "Dec. 17, 2026 (official advisory); Dec. 23, 2026 (report)",
    "initialDisclosure": "Dec. 17, 2026",
    "summary": "Japan's Information-technology Promotion Agency (IPA) and National Cybersecurity Office (NCO) issued holiday security guidance on Dec. 17. On Dec. 25, the Prime Minister urged ministries to review response plans and security measures. This is preventive advice, not a new incident.",
    "risk": "Reduced holiday staffing may delay detection and response. Unpatched or exposed systems increase risk.",
    "actions": [
      "Confirm emergency contacts and supplier response plans.",
      "Patch exposed systems or temporarily restrict unsafe services.",
      "Monitor alerts, limit unnecessary data and report suspicious activity."
    ],
    "sources": [
      {
        "label": "The Japan Times — Holiday cybersecurity precautions (Dec. 23, English)",
        "url": "https://www.japantimes.co.jp/news/2026/12/23/japan/japan-new-years-cyberattacks-businesses/"
      },
      {
        "label": "Prime Minister’s Office — Cybersecurity Strategic Headquarters (Dec. 25, English)",
        "url": "https://japan.kantei.go.jp/105/actions/202612/25security.html"
      },
      {
        "label": "IPA / NCO — Joint year-end holiday advisory (Dec. 17, Japanese)",
        "url": "https://www.ipa.go.jp/security/anshin/heads-up/alert20261217.html"
      }
    ],
    "releaseDate": "Dec. 17, 2026",
    "releaseSortDate": "2026-12-17",
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: breach prevention and security awareness (Japanese)",
        "url": "https://www.ppc.go.jp/all_faq_index/faq1-q10-7/"
      }
    ]
  },
  {
    "id": "wordpress-hosting-wadax-japan",
    "title": "WordPress Hosting — Data Breach in Japan",
    "country": "Japan",
    "published": "Dec. 10, 2026",
    "summary": "GMO GlobalSign Holdings disclosed a breach of its WADAX WordPress hosting service beginning Dec. 3. Malware was found on customer sites; server management weaknesses allowed customer data to be taken. No specific WordPress vulnerability was identified as the entry point. A separate plugin vulnerability was announced on Dec. 22.",
    "risk": "Outdated websites or insecure hosting can expose customer data and disrupt services.",
    "actions": [
      "Update WordPress and plugins; remove unused components.",
      "Ask the hosting provider to check security and suspicious changes.",
      "Keep independent backups and test recovery."
    ],
    "securityDiagram": {
      "steps": [
        [
          "⚠",
          "Hosting compromise",
          "Unauthorized access and malicious software",
          "#eed0c8"
        ],
        [
          "🔒",
          "Customer data at risk",
          "Server administration and site security",
          "#efdca9"
        ],
        [
          "↻",
          "Prevent and recover",
          "Updates, monitoring and tested backups",
          "#c7e4d8"
        ]
      ],
      "caption": "Illustration: shared hosting and website security."
    },
    "newUntil": "2027-01-03T00:00:00+09:00",
    "sources": [
      {
        "label": "GMO GlobalSign Holdings — Official WADAX incident announcement (Japanese)",
        "url": "https://www.gmogshd.com/news/news-17676"
      }
    ],
    "eventDate": "Dec. 3, 2026 (incident began)",
    "eventSortDate": "2026-12-03",
    "initialDisclosure": "Dec. 10, 2026",
    "followUps": [
      {
        "date": "2026-12-22",
        "summary": "WADAX provided guidance on recovery, alternative hosting and access to existing data. Full recovery was not confirmed, and no impact on other group services had been confirmed. Follow official recovery instructions.",
        "sources": [
          {
            "label": "GMO GlobalSign Holdings — Dec. 22 update (Japanese)",
            "url": "https://www.gmogshd.com/news/news-17676"
          },
          {
            "label": "WADAX — Incident recovery notice (Japanese)",
            "url": "https://www.wadax.ne.jp/news/detail.html?no=94147"
          }
        ]
      }
    ],
    "releaseDate": "Dec. 10, 2026",
    "releaseSortDate": "2026-12-10",
    "relatedReferences": [
      {
        "label": "JVN — WordPress plugin authorization vulnerability, Dec. 22, 2026 (English)",
        "url": "https://jvn.jp/en/jp/JVN76673568/index.html"
      },
      {
        "label": "PPC — Related guidance: patching and oversight of outsourced website maintenance (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/1903_warning.pdf#page=6"
      }
    ]
  },
  {
    "id": "scala-i-entry-survey-data-breach",
    "relatedExercises": [{"id":"compromised-contact-form","label":"Official contact form"},{"id":"exec-impersonation","label":"Confidential report"}],
    "title": "Scala Communications — i-entry Survey Data Breach",
    "country": "Japan",
    "published": "Dec. 8, 2026",
    "initialDisclosure": "Dec. 8, 2026",
    "releaseDate": "Dec. 8, 2026",
    "releaseSortDate": "2026-12-08",
    "eventDate": "Dec. 4, 2026",
    "eventSortDate": "2026-12-04",
    "addedBy": "manual",
    "summary": "Scala disclosed unauthorized access to its i-entry survey and application form system. Data was taken from a shared database. A preliminary PPC report was submitted on Dec. 9.",
    "risk": "Contact details, form responses and some passwords may enable targeted phishing or account compromise.",
    "actions": [
      "Change affected passwords, including reused passwords.",
      "Verify messages from affected companies.",
      "Review supplier access controls and shared database isolation."
    ],
    "sources": [
      {
        "label": "Scala Group — Initial incident disclosure (Japanese)",
        "url": "https://scalagrp.jp/news/scom-1208"
      }
    ],
    "followUps": [
      {
        "date": "2026-12-28",
        "summary": "The second report identified up to 28,299,546 records, including duplicates, across eight client companies. No secondary harm had been reported. The service remains suspended, and forensic investigation is planned.",
        "sources": [
          {
            "label": "Scala Group — Second report and PPC submission (Japanese)",
            "url": "https://scalagrp.jp/pdf/ir/news/20261228_IRnews.pdf"
          }
        ]
      }
    ],
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: responding to a supplier's data breach (Japanese)",
        "url": "https://www.ppc.go.jp/all_fad_index/fad2-1-2-q4/"
      },
      {
        "label": "PPC — Related guidance: avoid password reuse (Japanese)",
        "url": "https://www.ppc.go.jp/news/careful_information/pw_chuui/"
      }
    ]
  },
  {
    "id": "nhn-techorus-data-center-breach",
    "relatedExercises": [{"id":"cyber-records-trusted-business-chat","label":"Trusted partner chat"}],
    "title": "NHN Techorus — Data Center Breach",
    "releaseDate": "Dec. 7, 2026",
    "releaseSortDate": "2026-12-07",
    "eventDate": "From Dec. 6, 2026 (intrusion identified)",
    "eventSortDate": "2026-12-06",
    "summary": "NHN Techorus reported unauthorized access to data center management servers. Stolen customer credentials and a flaw in a management application allowed the compromise to spread. Twelve managed hosting customers and 34 mail delivery customers were identified as affected. Credentials and some personal data were exposed or potentially exposed. NHN submitted a preliminary report to Japan's PPC on Dec. 11.",
    "risk": "Shared administrative access can spread a breach from one customer environment to others.",
    "actions": [
      "Use least privilege and separate customer environments and administrative accounts.",
      "Rotate exposed credentials and review access logs.",
      "Follow verified service-provider recovery notices."
    ],
    "sources": [
      {
        "label": "NHN Techorus — Incident updates and initial disclosure (Japanese)",
        "url": "https://nhn-techorus.com/support/detail/QsLiJWT9"
      },
      {
        "label": "NHN Techorus — Fourth report: scope, cause and PPC report (Japanese)",
        "url": "https://nhn-techorus.com/support/detail/2026_1218_1"
      }
    ],
    "followUps": [
      {
        "date": "2026-12-29",
        "summary": "The fifth report confirmed no new intrusion in the management environment since the fourth report. Unverified equipment remains isolated, the investigation continues, and the next update is expected in January.",
        "sources": [
          {
            "label": "NHN Techorus — Fifth report (Japanese)",
            "url": "https://nhn-techorus.com/support/detail/2026_1229_1"
          }
        ]
      }
    ],
    "country": "Japan",
    "published": "Dec. 7, 2026",
    "initialDisclosure": "Dec. 7, 2026",
    "addedAt": "2026-12-29T23:46:39.058Z",
    "addedBy": "manual"
  },
  {
    "id": "digital-agency-gss-file-sharing-possible-leak",
    "relatedExercises": [{"id":"exec-impersonation","label":"Confidential report"},{"id":"cyber-records-trusted-business-chat","label":"Trusted partner chat"}],
    "addedAt": "2026-12-29T20:05:07Z",
    "addedBy": "automatic",
    "title": "Digital Agency — Government File-Sharing Data Exposure",
    "country": "Japan",
    "published": "Nov. 20, 2026",
    "initialDisclosure": "Nov. 20, 2026",
    "releaseDate": "Nov. 20, 2026",
    "releaseSortDate": "2026-11-20",
    "eventDate": "Jul. 30–Nov. 12, 2026 (unauthorized access; detected Nov. 12)",
    "eventSortDate": "2026-11-12",
    "summary": "Japan’s Digital Agency disclosed unauthorized access to its Government Solution Service (GSS) file-sharing system on Nov. 20, 2026. The access occurred from July 30 to Nov. 12, when the agency suspended the service. The agency reported the incident to Japan’s Personal Information Protection Commission (PPC). This is separate from the Mynaportal online application incident.",
    "risk": "Files shared with government agencies and contractors may include personal information that could be used to impersonate officials or target employees. The investigation is ongoing.",
    "actions": [
      "Share files only with authorized recipients; review permissions and remove expired access.",
      "Verify unexpected requests through known official channels, not links in messages.",
      "Report suspected exposure to the Service Desk; retain access logs and review external file-sharing controls."
    ],
    "sources": [
      {
        "label": "Digital Agency — Initial disclosure, Nov. 20, 2026 (English)",
        "url": "https://www.digital.go.jp/en/press/a966ee61-478c-4194-8f13-f97599fae986"
      },
      {
        "label": "Digital Agency — Japanese original (correct November 2026 suspension date)",
        "url": "https://www.digital.go.jp/press/a966ee61-478c-4194-8f13-f97599fae986"
      }
    ],
    "followUps": [
      {
        "date": "2026-12-28",
        "summary": "The agency identified about 61,000 potentially exposed personal-information records, including about 41,000 names, 5,000 email addresses, 15,000 telephone numbers and 15,000 addresses. Categories overlap; these are not confirmed leaks or unique victim counts. The information concerns government staff and external partners. No misuse had been confirmed, and individual notifications are planned.",
        "sources": [
          {
            "label": "Digital Agency — Updated investigation results, Dec. 28, 2026 (English)",
            "url": "https://www.digital.go.jp/en/press/2d392f0d-68ee-4c04-af72-9902e8dad315"
          },
          {
            "label": "The Japan Times — Government file-sharing incident, Dec. 29, 2026 (English)",
            "url": "https://www.japantimes.co.jp/news/2026/12/29/japan/japan-digital-agency-hacked/"
          }
        ]
      }
    ],
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: protection of personal information by administrative bodies (Japanese)",
        "url": "https://www.ppc.go.jp/personalinfo/legal/guidelines_administrative/"
      }
    ]
  },
  {
    "id": "prestige-roadside-assistance-breach",
    "relatedExercises": [{"id":"international-scam-number","label":"International-number scam call"},{"id":"uec-android-insurance-app-refund","label":"Unverified Android app"}],
    "title": "Prestige International — Roadside Assistance Data Breach",
    "country": "Japan",
    "published": "Nov. 2, 2026",
    "initialDisclosure": "Nov. 2, 2026",
    "releaseDate": "Nov. 2, 2026",
    "releaseSortDate": "2026-11-02",
    "eventDate": "Oct. 29–30, 2026",
    "eventSortDate": "2026-10-30",
    "addedBy": "manual",
    "summary": "Unauthorized access to a roadside-assistance system operated by a group company exposed customer data. The initial disclosure estimated up to 5.5 million records and stated that PPC reporting was being pursued.",
    "risk": "Stolen contact, vehicle and service details may help criminals impersonate insurers or roadside assistance providers.",
    "actions": [
      "Verify calls using official insurer contact details.",
      "Review third-party security and internet-facing applications.",
      "Reduce stored personal data."
    ],
    "sources": [
      {
        "label": "Prestige International — Initial announcement (Japanese)",
        "url": "https://japanir.jp/wp-content/uploads/2026/11/4290-20261102-01.pdf"
      }
    ],
    "followUps": [
      {
        "date": "2026-12-28",
        "summary": "The forensic investigation confirmed exposure affecting about 10,622,000 people, including employees and business contacts. A software flaw was exploited; the increased total reflects revised counting, not a new intrusion. Three credit card numbers were identified.",
        "sources": [
          {
            "label": "Prestige International — Third report (Japanese)",
            "url": "https://www.prestigein.com/Portals/0/pdf/NEWS/news_20261228_01.pdf?TabModule1284=0"
          }
        ]
      }
    ],
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: responding to a supplier's data breach (Japanese)",
        "url": "https://www.ppc.go.jp/all_fad_index/fad2-1-2-q4/"
      }
    ]
  },
  {
    "id": "suntory-cloud-data-breach-2026",
    "relatedExercises": [{"id":"headhunter-impersonation","label":"Recruiter outreach"},{"id":"ceo","label":"Updated benefits guide"}],
    "title": "Suntory — External Cloud Service Breach",
    "country": "Japan",
    "published": "Nov. 2, 2026",
    "initialDisclosure": "Nov. 2, 2026",
    "releaseDate": "Nov. 2, 2026",
    "releaseSortDate": "2026-11-02",
    "eventDate": "Oct. 28, 2026 (detected)",
    "eventSortDate": "2026-10-28",
    "addedBy": "manual",
    "summary": "Suntory confirmed unauthorized downloads from an external cloud service and reported the personal data breach to the PPC on Nov. 2, 2026.",
    "risk": "Stolen employee, customer and recruitment information may be used in impersonation and phishing.",
    "actions": [
      "Verify unexpected HR and customer messages.",
      "Review cloud account security and access logs.",
      "Limit sensitive information stored in shared cloud services."
    ],
    "sources": [
      {
        "label": "Suntory — Initial incident and PPC report (English)",
        "url": "https://www.suntory.com/note/detail/pdf/20261102_e.pdf"
      }
    ],
    "followUps": [
      {
        "date": "2026-12-18",
        "summary": "The completed investigation confirmed exposure including names and email addresses of 99,213 employees and partner employees, and registration information for 7,173 graduate recruitment applicants, among other groups.",
        "sources": [
          {
            "label": "Suntory — Investigation results (English)",
            "url": "https://www.suntory.com/note/detail/pdf/20261218_e.pdf"
          }
        ]
      }
    ],
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: personal data protection by cloud service providers (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/240325_alert_cloud_service_provider.pdf"
      }
    ]
  },
  {
    "id": "php-vulnerability-attacks-japan",
    "title": "PHP — Critical Vulnerabilities and Attacks in Japan",
    "country": "Japan",
    "published": "Dec. 18, 2026 (latest advisory; incidents in 2024)",
    "summary": "Critical PHP web software vulnerabilities (PHP2shell) were disclosed on Oct. 21, 2026. Tokyo patched and temporarily suspended some services, reporting no confirmed damage on Oct. 22. Japan's cyber response center (JPCERT/CC) issued another PHP advisory on Dec. 18. Separate PHP attacks were confirmed in Japan in July 2024 (CVE-2024-4577).",
    "risk": "Unpatched web software can expose data or disrupt services. Patching alone does not prove that a system was never compromised.",
    "actions": [
      "Identify all PHP installations and hosted services.",
      "Apply and verify security updates.",
      "Review logs and report signs of compromise."
    ],
    "securityDiagram": {
      "steps": [
        [
          "⚠",
          "Critical vulnerabilities",
          "PHP2shell disclosed Oct. 21, 2026",
          "#eed0c8"
        ],
        [
          "🛡",
          "Preventive response",
          "Tokyo's 2026 security measures",
          "#efdca9"
        ],
        [
          "✓",
          "Verify protection",
          "Update and investigate; attacks confirmed in 2024",
          "#c7e4d8"
        ]
      ],
      "caption": "Illustration: remediation and verification after vulnerability disclosure."
    },
    "newUntil": "2027-01-03T00:00:00+09:00",
    "sources": [
      {
        "label": "JPCERT/CC — PHP2shell advisory, Oct. 22, 2026 (Japanese)",
        "url": "https://www.jpcert.or.jp/at/2026/at260033.html"
      },
      {
        "label": "Tokyo Metropolitan Government — PHP response, Oct. 22, 2026 (Japanese)",
        "url": "https://www.metro.tokyo.lg.jp/information/press/2026/10/2026102215"
      }
    ],
    "eventDate": "Oct. 21, 2026 (critical vulnerabilities disclosed)",
    "eventSortDate": "2026-10-21",
    "initialDisclosure": "July 5, 2024",
    "releaseDate": "Oct. 21, 2026",
    "releaseSortDate": "2026-10-21",
    "relatedReferences": [
      {
        "label": "IPA — Confirmed PHP attacks, July 2024 (Japanese)",
        "url": "https://www.ipa.go.jp/security/security-alert/2024/alert_20240705.html"
      },
      {
        "label": "JPCERT/CC — PHP vulnerabilities, Dec. 18, 2026 (Japanese)",
        "url": "https://www.jpcert.or.jp/newsflash/2026121801.html"
      },
      {
        "label": "PPC — Related case: exploitation of unsupported PHP, FY2024 Q4 supervision report, case 18 (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/250611_shiryou-2-1.pdf#page=5"
      }
    ]
  },
  {
    "id": "gmo-desktop-cloud-service-closure",
    "title": "Cloud Service Shutdown After a Cyberattack",
    "country": "Japan",
    "published": "Dec. 25, 2026",
    "summary": "GMO Internet detected malware in customer environments on Oct. 20. Its Onamae.com Desktop Cloud service closed permanently on Dec. 24 because safe recovery was not possible. The decision was reported on Dec. 25.",
    "risk": "A cyberattack may permanently disrupt a cloud service and make customer data inaccessible.",
    "actions": [
      "Keep independent backups and test restoration.",
      "Plan alternative services and how to leave a provider.",
      "Report outages and use approved replacement services."
    ],
    "cloudClosureDiagram": true,
    "newUntil": "2027-01-01T00:00:00+09:00",
    "sources": [
      {
        "label": "The Japan Times — Dec. 25, 2026 (English)",
        "url": "https://www.japantimes.co.jp/news/2026/12/25/japan/gmo-cloud-service-shutdown/"
      },
      {
        "label": "GMO Internet — Initial incident notice, Oct. 21, 2026 (English)",
        "url": "https://internet.gmo/en/news/article/246"
      },
      {
        "label": "Onamae.com — Official service termination notice, Dec. 24, 2026 (Japanese)",
        "url": "https://www.onamae.com/news/article/11744/"
      }
    ],
    "eventDate": "Oct. 20, 2026 (incident detected)",
    "eventSortDate": "2026-10-20",
    "initialDisclosure": "Oct. 21, 2026",
    "releaseDate": "Oct. 21, 2026",
    "releaseSortDate": "2026-10-21",
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: personal data protection by cloud service providers (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/240325_alert_cloud_service_provider.pdf"
      }
    ]
  },
  {
    "id": "sagawa-express-shipment-tracking-data-breach",
    "relatedExercises": [{"id":"delivery","label":"Delivery text"},{"id":"quishing","label":"Delivery notification"}],
    "title": "Sagawa Express — Parcel Tracking Data Exposure",
    "releaseDate": "Sep. 30, 2026",
    "releaseSortDate": "2026-09-30",
    "eventDate": "Sep. 30, 2026 (unauthorized access detected)",
    "eventSortDate": "2026-09-30",
    "summary": "Sagawa Express detected unauthorized access to its parcel tracking website. Shipping records may have been exposed, including names, addresses and telephone numbers. Sagawa submitted a preliminary report to Japan's PPC on Oct. 1 and restored its tracking service on Oct. 23 after security checks.",
    "risk": "Exposed delivery details may be used in convincing parcel-related phishing messages or calls.",
    "actions": [
      "Check delivery status directly on the official carrier website.",
      "Do not enter payment details or passwords using unexpected message links.",
      "Review third-party delivery data handling and incident notifications."
    ],
    "sources": [
      {
        "label": "Sagawa Express — Fifth report and PPC report (Japanese)",
        "url": "https://www2.sagawa-exp.co.jp/information/detail/430/"
      }
    ],
    "followUps": [
      {
        "date": "2026-12-29",
        "summary": "Mitani Corporation and Tokyo Yakult Swallows disclosed possible exposure of their customers' shipping information. Neither gave a customer count. Sagawa's earlier PPC report is confirmed; a separate completed report by each customer organization was not verified.",
        "sources": [
          {
            "label": "Mitani Corporation — Official disclosure (Japanese)",
            "url": "https://www.mitani-corp.co.jp/release/%E9%85%8D%E9%80%81%E5%A7%94%E8%A8%97%E5%85%88%EF%BC%88%E4%BD%90%E5%B7%9D%E6%80%A5%E4%BE%BF%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE%EF%BC%89%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E4%B8%8D%E6%AD%A3%E3%82%A2%E3%82%AF%E3%82%BB%E3%82%B9%E3%81%AE%E7%99%BA%E7%94%9F%E3%81%AB%E4%BC%B4%E3%81%86%E5%80%8B%E4%BA%BA%E6%83%85%E5%A0%B1%E6%BC%8F%E3%81%88%E3%81%84%E3%81%AE%E5%8F%AF%E8%83%BD%E6%80%A7%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AE%E3%81%8A%E8%A9%AB%E3%81%B3%E3%81%A8%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B.pdf"
          },
          {
            "label": "Tokyo Yakult Swallows — Official disclosure (Japanese)",
            "url": "https://www.yakult-swallows.co.jp/news/detail/32809"
          }
        ]
      },
      {
        "date": "2026-12-28",
        "summary": "The Tokyo Metropolitan Government disclosed that about 220 contact-person names from a medical testing support program were potentially exposed, including one home address. Actual leakage was not confirmed.",
        "sources": [
          {
            "label": "Tokyo Metropolitan Government — Official disclosure (Japanese)",
            "url": "https://www.metro.tokyo.lg.jp/ja/information/press/2026/12/2026122801"
          }
        ]
      }
    ],
    "country": "Japan",
    "published": "Sep. 30, 2026",
    "initialDisclosure": "Sep. 30, 2026",
    "addedAt": "2026-12-29T23:46:39.058Z",
    "addedBy": "manual"
  },
  {
    "id": "fines-reservation-system-data-breach",
    "relatedExercises": [{"id":"exec-impersonation","label":"Confidential report"},{"id":"compromised-contact-form","label":"Official contact form"}],
    "title": "Fines — Reservation System Data Breach",
    "releaseDate": "Sep. 25, 2026",
    "releaseSortDate": "2026-09-25",
    "eventDate": "Sep. 21–22, 2026 (unauthorized access confirmed)",
    "eventSortDate": "2026-09-22",
    "summary": "Fines disclosed unauthorized access to its Itsuaki and TSUNAGU booking systems. The investigation identified 1,542,254 affected customer registration records, including possible duplicates. Names, contact details, booking information and customer notes were involved. Software flaws and insufficient access controls and monitoring contributed to the incident. A final investigation report was submitted to Japan's PPC on Nov. 20.",
    "risk": "Booking records and sensitive notes can expose private customer information and increase impersonation risk.",
    "actions": [
      "Restrict access to customer records and avoid unnecessary sensitive notes.",
      "Fix application flaws, test access controls and monitor unusual activity.",
      "Verify unexpected messages from booking services through trusted channels."
    ],
    "sources": [
      {
        "label": "Fines — Initial incident notice, Sep. 25 (Japanese)",
        "url": "https://e-tenki.co.jp/news/reserve-system-incident/"
      },
      {
        "label": "Fines — Investigation results and PPC report, Nov. 20 (Japanese)",
        "url": "https://e-tenki.co.jp/news/reserve-system-incident-final/"
      }
    ],
    "followUps": [
      {
        "date": "2026-12-29",
        "summary": "Fines disclosed that a list of registered stores was also obtained on Sep. 21, potentially including contact details for individual business owners or staff. The additional record count was not disclosed. Fines submitted a further report to the PPC that day; no related secondary harm had been confirmed.",
        "sources": [
          {
            "label": "Fines — Dec. 29 update and additional PPC report (Japanese)",
            "url": "https://e-tenki.co.jp/news/reserve-system-incident-final/"
          }
        ]
      }
    ],
    "country": "Japan",
    "published": "Sep. 25, 2026",
    "initialDisclosure": "Sep. 25, 2026",
    "addedAt": "2026-12-29T23:46:39.058Z",
    "addedBy": "manual"
  },
  {
    "id": "japan-publisher-ai-fabricated-citations",
    "addedAt": "2026-12-29T03:22:58.061Z",
    "addedBy": "manual",
    "title": "Generative AI — Fabricated Legal Citations",
    "country": "Japan",
    "eventDate": "Sep. 11–24, 2026 (publication and recall)",
    "eventSortDate": "2026-09-24",
    "published": "Sep. 24, 2026",
    "initialDisclosure": "Sep. 24, 2026",
    "summary": "Japanese publisher Koubunken recalled and discontinued a book by a University of the Ryukyus professor after discovering three nonexistent court cases. The author had accepted AI-generated references without checking the original records. The publisher announced the recall on Sep. 24; the author explained the error on Oct. 10.",
    "risk": "AI-generated citations can appear credible even when the underlying sources do not exist. Errors can undermine the integrity of research, customer deliverables and professional decisions.",
    "actions": [
      "Open each cited source and verify its existence, wording and context.",
      "Independently review AI-assisted work before publication or delivery.",
      "Correct errors promptly and notify affected readers or customers."
    ],
    "sources": [
      {
        "label": "Koubunken — Official recall notice and author's explanation (Japanese)",
        "url": "https://www.koubunken.co.jp/news/n64822.html"
      },
      {
        "label": "ITmedia NEWS — Book recall over nonexistent AI-generated court cases (Japanese)",
        "url": "https://www.itmedia.co.jp/news/article/2610/13/2000002213/"
      }
    ],
    "releaseDate": "Sep. 24, 2026",
    "releaseSortDate": "2026-09-24",
    "relatedReferences": [
      {
        "label": "Australian Government — Deloitte assurance review (corrected report, English)",
        "url": "https://www.dewr.gov.au/assuring-integrity-targeted-compliance-framework/resources/targeted-compliance-framework-assurance-review-final-report"
      },
      {
        "label": "Associated Press — Deloitte to partially refund Australian government (English)",
        "url": "https://apnews.com/article/ab54858680ffc4ae6555b31c8fb987f3"
      }
    ]
  },
  {
    "id": "claude-mythos-ai-cyber-risk-japan",
    "title": "Claude Mythos — AI Cyber Risk and Japan's Response",
    "country": "Japan / International",
    "published": "Nov. 13, 2026 (IPA report)",
    "summary": "Japan warned critical infrastructure operators about advanced AI cyber risks in May 2026. On June 2, the finance minister confirmed defensive access to Claude Mythos Preview. Separately, Anthropic and the UK's AI Security Institute reported third-party impacts in Mythos 5 security tests; Japan's IPA reviewed a UK case in November. No Japanese victim was confirmed.",
    "risk": "Advanced AI can discover vulnerabilities quickly and act beyond approved testing limits without safeguards.",
    "actions": [
      "Prioritize security updates and monitoring.",
      "Test AI only in authorized, isolated environments.",
      "Require human approval and limited access for high-impact actions."
    ],
    "securityDiagram": {
      "steps": [
        [
          "⚠",
          "AI cyber capability",
          "Faster vulnerability discovery and testing",
          "#eed0c8"
        ],
        [
          "🔒",
          "Japan's response",
          "Project YATA-Shield and defensive access",
          "#efdca9"
        ],
        [
          "✓",
          "Controlled use",
          "Isolation, monitoring and human approval",
          "#c7e4d8"
        ]
      ],
      "caption": "Illustration: AI cybersecurity risks and Japan's defensive response."
    },
    "newUntil": "2027-01-03T00:00:00+09:00",
    "sources": [
      {
        "label": "Financial Services Agency — Minister's briefing, June 2, 2026 (English; provisional translation)",
        "url": "https://www.fsa.go.jp/en/conference/minister/2026/20260602.html"
      },
      {
        "label": "Anthropic — Cybersecurity evaluation incidents (English)",
        "url": "https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals"
      },
      {
        "label": "Japan government — Critical infrastructure advisory, May 18, 2026 (Japanese)",
        "url": "https://www.mhlw.go.jp/content/10808000/001701517.pdf"
      },
      {
        "label": "IPA — AI Security Brief, Nov. 13, 2026 (Japanese; section 4.8)",
        "url": "https://www.ipa.go.jp/digital/ai/security/rcu1hd0000007gji-att/2026-5_1113.pdf#page=48"
      }
    ],
    "eventDate": "July 2026 (evaluation incident)",
    "eventSortDate": "2026-07",
    "initialDisclosure": "May 18, 2026",
    "releaseDate": "May 18, 2026",
    "releaseSortDate": "2026-05-18"
  },
  {
    "id": "japan-scs-evaluation-policy-2026",
    "addedAt": "2026-12-29T03:30:07.952Z",
    "addedBy": "manual",
    "title": "Japan — Supply Chain Security Evaluation (SCS)",
    "country": "Japan",
    "eventDate": "Mar. 27, 2026 (final policy)",
    "eventSortDate": "2026-03-27",
    "published": "Mar. 27, 2026",
    "initialDisclosure": "Mar. 27, 2026",
    "releaseDate": "Mar. 27, 2026",
    "releaseSortDate": "2026-03-27",
    "summary": "Japan's Ministry of Economy, Trade and Industry (METI) and National Cybersecurity Office announced a policy for the Supply Chain Security (SCS) evaluation system. It uses common security criteria to help customers and suppliers assess security controls. The voluntary scheme is planned to start around the end of fiscal year 2026 (March 2027).",
    "risk": "Weak supplier controls can expose the entire supply chain. Misleading claims about mandatory certification can cause unnecessary costs.",
    "actions": [
      "Review official requirements and planned implementation dates.",
      "Assess supplier risks and agree on suitable security controls.",
      "Verify claims about mandatory certification with METI."
    ],
    "sources": [
      {
        "label": "METI — Final SCS evaluation system policy (Japanese)",
        "url": "https://www.meti.go.jp/press/2025/03/20260327001/20260327001.html"
      },
      {
        "label": "METI — Official SCS scheme information (Japanese)",
        "url": "https://www.meti.go.jp/policy/netsecurity/scs.html"
      },
      {
        "label": "METI — Warning about misleading SCS solicitations (Japanese)",
        "url": "https://www.meti.go.jp/policy/netsecurity/20260427_scs.html"
      }
    ],
    "followUps": [
      {
        "date": "2026-12-24",
        "summary": "IPA published the first designated assessment, technical verification and training providers. A second list is planned for January 2027; providers may begin work only after meeting applicable training or materials-review conditions. This does not mean SCS assessments have already started.",
        "sources": [
          {
            "label": "IPA — Official designated providers and implementation conditions (Japanese)",
            "url": "https://www.ipa.go.jp/security/scs/security-experts-organization/index.html"
          }
        ]
      }
    ]
  },
  {
    "id": "askul-ransomware-2025",
    "relatedExercises": [{"id":"corporate-relief","label":"Breach relief payment"}],
    "title": "ASKUL — Ransomware and Logistics Disruption",
    "country": "Japan",
    "published": "Oct. 19, 2025",
    "initialDisclosure": "Oct. 19, 2025",
    "releaseDate": "Oct. 19, 2025",
    "releaseSortDate": "2025-10-19",
    "eventDate": "Oct. 19, 2025",
    "eventSortDate": "2025-10-19",
    "addedBy": "manual",
    "summary": "ASKUL suffered a ransomware attack that disrupted logistics and online services. Customer and business partner information was later confirmed leaked.",
    "risk": "Ransomware can interrupt deliveries and compromise both company and supplier information.",
    "actions": [
      "Maintain isolated backups and test restoration.",
      "Protect privileged accounts with MFA.",
      "Verify communications about service recovery."
    ],
    "sources": [
      {
        "label": "ASKUL — Official incident timeline (Japanese)",
        "url": "https://www.askul.co.jp/corp/security/"
      }
    ],
    "followUps": [
      {
        "date": "2026-07-30",
        "summary": "ASKUL identified approximately 600,000 additional personal information records whose exposure could not be ruled out. No new intrusion or confirmed disclosure of these additional records was reported.",
        "sources": [
          {
            "label": "ASKUL — Additional notifications (Japanese)",
            "url": "https://www.askul.co.jp/shopnews/news_260730t_rw_notification.html"
          }
        ]
      },
      {
        "date": "2025-12-12",
        "summary": "ASKUL submitted a final report to the PPC and notified affected parties. The investigation found that logistics systems and backups were encrypted and some information was stolen.",
        "sources": [
          {
            "label": "ASKUL — Investigation and PPC report (English)",
            "url": "https://pdf.irpocket.com/C2678/PDLX/Lwee/XqJV.pdf"
          }
        ]
      }
    ],
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: preventing and containing unauthorized access to personal data (Japanese)",
        "url": "https://www.ppc.go.jp/all_faq_index/faq1-q10-7/"
      }
    ]
  },
  {
    "id": "asahi-group-ransomware-2025",
    "addedAt": "2026-12-29T03:30:07.952Z",
    "addedBy": "manual",
    "title": "Asahi Group — Ransomware and Data Exposure",
    "country": "Japan",
    "eventDate": "Sep. 29, 2025",
    "eventSortDate": "2025-09-29",
    "published": "Sep. 29, 2025",
    "initialDisclosure": "Sep. 29, 2025",
    "releaseDate": "Sep. 29, 2025",
    "releaseSortDate": "2025-09-29",
    "summary": "Asahi Group's ransomware attack disrupted orders, shipments and customer service in Japan. It reported the incident to Japan's Personal Information Protection Commission (PPC) on Sep. 30. By Feb. 18, 2026, 115,513 personal information records were confirmed exposed. A July 2026 review expanded the scope of possible exposure.",
    "risk": "Compromised network equipment and stolen data can disrupt operations and enable further fraud.",
    "actions": [
      "Secure and monitor network devices.",
      "Maintain tested, isolated backups and recovery plans.",
      "Report suspected data exposure promptly."
    ],
    "sources": [
      {
        "label": "Asahi Group — Initial cyberattack notice (English)",
        "url": "https://www.asahigroup-holdings.com/en/newsroom/detail/20250929-0202.html"
      },
      {
        "label": "Asahi Group — Investigation, PPC reports and prevention measures (English)",
        "url": "https://www.asahigroup-holdings.com/en/newsroom/detail/20260218-0201.html"
      },
      {
        "label": "Asahi Group — July 2026 exposure update (English)",
        "url": "https://www.asahigroup-holdings.com/en/newsroom/detail/20260717-0201.html"
      }
    ],
    "followUps": [
      {
        "date": "2026-07-17",
        "summary": "Asahi expanded the scope of potentially exposed personal information after review with the PPC. The previously confirmed exposure remained unchanged; no secondary misuse had been confirmed.",
        "sources": [
          {
            "label": "Asahi Group — July 2026 update (English)",
            "url": "https://www.asahigroup-holdings.com/en/newsroom/detail/20260717-0201.html"
          }
        ]
      },
      {
        "date": "2026-02-18",
        "summary": "The investigation confirmed exposure of 115,513 personal information records. Asahi announced prevention and governance improvements.",
        "sources": [
          {
            "label": "Asahi Group — Investigation and measures (English)",
            "url": "https://www.asahigroup-holdings.com/en/newsroom/detail/20260218-0201.html"
          }
        ]
      }
    ],
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: preventing and containing unauthorized access to personal data (Japanese)",
        "url": "https://www.ppc.go.jp/all_faq_index/faq1-q10-7/"
      }
    ]
  },
  {
    "id": "apache-log4j-log4shell-japan",
    "title": "Apache Log4j — Log4Shell Attacks in Japan",
    "country": "Japan / Global",
    "published": "Dec. 2021 (historical case)",
    "summary": "In December 2021, a critical vulnerability (CVE-2021-44228) was disclosed in Apache Log4j, a widely used Java logging library. Japanese authorities reported suspected attacks and observed attempts against monitoring systems. Applications may use the library indirectly.",
    "risk": "Unpatched software libraries can allow attackers to run code and compromise systems.",
    "actions": [
      "Identify direct and indirect software dependencies.",
      "Apply and verify supported security updates.",
      "Monitor and report suspicious activity."
    ],
    "securityDiagram": {
      "steps": [
        [
          "⚠",
          "Vulnerable library",
          "Apache Log4j in Java applications",
          "#eed0c8"
        ],
        [
          "🛡",
          "Exposure assessment",
          "Identify direct and indirect dependencies",
          "#efdca9"
        ],
        [
          "✓",
          "Verified remediation",
          "Update supported software and monitor",
          "#c7e4d8"
        ]
      ],
      "caption": "Illustration: software dependency risk and remediation."
    },
    "newUntil": "2027-01-03T00:00:00+09:00",
    "sources": [
      {
        "label": "JPCERT/CC — Log4j alert (English)",
        "url": "https://www.jpcert.or.jp/english/at/2021/at210050.html"
      },
      {
        "label": "IPA — Log4j vulnerability alert (Japanese)",
        "url": "https://www.ipa.go.jp/archive/security/security-alert/2021/alert20211213.html"
      }
    ],
    "eventDate": "Dec. 2021 (attacks observed)",
    "eventSortDate": "2021-12",
    "initialDisclosure": "Dec. 11, 2021",
    "releaseDate": "Dec. 11, 2021",
    "releaseSortDate": "2021-12-11",
    "relatedReferences": [
      {
        "label": "PPC — Related guidance: software inventory and vulnerability management (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/1903_warning.pdf#page=6"
      }
    ]
  },
  {
    "id": "apache-struts-2-japan-payment-breach",
    "title": "Apache Struts 2 — Payment Data Breach in Japan",
    "country": "Japan",
    "published": "Mar. 10, 2017 (historical case)",
    "summary": "GMO Payment Gateway suffered a payment data breach on Mar. 8–9, 2017, involving Apache Struts 2, a web application framework. Other Japanese organizations were also attacked. The vulnerability (CVE-2017-5638) was publicly disclosed on Mar. 6; IIJ reports the patch became available on Mar. 8, after the first recorded attack. It was therefore a newly disclosed vulnerability with very little time to patch, rather than clearly a zero-day.",
    "risk": "Vulnerable web applications can expose payment data. Organizations remain responsible for security even when services are outsourced.",
    "actions": [
      "Maintain a software inventory and patch promptly.",
      "Use temporary protections, such as a web application firewall (WAF), while waiting for patches.",
      "Verify supplier security and incident reporting.",
      "Limit payment data retention and monitor applications."
    ],
    "securityDiagram": {
      "steps": [
        [
          "⚠",
          "Unpatched framework",
          "Apache Struts 2 web application",
          "#eed0c8"
        ],
        [
          "🔒",
          "Payment data risk",
          "Unauthorized system access",
          "#efdca9"
        ],
        [
          "✓",
          "Vendor oversight",
          "Patch verification and incident response",
          "#c7e4d8"
        ]
      ],
      "caption": "Illustration: vulnerable web frameworks and payment data protection."
    },
    "newUntil": "2027-01-03T00:00:00+09:00",
    "sources": [
      {
        "label": "JPCERT/CC — Apache Struts 2 S2-045 advisory (English)",
        "url": "https://www.jpcert.or.jp/english/at/2017/at170009.html"
      },
      {
        "label": "GMO Payment Gateway — Investigation report, May 1, 2017 (English)",
        "url": "https://www.gmo-pg.com/news/pdf/20170501_gmopg_en.pdf#page=12"
      },
      {
        "label": "IIJ — Internet Infrastructure Review Vol. 35, Table 2 (English)",
        "url": "https://www.iij.ad.jp/en/dev/iir/pdf/iir_vol35_infra_EN.pdf#page=18"
      },
      {
        "label": "Japan government — FY2016 cybersecurity assessment (Japanese)",
        "url": "https://www.cyber.go.jp/pdf/policy/kihon-s/jseval_2016.pdf#page=6"
      },
      {
        "label": "PPC — FY2016 annual report: GMO Payment Gateway breach and corrective measures (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/personal_sekougaiyou_28ppc.pdf#page=52"
      }
    ],
    "eventDate": "Mar. 8–9, 2017 (historical incident)",
    "eventSortDate": "2017-03-09",
    "initialDisclosure": "Mar. 10, 2017",
    "releaseDate": "Mar. 10, 2017",
    "releaseSortDate": "2017-03-10"
  }
];
(() => {
'use strict';
const root=document.getElementById('notices');
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
function added(n){if(!n.addedAt)return '';const d=new Date(n.addedAt);if(!Number.isFinite(d.getTime()))return '';const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tokyo',year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d).map(v=>[v.type,v.value]));return p.month+'. '+p.day+'. '+p.year+' '+p.hour+':'+p.minute+' JST '+(n.addedBy==='automatic'?'Automatically added':'Manually added');}
function illustration(v){const f=el('figure','figure');const phone=el('div','device');const status=el('div','device-status');const island=el('span','device-island');island.setAttribute('aria-hidden','true');const indicators=el('span','device-indicators');indicators.innerHTML='5G <svg viewBox="0 0 41 13" aria-hidden="true"><rect x="0" y="9" width="3" height="3" rx=".6"/><rect x="5" y="6" width="3" height="6" rx=".6"/><rect x="10" y="3" width="3" height="9" rx=".6"/><rect x="15" y="0" width="3" height="12" rx=".6"/><rect x="23" y="1" width="15" height="11" rx="2" fill="none" stroke="currentColor"/><rect x="25" y="3" width="11" height="7" rx="1"/><rect x="39" y="4" width="2" height="5" rx="1"/></svg>';status.append(el('span','','9:41'),island,indicators);const head=el('div','bank-head',v.name);const b=el('div','device-body');b.append(el('p','device-label',v.device));const box=el('div','device-box');box.append(el('strong','',v.status),el('p','',v.reason));const msg=el('div','device-message');msg.append(el('strong','','Security precaution'),el('p','',v.warning));b.append(box,msg,el('div','device-alert',v.outcome));phone.append(status,head,b,el('div','home-line'));f.append(phone,el('figcaption','caption',v.caption));return f;}
function breachDiagram(){const f=el('figure','figure');const panel=el('div','breach-visual');panel.style.cssText='border:1px solid #d8e4ec;border-radius:16px;padding:16px;background:#f1f6fb;color:#17324b;display:grid;gap:9px';const card=(label,detail,tone,icon)=>{const c=el('div','');c.style.cssText='background:#fff;border:1px solid '+tone+';border-radius:12px;padding:12px;display:grid;grid-template-columns:46px 1fr;gap:12px;align-items:center';const mark=el('div','',icon);mark.setAttribute('aria-hidden','true');mark.style.cssText='width:46px;height:46px;background:'+tone+';border-radius:10px;display:grid;place-items:center;font-size:24px';const b=el('div','');const h=el('strong','',label);h.style.cssText='display:block;font-size:15px';const d=el('div','',detail);d.style.cssText='font-size:12px;color:#506478;line-height:1.4;margin-top:3px';b.append(h,d);c.append(mark,b);return c;};const arrow=el('div','','↓  If the same password is reused');arrow.style.cssText='text-align:center;font-size:12px;color:#a45516;font-weight:750';const number=el('div','','13.1 million records affected');number.style.cssText='color:#9e3526;font-weight:800;font-size:18px;text-align:center';panel.append(number,card('Online store database','Email addresses, member IDs and password hashes','#f8d9cf','⚠'),arrow,card('Other online accounts','Risk of unauthorized sign-in','#fff0c6','🔑'));f.append(panel,el('figcaption','caption','Illustration: hashed passwords do not eliminate password-reuse risk.'));return f;}
function remittanceDiagram(){const f=el('figure','figure');const panel=el('div','breach-visual');panel.style.cssText='border:1px solid #d8e4ec;border-radius:16px;padding:16px;background:#f1f6fb;color:#17324b;display:grid;gap:9px';const card=(icon,label,detail,tone)=>{const c=el('div','');c.style.cssText='background:#fff;border:1px solid '+tone+';border-left:5px solid '+tone+';border-radius:12px;padding:12px;display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:center';const m=el('span','',icon);m.setAttribute('aria-hidden','true');m.style.cssText='font-size:23px;text-align:center';const body=el('div','');const h=el('strong','',label);h.style.cssText='display:block;font-size:14px;line-height:1.3';const d=el('div','',detail);d.style.cssText='font-size:12px;line-height:1.4;color:#506478;margin-top:4px';body.append(h,d);c.append(m,body);return c;};panel.append(card('⚠','Data exposed','379 senders and 360 recipients confirmed affected','#eed0c8'),card('🔒','App authentication required','No unauthorized international transfers reported as of Dec. 25','#c7e4d8'),card('⏸','Service suspended','International remittance website unavailable from Dec. 24','#efdca9'));f.append(panel,el('figcaption','caption','Reported status as of Dec. 25, 2026.'));return f;}
function cloudClosureDiagram(){const f=el('figure','figure');const panel=el('div','breach-visual');panel.style.cssText='border:1px solid #d8e4ec;border-radius:16px;padding:16px;background:#f1f6fb;color:#17324b;display:grid;gap:9px';const step=(icon,title,detail,tone)=>{const c=el('div','');c.style.cssText='background:#fff;border:1px solid '+tone+';border-left:5px solid '+tone+';border-radius:12px;padding:12px;display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:center';const symbol=el('span','',icon);symbol.setAttribute('aria-hidden','true');symbol.style.cssText='font-size:23px;text-align:center';const copy=el('div','');const h=el('strong','',title);h.style.cssText='display:block;font-size:14px;line-height:1.3';const p=el('div','',detail);p.style.cssText='font-size:12px;line-height:1.4;color:#506478;margin-top:4px';copy.append(h,p);c.append(symbol,copy);return c;};panel.append(step('☁','Cloud service attacked','Unauthorized access','#eed0c8'),step('⏸','Service permanently closed','Dec. 24, 2026','#efdca9'),step('💾','Business continuity','Independent backups and exit plan','#c7e4d8'));f.append(panel,el('figcaption','caption','Illustration: cloud service resilience and recovery planning.'));return f;}
function securityTopicDiagram(v){const f=el('figure','figure');const panel=el('div','breach-visual');panel.style.cssText='border:1px solid #d8e4ec;border-radius:16px;padding:16px;background:#f1f6fb;color:#17324b;display:grid;gap:9px';for(const [icon,title,detail,tone] of v.steps){const c=el('div','');c.style.cssText='background:#fff;border:1px solid '+tone+';border-left:5px solid '+tone+';border-radius:12px;padding:12px;display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:center';const mark=el('span','',icon);mark.setAttribute('aria-hidden','true');mark.style.cssText='font-size:23px;text-align:center';const b=el('div','');const h=el('strong','',title);h.style.cssText='display:block;font-size:14px;line-height:1.3';const p=el('div','',detail);p.style.cssText='font-size:12px;line-height:1.4;color:#506478;margin-top:4px';b.append(h,p);c.append(mark,b);panel.append(c)}f.append(panel,el('figcaption','caption',v.caption));return f;}
// Order by the first verified public release date; incident and follow-up dates remain separate.
const notices=[...window.SECURITY_AWARENESS_NOTICES].filter(n=>n.id!=='tower-records-online-data-breach').sort((a,b)=>String(b.releaseSortDate||'').localeCompare(String(a.releaseSortDate||'')));
function appendFollowUps(article,n){
 if(!Array.isArray(n.followUps)||!n.followUps.length)return;
 const area=el('section','follow-up-area');area.append(el('h3','','Follow-up Updates'));
 for(const update of [...n.followUps].sort((a,b)=>String(b.date).localeCompare(String(a.date)))){
  const item=el('div','follow-up-item');
  const date=new Date(String(update.date)+'T00:00:00Z');
  const label=Number.isFinite(date.getTime())?new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}).format(date):String(update.date||'');
  item.append(el('strong','follow-up-date',label),el('p','',update.summary));
  if(update.sources?.length){const links=el('ul','source-list');for(const src of update.sources){if(!/^https:\/\//i.test(src.url))continue;const a=el('a','',src.label);a.href=src.url;a.target='_blank';a.rel='noopener noreferrer';const li=el('li');li.append(a);links.append(li);}item.append(links);}
  area.append(item);
 }
 article.append(area);
}
const articleIllustrations=new Map([["unsupported-ios-mobile-banking","Smartphone with security update warning"],["2nd-street-checkout-payment-data-breach","Credit card and exposed system log"],["japan-post-bank-remittance-data-breach","Bank transfer and data protection"],["mynaportal-personal-data-possible-leak","Identity card and protective shield"],["fake-executive-line-invitation","Fraudulent chat invitation on a smartphone"],["wordpress-hosting-wadax-japan","Compromised website and broken shield"],["php-vulnerability-attacks-japan","Web server and software vulnerability warning"],["gmo-desktop-cloud-service-closure","Disconnected cloud service"],["claude-mythos-ai-cyber-risk-japan","AI processor and cybersecurity shield"],["apache-log4j-log4shell-japan","Software dependency and vulnerability warning"],["apache-struts-2-japan-payment-breach","Online payment application and broken lock"]].map(([id,label],index)=>[id,{label,index}]));
articleIllustrations.set('jetro-outsourced-survey-data-breach',{label:'Compromised third-party server and broken shield',index:5});
articleIllustrations.set('kfc-japan-analytics-data-exposure',{label:'Prepaid card and exposed data',index:1});
articleIllustrations.set('japan-year-end-cybersecurity-advisory-2026',{label:'Internet-facing system security warning',index:6});
articleIllustrations.set("aeon-net-supermarket-unauthorized-access",{label:"Compromised website",index:5});
articleIllustrations.set("estore-shopserve-dec-2026",{label:"Compromised e-commerce server",index:5});
articleIllustrations.set("prestige-roadside-assistance-breach",{label:"Customer data and shield",index:2});
articleIllustrations.set("scala-i-entry-survey-data-breach",{label:"Compromised data server",index:5});
articleIllustrations.set("hama-gakuen-member-site-breach",{label:"Personal data and shield",index:3});
articleIllustrations.set("growi-missing-authorization",{label:"Software security warning",index:6});
articleIllustrations.set("springer-nature-cybersecurity-outage",{label:"Disconnected service",index:7});
articleIllustrations.set("askul-ransomware-2025",{label:"Disconnected service",index:7});
articleIllustrations.set("cool-japan-fund-server-breach-2025",{label:"Compromised server",index:5});
articleIllustrations.set("suntory-cloud-data-breach-2026",{label:"Cloud service security",index:7});
articleIllustrations.set('polimill-qommonsai-surfvote-cloud-breach',{label:'AI processor and cybersecurity shield',index:8});
articleIllustrations.set('digital-agency-gss-file-sharing-possible-leak',{label:'Compromised file-sharing server and broken shield',index:5});
function articleIllustration(n){const item=articleIllustrations.get(n.id);if(!item)return null;const image=el('div','notice-thumbnail');image.setAttribute('role','img');image.setAttribute('aria-label',item.label);image.style.backgroundPosition=(item.index%4*100/3)+'% '+(Math.floor(item.index/4)*50)+'%';return image;}
function appendReferenceSection(article,title,items){const valid=[...new Map((items||[]).filter(s=>/^https:\/\//i.test(s.url)).map(s=>[s.url,s])).values()];if(!valid.length)return;const area=el('section','source-area');area.append(el('h3','',title));const links=el('ul','source-list');for(const src of valid){const a=el('a','',src.label);a.href=src.url;a.target='_blank';a.rel='noopener noreferrer';const li=el('li');li.append(a);links.append(li);}area.append(links);article.append(area);}
function isRelatedSource(src){return /Related (guidance|case)/i.test(src.label||'');}
function render(n,i){const article=el('article','notice');article.id=n.id;const meta=el('div','notice-meta');meta.append(el('span','notice-country','Country / region: '+n.country));const nav=el('nav','notice-nav');nav.setAttribute('aria-label','Security news navigation');const home=el('a','notice-home','Back to Category');home.href='../category-6-education/index.html';nav.append(home);const heading=el('h2','',n.title);heading.tabIndex=-1;const header=el('header','notice-header');const headerCopy=el('div','notice-header-copy');headerCopy.append(meta,heading);const thumbnail=articleIllustration(n);if(thumbnail)headerCopy.append(thumbnail);if(n.releaseDate)headerCopy.append(el('p','published','Release date: '+n.releaseDate));header.append(headerCopy,nav);article.append(header);const grid=el('div','notice-grid');const copy=el('div','copy');copy.append(el('p','',n.summary));if(n.facts?.length){if(n.factsHeading)copy.append(el('h3','',n.factsHeading));const facts=el('div','bank-facts');for(const f of n.facts){const row=el('div','bank-fact');row.append(el('strong','',f.name),el('span','',f.value),el('small','',f.date));if(f.detail)row.append(el('small','',f.detail));facts.append(row);}copy.append(facts);}const risk=el('section','risk');risk.append(el('h3','','Risk'),el('p','',n.risk));copy.append(risk,el('h3','','What you should do'));const list=el('ul','actions');for(const item of n.actions||[])list.append(el('li','',item));copy.append(list);grid.append(copy);article.append(grid);const direct=(n.sources||[]).filter(s=>!isRelatedSource(s));appendReferenceSection(article,'Sources',direct);/* Link existing exercises that teach the same attack technique or a meaningfully similar protective action; this is not an assertion that the incidents are identical. */
const exercises=[...new Map([n.relatedExercise,...(Array.isArray(n.relatedExercises)?n.relatedExercises:[])].filter(e=>e?.id&&e?.label).map(e=>[e.id,e])).values()];
if(exercises.length){const related=el('section','related-exercise source-area');related.append(el('h3','','Related references for awareness'));const links=el('ul','source-list');for(const e of exercises){const link=el('a','','Social Engineering — '+e.label);link.href='social-engineering-exercise.html?case='+encodeURIComponent(e.id);const li=el('li','');li.append(link);links.append(li);}related.append(links);article.append(related);}appendFollowUps(article,n);return article;}
const cards=notices.map(render);root.replaceChildren(...cards);
function indexFromHash(){try{const id=decodeURIComponent(location.hash.slice(1));const i=notices.findIndex(n=>n.id===id);return i<0?0:i;}catch{return 0;}}
function showNotice(index,direction,updateHash){if(index<0||index>=cards.length)return;const card=cards[index];if(updateHash){try{history.replaceState(null,'','#'+encodeURIComponent(notices[index].id));}catch{}const heading=card.querySelector('h2');if(heading)heading.focus({preventScroll:true});}card.scrollIntoView({block:'start',behavior:'auto'});}
if(location.hash)showNotice(indexFromHash(),'next',false);window.addEventListener('hashchange',()=>showNotice(indexFromHash(),'next',false));
})();
