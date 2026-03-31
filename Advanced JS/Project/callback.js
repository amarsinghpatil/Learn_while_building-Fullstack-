function getUser(callback) {
    callback({userid:1, username:"john_doe"});

}

function getorders(userid, callback){
    callback([{orderId:101, item:"laptop"}])
}

getUser(function(user){
    getorders(function (user.userId, orders){
        console.log("User Id:", user.userId);
        console.log("Username:", user.username);
        console.log("orders", orders);
    })
})