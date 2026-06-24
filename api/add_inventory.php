<?php
date_default_timezone_set(
"Asia/Kuala_Lumpur"
);

include("db.php");

$user_id = $_POST['user_id'];
$item_name = $_POST['item_name'];
$category = $_POST['category'];
$description = $_POST['description'];
$quantity = $_POST['quantity'];
$minimum_stock = $_POST['minimum_stock'];
$unit = $_POST['unit'];
$price = $_POST['price'];
$latitude = $_POST['latitude'];
$longitude = $_POST['longitude'];
$capture_time = date(
"Y-m-d H:i:s"
);
$location_name = $_POST['location_name'];

$imageName = time() . "_" . $_FILES['image']['name'];

move_uploaded_file(
$_FILES['image']['tmp_name'],
"../uploads/" . $imageName
);

$sql = "
INSERT INTO inventories(

user_id,
item_name,
category,
description,
quantity,
minimum_stock,
unit,
price,
image,
latitude,
longitude,
capture_time,
location_name

)

VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)
";

$stmt = $conn->prepare($sql);

$stmt->bind_param(

"isssiisdsssss",

$user_id,
$item_name,
$category,
$description,
$quantity,
$minimum_stock,
$unit,
$price,
$imageName,
$latitude,
$longitude,
$capture_time,
$location_name

);

if($stmt->execute())
{

echo json_encode([
"status"=>"success",
"message"=>"Inventory added successfully"
]);

}
else
{

echo json_encode([
"status"=>"error",
"message"=>"Failed to add inventory"
]);

}

?>