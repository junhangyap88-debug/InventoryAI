<?php

include("db.php");

$username = $_POST['username'];
$email = $_POST['email'];
$password = $_POST['password'];

$hashedPassword = password_hash(
    $password,
    PASSWORD_DEFAULT
);

$sql = "INSERT INTO users
(username,email,password)
VALUES (?,?,?)";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "sss",
    $username,
    $email,
    $hashedPassword
);

if ($stmt->execute()) {

    echo json_encode([
        "status"=>"success",
        "message"=>"Register successful"
    ]);

}
else {

    echo json_encode([
        "status"=>"error",
        "message"=>"Email already exists"
    ]);

}

?>