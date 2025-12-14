const buahTeh = (tea) => {
    return new Promise((resolve, reject) => {
      console.log("⏳ Sedang merebus air... (Tunggu 2 detik)");
      setTimeout(() => {
        if (tea === "Gula Batu") {
          resolve("✅️ Teh Gula Batu Siap");
        } else {
          reject("❌ Maaf, gula habis");
        }
      }, 2000);
    });
}

buahTeh("Gula Batu")
  .then(result => console.log(result))
  .catch(error => console.log(error))

// buahTeh("Teh Manis")
//   .then(result => console.log(result))
//   .catch(error => console.log(error))