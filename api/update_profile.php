<?php
header("Content-Type: application/json");
include("db.php");

$user_id = $_POST['user_id'];
$username = $_POST['username'];
$email = $_POST['email'];

$sql = "UPDATE users SET username=?, email=? WHERE user_id=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssi", $username, $email, $user_id);

if($stmt->execute()){
    echo json_encode([
        "status"=>"success",
        "message"=>"Profile updated"
    ]);
}else{
    echo json_encode([
        "status"=>"error",
        "message"=>"Update failed"
    ]);
}
?>