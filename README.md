# Kişisel Harcama Takip Uygulaması 💰

Kişisel bütçenizi ve harcamalarınızı anlık olarak takip edebileceğiniz, verileri tarayıcı hafızasında tutan ve dışarıdan canlı döviz kuru verisi çeken web tabanlı bir bütçe yönetim uygulamasıdır.

## 🚀 Canlı Demo
Uygulamayı tarayıcı üzerinden hemen denemek için tıklayın: 
[Harcama Takip Uygulaması Canlı Demo](https://KubilayKaraca.github.io/harcama-takip-uygulamasi/)

## ✨ Özellikler
* **Gelir/Gider Yönetimi:** Bakiye ekleme ve harcama düşme işlemleri.
* **Kalıcı Hafıza (Local Storage):** Tarayıcı kapatılsa veya sayfa yenilense bile kullanıcı verileri kaybolmaz.
* **Canlı Döviz Kuru Entegrasyonu:** Fetch API kullanılarak bütçenin anlık dolar ($) karşılığı dinamik olarak hesaplanır.
* **Güvenli Asenkron Veri Akışı:** İnternet kesintilerine ve API hatalarına karşı `async/await` ve `try/catch` blokları ile hata yönetimi.
* **Dinamik DOM Manipülasyonu:** Harcamaların JavaScript ile anında ekrana çizilmesi (UI rendering) ve listeden silinmesi.
* **Veri Doğrulama (Validation):** Yetersiz bakiye, negatif değer veya boş giriş gibi durumlarda kullanıcıyı uyaran mantıksal kontroller.

## 🛠️ Kullanılan Teknolojiler
* HTML5
* CSS3 (Flexbox Mimarisi)
* JavaScript (Vanilla JS, ES6+)
* ExchangeRate-API (Döviz kuru verisi için)

## ⚙️ Kurulum ve Çalıştırma
Projeyi kendi bilgisayarınızda çalıştırmak için:
1. Bu depoyu (repository) klonlayın veya `.zip` olarak indirin.
2. Herhangi bir kod editöründe (VS Code vb.) klasörü açın.
3. `index.html` dosyasını tarayıcınızda açarak anında kullanmaya başlayabilirsiniz. Hiçbir sunucu kurulumu gerektirmez.

## 👨‍💻 Geliştirici
**Kubilay Karaca**
* GitHub: [@KubilayKaraca](https://github.com/KubilayKaraca)
