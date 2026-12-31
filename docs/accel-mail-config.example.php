<?php
// Mail settings for the website forms: fill in EITHER the Brevo key OR the SMTP login.
//
// Never commit the filled-in copy. It lives on the server only, NEXT TO public_html
// (not inside it), as:  domains/accel-hrconsulting.com/accel-mail-config.php
return [
    'brevo_api_key' => '',   // starts with xkeysib-

    'host'     => '',        // e.g. mail.example.com, smtp.gmail.com, smtp.office365.com
    'port'     => 587,       // 587 with 'tls', or 465 with 'ssl'
    'secure'   => 'tls',
    'username' => '',        // usually the full email address
    'password' => '',        // Gmail and Microsoft 365 may need an app password
    'from'     => '',        // address the mail is sent from; must be a verified sender in Brevo
    'to'       => 'hello@accelhrc.com',
];
