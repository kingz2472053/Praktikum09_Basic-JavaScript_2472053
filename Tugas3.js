function terapkanWarna() {
    let bg1 = document.getElementById("bgKotak1").value;
    let txt2 = document.getElementById("txtKotak2").value;
    let bg3 = document.getElementById("bgKotak3").value;
    let txt3 = document.getElementById("txtKotak3").value;

    document.getElementById("kotak1").style.backgroundColor = bg1;
    document.getElementById("kotak2").style.color = txt2;
    document.getElementById("kotak3").style.backgroundColor = bg3;
    document.getElementById("kotak3").style.color = txt3;

    let pesan = document.getElementById("pesanSukses");
    pesan.innerText = "Warna Berhasil Diperbarui!";
    pesan.style.color = "green";
    pesan.style.fontWeight = "bold";
}

function ubahTeks(idKotak) {
    let inputTeks = document.getElementById("inputKotak" + idKotak).value;
    if (inputTeks.trim() === "") {
        alert("Teks tidak boleh kosong!");
    } else {
        document.getElementById("teksKotak" + idKotak).innerText = inputTeks;
    }
}