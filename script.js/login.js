console.log("Login page is working");

document.getElementById("login-btn").addEventListener("click", function(){
    const inpnum=document.getElementById("inp-no");
    const ipnm=inpnum.value;
    console.log(ipnm);
    const inpotp=document.getElementById("inp-otp");
    const ipotp=inpotp.value;
    console.log(ipotp);

    if(ipnm=="01700000000" && ipotp=="1234"){
        alert("Login successful");
        window.location.assign("/home.html");
    }
    else{
        alert("Login failed");
        return;
    }

    
})