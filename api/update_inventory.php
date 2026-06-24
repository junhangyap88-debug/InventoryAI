<?php

include("db.php");

$sql =
"
UPDATE inventories
SET

item_name=?,
category=?,
description=?,
quantity=?,
minimum_stock=?,
unit=?,
price=?

WHERE inventory_id=?

";

$stmt =
$conn->prepare(
$sql
);

$stmt->bind_param(

"sssiisdi",

$_POST['item_name'],
$_POST['category'],
$_POST['description'],
$_POST['quantity'],
$_POST['minimum_stock'],
$_POST['unit'],
$_POST['price'],
$_POST['inventory_id']

);

if(
$stmt->execute()
)
{

echo json_encode([
"status"=>"success",
"message"=>"Inventory updated successfully"
]);

}
else
{

echo json_encode([
"status"=>"error",
"message"=>"Update failed"
]);

}

?>