// ==========================================
// 1. TAHUN OTOMATIS PADA FOOTER
// ==========================================

const tahunSekarang = new Date().getFullYear();

const elemenTahun = document.getElementById("tahun");

if (elemenTahun) {
    elemenTahun.textContent = tahunSekarang;
}


// ==========================================
// 2. EFEK MENGETIK PADA PROFESI
// ==========================================

const teksProfesi = document.querySelector(".home-text h3");

if (teksProfesi) {

    const daftarProfesi = [
        "Mahasiswa Informatika",
        "Beginner Programmer",
        "Mobile App Developer",
        "UI/UX Enthusiast"
    ];

    let indexProfesi = 0;
    let indexHuruf = 0;
    let sedangMenghapus = false;

    function efekMengetik() {

        const profesiSekarang = daftarProfesi[indexProfesi];

        if (sedangMenghapus) {
            indexHuruf--;
        } else {
            indexHuruf++;
        }

        teksProfesi.textContent =
            profesiSekarang.substring(0, indexHuruf);

        let kecepatan = sedangMenghapus ? 40 : 100;

        if (!sedangMenghapus && indexHuruf === profesiSekarang.length) {

            sedangMenghapus = true;
            kecepatan = 1500;

        } else if (sedangMenghapus && indexHuruf === 0) {

            sedangMenghapus = false;

            indexProfesi++;

            if (indexProfesi >= daftarProfesi.length) {
                indexProfesi = 0;
            }

            kecepatan = 500;
        }

        setTimeout(efekMengetik, kecepatan);
    }

    efekMengetik();
}


// ==========================================
// 3. ANIMASI SAAT SCROLL
// ==========================================

const semuaSection = document.querySelectorAll("section");

semuaSection.forEach(function (section) {

    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "opacity 0.8s ease, transform 0.8s ease";

});

function tampilkanSection() {

    semuaSection.forEach(function (section) {

        const posisiSection = section.getBoundingClientRect();

        if (posisiSection.top < window.innerHeight - 100) {

            section.style.opacity = "1";
            section.style.transform = "translateY(0)";

        }

    });

}

window.addEventListener("scroll", tampilkanSection);

tampilkanSection();


// ==========================================
// 4. MENU NAVIGASI AKTIF
// ==========================================

const semuaLinkMenu = document.querySelectorAll(".nav-menu a");

semuaLinkMenu.forEach(function (link) {

    link.addEventListener("click", function () {

        semuaLinkMenu.forEach(function (menu) {

            menu.style.color = "";

        });

        link.style.color = "#e5c19a";

    });

});


// ==========================================
// 5. SAPAAN PENGUNJUNG
// ==========================================

const tombolPortofolio = document.querySelector(
    ".home-buttons .btn"
);

if (tombolPortofolio) {

    tombolPortofolio.addEventListener("click", function () {

        console.log(
            "Selamat datang di portofolio Chanda Bintang Pinkar!"
        );

    });

}