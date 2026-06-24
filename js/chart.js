fetch(
"http://localhost/InventoryAI/api/chart.php",
{
method:"POST",
body:formData
})

.then(response=>response.json())

.then(data=>{

let labels = [];
let totals = [];

data.forEach(item=>{

labels.push(item.category);

totals.push(item.total);

});

new Chart(
document.getElementById("myChart"),
{

type:"pie",

data:{

labels:labels,

datasets:[{

data:totals

}]

}

});

});