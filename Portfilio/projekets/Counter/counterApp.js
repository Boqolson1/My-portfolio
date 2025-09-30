
let Tiro=0;
let tirobadin=0;
let tiroyareyn=0;

function  updateDisplay (){
    document.getElementById("Disply").innerHTML=Tiro
    document.getElementById("Increase").innerText="Increase: "+tirobadin;
    document.getElementById("Decrease").innerText="Decrease: "+tiroyareyn;
    
    
}

function increment(){
   Tiro++;
   tirobadin++;
    updateDisplay()
}
function decrement(){
    Tiro--;
    tiroyareyn++;
    updateDisplay()                     
}
function rest(){
  Tiro=0;
  tirobadin=0;
  tiroyareyn=0;
   updateDisplay()
}

