const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let images = [];


// GET all images
app.get("/images", (req, res) => {
    res.json(images);
});


// POST new image
app.post("/images", (req, res) => {

    const newImage = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description,
        imageUrl: req.body.imageUrl
    };

    images.push(newImage);

    res.json({
        message: "Image added successfully",
        data: newImage
    });
});


// DELETE image
app.delete("/images/:id", (req, res) => {

    const id = parseInt(req.params.id);

    images = images.filter(image => image.id !== id);

    res.json({
        message: "Image deleted"
    });
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});