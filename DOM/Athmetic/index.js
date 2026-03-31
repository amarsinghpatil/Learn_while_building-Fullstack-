document.getElementById("add-btn").addEventListener("click", addButtonClick);


function addButtonClick (){

    const num1= parseInt(document.getElementById("num1").value);
    const num2 = parseInt(document.getElementById("num2").value);
    const result = num1 + num2;
    document.getElementById("result-label").textContent="Result:" + result;

    
}   

document.getElementById("sub-btn").addEventListener("click", subButtonClick);

function subButtonClick (){
    const num1= parseInt(document.getElementById("num1").value);
    const num2 = parseInt(document.getElementById("num2").value);
    const result = num1 - num2;
    document.getElementById("result-label").textContent="Result:" + result;
}

document.getElementById("mul-btn").addEventListener("click", mulButtonClick);

function mulButtonClick (){
    const num1= parseInt(document.getElementById("num1").value);
    const num2 = parseInt(document.getElementById("num2").value);
    const result = num1 * num2;
    document.getElementById("result-label").textContent="Result:" + result;

}