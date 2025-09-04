<?php
session_start(); // Start session to access session data

// Destroy all session data
session_unset();
session_destroy();

// Redirect back to login page
header("Location: login.php");
exit();
?>
