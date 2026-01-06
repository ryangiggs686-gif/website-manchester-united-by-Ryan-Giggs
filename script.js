function updateTime() {
    // Mendapatkan waktu saat ini
    const now = new Date();

    // Mengambil jam, menit, detik
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Menambahkan angka 0 di depan jika angka < 10 (cth: 9 jadi 09)
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    // Format waktu
    const timeString = `${hours}:${minutes}:${seconds} WIB`;

    // Menampilkan ke elemen dengan ID 'clock'
    document.getElementById('clock').innerText = "Waktu Sekarang: " + timeString;
}

// Jalankan fungsi updateTime setiap 1000ms (1 detik)
setInterval(updateTime, 1000);

// Jalankan sekali saat halaman pertama kali dimuat
updateTime();