<?php

include("db.php");

$user_id = $_POST['user_id'];

$sql = "
SELECT
category,
SUM(quantity) AS total
FROM inventories
WHERE user_id=?
GROUP BY category
";

$stmt = $conn->prepare($sql);

$stmt->bind_param("i",$user_id);

$stmt->execute();

$result = $stmt->get_result();

$data = [];

while($row=$result->fetch_assoc())
{
    $data[]=$row;
}

echo json_encode($data);

?>