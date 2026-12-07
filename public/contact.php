<?php
// Accel HR: consultation form handler for Hostinger shared hosting.
// Uses PHP's mail(); for better deliverability, create the mailbox below in hPanel
// (or switch to SMTP with PHPMailer later).

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const RECIPIENT = 'hello@accelhrc.com';
const FROM_ADDRESS = 'no-reply@accel-hrconsulting.com';

function reply(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(405, ['ok' => false, 'error' => 'Method not allowed']);
}

// Honeypot: real visitors never fill this hidden field.
if (!empty($_POST['company_fax'])) {
    reply(200, ['ok' => true]);
}

$clean = static function (string $key, int $max = 500): string {
    $v = trim((string)($_POST[$key] ?? ''));
    $v = str_replace(["\r", "\n", "%0a", "%0d"], ' ', $v);
    return mb_substr(strip_tags($v), 0, $max);
};

$first   = $clean('firstName', 80);
$last    = $clean('lastName', 80);
$email   = filter_var(trim((string)($_POST['email'] ?? '')), FILTER_VALIDATE_EMAIL);
$phone   = $clean('phone', 40);
$company = $clean('company', 120);
$website = $clean('website', 200);
$message = mb_substr(strip_tags(trim((string)($_POST['message'] ?? ''))), 0, 5000);

if ($first === '' || $last === '' || !$email || $phone === '' || $website === '' || $message === '') {
    reply(422, ['ok' => false, 'error' => 'Please complete all required fields.']);
}

$subject = 'New consultation request: ' . $first . ' ' . $last . ($company ? " ($company)" : '');
$body = "New enquiry from the Accel website\n\n"
      . "Name:     $first $last\n"
      . "Email:    $email\n"
      . "Phone:    $phone\n"
      . "Company:  $company\n"
      . "Website:  $website\n\n"
      . "Message:\n$message\n";

$headers = [
    'From: Accel Website <' . FROM_ADDRESS . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
];

$sent = @mail(RECIPIENT, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

$sent
    ? reply(200, ['ok' => true])
    : reply(500, ['ok' => false, 'error' => 'Mail could not be sent.']);
