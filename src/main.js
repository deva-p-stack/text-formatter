import './style.css'

let uppercase = document.querySelector('#Uppercase');
let lowercase = document.querySelector('#Lowercase');
let cleartext = document.querySelector('#clear-text');
let errormsg = document.querySelector('.errormsg');
let parent = document.querySelector('#parent');



let newdiv = null;
let newtext = null;


let textarea = document.querySelector('#text-area');

function createcontaier(textareavalue){  

newdiv = document.createElement('div');
newdiv.className ="w-full max-w-md bg-cyan-300 h-auto p-5 rounded-lg  flex flex-col";

let titletext = document.createElement('h3');
titletext.textContent="text-formatter";
titletext.className="text-center py-2 font-medium";


newtext =  document.createElement('p');
newtext.className = "indent-8 text-justify leading-relaxed";
newtext.textContent = textareavalue;

let newdiv2 = document.createElement('div');
let sakthi = document.createElement('p');
sakthi.className="text-end";
sakthi.textContent = "~Sakthi💙✨";


let frag = document.createDocumentFragment();


newdiv.append(titletext,newtext,newdiv2);
newdiv2.append(sakthi);

frag.append(newdiv);

parent.append(frag);




}

uppercase.addEventListener("click",function (){

let textareavalue = textarea.value.toUpperCase();

if(!newdiv){
    createcontaier(textareavalue);
}else {
        newtext.textContent = textareavalue;
    }



})


lowercase.addEventListener("click",function (){

let textareavalue = textarea.value.toLowerCase();

if(!newdiv){
    createcontaier(textareavalue);
}else {
        newtext.textContent = textareavalue;
    }


})

cleartext.addEventListener("click", function() {
    textarea.value = "";
    if (newdiv) {
        newdiv.remove();

    }
});


