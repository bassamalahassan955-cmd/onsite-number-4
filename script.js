function validation(){
    let firstname=document.getElementById("firstname").value;
    let lastname=document.getElementById("lastname").value;
    let email=document.getElementById("email").value;
    let message=document.getElementById("message").value;
    let firsterror=document.getElementById("firsterror");
    let lasterror=document.getElementById("lasterror");
    let emailerror=document.getElementById("emailerror");
    let messageerror=document.getElementById("messageerror");

    if(firstname===""){
        firsterror.innerHTML="please enter the first name";
    }else if(firstname.length<3 || firstname.length>15){
        firsterror.innerHTML="character between[3:15]";
    }
    if(lastname===""){
        lasterror.innerText="please enter last name";
    }else if(lastname.length<3 || lastname.length>15){
        lasterror.innerHTML="character between[3:15]";
    }
    if(email===""){
        emailerror.innerText="please enter your email";
    }else if(email.indexOf("@")===-1 || email.indexOf(".")===-1){
        emailerror.innerHTML="contain your email @ OR .";
    }
    if(message===""){
        messageerror.innerHTML="please enter your message";
    }else if(message.length<30){
        messageerror.innerHTML="don't reduce characters about 30";
    }
}