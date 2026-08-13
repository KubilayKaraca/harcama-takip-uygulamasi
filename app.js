const harcama_adi = document.getElementById("harcama-adi");

const harcama_miktari = document.getElementById("harcama-miktari");

let bakiye = document.getElementById("toplam-bakiye");
let dolar_orani = 0;

let toplambakiye;
let harcama_dizisi = [];

const ekle = document.getElementById("ekle-butonu");

const liste = document.getElementById("harcama-listesi");

const ekle2 = document.getElementById("ekle-butonu2");
const bakiye_ekleme = document.getElementById("bakiye-ekleme");

const sifirla = document.getElementById("sifirla-butonu");

async function dolarhesapla(){
    try {
        let veri = await fetch("https://api.exchangerate-api.com/v4/latest/TRY");
        let dolar = await veri.json();
        dolar_orani = dolar.rates.USD;
    } 
    catch(e) {
        dolar_orani = 0; // İnternet yoksa dolar 0 kalsın
        console.log("İnternet bağlantısı yok.");
    }

    // 2. AŞAMA: HAFIZAYI ÇİZ (İnternet olsa da olmasa da burası kesin çalışır!)
    if(localStorage.getItem("bakiye") == null){
        toplambakiye = 0;
    }
    else {
        toplambakiye = Number(localStorage.getItem("bakiye"));
    }
    bakiye.textContent = "Toplam Bakiye: " + toplambakiye + " TL" + " (" + (Number(toplambakiye) * dolar_orani).toFixed(2) + " $)";
    if(localStorage.getItem("dizi") !== null){
        harcama_dizisi = JSON.parse(localStorage.getItem("dizi"));
        harcama_dizisi.forEach(element => {
            listeyi_ciz(element);
        });
    }
}
dolarhesapla();




function listeyi_ciz(element){
    let liste_elemani = element.kullanicidanaldiginad + " / " + element.kullanicidanaldiginsayi + " TL" + " (" + (Number(element.kullanicidanaldiginsayi) * dolar_orani).toFixed(2) + " $)";
    
    
    
    
        const yeni_liste_elemani = document.createElement("h3");
    
        const liste_elemani_silme_butonu = document.createElement("button");
        liste_elemani_silme_butonu.classList.add("buton");

        yeni_liste_elemani.textContent = liste_elemani;
        liste_elemani_silme_butonu.textContent = "Sil";

        const yeni_bölge = document.createElement("div");
        yeni_bölge.classList.add("yeni-liste-elemani-bölgesi");
        yeni_bölge.appendChild(yeni_liste_elemani);
        yeni_bölge.appendChild(liste_elemani_silme_butonu);

        const yeni_eleman = document.createElement("li");
        yeni_eleman.appendChild(yeni_bölge);
    
        liste.appendChild(yeni_eleman);
        liste_elemani_silme_butonu.addEventListener("click", function(){
            toplambakiye = toplambakiye + Number(element.kullanicidanaldiginsayi);
            localStorage.setItem("bakiye", toplambakiye);
            bakiye.textContent = "Toplam Bakiye: " + toplambakiye + " TL" + " (" + (Number(toplambakiye) * dolar_orani).toFixed(2) + " $)";

            harcama_dizisi = harcama_dizisi.filter(function(x){
                return x.id !== element.id;
            });

            let paketli_dizi = JSON.stringify(harcama_dizisi);
            localStorage.setItem("dizi", paketli_dizi);

            yeni_eleman.remove();
        });
}






ekle2.addEventListener("click", function(){
    let kullanicidanaldiginbakiye = bakiye_ekleme.value;

    if(kullanicidanaldiginbakiye <= 0){
        bakiye_ekleme.value = "";
        alert("Geçersiz giriş!");
        return;
    }

    bakiye_ekleme.value = "";

    toplambakiye = toplambakiye + Number(kullanicidanaldiginbakiye);
    localStorage.setItem("bakiye", toplambakiye);
    bakiye.textContent = "Toplam Bakiye: " + toplambakiye + " TL" + " (" + (Number(toplambakiye) * dolar_orani).toFixed(2) + " $)";

});







ekle.addEventListener("click", function(){

    if(harcama_adi.value == "" || harcama_miktari.value == ""){
        harcama_adi.value = "";
        harcama_miktari.value = "";
        return;
    }

    
    
    
    
    const kullanicigirisi = {
        id: Date.now() ,
        kullanicidanaldiginad: harcama_adi.value ,
        kullanicidanaldiginsayi: harcama_miktari.value
    }

   
    
    harcama_adi.value = "";
    harcama_miktari.value = "";

    if(Number(kullanicigirisi.kullanicidanaldiginsayi) > toplambakiye){
        alert("Yetersiz bakiye!");
        return;
    }
    else if(Number(kullanicigirisi.kullanicidanaldiginsayi) <= 0){
        alert("Geçersiz Giriş!");
        return;
    }

    
    harcama_dizisi.push(kullanicigirisi);
    let paketli_dizi = JSON.stringify(harcama_dizisi);
    localStorage.setItem("dizi", paketli_dizi);
    
    
    
    toplambakiye = toplambakiye - Number(kullanicigirisi.kullanicidanaldiginsayi);
    bakiye.textContent = "Toplam Bakiye: " + toplambakiye + " TL" + " (" + (Number(toplambakiye) * dolar_orani).toFixed(2) + " $)";
    localStorage.setItem("bakiye", toplambakiye);
    
    listeyi_ciz(kullanicigirisi);

});






sifirla.addEventListener("click", function(){
    if(confirm("Tüm harcamalar ve bakiye sıfırlanacak. Emin misiniz?")){
        localStorage.removeItem("dizi");
        localStorage.removeItem("bakiye");
        harcama_dizisi = [];
        toplambakiye = 0;
        bakiye.textContent = "Toplam Bakiye: 0 TL (0.00 $)";
        harcama_adi.value = "";
        harcama_miktari.value = "";
        liste.innerHTML = "";
    }
});