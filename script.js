
const projeListesi = [
    {
        baslik: "prohe resim 1",
        resim: "odev foto 5.jpg",
        aciklama: "resim",
        kategori: "web"
    },
    {
        baslik: "proje resim 2",
        resim: "odev foto4.jpg",
        aciklama: "resim",
        kategori: "tasarim"
    },
    {
        baslik: "proje resim 3",
        resim: "odev foto.jpg",
        aciklama: "resim",
        kategori: "web"
    },
    {
        baslik: "proje resim 4",
        resim: "odev foto 3.jpg",
        aciklama: "resim",
        kategori: "web"
    },
    {
        baslik: "proje resim 5",
        resim: "odev foto 2.jpg",
        aciklama: "resim",
        kategori: "tasarim"
    }
];

const projeAlani = document.getElementById("projeAlani");

function projeleriEkranaBas(projeler) {
    projeAlani.innerHTML = ""; 
    projeler.forEach(function(proje) {
        const kart = document.createElement("div");
        kart.className = "proje-karti";
        kart.innerHTML = `
            <img src="${proje.resim}" alt="${proje.baslik}">
            <h3>${proje.baslik}</h3>
            <p>${proje.aciklama}</p>
            <span class="proje-kategori">${proje.kategori.toUpperCase()}</span>
        `;
        projeAlani.appendChild(kart);
    });
}

function projeleriFiltrele(secilenKategori) {
    if (secilenKategori === "hepsi") {
        projeleriEkranaBas(projeListesi);
    } else {
        const filtrelenmisProjeler = projeListesi.filter(function(proje) {
            return proje.kategori === secilenKategori;
        });
        projeleriEkranaBas(filtrelenmisProjeler);
    }
}

const temaButonu = document.getElementById("temaButonu");
temaButonu.addEventListener("click", function() {
    document.body.classList.toggle("karanlik-mod");
    if (document.body.classList.contains("karanlik-mod")) {
        temaButonu.textContent = "Aydınlık Mod";
    } else {
        temaButonu.textContent = "Karanlık Mod";
    }
});

const yaziMetni = "Web Geliştirici & Tasarımcı";
let harfSirasi = 0;
function daktiloEfekti() {
    if (harfSirasi < yaziMetni.length) {
        document.getElementById("daktilo-metni").innerHTML += yaziMetni.charAt(harfSirasi);
        harfSirasi++;
        setTimeout(daktiloEfekti, 100);
    }
}

function yetenekBarlariniDoldur() {
    setTimeout(function() {
        document.querySelector(".html-seviye").style.width = "90%";
        document.querySelector(".css-seviye").style.width = "80%";
        document.querySelector(".js-seviye").style.width = "65%";
    }, 500);
}

window.onload = function() {
    projeleriEkranaBas(projeListesi);
    daktiloEfekti();
    yetenekBarlariniDoldur();
};