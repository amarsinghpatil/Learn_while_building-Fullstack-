 var a = 100;
 var b = 200;

 var obj = {
    a:10,
    b:20,
    sum:function(){
        console.log(this.a + this.b);
        
        var print = function(){
            // Remove 'this' to access the module-scoped variables (100, 200)
            console.log(a, "", b);
            console.log(a + b);
        };
        print();
    
    }
 };

 obj.sum(); // Output: 30, then 100 200, then 300