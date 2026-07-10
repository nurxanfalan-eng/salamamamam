# 50 Qəpik Lənkəran – Crepes Restoran Saytı

Tam static, backend-siz, Render Static Site-də deploy edilə bilən veb sayt.

## Deploy (Render.com)
1. [render.com](https://render.com) → New → Static Site
2. GitHub repo: `nurxanfalan-eng/salamamamam`
3. Branch: `main`
4. Build Command: *(boş buraxın)*
5. Publish Directory: `.` (nöqtə)
6. Deploy

## Bölmələr
| Bölmə | Açıqlama |
|-------|----------|
| Ana Səhifə | Populyar məhsullar, iş saatları |
| Menyu | Şirin / Doyumlu krepeslər, İçkilər |
| Qalerya | Şəkillər – basdıqda böyüyür, sürüşdürmə |
| Sifariş | Səbət + WhatsApp sifariş (+994 55 940 60 18) |
| Haqqında | Məlumat, əlaqə, ünvan, Instagram, rezervasiya |
| FAQ | Tez-tez soruşulan suallar |

## Developer Üçün Dəyişiklik Bələdçisi

### Yeni məhsul əlavə etmək (app.js → MENU massivi)
```js
{
  id: 16,                          // unikal ID
  category: 'sweet',               // 'sweet' | 'savory' | 'drinks'
  name: '"Crepes" Yeni ilə',
  ingredients: 'Tərkib maddələri',
  price: 5.99,
  popular: false,                  // true olsa Ana Səhifədə görünər
  img: 'şəkil-url-buraya'
}
```

### Qalerya şəkli əlavə etmək (app.js → GALLERY_IMGS)
```js
const GALLERY_IMGS = [
  'url1',
  'url2',
  // yeni url əlavə et
];
```

### FAQ əlavə etmək (app.js → FAQS)
```js
{ q: 'Sual?', a: 'Cavab.' }
```

### Rəng dəyişmək (style.css → :root)
```css
--accent: #d4845a;   /* əsas rəng */
--cream:  #f9f3ee;   /* arxa fon */
```

## Əlaqə
- WhatsApp: +994 50 253 19 89
- Sifariş WhatsApp: +994 55 940 60 18
- Instagram: @50qepikzeytun_lenkeran
- Ünvan: https://maps.app.goo.gl/KxRhchVD7wBTEM1b9
