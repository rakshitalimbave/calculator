let display=document.getElementById("display");

function append(value){
    display.value+=value;
}
function calculate(){
    try{
    display.value=eval(display.value);
}catch(error){
    display.value="Eror"
}
}
function clearall(){
    display.value="";
}