<?php
// Accel HR: form handler for Hostinger shared hosting.
// Handles the consultation form, job applications (with CV) and employer vacancies.
// Uses PHP's mail(); for better deliverability, create the mailbox below in hPanel
// (or switch to SMTP with PHPMailer later).

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const RECIPIENT = 'hello@accelhrc.com';
const FROM_ADDRESS = 'no-reply@accel-hrconsulting.com';
const MAX_CV_BYTES = 5 * 1024 * 1024;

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

$kind    = $clean('kind', 10) ?: 'contact';
$first   = $clean('firstName', 80);
$last    = $clean('lastName', 80);
$email   = filter_var(trim((string)($_POST['email'] ?? '')), FILTER_VALIDATE_EMAIL);
$phone   = $clean('phone', 40);
$message = mb_substr(strip_tags(trim((string)($_POST['message'] ?? ''))), 0, 5000);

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

$headers = [
    'From: Accel Website <' . FROM_ADDRESS . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
];

if ($kind === 'apply') {
    $cv = $_FILES['cv'] ?? null;
    if (!$cv || $cv['error'] !== UPLOAD_ERR_OK || $cv['size'] > MAX_CV_BYTES || !is_uploaded_file($cv['tmp_name'])) {
        reply(422, ['ok' => false, 'error' => 'Please attach a CV up to 5 MB.']);
    }
    $ext = strtolower(pathinfo($cv['name'], PATHINFO_EXTENSION));
    $types = [
        'pdf'  => 'application/pdf',
        'doc'  => 'application/msword',
        'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (!isset($types[$ext])) {
        reply(422, ['ok' => false, 'error' => 'CV must be a PDF or Word document.']);
    }
    $boundary = 'accel-' . bin2hex(random_bytes(12));
    $filename = preg_replace('/[^A-Za-z0-9._-]/', '-', "CV-$first-$last.$ext");
    $headers[] = "Content-Type: multipart/mixed; boundary=\"$boundary\"";
    $body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n$body\r\n"
          . "--$boundary\r\nContent-Type: {$types[$ext]}; name=\"$filename\"\r\n"
          . "Content-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"$filename\"\r\n\r\n"
          . chunk_split(base64_encode(file_get_contents($cv['tmp_name'])))
          . "--$boundary--";
} else {
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';
}

$sent = @mail(RECIPIENT, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

$sent
    ? reply(200, ['ok' => true])
    : reply(500, ['ok' => false, 'error' => 'Mail could not be sent.']);
