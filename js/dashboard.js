
if(localStorage.getItem("user_id")==null)
{
    window.location="login.html";
}

let today = new Date();

document.getElementById("currentDate").innerHTML =
today.toLocaleDateString();

document.getElementById("username").innerHTML =
localStorage.getItem("username");

let formData = new FormData();

formData.append(
    "user_id",
    localStorage.getItem("user_id")
);

fetch(
    "http://localhost/InventoryAI/api/dashboard.php",
{
    method:"POST",
    body:formData
})

.then(response=>response.json())

.then(data=>{

document.getElementById("totalInventory").innerHTML =
data.total_inventory ?? 0;

document.getElementById("lowStock").innerHTML =
data.low_stock ?? 0;

document.getElementById("totalCategory").innerHTML =
data.total_category ?? 0;


document.getElementById("totalValue").innerHTML =
formatMoney(data.total_value ?? 0);

});

let chartForm = new FormData();

chartForm.append(
    "user_id",
    localStorage.getItem("user_id")
);

fetch(
    "http://localhost/InventoryAI/api/chart.php",
{
    method:"POST",
    body:chartForm
})

.then(response => response.json())

.then(data => {

    let labels = [];
    let totals = [];

    data.forEach(item => {

        labels.push(item.category);

        totals.push(item.total);

    });

    const ctx = document.getElementById("myChart");

    new Chart(ctx, {

        type: "pie",

        data: {

            labels: labels,

            datasets: [{
                data: totals,
                borderWidth: 1
            }]
        }

    });

});

function formatMoney(value)
{
    value = parseFloat(value);

    if(value >= 1000000)
    {
        return "RM " + (value / 1000000).toFixed(1) + "M";
    }

    if(value >= 1000)
    {
        return "RM " + (value / 1000).toFixed(1) + "K";
    }

    return "RM " + value.toFixed(2);
}