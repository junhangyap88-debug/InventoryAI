if(localStorage.getItem("user_id")==null){
    window.location="login.html";
}

let userData = {};

// LOAD PROFILE
function loadProfile(){

let formData = new FormData();
formData.append("user_id", localStorage.getItem("user_id"));

fetch("http://localhost/InventoryAI/api/get_profile.php", {
    method:"POST",
    body:formData
})
.then(res => res.json())
.then(data => {

    if(data.status === "success"){

        userData = data.data;

        document.getElementById("usernameText").innerHTML = userData.username;
        document.getElementById("emailText").innerHTML = userData.email;

    }

});

}

loadProfile();


// ENABLE EDIT
function enableEdit(){

    document.getElementById("viewMode").style.display = "none";
    document.getElementById("editMode").style.display = "block";

    document.getElementById("usernameInput").value = userData.username;
    document.getElementById("emailInput").value = userData.email;

}


// CANCEL EDIT
function cancelEdit(){

    document.getElementById("viewMode").style.display = "block";
    document.getElementById("editMode").style.display = "none";

}


// SAVE PROFILE (AJAX UPDATE)
function saveProfile(){

let formData = new FormData();

formData.append("user_id", localStorage.getItem("user_id"));
formData.append("username", document.getElementById("usernameInput").value);
formData.append("email", document.getElementById("emailInput").value);

fetch("http://localhost/InventoryAI/api/update_profile.php", {
    method:"POST",
    body:formData
})
.then(res => res.json())
.then(data => {

    if(data.status === "success"){

        Swal.fire("Success","Profile updated","success");

        // update UI instantly (NO refresh)
        userData.username = document.getElementById("usernameInput").value;
        userData.email = document.getElementById("emailInput").value;

        document.getElementById("usernameText").innerHTML = userData.username;
        document.getElementById("emailText").innerHTML = userData.email;

        cancelEdit();

    } else {
        Swal.fire("Error", data.message, "error");
    }

});

}

function changePassword()
{
let formData = new FormData();

formData.append("user_id", localStorage.getItem("user_id"));
formData.append("old_password", document.getElementById("old_password").value);
formData.append("new_password", document.getElementById("new_password").value);

fetch("http://localhost/InventoryAI/api/change_password.php", {
method:"POST",
body:formData
})
.then(async res => {
    const text = await res.text();
    console.log("RAW:", text);

    if(!text) {
        throw new Error("Empty response from server");
    }

    return JSON.parse(text);
})

.then(data=>{

if(data.status=="success")
{
Swal.fire("Success","Password updated","success");
}
else
{
Swal.fire("Error",data.message,"error");
}

});

}