var router = require("express").Router();
let Sample = require("../models/form_m.model")


router.route("/").get((req, res) => {
    return res.send("Hello Universe!!!")
})

router.route("/post").get((req, res) => {
    return res.send("Hello DGE!!!");
})

router.route("/post").post((req, res) => {
    Sample.create({
        name: req.body.name,
        year: req.body.year,
        course: req.body.course,
        message: req.body.message
    }).then(() => res.send("ok"))
})

module.exports = router

