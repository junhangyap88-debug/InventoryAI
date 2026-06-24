<?php
file_put_contents("debug.txt", print_r($_POST, true));

header("Content-Type: application/json");
error_reporting(E_ALL);
ini_set('display_errors', 1);

include("db.php");

$user_id = $_POST['user_id'] ?? null;
$old_password = $_POST['old_password'] ?? null;
$new_password = $_POST['new_password'] ?? null;

if(!$user_id || !$old_password || !$new_password){
    echo json_encode([
        "status"=>"error",
        "message"=>"Missing input data"
    ]);
    exit;
}

/* 1. GET USER */
$sql = "SELECT password FROM users WHERE user_id=?";
$stmt = $conn->prepare($sql);

if(!$stmt){
    echo json_encode([
        "status"=>"error",
        "message"=>"SQL prepare failed",
        "db_error"=>$conn->error
    ]);
    exit;
}

$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();
$row = $result->fetch_assoc();

if(!$row){
    echo json_encode([
        "status"=>"error",
        "message"=>"User not found"
    ]);
    exit;
}

/* 2. CHECK OLD PASSWORD */
if(!password_verify($old_password, $row['password'])){
    echo json_encode([
        "status"=>"error",
        "message"=>"Old password is incorrect"
    ]);
    exit;
}

/* 3. HASH NEW PASSWORD (VERY IMPORTANT) */
$hashedPassword = password_hash($new_password, PASSWORD_DEFAULT);

/* 4. UPDATE PASSWORD */
$update = "UPDATE users SET password=? WHERE user_id=?";
$stmt = $conn->prepare($update);

if(!$stmt){
    echo json_encode([
        "status"=>"error",
        "message"=>"Update prepare failed",
        "db_error"=>$conn->error
    ]);
    exit;
}

$stmt->bind_param("si", $hashedPassword, $user_id);

if($stmt->execute()){
    echo json_encode([
        "status"=>"success",
        "message"=>"Password updated successfully"
    ]);
} else {
    echo json_encode([
        "status"=>"error",
        "message"=>"Failed to update password"
    ]);
}
?>