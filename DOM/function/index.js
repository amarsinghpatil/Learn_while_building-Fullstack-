document.getElementById("processButton").addEventListener("click", function() {
    const input1 = document.getElementById("input1").value;
    const input2 = document.getElementById("input2").value;

    // call the function to process inputs
    const resultDiv = getName(input1, input2);

    // display the result in the output area
    document.getElementById("outputArea").value = resultDiv;    
})

function getName(firstName, lastName) {

    return `Full Name: ${firstName} ${lastName}`;

}


