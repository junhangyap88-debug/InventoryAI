<?php
header("Content-Type: application/json");
error_reporting(E_ALL);
ini_set('display_errors', 1);

include("db.php");

$user_id = $_POST['user_id'] ?? null;

if(!$user_id){
    echo json_encode([
        "status"=>"error",
        "message"=>"Missing user_id"
    ]);
    exit;
}

$sql = "SELECT username, email FROM users WHERE user_id=?";
$stmt = $conn->prepare($sql);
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

echo json_encode([
    "status"=>"success",
    "data"=>$row
]);
?>