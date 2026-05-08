const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let images = [];

// READ - get all images
app.get("/images", (req, res) => {
    res.json(images);
});

// CREATE - add image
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

// UPDATE - edit image title/description
app.put("/images/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const image = images.find(img => img.id === id);

    if (!image) {
        return res.status(404).json({ message: "Image not found" });
    }

    image.title = req.body.title;
    image.description = req.body.description;

    res.json({
        message: "Image updated successfully",
        data: image
    });
});

// DELETE - delete image
app.delete("/images/:id", (req, res) => {
    const id = parseInt(req.params.id);

    images = images.filter(img => img.id !== id);

    res.json({
        message: "Image deleted successfully"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});