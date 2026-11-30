//tombol panah geser
var slides = document.getElementById("slides");

    document.getElementById("btn-kanan").onclick = function () {
      slides.scrollBy({ left: slides.clientWidth, behavior: "smooth" });
    };

    document.getElementById("btn-kiri").onclick = function () {
      slides.scrollBy({ left: -slides.clientWidth, behavior: "smooth" });
    };