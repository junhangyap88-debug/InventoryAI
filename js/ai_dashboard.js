if(localStorage.getItem("user_id")==null)
{
    window.location="login.html";
}

let formData =
new FormData();

formData.append(
"user_id",
localStorage.getItem("user_id")
);

fetch(
"http://localhost/InventoryAI/api/ai_analysis.php",
{
method:"POST",
body:formData
}
)

.then(response=>response.json())

.then(data=>{

console.log(data);

document.getElementById(
"total_inventory"
).innerHTML =
data.total_inventory;


document.getElementById(
"low_stock_count"
).innerHTML =
data.low_stock_count;


document.getElementById(
"score_card"
).innerHTML =
data.health_score;


document.getElementById(
"risk_card"
).innerHTML =
data.risk_level;


/*
------------------------
AI Summary
------------------------
*/

document.getElementById(
"summary"
).innerHTML =
data.summary;

/*
------------------------
Suggestions
------------------------
*/

let output = "";

data.suggestions.forEach(item=>{

output += `

<li>

${item}

</li>

`;

});

document.getElementById(
"suggestions"
).innerHTML =
output;

/*
------------------------
Health Score
------------------------
*/

let score = 0;

let interval = setInterval(function(){

score++;

document.getElementById(
"health_score"
).innerHTML =
score;

if(score >= data.health_score)
{
clearInterval(interval);
}

},20);

document.getElementById(
"health_status"
).innerHTML =

data.health_status;

/*
------------------------
Risk Level
------------------------
*/

document.getElementById(
"risk_level"
).innerHTML =

data.risk_level;

if(data.risk_level=="Low Risk")
{
document.getElementById(
"risk_level"
).classList.add(
"bg-success"
);
}
else if(data.risk_level=="Medium Risk")
{
document.getElementById(
"risk_level"
).classList.add(
"bg-warning"
);
}
else
{
document.getElementById(
"risk_level"
).classList.add(
"bg-danger"
);
}

document.getElementById(
"risk_message"
).innerHTML =

data.risk_message;

/*
------------------------
Low Stock List
------------------------
*/

output = "";

data.low_stock.forEach(item=>{

output += `

<div class="card shadow mb-3 border-warning">

<div class="card-body">

<h5>

${item.item_name}

</h5>

Current Stock :

<b class="text-danger">

${item.quantity}

</b>

<br>

Minimum Stock :

${item.minimum_stock}

</div>

</div>

`;

});

document.getElementById(
"low_stock"
).innerHTML =
output;

/*
-----------------------
Category Chart
-----------------------
*/

let labels = [];

let values = [];

data.category_stats.forEach(item=>{

labels.push(
item.category
);

values.push(
item.total
);

});

new Chart(

document.getElementById(
"categoryChart"
),

{

type:"doughnut",

data:{

labels:labels,

datasets:[{

label:"Inventory Categories",

data:values,

backgroundColor:[

"#0d6efd",
"#198754",
"#ffc107",
"#dc3545",
"#6f42c1",
"#20c997",
"#fd7e14",
"#6610f2"

],

borderWidth:2

}]

},

options:{

responsive:true,

plugins:{

legend:{

position:"bottom"

}

}

}

}

);


});

function toggleCustomCategory()
{
let cat = document.getElementById("ai_category").value;

if(cat == "Other")
{
document.getElementById("ai_custom_category").style.display = "block";
}
else
{
document.getElementById("ai_custom_category").style.display = "none";
}
}

function askAI()
{
let category =
document.getElementById("ai_category").value;

if(category == "Other")
{
category =
document.getElementById("ai_custom_category").value;
}

if(category == "")
{
Swal.fire("Please select category","","warning");
return;
}

document.getElementById("ai_response").innerHTML =
"Generating AI response... 🤖";

let formData = {
category: category
};

fetch("http://localhost/InventoryAI/api/gemini_ai.php",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify(formData)
})

.then(res => res.json())
.then(data => {

if(data.status == "error"){
    document.getElementById("ai_response").innerHTML =
    "Error: " + data.message;

    console.log(data);
    return;
}

document.getElementById("ai_response").style.whiteSpace = "pre-line";
document.getElementById("ai_response").innerText = data.response;

})
.catch(error => {
    console.log(error);
    document.getElementById("ai_response").innerHTML =
    "Server error occurred.";

});

}