let params =
new URLSearchParams(
window.location.search
);

let inventory_id =
params.get("id");

let formData =
new FormData();

formData.append(
"inventory_id",
inventory_id
);

fetch(
"http://localhost/InventoryAI/api/view_inventory.php",
{
method:"POST",
body:formData
})

.then(response=>response.json())

.then(data=>{

document.getElementById(
"item_name"
).value =
data.item_name;

document.getElementById(
"category"
).value =
data.category;

document.getElementById(
"description"
).value =
data.description;

document.getElementById(
"quantity"
).value =
data.quantity;

document.getElementById(
"minimum_stock"
).value =
data.minimum_stock;

document.getElementById(
"unit"
).value =
data.unit;

document.getElementById(
"price"
).value =
data.price;

});

function updateInventory()
{

let formData =
new FormData();

formData.append(
"inventory_id",
inventory_id
);

formData.append(
"item_name",
document.getElementById(
"item_name"
).value
);

formData.append(
"category",
document.getElementById(
"category"
).value
);

formData.append(
"description",
document.getElementById(
"description"
).value
);

formData.append(
"quantity",
document.getElementById(
"quantity"
).value
);

formData.append(
"minimum_stock",
document.getElementById(
"minimum_stock"
).value
);

formData.append(
"unit",
document.getElementById(
"unit"
).value
);

formData.append(
"price",
document.getElementById(
"price"
).value
);

fetch(
"http://localhost/InventoryAI/api/update_inventory.php",
{
method:"POST",
body:formData
})

.then(response=>response.json())

.then(data=>{

alert(
data.message
);

window.location =
"inventory.html";

});

}