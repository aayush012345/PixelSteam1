const titleInput = document.getElementById("titleInput");
const descriptionInput = document.getElementById("descriptionInput");
const imageInput = document.getElementById("imageInput");
const uploadBtn = document.getElementById("uploadBtn");
const gallery = document.getElementById("gallery");

uploadBtn.addEventListener("click", async function () {

    const title = titleInput.value;
    const description = descriptionInput.value;
    const file = imageInput.files[0];

    if (!title || !description || !file) {
        alert("Please fill all fields.");
        return;
    }

    const imageUrl = URL.createObjectURL(file);

    await fetch("http://localhost:3000/images", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: title,
            description: description,
            imageUrl: imageUrl
        })
    });

    loadImages();
});

async function loadImages() {

    const response = await fetch("http://localhost:3000/images");

    const images = await response.json();

    gallery.innerHTML = "";

    images.forEach(image => {

        gallery.innerHTML += `
            <div class="card">
                <img src="${image.imageUrl}" width="300">
                <h3>${image.title}</h3>
                <p>${image.description}</p>

                <button onclick="deleteImage(${image.id})">
                    Delete
                </button>
            </div>
        `;
    });
}

async function deleteImage(id) {

    await fetch(`http://localhost:3000/images/${id}`, {
        method: "DELETE"
    });

    loadImages();
}

loadImages();