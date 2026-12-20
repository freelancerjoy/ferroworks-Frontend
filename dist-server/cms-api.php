<?php
// The admin session is first-party on the static cPanel site. The API still
// authenticates every request and enforces the signed-in user's permissions.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store');
function failRequest($status, $message) {
    http_response_code($status);
    echo json_encode(['ok' => false, 'error' => ['message' => $message]]);
    exit;
}

$route = $_GET['route'] ?? '';
$method = $_SERVER['REQUEST_METHOD'];
if (!is_string($route) || !preg_match('~^/api/(?:auth/(?:me|login|logout)|admin/(?:[a-zA-Z0-9_-]+/)*[a-zA-Z0-9_-]+)$~D', $route)) {
    failRequest(404, 'Unknown API route.');
}
if (!in_array($method, ['GET', 'POST', 'PUT'], true)) {
    failRequest(405, 'Unsupported request method.');
}
if ($method !== 'GET' && ($_SERVER['HTTP_X_CMS_REQUEST'] ?? '') !== '1') {
    failRequest(403, 'Same-origin request required.');
}
$cookie = 'ferroworks_admin_token';
$headers = ['Accept: application/json'];
$upstream = curl_init('https://feroworks-server.vercel.app' . $route);
curl_setopt_array($upstream, [
    CURLOPT_CUSTOMREQUEST => $method,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 10,
    CURLOPT_TIMEOUT => 55,
]);
$token = $_COOKIE[$cookie] ?? '';
if (is_string($token) && preg_match('/^[A-Za-z0-9._-]+$/D', $token)) {
    curl_setopt($upstream, CURLOPT_COOKIE, $cookie . '=' . $token);
}
if ($route === '/api/admin/upload' && $method === 'POST') {
    $file = $_FILES['file'] ?? null;
    if (!$file || $file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) {
        failRequest(400, 'Upload mislukt. Controleer de bestandsgrootte.');
    }
    curl_setopt($upstream, CURLOPT_POSTFIELDS, [
        'file' => new CURLFile($file['tmp_name'], $file['type'], basename($file['name'])),
    ]);
} elseif ($method !== 'GET') {
    $headers[] = 'Content-Type: application/json';
    curl_setopt($upstream, CURLOPT_POSTFIELDS, file_get_contents('php://input'));
}
curl_setopt($upstream, CURLOPT_HTTPHEADER, $headers);
curl_setopt($upstream, CURLOPT_HEADERFUNCTION, function ($handle, $line) use ($cookie) {
    if (preg_match('/^Set-Cookie:\s*ferroworks_admin_token=([A-Za-z0-9._-]*);/i', $line, $match)) {
        setcookie($cookie, $match[1], [
            'expires' => $match[1] === '' ? 1 : time() + 7 * 86400,
            'path' => '/cms-api.php',
            'secure' => true,
            'httponly' => true,
            'samesite' => 'Strict',
        ]);
    }
    return strlen($line);
});
$result = curl_exec($upstream);
if ($result === false) {
    failRequest(502, 'De CMS-server is niet bereikbaar.');
}
http_response_code(curl_getinfo($upstream, CURLINFO_RESPONSE_CODE));
echo $result;
