<?php

header("Content-Type: application/json");

include("../config.php");


$data = json_decode(file_get_contents("php://input"), true);

$category = $data["category"] ?? "Unknown";

$prompt = "
You are a professional inventory management AI assistant for a retail business system.

Return response in STRICT STRUCTURED FORMAT ONLY:

📦 INVENTORY ANALYSIS REPORT
Category: $category

1. Recommended Inventory Type:
- Suggest ONLY ONE type (Fast-moving / Slow-moving / Seasonal / Luxury / Perishable / Trend-based)
- Give REAL example products used in this category
- Example format:
  Food → McDonald's items, Milo, Bread, Rice
  Electronics → iPhone, Samsung phones, laptops
  Clothing → Nike shirts, Zara clothes

2. Recommended Quantity:
- Give number range only

3. Risk Level:
- Low / Medium / High only

4. Key Reasons:
- 3 short bullet points only

5. Business Advice:
- 3 short actionable bullet points only

RULES:
- No paragraphs
- No long explanation
- No storytelling
- Keep output clean for dashboard UI
- Give REAL example products used in this category
- Example format:
  Food → McDonald's items, Milo, Bread, Rice
  Electronics → iPhone, Samsung phones, laptops
  Clothing → Nike shirts, Zara clothes

";

$url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=$GEMINI_API_KEY";
$postData = [
    "contents" => [
        [
            "parts" => [
                ["text" => $prompt]
            ]
        ]
    ]
];

$ch = curl_init($url);

curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json"
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($postData));

$response = curl_exec($ch);

if(curl_errno($ch)){
    echo json_encode([
        "status" => "error",
        "message" => curl_error($ch)
    ]);
    exit;
}

curl_close($ch);

$result = json_decode($response, true);

// 🔥 SAFE CHECK (VERY IMPORTANT)
if (
    isset($result["candidates"][0]["content"]["parts"][0]["text"])
) {

    $aiText = $result["candidates"][0]["content"]["parts"][0]["text"];

    echo json_encode([
        "status" => "success",
        "response" => $aiText
    ]);

} else {

    echo json_encode([
        "status" => "error",
        "message" => "Gemini returned empty or blocked response",
        "debug" => $result
    ]);

}

?>