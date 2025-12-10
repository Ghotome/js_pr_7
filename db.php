<?php
$connectionDB = new mysqli('localhost', 'root', '', 'livesearch');

if (mysqli_connect_errno()) {
    echo "Помилка підключення: " . mysqli_connect_error();
    exit;
}

// Set charset to utf8
$connectionDB->set_charset("utf8");
?>
