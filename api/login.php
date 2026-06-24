<?php

include("db.php");

$email = $_POST['email'];
$password = $_POST['password'];

$sql = "SELECT * FROM users WHERE email=?";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "s",
    $email
);

$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows > 0) {

    $row = $result->fetch_assoc();

    if (
        password_verify(
            $password,
            $row['password']
        )
    ) {

        echo json_encode([
            "status"=>"success",
            "user_id"=>$row['user_id'],
            "username"=>$row['username']
        ]);

    }
    else {

        echo json_encode([
            "status"=>"error",
            "message"=>"Wrong password"
        ]);

    }

}
else {

    echo json_encode([
        "status"=>"error",
        "message"=>"Email not found"
    ]);

}

?>