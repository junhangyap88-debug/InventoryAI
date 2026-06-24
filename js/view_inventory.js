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
"image"
).src =
"http://localhost/InventoryAI/uploads/" +
data.image;

document.getElementById(
"item_name"
).innerHTML =
data.item_name;

document.getElementById(
"category"
).innerHTML =
data.category;

document.getElementById(
"description"
).innerHTML =
data.description;

document.getElementById(
"quantity"
).innerHTML =
data.quantity;

document.getElementById(
"minimum_stock"
).innerHTML =
data.minimum_stock;

document.getElementById(
"unit"
).innerHTML =
data.unit;

document.getElementById(
"price"
).innerHTML =
data.price;

document.getElementById(
"capture_time"
).innerHTML =
data.capture_time;

document.getElementById(
"latitude"
).innerHTML =
data.latitude;

document.getElementById(
"longitude"
).innerHTML =
data.longitude;

document.getElementById(
"location_name"
).innerHTML =
data.location_name;

let mapOpened = false;

document.getElementById(
"mapButton"
).onclick = function()
{

if(mapOpened)
{
return;
}

document.getElementById(
"mapContainer"
).style.display =
"block";

window.myMap = L.map(
'map'
).setView(
[
data.latitude,
data.longitude
],
15
);

L.tileLayer(
'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
{
maxZoom:19
}
).addTo(
window.myMap
);

L.marker(
[
data.latitude,
data.longitude
]
)
.addTo(
window.myMap
)
.bindPopup(

"<b>" +

data.item_name +

"</b><br>" +

data.location_name

)
.openPopup();

mapOpened = true;

};

document.getElementById(
"closeMapButton"
).onclick = function()
{

document.getElementById(
"mapContainer"
).style.display =
"none";

if(window.myMap)
{
window.myMap.remove();
window.myMap = null;
}

mapOpened = false;

};
});

