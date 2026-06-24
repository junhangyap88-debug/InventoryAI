function login(){

let formData = new FormData();

formData.append(
"email",
document.getElementById("email").value
);

formData.append(
"password",
document.getElementById("password").value
);

fetch(
"http://localhost/InventoryAI/api/login.php",
{
method:"POST",
body:formData
})

.then(response=>response.json())

.then(data=>{

if(data.status=="success"){

localStorage.setItem(
"user_id",
data.user_id
);

localStorage.setItem(
"username",
data.username
);

window.location="dashboard.html";

}
else{

alert(data.message);

}

});

}

