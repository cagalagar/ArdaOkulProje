import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyAcBD28zDJEnf2V1cnTLfbK05C47CY1R7c",
    authDomain: "okulprojesi-7751b.firebaseapp.com",
    projectId: "okulprojesi-7751b",
    storageBucket: "okulprojesi-7751b.firebasestorage.app",
    messagingSenderId: "585302766071",
    appId: "1:585302766071:web:c2da7d82ef7ac482dc7ef2",
    measurementId: "G-CX7E1BK2W2"
  };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const btnLogin = document.getElementById('btnLogin');
const btnRegister = document.getElementById('btnRegister');
const btnLogout = document.getElementById('btnLogout');

const authSection = document.getElementById('auth-section');
const userSection = document.getElementById('user-section');
const userEmailSpan = document.getElementById('user-email');
const statusMessage = document.getElementById('status-message');

function mesajGoster(metin, durum) {
    statusMessage.textContent = metin;
    if (durum === "basarili") {
        statusMessage.className = "msg-success";
    } else {
        statusMessage.className = "msg-error";
    }
}

btnRegister.addEventListener('click', () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    if(!email || !password) {
        mesajGoster("Lütfen e-posta ve şifre alanlarını doldurun.", "hata");
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            mesajGoster("Kayıt başarılı! Giriş yapılıyor...", "basarili");
        })
        .catch((error) => {
            if(error.code === "auth/weak-password") {
                mesajGoster("Şifre en az 6 karakter olmalıdır!", "hata");
            } else if(error.code === "auth/invalid-email") {
                mesajGoster("Geçersiz bir e-posta adresi girdiniz.", "hata");
            } else {
                mesajGoster("Hata: " + error.message, "hata");
            }
        });
});

btnLogin.addEventListener('click', () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    if(!email || !password) {
        mesajGoster("Lütfen e-posta ve şifre alanlarını doldurun.", "hata");
        return;
    }

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            mesajGoster("Giriş başarılı!", "basarili");
        })
        .catch((error) => {
            mesajGoster("Giriş başarısız! E-posta veya şifre yanlış.", "hata");
        });
});

btnLogout.addEventListener('click', () => {
    signOut(auth).then(() => {
        mesajGoster("Güvenli bir şekilde çıkış yapıldı.", "basarili");
        emailInput.value = "";
        passwordInput.value = "";
    });
});
    
onAuthStateChanged(auth, (user) => {
    if (user) {
        authSection.style.display = 'none';
        userSection.style.display = 'block';
        userEmailSpan.textContent = "Hoş geldin, " + user.email;
    } else {
        authSection.style.display = 'block';
        userSection.style.display = 'none';
    }
});