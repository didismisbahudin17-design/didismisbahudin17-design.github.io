// 1. Smooth Scroll untuk Navbar
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 2. Scroll to Top Button
const scrollTopBtn = document.getElementById("scrollTop");

window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
};

scrollTopBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// 3. Validasi Form & Pop-up Alert
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    // Simple validation (Sudah dicover atribut 'required' di HTML, tapi ini tambahan JS)
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if(name && email && message) {
        alert ("Pesan Anda Berhasil Terkirim");
        contactForm.reset();
        
    }
});

// 4. Fitur Galeri Gambar (Modal)
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("imgFull");
const span = document.getElementsByClassName("close")[0];

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        modal.style.display = "block";
        modalImg.src = this.src;
    });
});

span.onclick = function() {
    modal.style.display = "none";
};

// Tutup modal jika klik di luar gambar
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};