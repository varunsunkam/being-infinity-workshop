const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));
var users =[
    
    {
        "id":1,
        "name": "Jane Doe",
        "gender" : "Female",
        "image" : "jane.png"
    },
    {
        "id":2,
        "name": "John Doe",
        "gender" : "Male",
        "image" : "john.png"
    }
]

var nextId=3;

function findIndex(id)
{
  for(var i=0; i<users.length; i++)
  {
    if(users[i].id==id)
    {
      return i;
    }
  }
  return -1;
}

app.get("/api/users", function(req,res){
    res.json(users).status(200);
})

app.get("/api/users/:id", function(req,res){
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index !== -1)
    {
        res.json(users[index]).status(200);
    }
    else
    {
        res.status(404).json({error: "User not found"});
    }
});

app.post("/api/users", express.json(), function(req,res){
    if(!req.body.name || !req.body.gender)
    {
        res.status(400).json({error: "Missing required fields"});
        return;
    }
    var newUser = {
        "id": nextId++,
        "name": req.body.name,
        "gender": req.body.gender,
        "image": req.body.image
    };
    users.push(newUser);
    res.status(201).json(newUser);
});
app.listen(port, function(){
    console.log("server is running on : http://localhost:"+port)
})