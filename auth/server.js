const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const users = [];

app.post('/register',(req,res)=>{

  const {username,password} = req.body;

  users.push({
    username,
    password
  });

  res.json({
    message:'Register berhasil'
  });

});

app.post('/login',(req,res)=>{

  const {username,password} = req.body;

  const user = users.find(
    u =>
      u.username === username &&
      u.password === password
  );

  if(user){

    res.json({
      message:'Login berhasil'
    });

  }else{

    res.json({
      message:'Login gagal'
    });

  }

});

app.listen(4000, ()=>{
  console.log('Auth running');
});