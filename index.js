const express = require("express");
const app = express();
const port = 8000;
const mongoose = require("mongoose");
const Listings = require("./init/TodoData.js");
const path = require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.set("views",path.join(__dirname,"views"))
app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));

mongourl = "mongodb://127.0.0.1:27017/TodoTask";

main()
.then(()=>{
    console.log("connected to db")
})
.catch((err)=>{
    console.log("Error")
})

async function main() {
    await mongoose.connect(mongourl)
};

app.get("/add-todo",async(req,res)=> {
    const allListings = await Listings.find({});
    res.render("index.ejs",{allListings})
})
  
app.get("/listings/:id/edit", async (req, res) => {
    const { id } = req.params;
    const listing = await Listings.findById(id);
    res.render("edit", { listing });
});

app.delete("/listings/:id", async (req, res) => {
    const { id } = req.params;
    const listing = await Listings.findByIdAndDelete(id);
    res.redirect("/add-todo");
});

app.put("/listings/:id", async (req, res) => {
    const { id } = req.params;
    const { title, description } = req.body;
    const listingss = await Listings.findByIdAndUpdate(id, { title, description });
    res.redirect("/add-todo");
});

app.post("/listings", async (req, res) => {
    const { title, description } = req.body;
    const newListing = new Listings({ title, description });
    await newListing.save();
    res.redirect("/add-todo"); // Redirect to display all
});

app.get("/",(req,res)=>{
    res.send("Backens server works!")
});

app.listen(port,(req,res)=>{
    console.log("Server works");
});