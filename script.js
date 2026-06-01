const Sname =document.getElementById("name");
const Smarks =document.getElementById("marks");
const Button =document.getElementById("btn");
const results =document.getElementById("results");
const Slist =document.getElementById("Slist");

Button.addEventListener('click',  function() {

let name = Sname.value.trim();
let mark= parseInt(Smarks.value);

if (name ==="" ||isNaN(mark)){
    results.textContent="please enter valid inputs";
    return;
}
if (mark< 0 || mark>100 ){
    results.textContent="please enter marks between 0&100";
    return;
}
let grade="";
let dpf="";
if (mark>=80){
    grade="Distinction";
    dpf="PASS"
}else if(mark>=65){
     grade="Merit";
    dpf="PASS";
}else if(mark>=50){
     grade="Pass";
    dpf="PASS";
}else {
     grade="fail";
    dpf="FAIL";
}

results.textContent = `${name} - ${grade} (${dpf})`;

const li = document.createElement("li");
li.textContent = `${name} - ${grade} (${dpf})`;
Slist.appendChild(li);

 Sname.value = "";
    Smarks.value = "";
});
