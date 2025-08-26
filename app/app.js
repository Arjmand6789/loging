export const form = document.querySelector(".form")
export const email = document.querySelector(".input-email")
export const pass = document.querySelector(".input-pass")

window.addEventListener("load" , function(){
    setTimeout(function() {

        document.querySelector(".loading").style.display="none";

        document.querySelector(".form").style.display="flex";
        
    }, 2000);
});


export async function login(user) {
    const res = await fetch("https://reges.in/api/login",{

        method : "post",
        body: JSON.stringify(user),
        headers:{
            "content-Type":"application/json"
        }
    })
    const data = await res.json()
    console.log(data);
    
}

