<?php

$host = "localhost";
$username = "root";
$password = "";
$database = "inventory_ai_db";

$conn = new mysqli(
    $host,
    $username,
    $password,
    $database
);

if ($conn->connect_error) {
    die("Connection Failed");
}

?>