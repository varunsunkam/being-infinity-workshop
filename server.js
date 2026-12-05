const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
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

app.get("/api/users/randomuser",function(req,res){
    if(users.length===0)
    {
        return res.json({error:"No users available"}).status(404);
    }
    var randomIndex=Math.floor(Math.random()*users.length);
    res.json(users[randomIndex]).status(200);
})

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
app.patch("/api/users/:id",function(req,res){
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index !== -1)
    {
        if(req.body.name)
        {
            users[index].name = req.body.name;
        }
        if(req.body.gender)
        {
            users[index].gender = req.body.gender;
        }
        if(req.body.image)
        {
            users[index].image = req.body.image;
        }
        return res.status(200).json(users[index]);
    }
    else
    {
        return res.status(404).json({error: "User not found"});
    }
});
app.delete("/api/users/:id", function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index===-1)
    {
        return res.status(404).json({error: "User not found"});
    }
    users.splice(index,1);
    return res.status(200).json({message:"User data deleted successfully"})
});


app.listen(port, function(){
    console.log("server is running on : http://localhost:"+port)
})