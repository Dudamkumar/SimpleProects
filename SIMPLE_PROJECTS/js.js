const cors = require("Login.html");
app.use(cors());
const express=
requre("express");
const app =express();
app.use(express.json());

app.post("/api/user",(req,res)=>{
	const {name}=req.body;
	res.json({message:`Hello,${name}!`});
});

app.listen(3000,()=>
	console.log("Server running on port 3000"));