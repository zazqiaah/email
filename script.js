
// Mengambil elemen HTML
const userContainer = document.getElementById("userContainer");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");

// URL API
const apiURL = "https://jsonplaceholder.typicode.com/users";

// Data profil KIA
const myProfile = {
    name: "KIA",
    email: "zazqia@gmail.com",
    company: {
        name: "Pertamina"
    },
    address: {
        city: "Tangerang Selatan"
    },
    website: "www.pertamina.com"
};

// Fungsi membuat kartu pengguna
function createUserCard(user) {

    // Membuat elemen kartu
    const card = document.createElement("div");
    card.classList.add("user-card");

    // Membuat judul nama
    const name = document.createElement("h3");
    name.textContent = user.name;

    // Membuat informasi email
    const email = document.createElement("p");
    email.textContent = "Email: " + user.email;

    // Membuat informasi perusahaan
    const company = document.createElement("p");
    company.textContent = "Perusahaan: " + user.company.name;

    // Membuat informasi kota
    const city = document.createElement("p");
    city.textContent = "Kota: " + user.address.city;

    // Membuat informasi website
    const website = document.createElement("p");
    website.textContent = "Website: " + user.website;

    // Menggabungkan semua elemen
    card.appendChild(name);
    card.appendChild(email);
    card.appendChild(company);
    card.appendChild(city);
    card.appendChild(website);

    // Menampilkan kartu ke halaman
    userContainer.appendChild(card);
}

// Fungsi mengambil data API
async function getUsers() {

    try {

        // Mengambil data dari internet
        const response = await fetch(apiURL);

        // Memeriksa status response
        if (!response.ok) {
            throw new Error("Gagal mengambil data");
        }

        // Mengubah response menjadi JSON
        const users = await response.json();

        // Menghilangkan tulisan loading
        loading.style.display = "none";

        // Menampilkan profil KIA
        createUserCard(myProfile);

        // Menampilkan 9 data dari API
        users.slice(0, 9).forEach(function(user) {
            createUserCard(user);
        });

    } catch (error) {

        // Menampilkan pesan kesalahan
        loading.style.display = "none";

        errorMessage.textContent =
            "Maaf, data gagal dimuat";

        console.error("Terjadi kesalahan:", error);
    }
}

// Memanggil fungsi
getUsers();
