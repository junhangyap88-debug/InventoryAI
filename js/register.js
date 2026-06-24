function register(){

let formData = new FormData();

formData.append(
"username",
document.getElementById("username").value
);

formData.append(
"email",
document.getElementById("email").value
);

formData.append(
"password",
document.getElementById("password").value
);

fetch(
"http://localhost/InventoryAI/api/register.php",
{
method:"POST",
body:formData
})

.then(response=>response.json())

.then(data=>{

alert(data.message);

if(data.status=="success"){

window.location="login.html";

}

});

}