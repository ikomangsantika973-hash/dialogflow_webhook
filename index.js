const express = require("express");
const app = express();

app.use(express.json());

// database jadwal lengkap (hari + waktu + mapel)
const jadwal = {
  senin: [
    { waktu: "08:10", mapel: "agama hindu" },
    { waktu: "10:40", mapel: "dasar dasar akuntansi" }
  ],
  selasa: [
    { waktu: "07:30", mapel: "pjok" },
    { waktu: "09:30", mapel: "matematika" },
    { waktu: "11:20", mapel: "IPAS" }
  ],
  rabu: [
    { waktu: "07:30", mapel: "SEJARAH" },
    { waktu: "08:50", mapel: "Dasar dasar akuntansi" },
    { waktu: "14:20", mapel: "KKA" },
  ],
  kamis: [
    { waktu: "08:00", mapel: "PKN" },
    { waktu: "10:00", mapel: "Seni Budaya" }
  ],
  jumat: [
    { waktu: "08:00", mapel: "Agama" },
    { waktu: "09:30", mapel: "Prakarya" }
  ]
};

// fungsi ambil hari sekarang
function getHariIni() {
  const hari = [
    "minggu","senin","selasa","rabu","kamis","jumat","sabtu"
  ];
  return hari[new Date().getDay()];
}

app.post("/webhook", (req, res) => {

  const hariIni = getHariIni();
  const data = jadwal[hariIni];

  let jawaban;

  if (!data) {
    jawaban = "Hari ini tidak ada jadwal pelajaran.";
  } else {
    jawaban = `Jadwal hari ${hariIni}:\n`;
    data.forEach(j => {
      jawaban += `${j.waktu} - ${j.mapel}\n`;
    });
  }

  res.json({
    fulfillmentText: jawaban
  });

});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));
