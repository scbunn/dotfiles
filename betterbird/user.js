// Allow chrome/userChrome.css to load
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// UI (menus, folder list, message list): 14px
user_pref("mail.uifontsize", 14);

// Email content: 18px
user_pref("font.size.variable.x-western", 18);
user_pref("font.size.monospace.x-western", 18);
// UTF-8 mail uses the x-unicode font group
user_pref("font.size.variable.x-unicode", 18);
user_pref("font.size.monospace.x-unicode", 18);

// Plain-text mail in a proportional font, not monospace
user_pref("mail.fixed_width_messages", false);

// Cards view: 3 rows (sender / subject / preview)
user_pref("mail.threadpane.cardsview.rowcount", 3);

// Disable chat entirely
user_pref("mail.chat.enabled", false);

// Let OpenPGP use the system GnuPG keyring / gpg-agent for secret keys
user_pref("mail.openpgp.allow_external_gnupg", true);

// No start page (betterbird.eu/start) in the message pane at launch
user_pref("mailnews.start_page.enabled", false);

// Never open the end-of-year donation page (it opens when version > viewed)
user_pref("betterbird.donation.eoy.version.viewed", 9999);
