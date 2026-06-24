<?php

include("db.php");

$user_id = $_POST['user_id'];

$response = [];
/*
-----------------------------------
Low Stock Detection
-----------------------------------
*/

$sql = "

SELECT *

FROM inventories

WHERE user_id=?

AND quantity<=minimum_stock

";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
"i",
$user_id
);

$stmt->execute();

$result = $stmt->get_result();

$low_stock = [];

while(
$row = $result->fetch_assoc()
)
{
    $low_stock[] = [

    "item_name"=>$row['item_name'],

    "quantity"=>$row['quantity'],

    "minimum_stock"=>$row['minimum_stock']

    ];
}

$response["low_stock"] = $low_stock;

/*
-----------------------------------
Restock Recommendation
-----------------------------------
*/

$sql = "

SELECT *

FROM inventories

WHERE user_id=?

";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
"i",
$user_id
);

$stmt->execute();

$result = $stmt->get_result();

$recommendation = [];

while(
$row = $result->fetch_assoc()
)
{

    if($row['quantity']==0)
    {
        $status = "URGENT RESTOCK";
    }
    elseif(
    $row['quantity']
    <=
    $row['minimum_stock']
    )
    {
        $status = "RESTOCK SOON";
    }
    else
    {
        $status = "SUFFICIENT";
    }

    $recommendation[] = [

        "item_name"=>$row['item_name'],

        "status"=>$status

    ];

}

$response["recommendation"] = $recommendation;

/*
-----------------------------------
Category Statistics
-----------------------------------
*/

$sql = "

SELECT

category,

COUNT(*) total

FROM inventories

WHERE user_id=?

GROUP BY category

ORDER BY total DESC

";

$stmt = $conn->prepare(
$sql
);

$stmt->bind_param(
"i",
$user_id
);

$stmt->execute();

$result = $stmt->get_result();

$category_stats = [];

while(
$row = $result->fetch_assoc()
)
{

$category_stats[] = [

"category"=>$row['category'],

"total"=>$row['total']

];

}

$response["category_stats"] = $category_stats;

/*
-----------------------------------
Total Inventory Count
-----------------------------------
*/

$sql = "

SELECT

COUNT(*) total

FROM inventories

WHERE user_id=?

";

$stmt = $conn->prepare(
$sql
);

$stmt->bind_param(
"i",
$user_id
);

$stmt->execute();

$result = $stmt->get_result();

$row = $result->fetch_assoc();

$total_inventory = $row['total'];

$response["total_inventory"] =
$total_inventory;


/*
-----------------------------------
Low Stock Count
-----------------------------------
*/

$sql = "

SELECT

COUNT(*) total

FROM inventories

WHERE user_id=?

AND quantity<=minimum_stock

";

$stmt = $conn->prepare(
$sql
);

$stmt->bind_param(
"i",
$user_id
);

$stmt->execute();

$result = $stmt->get_result();

$row = $result->fetch_assoc();

$low_stock_count =
$row['total'];

$response["low_stock_count"] =
$low_stock_count;


/*
-----------------------------------
AI Business Summary
-----------------------------------
*/

$summary =

"Total inventory items: "

.

$total_inventory

.

". ";

if(
$low_stock_count>0
)
{

$summary .=

"There are "

.

$low_stock_count

.

" low-stock items that require attention. ";

}
else
{

$summary .=

"All inventory levels are healthy. ";

}

if(
count($category_stats)>0
)
{

$summary .=

"The largest category is "

.

$category_stats[0]['category']

.

" with "

.

$category_stats[0]['total']

.

" items.";

}

$response["summary"] =
$summary;

/*
-----------------------------------
AI Business Suggestions
-----------------------------------
*/

$suggestions = [];

if(
$low_stock_count>0
)
{

$suggestions[] =

"Several products are below the minimum stock level. Consider restocking soon to avoid shortages.";

}
else
{

$suggestions[] =

"Inventory stock levels are healthy.";

}

if(
count($category_stats)>0
)
{

$suggestions[] =

$category_stats[0]['category']

.

" is the dominant category with "

.

$category_stats[0]['total']

.

" items. Monitoring this category closely may improve inventory efficiency.";

}

if(
$total_inventory==0
)
{

$suggestions[] =

"No inventory records are available. Start adding products to build your database.";

}

$sql = "

SELECT COUNT(*) total

FROM inventories

WHERE user_id=?

AND quantity=0

";

$stmt = $conn->prepare(
$sql
);

$stmt->bind_param(
"i",
$user_id
);

$stmt->execute();

$result = $stmt->get_result();

$row = $result->fetch_assoc();

$zero_stock =
$row['total'];

if(
$zero_stock>0
)
{

$suggestions[] =

"There are "

.

$zero_stock

.

" products completely out of stock. Immediate replenishment is recommended.";

}

$response["suggestions"] =
$suggestions;

/*
-----------------------------------
Out Of Stock Count
-----------------------------------
*/

$sql = "

SELECT COUNT(*) total

FROM inventories

WHERE user_id=?

AND quantity=0

";

$stmt = $conn->prepare(
$sql
);

$stmt->bind_param(
"i",
$user_id
);

$stmt->execute();

$result = $stmt->get_result();

$row = $result->fetch_assoc();

$out_of_stock =
$row['total'];

/*
-----------------------------------
Inventory Health Score
-----------------------------------
*/

$health_score = 100;

/*
Deduct 10 points
for every low stock item
*/

$health_score -=
($low_stock_count * 10);

/*
Deduct 20 points
for every out-of-stock item
*/

$health_score -=
($out_of_stock * 20);

/*
Prevent negative values
*/

if(
$health_score < 0
)
{
    $health_score = 0;
}

/*
-----------------------------------
Health Status
-----------------------------------
*/

if(
$health_score >= 95
)
{
    $health_status =
    "Excellent";
}
elseif(
$health_score >= 80
)
{
    $health_status =
    "Good";
}
elseif(
$health_score >= 60
)
{
    $health_status =
    "Fair";
}
else
{
    $health_status =
    "Poor";
}

$response["health_score"] =
$health_score;

$response["health_status"] =
$health_status;

/*
-----------------------------------
Inventory Risk Level
-----------------------------------
*/

if(
$health_score >= 80
)
{
    $risk_level =
    "Low Risk";
}
elseif(
$health_score >= 60
)
{
    $risk_level =
    "Medium Risk";
}
else
{
    $risk_level =
    "High Risk";
}

/*
-----------------------------------
Risk Message
-----------------------------------
*/

if(
$risk_level=="Low Risk"
)
{
    $risk_message =

    "Inventory condition is stable and healthy.";

}
elseif(
$risk_level=="Medium Risk"
)
{
    $risk_message =

    "Some products require attention. Restocking is recommended.";

}
else
{
    $risk_message =

    "Inventory condition is critical. Immediate replenishment is advised to avoid shortages.";

}

$response["risk_level"] =
$risk_level;

$response["risk_message"] =
$risk_message;

echo json_encode($response);

?>