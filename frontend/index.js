var users =[
    {
        "name": "John Doe",
        "gender" : "Male",
        "image" : "john.png"
    },
    {
        "name": "Jane Doe",
        "gender" : "Female",
        "image" : "jane.png"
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