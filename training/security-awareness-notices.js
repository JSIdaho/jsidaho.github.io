/* Security Awareness notices. No exercises, forms, or external network requests. */
window.SECURITY_AWARENESS_NOTICES = [
  {
    "id": "jetro-outsourced-survey-data-breach",
    "addedAt": "2026-12-29T00:28:33.670Z",
    "addedBy": "manual",
    "title": "JETRO — Third-Party Data Breach",
    "country": "Japan",
    "eventDate": "Dec. 20–21, 2026 (unauthorized access)",
    "eventSortDate": "2026-12-21",
    "published": "Dec. 28, 2026",
    "initialDisclosure": "Dec. 28, 2026",
    "summary": "On Dec. 28, JETRO disclosed that an outsourced survey server had been accessed without authorization on Dec. 20–21. Personal information relating to 29,122 individuals and survey responses from 6,358 companies were confirmed leaked. Exposed information included business contact details and survey-site passwords. The provider shut down the server on Dec. 21. JETRO reported the incident to the Personal Information Protection Commission (PPC) and police.",
    "risk": "Leaked credentials and business information may enable account compromise, targeted phishing or impersonation. JETRO reported no confirmed secondary misuse as of Dec. 28; the specific method of intrusion was not disclosed.",
    "actions": [
      "Change the affected password and any reused passwords through verified official channels.",
      "Treat unexpected survey-related messages and requests for credentials with caution; report suspicious contacts to the Service Desk.",
      "Organizations should assess supplier security, minimize retained data and verify incident-response arrangements."
    ],
    "sources": [
      {
        "label": "JETRO — Official data breach announcement, Dec. 28, 2026 (Japanese)",
        "url": "https://www.jetro.go.jp/news/announcement/2026/91f00e0185a5b19a.html"
      },
      {
        "label": "PPC — Related guidance: outsourced data breach response and supplier oversight (Japanese)",
        "url": "https://www.ppc.go.jp/all_fad_index/fad2-1-2-q4/"
      },
      {
        "label": "PPC — Related guidance: password reuse after a breach (Japanese)",
        "url": "https://www.ppc.go.jp/news/careful_information/pw_chuui/"
      }
    ],
    "releaseDate": "Dec. 28, 2026",
    "releaseSortDate": "2026-12-28"
  },
  {
    "id": "japan-post-bank-remittance-data-breach",
    "title": "Japan Post Bank — International Remittance Data Breach",
    "country": "Japan",
    "published": "Dec. 25, 2026",
    "summary": "Unauthorized access to Japan Post Bank's online international remittance service occurred on Dec. 20–21, 2026. The bank detected the incident on Dec. 24, suspended the service that day, and reported on Dec. 25 that 379 senders and 360 recipients were confirmed affected. The investigation is ongoing.",
    "risk": "Confidentiality and availability risks: exposed personal and banking details may be used for targeted phishing. The bank reported no unauthorized international transfers or impact on other banking services as of Dec. 25; app-based authentication is required for the affected service.",
    "actions": [
      "Do not open links or attachments in unsolicited emails or SMS claiming to be from the bank.",
      "Check account activity through official banking channels and report suspicious transactions immediately.",
      "Follow official service updates and use only bank-approved authentication methods."
    ],
    "remittanceDiagram": true,
    "newUntil": "2027-01-01T00:00:00+09:00",
    "sources": [
      {
        "label": "Japan Post Bank — Official announcement, Dec. 25, 2026 (Japanese)",
        "url": "https://www.jp-bank.japanpost.jp/news/2026/news_id002656.html"
      },
      {
        "label": "Japan Post Bank — Official press release, Dec. 25, 2026 (Japanese)",
        "url": "https://www.jp-bank.japanpost.jp/aboutus/press/2026/pdf/pr26122501.pdf"
      },
      {
        "label": "PPC — Related guidance: precautions against suspicious messages (Japanese)",
        "url": "https://www.ppc.go.jp/news/careful_information/cyberattack_for_personal/"
      }
    ],
    "eventDate": "Dec. 20–21, 2026 (incident)",
    "eventSortDate": "2026-12-21",
    "initialDisclosure": "Dec. 25, 2026",
    "releaseDate": "Dec. 25, 2026",
    "releaseSortDate": "2026-12-25"
  },
  {
    "id": "mynaportal-personal-data-possible-leak",
    "title": "Mynaportal — Potential My Number Data Leak",
    "country": "Japan",
    "published": "Dec. 25, 2026",
    "eventDate": "Dec. 19, 2026 (detected)",
    "eventSortDate": "2026-12-19",
    "addedAt": "2026-12-27T10:31:59.948Z",
    "addedBy": "manual",
    "newUntil": "2027-01-03T10:31:59.948Z",
    "summary": "Japan's Digital Agency detected unauthorized access on Dec. 19 to electronic application systems accessible through Mynaportal and the corporate establishment one-stop service. On Dec. 25, it reported potential exposure of personal information for approximately 300,000 people, including My Number for 9,000 and bank account numbers for 11,000. The potentially exposed records include unfinished applications. The cause and affected individuals remain under investigation. The Mynaportal core and public personal authentication mechanisms were not compromised, according to the official FAQ.",
    "risk": "The data may enable targeted phishing and impersonation. A My Number alone does not provide access to tax or pension information. No related misuse had been confirmed as of the official announcement.",
    "actions": [
      "Verify notices independently through official government channels; do not open unexpected links or attachments.",
      "Never disclose passwords, PINs or bank details in response to unsolicited messages.",
      "Use municipal counters or postal procedures while affected services remain suspended."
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
      },
      {
        "label": "PPC — Related guidance: protecting My Number data against unauthorized access (Japanese)",
        "url": "https://www.ppc.go.jp/all_faq_index/faq5-q11-4/"
      }
    ],
    "initialDisclosure": "Dec. 25, 2026",
    "followUps": [
      {
        "date": "2026-12-28",
        "summary": "The Digital Agency’s updated notice states that its My Number inquiry line will operate from 09:30 to 17:30 JST during Dec. 29–Jan. 3, but individual exposure cannot yet be confirmed. The agency aims for restoration as early as possible in January. The Foreign Ministry confirmed that domestic online passport applications remain suspended; urgent applicants can submit paper forms at passport counters, while existing applicants can check collection status through Passken.",
        "sources": [
          {
            "label": "Digital Agency — Dec. 28 incident update (Japanese)",
            "url": "https://www.digital.go.jp/press/20261225_01"
          },
          {
            "label": "Ministry of Foreign Affairs — Passport service update (Dec. 28, Japanese)",
            "url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
          }
        ]
      }
    ],
    "releaseDate": "Dec. 25, 2026",
    "releaseSortDate": "2026-12-25"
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
    "summary": "2nd RETAILING confirmed unauthorized access to the 2nd STREET online store on Dec. 21. Its Dec. 25 disclosure identified 54,059 affected checkout records entered from June 22 to Dec. 21, including full card numbers, expiry dates, security codes and contact details. Checkout data had been recorded in system logs for six months. The investigation continues.",
    "risk": "Exposed card data can enable payment fraud. PCI DSS Requirement 3.3.1.2 prohibits retaining card security codes after authorization, even if encrypted.",
    "actions": [
      "Affected customers: contact your card issuer for replacement and review transactions.",
      "Organizations: prevent sensitive payment data from entering logs and test logging controls with test data.",
      "Review retention and securely remove prohibited data under incident response procedures."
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
        "label": "2nd RETAILING — Official initial incident announcement, Dec. 23, 2026 (Japanese)",
        "url": "https://2nd-rtl.com/news/82753/"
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
        "label": "PPC — Related guidance: reportable payment-card data breaches (Japanese)",
        "url": "https://www.ppc.go.jp/personalinfo/legal/leakAction/"
      }
    ],
    "releaseDate": "Dec. 23, 2026",
    "releaseSortDate": "2026-12-23"
  },
  {
    "id": "kfc-japan-analytics-data-exposure",
    "addedAt": "2026-12-28T08:04:42Z",
    "addedBy": "automatic",
    "title": "KFC Japan — Possible Data Exposure",
    "country": "Japan",
    "eventDate": "Dec. 18, 2026 (unauthorized access)",
    "eventSortDate": "2026-12-18",
    "published": "Dec. 23, 2026",
    "initialDisclosure": "Dec. 23, 2026",
    "summary": "KFC Japan reported on Dec. 23 that a third-party cloud analytics service was accessed without authorization on Dec. 18, detected on Dec. 19. The investigation covers up to 17.45 million app members; this is not a confirmed number of affected people. Names, contact details, and prepaid KFC Card numbers and PINs may have been exposed. Credit card numbers and app passwords were not held. Some prepaid card functions were suspended.",
    "risk": "Exposed prepaid card credentials could enable unauthorized spending, while personal details could support convincing impersonation messages.",
    "actions": [
      "Monitor your prepaid card activity and report unfamiliar use via KFC’s official customer service.",
      "Do not share PINs or follow unsolicited links claiming to offer compensation.",
      "Organizations should minimize sensitive data in third-party analytics services and restrict and monitor access."
    ],
    "sources": [
      {
        "label": "KFC Japan — official incident notice (Dec. 23, Japanese)",
        "url": "https://japan.kfc.co.jp/news_release/8208"
      },
      {
        "label": "Japan Cyber Watch — KFC Japan analytics breach (Dec. 24, English)",
        "url": "https://japancyberwatch.com/articles/kfc-japan-app-data-analytics-service-prepaid-card-pins-2026"
      },
      {
        "label": "PPC — Related guidance: protecting personal data in outsourced cloud services (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/240325_alert_cloud_service_provider.pdf?v=20261017193526#page=1"
      }
    ],
    "releaseDate": "Dec. 23, 2026",
    "releaseSortDate": "2026-12-23"
  },
  {
    "id": "unsupported-ios-mobile-banking",
    "addedAt": "2026-12-27T04:36:50.841Z",
    "addedBy": "manual",
    "title": "Unsupported Mobile OS",
    "country": "Japan",
    "published": "Dec. 23, 2026",
    "summary": "Unsupported devices may lose banking app access. iPhone 7 cannot run iOS 16 or later. On Dec. 23, Docomo SMTB Net Bank raised its minimum supported version to iOS 18.7.7.",
    "risk": "Availability risk: Unsupported devices may lose access to banking services. At Docomo SMTB Net Bank, users who cannot complete the required app-based multi-factor authentication (MFA) cannot complete bank transfers that require it, even from a PC. The bank account itself is not suspended; bank-approved alternatives may be available.",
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
      "Replace unsupported devices early. For company devices, contact the Service Desk.",
      "Use only bank-approved authentication methods.",
      "If fraud is suspected, contact the bank and Service Desk immediately."
    ],
    "sources": [
      {
        "label": "Mizuho Bank — app support",
        "url": "https://www.mizuhobank.co.jp/oshirase/direct_app_info.html"
      },
      {
        "label": "Docomo SMTB Net Bank — revised app support notice",
        "url": "https://tneobank.netbk.co.jp/contents/company/info/2026/1222_006827.html"
      },
      {
        "label": "Docomo SMTB Net Bank — official recovery options",
        "url": "https://help.netbk.co.jp/faq_detail.html?id=8026"
      },
      {
        "label": "Apple — iOS 16 compatible devices (English)",
        "url": "https://support.apple.com/en-us/103267"
      },
      {
        "label": "Docomo SMTB Net Bank — Smart Authentication NEO transaction approval",
        "url": "https://www.netbk.co.jp/contents/lineup/smartauth-neo/deal-approval/"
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
        "summary": "Japan Post Bank announced that its passbook and authentication apps would phase out iOS versions below 18.7.7 from Dec. 28. Browser transfers remain possible with a separate bank-issued token, which may take about one month to obtain. Resona Group scheduled the same minimum for its personal app from 07:00 JST and business app from 17:00 JST on Dec. 28. Customers should update or arrange supported alternatives before needing access. au Jibun Bank released app version 500.02.02 on Dec. 28 with a minimum of iOS 18.7.7. Its phased restriction also covers its FX and toto apps, but not Android. PC internet banking remains available, although some transactions may be restricted by existing authentication or lock settings; use the bank’s approved recovery procedures.",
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
          }
        ]
      },
      {
        "date": "2026-12-25",
        "summary": "Correction to the earlier Mizuho example: its minimum supported iOS version increased from 16 to 18 from Dec. 25; browser banking remains available under bank-approved conditions. SMBC began ending app support below iOS 18 from Dec. 23; registered Safety Pass users on incompatible devices may also lose browser login. MUFG began restricting transfers and certain payments on devices below iOS 18 from Dec. 23, while inquiries remain available. Check each bank’s own requirements.",
        "sources": [
          {
            "label": "Mizuho Bank — Updated app support notice",
            "url": "https://www.mizuhobank.co.jp/oshirase/direct_app_ios.html"
          },
          {
            "label": "SMBC — App support notice",
            "url": "https://www.smbc.co.jp/kojin/spaplli/directapp/news/support/20261221.html"
          },
          {
            "label": "MUFG Bank — Transaction restrictions (Dec. 22 update)",
            "url": "https://www.bk.mufg.jp/emeg/20_1875.html"
          },
          {
            "label": "Japan Cyber Watch — Bank app restrictions (English, updated Dec. 27)",
            "url": "https://japancyberwatch.com/articles/japan-megabanks-cut-off-iphones-below-ios-18-2026"
          }
        ]
      }
    ],
    "releaseDate": "Dec. 22, 2026",
    "releaseSortDate": "2026-12-22"
  },
  {
    "id": "fake-executive-line-invitation",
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
    "summary": "In Miyagi Prefecture, impersonation emails have used the names of mayors and other organization leaders to request LINE group invitations. The Sendai High School alumni association reported losing JPY 3.2 million after a fraudulent request moved to LINE. Tome City and Zao Town confirmed receiving similar impersonation messages.",
    "risk": "An unverified invitation can move business communications to an unauthorized channel, enabling impersonation, unauthorized access to communications and fraudulent transfers. A familiar display name is not proof of identity.",
    "actions": [
      "Do not create an unauthorized business group or share invitation QR codes or links with unverified senders.",
      "Verify unusual requests using a known telephone number or approved internal channel; follow established payment approval procedures.",
      "Do not send money based solely on chat instructions. Report suspected impersonation immediately to the Service Desk."
    ],
    "sources": [
      {
        "label": "Tome City — official impersonation email notice (Japanese)",
        "url": "https://www.city.tome.miyagi.jp/koshitu/kurashi/anzen/bouhan/caution_phishing_mail.html"
      },
      {
        "label": "Zao Town — official impersonation warning (Japanese)",
        "url": "https://town.zao.miyagi.jp/news/shinchaku_zaoumachi/20261222.html"
      },
      {
        "label": "PPC — Related guidance: precautions against suspicious messages (Japanese)",
        "url": "https://www.ppc.go.jp/news/careful_information/cyberattack_for_personal/"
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
    "releaseSortDate": "2026-12-19"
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
    "summary": "Japan’s Information-technology Promotion Agency (IPA) and National Cybersecurity Office (NCO) issued joint holiday security guidance on Dec. 17 following repeated data breaches. On Dec. 25, the Prime Minister instructed ministries to reconfirm holiday response arrangements and urge organizations to review safeguards and report suspicious activity. This is a preventive advisory, not a new incident.",
    "risk": "Reduced staffing can delay detection and response. Newly disclosed vulnerabilities, exposed systems and excessive access permissions can contribute to data loss or service disruption.",
    "actions": [
      "Confirm emergency contacts, backup personnel and incident escalation arrangements, including service providers.",
      "Review internet-facing assets and apply urgent patches or mitigations. Management may temporarily suspend nonessential systems if risks cannot be managed.",
      "Monitor alerts and logs, minimize unnecessary data retention and report suspicious activity promptly to the Service Desk."
    ],
    "sources": [
      {
        "label": "The Japan Times — Holiday cybersecurity precautions (Dec. 23, English)",
        "url": "https://www.japantimes.co.jp/news/2026/12/23/japan/japan-new-years-cyberattacks-businesses/"
      },
      {
        "label": "IPA / NCO — Joint year-end holiday advisory (Dec. 17, Japanese)",
        "url": "https://www.ipa.go.jp/security/anshin/heads-up/alert20261217.html"
      },
      {
        "label": "Prime Minister’s Office — Cybersecurity Strategic Headquarters (Dec. 25, English)",
        "url": "https://japan.kantei.go.jp/105/actions/202612/25security.html"
      },
      {
        "label": "PPC — Related guidance: breach prevention and security awareness (Japanese)",
        "url": "https://www.ppc.go.jp/all_faq_index/faq1-q10-7/"
      }
    ],
    "releaseDate": "Dec. 17, 2026",
    "releaseSortDate": "2026-12-17"
  },
  {
    "id": "wordpress-hosting-wadax-japan",
    "title": "WordPress Hosting — Data Breach in Japan",
    "country": "Japan",
    "published": "Dec. 10, 2026",
    "summary": "GMO GlobalSign Holdings disclosed unauthorized access to its WADAX managed WordPress hosting service beginning on Dec. 3, 2026. Malicious software was found on customer websites, and server administration weaknesses enabled unauthorized access to customer data. The announcement did not identify a specific WordPress vulnerability as the initial cause. Separately, JVN issued a WordPress plugin authorization advisory on Dec. 22.",
    "risk": "Internet-facing websites, outdated plugins and weak server administration can put customer data and service availability at risk.",
    "actions": [
      "Keep WordPress core, themes and plugins on supported versions; remove unused components.",
      "Have the hosting provider verify server hardening and investigate suspicious changes.",
      "Maintain independent, tested backups and follow the incident response plan."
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
      },
      {
        "label": "JVN — WordPress plugin authorization vulnerability, Dec. 22, 2026 (English)",
        "url": "https://jvn.jp/en/jp/JVN76673568/index.html"
      },
      {
        "label": "PPC — Related guidance: patching and oversight of outsourced website maintenance (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/1903_warning.pdf#page=6"
      }
    ],
    "eventDate": "Dec. 3, 2026 (incident began)",
    "eventSortDate": "2026-12-03",
    "initialDisclosure": "Dec. 10, 2026",
    "followUps": [
      {
        "date": "2026-12-22",
        "summary": "The provider’s third notice covers recovery prospects, alternative hosting environments and provision of existing customer data. The company had not confirmed impact on other group services, including electronic authentication. Customers should follow the provider’s recovery instructions; the update does not establish full restoration.",
        "sources": [
          {
            "label": "GMO GlobalSign Holdings — Dec. 22 update",
            "url": "https://www.gmogshd.com/news/news-17676"
          },
          {
            "label": "WADAX — Incident recovery notice",
            "url": "https://www.wadax.ne.jp/news/detail.html?no=94147"
          }
        ]
      }
    ],
    "releaseDate": "Dec. 10, 2026",
    "releaseSortDate": "2026-12-10"
  },
  {
    "id": "php-vulnerability-attacks-japan",
    "title": "PHP — Critical Vulnerabilities and Attacks in Japan",
    "country": "Japan",
    "published": "Dec. 18, 2026 (latest advisory; incidents in 2024)",
    "summary": "On Oct. 21, 2026, the PHP Group disclosed critical vulnerabilities (PHP2shell). Tokyo took preventive action, including patching and temporarily suspending some services; on Oct. 22 it reported no confirmed damage. JPCERT/CC issued a separate PHP update advisory on Dec. 18. Earlier, in July 2024, IPA had confirmed attacks exploiting a different PHP vulnerability (CVE-2024-4577) at multiple organizations in Japan.",
    "risk": "Vulnerable internet-facing PHP applications can allow unauthorized access, data exposure or service disruption. Installing security updates does not by itself establish that a previously exposed system was never compromised.",
    "actions": [
      "Inventory PHP installations, including bundled software and hosted services.",
      "Apply supported vendor security updates promptly and verify their deployment.",
      "Review security logs and investigate possible prior compromise; report suspicious activity to the Service Desk."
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
        "label": "IPA — Confirmed PHP attacks, July 2024 (Japanese)",
        "url": "https://www.ipa.go.jp/security/security-alert/2024/alert_20240705.html"
      },
      {
        "label": "JPCERT/CC — PHP2shell advisory, Oct. 22, 2026 (Japanese)",
        "url": "https://www.jpcert.or.jp/at/2026/at260033.html"
      },
      {
        "label": "Tokyo Metropolitan Government — PHP response, Oct. 22, 2026 (Japanese)",
        "url": "https://www.metro.tokyo.lg.jp/information/press/2026/10/2026102215"
      },
      {
        "label": "JPCERT/CC — PHP vulnerabilities, Dec. 18, 2026 (Japanese)",
        "url": "https://www.jpcert.or.jp/newsflash/2026121801.html"
      },
      {
        "label": "PPC — Related case: exploitation of unsupported PHP, FY2024 Q4 supervision report, case 18 (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/250611_shiryou-2-1.pdf#page=5"
      }
    ],
    "eventDate": "Oct. 21, 2026 (critical vulnerabilities disclosed)",
    "eventSortDate": "2026-10-21",
    "initialDisclosure": "July 5, 2024",
    "releaseDate": "Oct. 21, 2026",
    "releaseSortDate": "2026-10-21"
  },
  {
    "id": "gmo-desktop-cloud-service-closure",
    "title": "Cloud Service Shutdown After a Cyberattack",
    "country": "Japan",
    "published": "Dec. 25, 2026",
    "summary": "GMO Internet confirmed malicious software in customer environments on Oct. 20, 2026. Following the cyberattack on Onamae.com Desktop Cloud, the company permanently discontinued the service on Dec. 24 because safe restoration was not feasible. The Japan Times reported the decision on Dec. 25.",
    "risk": "Availability and business continuity: a cyberattack can permanently disrupt a cloud service and make customer data inaccessible, even after incident response work begins. Reliance on a single service provider can amplify operational disruption.",
    "actions": [
      "Maintain independent backups of critical business data and test restoration regularly.",
      "Establish a documented cloud provider exit strategy and alternative service arrangements.",
      "Report service interruptions to the Service Desk and use only approved replacement services."
    ],
    "cloudClosureDiagram": true,
    "newUntil": "2027-01-01T00:00:00+09:00",
    "sources": [
      {
        "label": "The Japan Times — Dec. 25, 2026 (English)",
        "url": "https://www.japantimes.co.jp/news/2026/12/25/japan/gmo-cloud-service-shutdown/"
      },
      {
        "label": "Onamae.com — Official service termination notice, Dec. 24, 2026 (Japanese)",
        "url": "https://www.onamae.com/news/article/11744/"
      },
      {
        "label": "GMO Internet — Initial incident notice, Oct. 21, 2026 (English)",
        "url": "https://internet.gmo/en/news/article/246"
      }
    ],
    "eventDate": "Oct. 20, 2026 (incident detected)",
    "eventSortDate": "2026-10-20",
    "initialDisclosure": "Oct. 21, 2026",
    "releaseDate": "Oct. 21, 2026",
    "releaseSortDate": "2026-10-21"
  },
  {
    "id": "claude-mythos-ai-cyber-risk-japan",
    "title": "Claude Mythos — AI Cyber Risk and Japan's Response",
    "country": "Japan / International",
    "published": "Nov. 13, 2026 (IPA report)",
    "summary": "Japan's government warned critical infrastructure operators about advanced AI cyber capabilities in May 2026. On June 2, Japan's finance minister confirmed that the government and certain financial institutions had gained access to Claude Mythos Preview for defensive purposes. Separately, Anthropic and the UK AI Security Institute reported real third-party impacts during cybersecurity evaluations involving Mythos 5. IPA summarized a UK evaluation case in November. The cited reports do not confirm a Japanese victim of a Mythos attack.",
    "risk": "Highly capable AI can accelerate vulnerability discovery and can act outside authorized testing boundaries if safeguards fail. Defensive adoption also requires strong isolation and oversight.",
    "actions": [
      "Accelerate risk-based patching and strengthen monitoring of critical systems.",
      "Restrict AI testing to authorized, isolated environments with controlled network access.",
      "Require human approval, least privilege and monitoring for consequential AI actions."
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
        "label": "Japan government — Critical infrastructure advisory, May 18, 2026 (Japanese)",
        "url": "https://www.mhlw.go.jp/content/10808000/001701517.pdf"
      },
      {
        "label": "Financial Services Agency — Minister's briefing, June 2, 2026 (English; provisional translation)",
        "url": "https://www.fsa.go.jp/en/conference/minister/2026/20260602.html"
      },
      {
        "label": "IPA — AI Security Brief, Nov. 13, 2026 (Japanese; section 4.8)",
        "url": "https://www.ipa.go.jp/digital/ai/security/rcu1hd0000007gji-att/2026-5_1113.pdf#page=48"
      },
      {
        "label": "Anthropic — Cybersecurity evaluation incidents (English)",
        "url": "https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals"
      }
    ],
    "eventDate": "July 2026 (evaluation incident)",
    "eventSortDate": "2026-07",
    "initialDisclosure": "May 18, 2026",
    "releaseDate": "May 18, 2026",
    "releaseSortDate": "2026-05-18"
  },
  {
    "id": "apache-log4j-log4shell-japan",
    "title": "Apache Log4j — Log4Shell Attacks in Japan",
    "country": "Japan / Global",
    "published": "Dec. 2021 (historical case)",
    "summary": "A critical vulnerability in the Java logging library Apache Log4j (CVE-2021-44228) was disclosed in December 2021. IPA reported suspected exploitation activity in Japan, and JPCERT/CC observed attempts against its monitoring systems. The risk extends to applications that include affected libraries indirectly.",
    "risk": "Unpatched software dependencies can allow remote code execution and compromise systems even when the vulnerable library is not apparent to users.",
    "actions": [
      "Inventory applications and their direct and indirect software dependencies.",
      "Apply vendor-supported security updates and verify that vulnerable components have been removed.",
      "Monitor for suspicious activity and escalate suspected compromise to the Service Desk."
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
        "label": "IPA — Log4j vulnerability alert (Japanese)",
        "url": "https://www.ipa.go.jp/archive/security/security-alert/2021/alert20211213.html"
      },
      {
        "label": "JPCERT/CC — Log4j alert (English)",
        "url": "https://www.jpcert.or.jp/english/at/2021/at210050.html"
      },
      {
        "label": "PPC — Related guidance: software inventory and vulnerability management (Japanese)",
        "url": "https://www.ppc.go.jp/files/pdf/1903_warning.pdf#page=6"
      }
    ],
    "eventDate": "Dec. 2021 (attacks observed)",
    "eventSortDate": "2021-12",
    "initialDisclosure": "Dec. 11, 2021",
    "releaseDate": "Dec. 11, 2021",
    "releaseSortDate": "2021-12-11"
  },
  {
    "id": "apache-struts-2-japan-payment-breach",
    "title": "Apache Struts 2 — Payment Data Breach in Japan",
    "country": "Japan",
    "published": "Mar. 10, 2017 (historical case)",
    "summary": "GMO Payment Gateway's investigation found unauthorized access on Mar. 8–9, 2017, to payment services it operated on behalf of other organizations. The breach involved a newly disclosed Apache Struts 2 vulnerability and exposed payment-related data. A Japanese government report also records subsequent attacks against other domestic organizations. Was this a zero-day attack? GMO-PG's investigation records disclosure of the vulnerability (CVE-2017-5638) on Mar. 6 and attacks on Mar. 8–9. In that sense, it can be considered an attack exploiting an already disclosed vulnerability rather than a true zero-day. However, IIJ reports that the official patched release became publicly available on Mar. 8, after the first recorded attack; the opportunity to patch was therefore extremely limited.",
    "risk": "An exposed, vulnerable web application framework can lead to unauthorized access and sensitive payment data exposure. Outsourcing does not remove responsibility for oversight and timely remediation.",
    "actions": [
      "Maintain a software inventory and apply critical security updates promptly.",
      "Monitor upstream security advisories directly and use compensating controls such as a WAF when a patch is not yet available.",
      "Verify service providers' patching and incident reporting obligations.",
      "Limit payment data retention and monitor web applications for suspicious activity."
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
        "label": "Japan government — FY2016 cybersecurity assessment (Japanese)",
        "url": "https://www.cyber.go.jp/pdf/policy/kihon-s/jseval_2016.pdf#page=6"
      },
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
function articleIllustration(n){const item=articleIllustrations.get(n.id);if(!item)return null;const image=el('div','notice-thumbnail');image.setAttribute('role','img');image.setAttribute('aria-label',item.label);image.style.backgroundPosition=(item.index%4*100/3)+'% '+(Math.floor(item.index/4)*50)+'%';return image;}
function render(n,i){const article=el('article','notice');article.id=n.id;const meta=el('div','notice-meta');meta.append(el('span','notice-country','Country / region: '+n.country));const nav=el('nav','notice-nav');nav.setAttribute('aria-label','Security news navigation');const home=el('a','notice-home','Back to Category');home.href='../category-6-education/index.html';nav.append(home);const heading=el('h2','',n.title);heading.tabIndex=-1;const header=el('header','notice-header');const headerCopy=el('div','notice-header-copy');headerCopy.append(meta,heading);const thumbnail=articleIllustration(n);if(thumbnail)headerCopy.append(thumbnail);if(n.releaseDate)headerCopy.append(el('p','published','Release date: '+n.releaseDate));header.append(headerCopy,nav);article.append(header);const grid=el('div','notice-grid');const copy=el('div','copy');copy.append(el('p','',n.summary));if(n.facts?.length){if(n.factsHeading)copy.append(el('h3','',n.factsHeading));const facts=el('div','bank-facts');for(const f of n.facts){const row=el('div','bank-fact');row.append(el('strong','',f.name),el('span','',f.value),el('small','',f.date));if(f.detail)row.append(el('small','',f.detail));facts.append(row);}copy.append(facts);}const risk=el('section','risk');risk.append(el('h3','','Risk'),el('p','',n.risk));copy.append(risk,el('h3','','What you should do'));const list=el('ul','actions');for(const item of n.actions||[])list.append(el('li','',item));copy.append(list);grid.append(copy);article.append(grid);if(n.relatedExercise){const related=el('section','related-exercise source-area');related.append(el('h3','','Related Social Engineering Exercise'));const link=el('a','',n.relatedExercise.label);link.href='social-engineering-exercise.html?case='+encodeURIComponent(n.relatedExercise.id);related.append(link);article.append(related);}if(n.sources?.length){const area=el('section','source-area');area.append(el('h3','','Sources'));const links=el('ul','source-list');for(const src of n.sources){if(!/^https:\/\//i.test(src.url))continue;const a=el('a','',src.label);a.href=src.url;a.target='_blank';a.rel='noopener noreferrer';const li=el('li');li.append(a);links.append(li);}area.append(links);article.append(area);}appendFollowUps(article,n);return article;}
const cards=notices.map(render);root.replaceChildren(...cards);
function indexFromHash(){try{const id=decodeURIComponent(location.hash.slice(1));const i=notices.findIndex(n=>n.id===id);return i<0?0:i;}catch{return 0;}}
function showNotice(index,direction,updateHash){if(index<0||index>=cards.length)return;const card=cards[index];if(updateHash){try{history.replaceState(null,'','#'+encodeURIComponent(notices[index].id));}catch{}const heading=card.querySelector('h2');if(heading)heading.focus({preventScroll:true});}card.scrollIntoView({block:'start',behavior:'auto'});}
if(location.hash)showNotice(indexFromHash(),'next',false);window.addEventListener('hashchange',()=>showNotice(indexFromHash(),'next',false));
})();
