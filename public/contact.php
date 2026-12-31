<?php
// Accel HR: form handler for Hostinger shared hosting.
// Handles the consultation form, job applications (with CV) and employer vacancies.
// Sends through SMTP or Brevo using accel-mail-config.php, which sits on the server next
// to public_html (see docs/accel-mail-config.example.php). Without it, or if the mail
// service refuses, the message goes out through PHP's mail() so no enquiry is lost.

use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/lib/phpmailer/Exception.php';
require __DIR__ . '/lib/phpmailer/PHPMailer.php';
require __DIR__ . '/lib/phpmailer/SMTP.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

const RECIPIENT = 'hello@accelhrc.com';
const FROM_ADDRESS = 'no-reply@accel-hrconsulting.com';
const MAX_CV_BYTES = 5 * 1024 * 1024;
const BREVO_URL = 'https://api.brevo.com/v3/smtp/email';
const PRIVATE_DIR = __DIR__ . '/..';
const LIMIT_PER_VISITOR = 8;   // per 10 minutes
const LIMIT_TOTAL = 100;       // per hour, all visitors together

// Counts recent hits for a key in a small file; true when over the limit.
function over_limit(string $key, int $max, int $seconds): bool {
    $dir = sys_get_temp_dir() . '/accel-forms';
    if (!is_dir($dir) && !@mkdir($dir, 0700, true)) {
        return false;
    }
    $f = @fopen($dir . '/' . hash('sha256', __DIR__ . $key), 'c+');
    if (!$f) {
        return false;
    }
    flock($f, LOCK_EX);
    $since = time() - $seconds;
    $hits = array_filter(explode(',', (string)stream_get_contents($f)), static fn ($t) => (int)$t > $since);
    $over = count($hits) >= $max;
    if (!$over) {
        $hits[] = time();
    }
    ftruncate($f, 0);
    rewind($f);
    fwrite($f, implode(',', $hits));
    fclose($f);
    return $over;
}

function reply(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(405, ['ok' => false, 'error' => 'Method not allowed']);
}

// Only accept posts made by this site's own pages.
$origin = parse_url((string)($_SERVER['HTTP_ORIGIN'] ?? ''), PHP_URL_HOST);
$host = strtolower((string)preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? ''));
if (!$origin || strtolower($origin) !== $host) {
    reply(403, ['ok' => false, 'error' => 'Not allowed']);
}

// Honeypot: real visitors never fill this hidden field.
if (!empty($_POST['company_fax'])) {
    reply(200, ['ok' => true]);
}

$raw = static fn (string $key): string => is_string($_POST[$key] ?? null) ? trim($_POST[$key]) : '';
$clean = static function (string $key, int $max = 500) use ($raw): string {
    $v = $raw($key);
    $v = str_replace(["\r", "\n", "%0a", "%0d"], ' ', $v);
    return mb_substr(strip_tags($v), 0, $max);
};

$kind    = $clean('kind', 10) ?: 'contact';
$first   = $clean('firstName', 80);
$last    = $clean('lastName', 80);
$email   = filter_var($raw('email'), FILTER_VALIDATE_EMAIL);
$phone   = $clean('phone', 40);
$message = mb_substr(strip_tags($raw('message')), 0, 5000);

$subjects = [
    'contact' => 'New consultation request',
    'apply'   => 'New job application',
    'job'     => 'New vacancy from an employer',
];

if (!isset($subjects[$kind]) || $first === '' || $last === '' || !$email || $phone === '' || ($kind !== 'apply' && $message === '')) {
    reply(422, ['ok' => false, 'error' => 'Please complete all required fields.']);
}

$subject = $subjects[$kind] . ': ' . $first . ' ' . $last;
$body = $subjects[$kind] . " from the Accel website\n\n"
      . "Name: $first $last\nEmail: $email\nPhone: $phone\n";
foreach (['company' => 'Company', 'website' => 'Website', 'role' => 'Role', 'location' => 'Location', 'salary' => 'Salary'] as $key => $label) {
    $value = $clean($key, 200);
    if ($value !== '') {
        $body .= "$label: $value\n";
    }
}
$body .= "\nMessage:\n$message\n";

$attachment = null;
if ($kind === 'apply') {
    $cv = $_FILES['cv'] ?? null;
    if (!$cv || $cv['error'] !== UPLOAD_ERR_OK || $cv['size'] > MAX_CV_BYTES || !is_uploaded_file($cv['tmp_name'])) {
        reply(422, ['ok' => false, 'error' => 'Please attach a CV up to 5 MB.']);
    }
    // Extension => [MIME type, the bytes a real file of that type starts with]
    $types = [
        'pdf'  => ['application/pdf', '%PDF-'],
        'doc'  => ['application/msword', "\xD0\xCF\x11\xE0"],
        'docx' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', "PK\x03\x04"],
    ];
    $ext = strtolower(pathinfo($cv['name'], PATHINFO_EXTENSION));
    $head = (string)file_get_contents($cv['tmp_name'], false, null, 0, 1024);
    $at = isset($types[$ext]) ? strpos($head, $types[$ext][1]) : false;
    if ($at === false || ($ext !== 'pdf' && $at !== 0)) {
        reply(422, ['ok' => false, 'error' => 'CV must be a PDF or Word document.']);
    }
    $attachment = [$cv['tmp_name'], preg_replace('/[^A-Za-z0-9._-]/', '-', "CV-$first-$last.$ext"), $types[$ext][0]];
}

$visitor = ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . ($_SERVER['HTTP_X_FORWARDED_FOR'] ?? '');
if (over_limit($visitor, LIMIT_PER_VISITOR, 600) || over_limit('all', LIMIT_TOTAL, 3600)) {
    reply(429, ['ok' => false, 'error' => 'Too many messages. Please try again later.']);
}

$file = PRIVATE_DIR . '/accel-mail-config.php';
$config = is_file($file) ? include $file : [];
$config = is_array($config) ? $config : [];

$send = static function (bool $smtp) use ($config, $subject, $body, $email, $first, $last, $attachment): bool {
    $mail = new PHPMailer(true);
    try {
        $from = FROM_ADDRESS;
        if ($smtp) {
            $mail->isSMTP();
            $mail->Host = $config['host'];
            $mail->Port = (int)($config['port'] ?? 587);
            $mail->SMTPSecure = ($config['secure'] ?? 'tls') === 'ssl' ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
            $mail->SMTPAuth = true;
            $mail->Username = $config['username'];
            $mail->Password = $config['password'];
            $mail->Timeout = 15;
            $from = ($config['from'] ?? '') ?: $config['username'];
        }
        $mail->CharSet = PHPMailer::CHARSET_UTF8;
        $mail->XMailer = ' ';
        $mail->setFrom($from, 'Accel Website');
        $mail->addAddress(($config['to'] ?? '') ?: RECIPIENT);
        $mail->addReplyTo($email, "$first $last");
        $mail->Subject = $subject;
        $mail->Body = $body;
        if ($attachment) {
            $mail->addAttachment($attachment[0], $attachment[1], PHPMailer::ENCODING_BASE64, $attachment[2]);
        }
        return $mail->send();
    } catch (Throwable $e) {
        // Reason only: no visitor details or credentials.
        @error_log(date('c ') . ($smtp ? 'SMTP: ' : 'mail(): ') . $mail->ErrorInfo . "\n", 3, PRIVATE_DIR . '/accel-mail.log');
        return false;
    }
};

// Brevo's HTTPS API, the way the previous WordPress site sent its mail.
$sendBrevo = static function () use ($config, $subject, $body, $email, $first, $last, $attachment): bool {
    $data = [
        'sender'      => ['name' => 'Accel HR Consultancy', 'email' => ($config['from'] ?? '') ?: RECIPIENT],
        'to'          => [['email' => ($config['to'] ?? '') ?: RECIPIENT]],
        'replyTo'     => ['email' => $email, 'name' => "$first $last"],
        'subject'     => $subject,
        'textContent' => $body,
    ];
    if ($attachment) {
        $data['attachment'] = [['name' => $attachment[1], 'content' => base64_encode((string)file_get_contents($attachment[0]))]];
    }
    $curl = curl_init(BREVO_URL);
    curl_setopt_array($curl, [
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => json_encode($data, JSON_INVALID_UTF8_SUBSTITUTE),
        CURLOPT_HTTPHEADER     => ['Content-Type: application/json', 'Accept: application/json', 'api-key: ' . $config['brevo_api_key']],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 10,
        CURLOPT_TIMEOUT        => 30,
    ]);
    $answer = curl_exec($curl);
    $status = (int)curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    if ($status === 201 || $status === 202) {
        return true;
    }
    $why = $answer === false ? curl_error($curl) : (string)(json_decode($answer, true)['message'] ?? '');
    @error_log(date('c ') . "Brevo: $status $why\n", 3, PRIVATE_DIR . '/accel-mail.log');
    return false;
};

$hasSmtp = !empty($config['host']) && !empty($config['username']) && !empty($config['password']);
($hasSmtp && $send(true)) || (!empty($config['brevo_api_key']) && $sendBrevo()) || $send(false)
    ? reply(200, ['ok' => true])
    : reply(500, ['ok' => false, 'error' => 'Mail could not be sent.']);
