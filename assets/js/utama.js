// JavaScript Website Petani Untuk Sukses

const formKontak = document.getElementById("formKontak");

if (formKontak) {
    formKontak.addEventListener("submit", function(event) {

        event.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const email = document.getElementById("email").value.trim();
        const pesan = document.getElementById("pesan").value.trim();

        const hasilPesan = document.getElementById("hasilPesan");

        if (nama === "" || email === "" || pesan === "") {
            hasilPesan.textContent = "Semua kolom wajib diisi!";
            hasilPesan.style.color = "red";
        } else if (pesan.length < 5) {
            hasilPesan.textContent = "Pesan minimal 5 karakter!";
            hasilPesan.style.color = "red";
        } else {
            hasilPesan.textContent =
                "Terima kasih, " + nama +
                "! Pesan berhasil divalidasi.";

            hasilPesan.style.color = "green";
            formKontak.reset();
        }
    });
}

console.log("Website Petani Untuk Sukses berhasil dijalankan!");
