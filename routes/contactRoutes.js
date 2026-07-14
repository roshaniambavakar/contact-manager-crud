const express = require("express");
const router = express.Router();

const Contact = require("../models/Contact");




router.get("/", async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.render("index", { contacts });
    } catch (error) {
        console.log(error);
        res.send("Error loading contacts");
    }
});




router.get("/add", (req, res) => {
    res.render("add");
});



router.post("/add", async (req, res) => {
    try {
        await Contact.create(req.body);
        res.redirect("/");
    } catch (error) {
        console.log(error);
        res.send("Error adding contact");
    }
});




router.get("/edit/:id", async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        res.render("edit", { contact });
    } catch (error) {
        console.log(error);
        res.send("Error loading contact");
    }
});




router.put("/edit/:id", async (req, res) => {
    try {
        await Contact.findByIdAndUpdate(req.params.id, req.body);
        res.redirect("/");
    } catch (error) {
        console.log(error);
        res.send("Error updating contact");
    }
});




router.delete("/delete/:id", async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);
        res.redirect("/");
    } catch (error) {
        console.log(error);
        res.send("Error deleting contact");
    }
});


module.exports = router;