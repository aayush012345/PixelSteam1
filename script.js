const imageInput = document.getElementById("imageInput");
const uploadBtn = document.getElementById("uploadBtn");
const gallery = document.getElementById("gallery");

uploadBtn.addEventListener("click", function () {
    const file = imageInput.files[0];

    if (!file) {
        alert("Please choose an image first.");
        return;
    }

    const imageUrl = URL.createObjectURL(file);

    gallery.innerHTML = "";

    const img = document.createElement("img");
    img.src = imageUrl;
    img.style.width = "300px";
    img.style.borderRadius = "10px";
    img.style.marginTop = "20px";

    gallery.appendChild(img);
});