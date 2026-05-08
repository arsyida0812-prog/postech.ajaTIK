function checkout(){

    let nomor = "6285856638523";

    let pesan = "Halo kak, saya ingin membeli desain digital POSTECH AJA";

    let url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

    window.open(url, "_blank");

    document.getElementById("pesan").innerHTML =
    "Yeay! Terima kasih sudah checkout desain digitalnya 🛒💫 <br> Semoga cocok dan bikin makin kece yaa 😆💕";
}
