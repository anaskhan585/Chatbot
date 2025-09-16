let inp = document.getElementById("inp");
let chat = document.getElementById("chat");

function clicks(){
    let inputs = inp.value;
    var para = document.createElement("p");
    para.innerText = inputs;
    chat.prepend(para);
    inp.value = "";
    para.setAttribute("class", "line");

    var interval;
    interval = setTimeout(function(){ 
        if(inputs == "hello" || inputs == "hi"){
            var ans = document.createElement("li");
            ans.innerHTML = "Hey";
            chat.prepend(ans);
            ans.classList.add("answer");
            ans.style.listStyleType = "none"
            ans.style.alignItems ="flex-start" 
        }
    },1500)
}