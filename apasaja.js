document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const btnCancel = document.getElementById('btnCancel');

    // Logika saat form di-submit
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Mencegah halaman refresh

        // Mengambil data dari form
        const formData = new FormData(form);
        const fullName = formData.get('fullName');
        const dob = formData.get('dob');
        const gender = formData.get('gender');
        const religion = formData.get('religion');
        
        // Mengambil semua checkbox yang dicentang
        const sources = [];
        formData.getAll('source').forEach(val => sources.push(val));

        // Menampilkan hasil di console (atau bisa pakai alert)
        console.log("--- Data Pendaftaran ---");
        console.log("Nama Lengkap:", fullName);
        console.log("Tgl Lahir:", dob);
        console.log("Gender:", gender);
        console.log("Agama:", religion);
        console.log("Sumber Info:", sources.join(", "));

        alert("Data Berhasil Dikirim! Cek console log (F12) untuk detailnya.");
    });

    // Logika tombol Cancel
    btnCancel.addEventListener('click', () => {
        if (confirm("Apakah Anda yakin ingin menghapus semua input?")) {
            form.reset();
        }
    });
});