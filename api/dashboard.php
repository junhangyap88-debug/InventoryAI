<?php

include("db.php");

$user_id = $_POST['user_id'];

$sql = "
SELECT

COUNT(*) AS total_inventory,

SUM(quantity) AS total_stock,

SUM(price * quantity) AS total_value,

COUNT(DISTINCT category) AS total_category,

SUM(
CASE
WHEN quantity <= minimum_stock
THEN 1
ELSE 0
END
) AS low_stock

FROM inventories

WHERE user_id=?
";

$stmt = $conn->prepare($sql);

$stmt->bind_param("i",$user_id);

$stmt->execute();

$result = $stmt->get_result();

$row = $result->fetch_assoc();

echo json_encode($row);

?>