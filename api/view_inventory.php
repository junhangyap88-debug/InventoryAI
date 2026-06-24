<?php

include("db.php");

if(!isset($_POST['inventory_id']))
{
    echo json_encode([
        "status"=>"error",
        "message"=>"No inventory ID received"
    ]);
    exit();
}

$inventory_id = $_POST['inventory_id'];

$sql =
"
SELECT *
FROM inventories
WHERE inventory_id=?
";

$stmt =
$conn->prepare(
$sql
);

$stmt->bind_param(
"i",
$inventory_id
);

$stmt->execute();

$result =
$stmt->get_result();

$row =
$result->fetch_assoc();

echo json_encode(
$row
);

?>