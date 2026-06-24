<?php

include("db.php");

$inventory_id = $_POST['inventory_id'];

$sql = "
DELETE FROM inventories
WHERE inventory_id=?
";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
"i",
$inventory_id
);

if($stmt->execute())
{
    echo json_encode([
        "status"=>"success"
    ]);
}
else
{
    echo json_encode([
        "status"=>"error"
    ]);
}

?>