<?php

include("db.php");

$user_id = $_POST['user_id'];
$keyword = "%" . $_POST['keyword'] . "%";

$sql = "
SELECT *
FROM inventories
WHERE user_id=?
AND (
item_name LIKE ?
OR category LIKE ?
)
ORDER BY inventory_id DESC
";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
"iss",
$user_id,
$keyword,
$keyword
);

$stmt->execute();

$result = $stmt->get_result();

$data=[];

while($row=$result->fetch_assoc())
{
    $data[]=$row;
}

echo json_encode($data);

?>