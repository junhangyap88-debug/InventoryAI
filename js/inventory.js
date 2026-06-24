if(localStorage.getItem("user_id")==null)
{
    window.location="login.html";
}

let formData = new FormData();

formData.append(
    "user_id",
    localStorage.getItem("user_id")
);

fetch(
    "http://localhost/InventoryAI/api/list_inventory.php",
{
    method:"POST",
    body:formData
})

.then(response=>response.json())

.then(data=>{

    displayInventory(data);

});

function displayInventory(data)
{
    let output = "";

    data.forEach(item=>{

        output += `

        <div class="card shadow mb-3">

        <div class="card-body">

        <div class="d-flex align-items-center">

        <div class="me-4 d-flex align-items-center">

        <img

        src="http://localhost/InventoryAI/uploads/${item.image}"

        style="
        width:100px;
        height:100px;
        object-fit:contain;
        ">

        </div>

        <div class="flex-grow-1">

        <h5 class="fw-bold">

        ${item.item_name}

        </h5>

        <span class="badge bg-primary">

        ${item.category}

        </span>

        <br>

        Quantity :

        <b>

        ${item.quantity} ${item.unit}

        </b>

        <br>

        Price :

        <b>

        RM ${item.price}

        </b>

        </div>

        <div class="d-flex flex-column ms-3">

        <a
        href="view_inventory.html?id=${item.inventory_id}"
        class="btn btn-primary btn-sm mb-2">

        View

        </a>

        <a
        href="edit_inventory.html?id=${item.inventory_id}"
        class="btn btn-success btn-sm mb-2">

        Edit

        </a>

        <button
        onclick="deleteInventory(${item.inventory_id})"
        class="btn btn-danger btn-sm">

        Delete

        </button>

        </div>

        </div>

        </div>

        </div>

        `;

    });

    document.getElementById("inventoryList").innerHTML = output;
}

function searchInventory()
{

let formData = new FormData();

formData.append(
"user_id",
localStorage.getItem("user_id")
);

formData.append(
"keyword",
document.getElementById("search").value
);

fetch(
"http://localhost/InventoryAI/api/search_inventory.php",
{
method:"POST",
body:formData
})

.then(response=>response.json())

.then(data=>{

displayInventory(data);

});

}
function deleteInventory(id)
{

Swal.fire({

title:"Delete Item?",

text:"This action cannot be undone.",

icon:"warning",

showCancelButton:true,

confirmButtonColor:"#d33",

confirmButtonText:"Delete"

})

.then((result)=>{

if(result.isConfirmed)
{

let formData = new FormData();

formData.append(
"inventory_id",
id
);

fetch(
"http://localhost/InventoryAI/api/delete_inventory.php",
{
method:"POST",
body:formData
})

.then(response=>response.json())

.then(data=>{

if(data.status=="success")
{

Swal.fire({

icon:"success",

title:"Deleted Successfully",

showConfirmButton:false,

timer:1200

});

setTimeout(()=>{

location.reload();

},1200);

}
else
{

Swal.fire(
"Error",
"Delete failed",
"error"
);

}

});

}

});

}