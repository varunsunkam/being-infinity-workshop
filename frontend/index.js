var users =[
    
    {
        "name": "Jane Doe",
        "gender" : "Female",
        "image" : "jane.png"
    },
    {
        "name": "John Doe",
        "gender" : "Male",
        "image" : "john.png"
    }
]
var curId =0;
function toggleUser(){
    curId = (curId + 1) % users.length;
    var userImage = document.getElementById("userImage");
    var userName = document.getElementById("userName");
    var userGender = document.getElementById("userGender");
    userName.innerHTML = users[curId].name;
    userGender.innerHTML = users[curId].gender;
    userImage.src = users[curId].image;
}

function randomUser(){
    fetch("https://randomuser.me/api")
        .then(function (res)
        {
            return res.json();
        })
        .then(function(data)
        {
            var userImage = document.getElementById("userImage");
            var userName = document.getElementById("userName");
            var userGender = document.getElementById("userGender");

            userImage.src = data.results[0].picture.large;
            userName.innerHTML = data.results[0].name.first + "" +data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;
        })
        .catch(function(err)
        {
            console.log(err);
        })
}

function myrandomuser(){
    fetch("http://localhost:3000/api/users/randomuser")
        .then(function (res)
        {
            return res.json();
        })
        .then(function(data)
        {
            var userImage = document.getElementById("userImage");
            var userName = document.getElementById("userName");
            var userGender = document.getElementById("userGender");

            userImage.src = data.results[0].picture.large;
            userName.innerHTML = data.results[0].name;
            userGender.innerHTML = data.results[0].gender;
        })
        .catch(function(err)
        {
            console.log(err);
        })
}

