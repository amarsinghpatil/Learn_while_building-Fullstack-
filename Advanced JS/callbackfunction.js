// understanding Callback functions
// write fucntion with baking analogy to explain callback feature -- "dingg"
function bakecake(caketype, Callback){
   
    console.log(`baking a ${caketype} cake...`);

    setTimeout(function () {
        console.log(`${caketype} cake is ready!`);
        Callback();
        
    }, 3000); // simulate baking time with 3- second delay

}

function cakereadynotification(){
        console.log("dinggg !! your cake is ready")
}

bakecake("chocolate", cakereadynotification); 