async function addInventory()
{
    // 1. VALIDATION FIRST
    if(
        document.getElementById("item_name").value=="" ||
        document.getElementById("category").value=="" ||
        document.getElementById("quantity").value=="" ||
        document.getElementById("unit").value=="" ||
        document.getElementById("price").value=="" ||
        document.getElementById("image").files.length==0
    )
    {
        Swal.fire({
            title:"Incomplete Information",
            text:"Please complete all required fields.",
            icon:"warning"
        });
        return;
    }

    // 2. SHOW LOADING
    Swal.fire({
        title: "Getting Location...",
        text: "Please wait while we detect your location.",
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    // 3. WAIT FOR LOCATION
    try {
        await getLocation();
    } catch(error) {
        Swal.close();
        Swal.fire("Location Error", error, "error");
        return;
    }

    Swal.close();

    // 4. BUILD FORM DATA (ONLY AFTER LOCATION READY)
    let formData = new FormData();

    formData.append("user_id", localStorage.getItem("user_id"));
    formData.append("item_name", document.getElementById("item_name").value);

    let category = document.getElementById("category").value;
    if(category == "Others"){
        category = document.getElementById("customCategory").value;
    }
    formData.append("category", category);

    formData.append("description", document.getElementById("description").value);
    formData.append("quantity", document.getElementById("quantity").value);
    formData.append("minimum_stock", document.getElementById("minimum_stock").value);

    let unit = document.getElementById("unit").value;
    if(unit == "Others"){
        unit = document.getElementById("customUnit").value;
    }
    formData.append("unit", unit);

    formData.append("price", document.getElementById("price").value);
    formData.append("image", document.getElementById("image").files[0]);

    formData.append("latitude", document.getElementById("latitude").value);
    formData.append("longitude", document.getElementById("longitude").value);
    formData.append("location_name", document.getElementById("location_name").value);

    // 5. CONFIRM SAVE
    Swal.fire({
        title: "Add New Inventory?",
        text: "Do you want to save this item?",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#198754",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Save"
    }).then((result)=>{

        if(result.isConfirmed)
        {
            fetch("http://localhost/InventoryAI/api/add_inventory.php", {
                method:"POST",
                body:formData
            })
            .then(res => res.json())
            .then(data => {

                if(data.status=="success")
                {
                    Swal.fire({
                        title:"Success",
                        icon:"success",
                        timer:1500,
                        showConfirmButton:false
                    });

                    setTimeout(()=>{
                        window.location="inventory.html";
                    },1500);
                }
                else
                {
                    Swal.fire("Failed", data.message, "error");
                }

            });
        }

    });
}

function showCustomCategory()
{
    let category = document.getElementById("category").value;

    if(category == "Others")
    {
        document.getElementById("customCategory").style.display = "block";
    }
    else
    {
        document.getElementById("customCategory").style.display = "none";
    }
}

function showCustomUnit()
{

let unit =
document.getElementById(
"unit"
).value;

if(unit=="Others")
{
document.getElementById(
"customUnit"
).style.display =
"block";
}
else
{
document.getElementById(
"customUnit"
).style.display =
"none";
}

}

function deleteInventory(id)
{

Swal.fire({

title:"Delete Item?",

text:"This action cannot be undone.",

icon:"warning",

showCancelButton:true,

confirmButtonText:"Delete"

})

.then((result)=>{

if(result.isConfirmed)
{

let formData=new FormData();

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

Swal.fire(
"Deleted!",
"",
"success"
);

location.reload();

});

}

});

}



function getLocation()
{
    return new Promise((resolve, reject) => {

        if(!navigator.geolocation){
            reject("Geolocation not supported");
        }

        navigator.geolocation.getCurrentPosition(

            function(position)
            {
                let lat = position.coords.latitude;
                let lon = position.coords.longitude;

                document.getElementById("latitude").value = lat;
                document.getElementById("longitude").value = lon;

                fetch(
                "https://nominatim.openstreetmap.org/reverse?format=json&lat="
                + lat + "&lon=" + lon
                )
                .then(res => res.json())
                .then(data => {

                    document.getElementById("location_name").value =
                    data.display_name;

                    resolve(true); // ✅ READY

                });

            },

            function(error)
            {
                reject(error.message);
            }

        );

    });
}