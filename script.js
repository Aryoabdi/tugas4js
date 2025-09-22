class Kendaraan {
  constructor(merek, model, tahun) {
    this.merek = merek;
    this.model = model;
    this.tahun = tahun;
  }

  getInfo() {
    return `${this.merek} ${this.model} ${this.tahun}`;
  }
}

class Mobil extends Kendaraan {
  constructor(merek, model, tahun, jumlahPintu) {
    super(merek, model, tahun);
    this.jumlahPintu = jumlahPintu;
  }

  getInfo() {
    return `${super.getInfo()}, Jumlah pintu: ${this.jumlahPintu}`;
  }
}

class Motor extends Kendaraan {
  constructor(merek, model, tahun, tipe) {
    super(merek, model, tahun);
    this.tipeMotor = tipe;
  }

  getInfo() {
    return `${super.getInfo()}, Tipe Motor: ${this.tipeMotor}`;
  }
}

class Pelanggan {
  constructor(nama, nomorTelepon, jenis) {
    this.nama = nama;
    this.nomorTelepon = nomorTelepon;
    this.jenis = jenis;
    this.kendaraanDisewa = null;
  }

  sewaKendaraan(kendaraan) {
    this.kendaraanDisewa = kendaraan;
  }

  getInfoPelanggan() {
    return {
      nama : this.nama,
      nomorTelepon : this.nomorTelepon,
      jenis : this.jenis,
      kendaraan : this.kendaraanDisewa
        ? this.kendaraanDisewa.getInfo()
        : "Belum menyewa kendaraan"
    };
  }
}

let daftarPelanggan = [];

function tambahPelanggan(p) {
  daftarPelanggan.push(p);
  tampilkanDaftarPelanggan();
}

function tampilkanDaftarPelanggan() {
  let container = document.getElementById("daftarpelanggan");
  container.innerHTML = "";

  daftarPelanggan.forEach((p) => {
    let info = p.getInfoPelanggan();

    let card = `
      <div class="col-md-4">
        <div class="card shadow-sm">
          <div class="card-body">
            <h5 class="card-title">${info.nama}</h5>
            <p class="card-text">
              <strong>Telepon:</strong> ${info.nomorTelepon}<br>
              <strong>Jenis:</strong> ${info.jenis}<br>
              <strong>Kendaraan:</strong> ${info.kendaraan}
            </p>
          </div>
        </div>
      </div>
    `;
    container.innerHTML += card;
  });
}

document.getElementById("jenis").addEventListener("change", function () {
  let jenis = this.value;
  let inputmobil = document.getElementById("inputmobil");
  let inputmotor = document.getElementById("inputmotor");

  inputmobil.classList.add("d-none");
  inputmotor.classList.add("d-none");

  if (jenis === "mobil") {
    inputmobil.classList.remove("d-none");
  } else if (jenis === "motor") {
    inputmotor.classList.remove("d-none");
  }
});

document.getElementById("formpelanggan").addEventListener("submit", function (e) {
  e.preventDefault();

  let nama = document.getElementById("nama").value;
  let telepon = document.getElementById("telepon").value;
  let jenis = document.getElementById("jenis").value;
  let merek = document.getElementById("merek").value;
  let model = document.getElementById("model").value;
  let tahun = document.getElementById("tahun").value;

  // Validasi telepon
  if (!/^\d+$/.test(telepon)) {
    alert("Nomor telepon hanya boleh berisi angka!");
    return;
  }
  if (telepon.length < 12) {
    alert("Nomor telepon minimal 12 digit!");
    return;
  }

  let kendaraan;
  if (jenis === "mobil") {
    let pintu = document.getElementById("pintu").value;
    kendaraan = new Mobil(merek, model, tahun, pintu);
  } else if (jenis === "motor") {
    let tipe = document.getElementById("tipe").value;
    kendaraan = new Motor(merek, model, tahun, tipe);
  }

  let dataPelanggan = new Pelanggan(nama, telepon, jenis);
  dataPelanggan.sewaKendaraan(kendaraan);
  tambahPelanggan(dataPelanggan);

  this.reset();
  document.getElementById("inputmobil").classList.add("d-none");
  document.getElementById("inputmotor").classList.add("d-none");
});
