<?php
// Show errors (dev only)
error_reporting(E_ALL);
ini_set('display_errors', 1);

// DB setup
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "skincare_db";

// Connect to DB
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("❌ Connection failed: " . $conn->connect_error);
}

// Sanitize and collect form input
$name = htmlspecialchars(trim($_POST['name'] ?? ''));
$email = htmlspecialchars(trim($_POST['email'] ?? ''));
$message = htmlspecialchars(trim($_POST['message'] ?? ''));

if (!$name || !$email || !$message) {
    die("⚠️ All fields are required.");
}

// Insert into DB
$stmt = $conn->prepare("INSERT INTO contact_requests (name, email, message) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $name, $email, $message);

if ($stmt->execute()) {
    echo "<h2>✅ Thank you, $name! Your message has been received.</h2>";
} else {
    echo "❌ Error saving message: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>
