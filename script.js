const textElement=document.getElementById('AISolution')
const line1="Web";
const line2="Platforms";
let index=0;
let isDeleting=false;
let speed=150;

function playAnimation(){
    const fulltext=line1+line2;
    if(isDeleting){
       index--;
       speed=100;
    }
    else{
        index++;
        speed=150;

    }
    let currentString=fulltext.substring(0,index);
    if(currentString.length>line1.length){
        let part1=currentString.substring(0,line1.length);
        let part2=currentString.substring(line1.length);
        textElement.innerHTML=part1 + "<br/>" + part2;
    }
    else{
        textElement.innerHTML=currentString;
    }
    if(!isDeleting && index==fulltext.length){
        speed=1000;
        isDeleting=true;
    }
    else if(isDeleting && index===0){
        isDeleting=false;
        speed=500;

    }
    setTimeout(playAnimation,speed);
}

document.addEventListener("DOMContentLoaded", () => {
    playAnimation(); 
});