function submit(){

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
   
  if( email === "admin@gmail.com"  &&  password === "1234"){
    alert("wellcome");
  }
  else{
    alert("rong");
  }
};