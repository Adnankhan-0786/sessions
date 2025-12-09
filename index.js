let express=require('express');
let app=express();
let port=7000;
let session=require(`express-session`);
let MongoStore=require('connect-mongo');




app.use(session({
    secret: 'mysecretkey',       // random string for signing the session
    resave: false,               // false recommended
    saveUninitialized: false,     // true means save new sessions even if unmodified
    cookie: { maxAge:1000*60*60*24} ,  // false for development, true for HTTPS production\
    store:MongoStore.create({mongoUrl:`mongodb://127.0.0.1:27017/sessiondb` })
    
}));




app.get('/',(req,res)=>{
        if(req.session.username){
        res.send(`<h1> username from session is: ${req.session.username}</h1>`)
    }else{
         res.send('<h1> No user name foun in session  </h1>') 
    }


});


app.get('/set-username',(req,res)=>{
  req.session.username="yahoobaba"

  res.send('<h1> username has been set in session </h1>')
});





app.get('/get-username',(req,res)=>{
    if(req.session.username){
        res.send(`<h1> username from session is: ${req.session.username}</h1>`)
    }else{
         res.send('<h1> No user name foun in session  </h1>') 
    }

});

app.get('/next',(req,res)=>{
    if(req.session.username){
        res.send(`<h1> username fromn session is ${req.session.username} <h1>`)
    }else{
        res.send("no username8` found")
    }

    res.send(`<h1> no user is forund <.h1>`);

});

app.listen(port,()=>{
console.log(`server is working on port no:${port}`)

});