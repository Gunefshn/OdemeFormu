# 💳 React + Vite Ödeme Formu

Bu proje, *React* ve *Tailwind CSS* kullanılarak hazırlanmış basit bir *Ödeme Formu Uygulamasıdır*.  
Amaç; useState hook’u kullanarak form verilerinin kontrolünü sağlamak, form elemanları (input, select) üzerinden kullanıcıdan veri almak ve React’te temel form yönetimini öğrenmektir.  

---

## 🚀 Özellikler

- Kart üzerindeki isim, kart numarası, son kullanma tarihi (Ay/Yıl) ve CVV alanlarını içerir.
- useState ile tüm input değerleri kontrol altında tutulur.
- select elemanları ile ay (1–12) ve yıl (mevcut yıl + gelecek 10 yıl) seçilebilir.
- "Şimdi Öde" butonuna basıldığında girilen bilgiler alert() ile ekrana yazdırılır.
- Tailwind CSS ile responsive ve modern tasarım.
- Form gönderildiğinde sayfa yenilenmesi engellenmiştir.

---

## 📂 Klasör Yapısı

gorev8-odeme-formu/
├── public/
├── src/
│ ├── App.tsx
│ ├── index.css
│ ├── main.tsx
│ └── vite-env.d.ts
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts


---

## 🛠 Kullanılan Teknolojiler

- ⚛ *React* — Bileşen tabanlı UI geliştirme  
- ⚡ *Vite* — Hızlı geliştirme ve build aracı  
- 🎨 *Tailwind CSS* — Modern ve sade UI tasarımı  
- 🟦 *TypeScript* — Daha güvenli ve tip kontrollü React kodu  
- 🧹 *ESLint* — Kod kalite kontrolü  

---

## 📦 Kurulum ve Çalıştırma

Projenin kendi bilgisayarında çalışması için şu adımları izle:

```bash
# Reponun klonlanması
git clone https://github.com/KULLANICI_ADIN/REPO_ADI.git

# Proje dizinine geç
cd REPO_ADI

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
