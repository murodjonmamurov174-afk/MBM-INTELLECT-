# MBM INTELLECT — amaliy ishga tushirish yo‘llari

Tekshiruv sanasi: 2026-12-15

## Hozir tasdiqlangan holat
- Sayt GitHub Pages statik sahifasi sifatida mavjud.
- Brauzerdagi murojaat saralash demo rejimida ishlaydi.
- `supabase-config.js` ichida haqiqiy loyiha manzili va public kalit yo‘q; qiymatlar placeholder.
- Shu sababli haqiqiy ro‘yxatdan o‘tish, serverdagi murojaatlar, balans va to‘lovni hozircha ishga tushgan deb bo‘lmaydi.
- `schema.sql` va `billing.sql` tayyorlangan, ammo ularni haqiqiy Supabase loyihasida bajarilgan deb hisoblashga dalil yo‘q.

## To‘lov qabul qilish variantlari

### 1. Click Business — eng sodda boshlang‘ich yo‘l
Click rasmiy sahifasi o‘zini o‘zi band qilgan shaxslar, YTT va yuridik shaxslarni qabul qilishini bildiradi. O‘zini o‘zi band qilganlar Click Business orqali QR va hisob yuborish bilan to‘lov qabul qilishni boshlashi mumkin; buning uchun Soliq tizimidagi o‘zini o‘zi band qilganlik sertifikati kerak.
- Rasmiy ro‘yxatdan o‘tish: https://business.click.uz/uz/register
- O‘zini o‘zi band qilganlar yo‘riqnomasi: https://business.click.uz/uz/employed
- Sayt API integratsiyasi uchun Click merchant tasdig‘i va server tomonda callback tekshiruvi kerak.

### 2. Payme Business
Payme Merchant API orqali saytga integratsiya qilish mumkin. Merchant identifikatori va maxfiy kalit Payme tomonidan beriladi; maxfiy kalit serverda saqlanadi.
- API hujjati: https://docs.payme.uz/api/introduction/

### 3. Octobank OCTO Internet Acquiring
Sayt yoki ilova uchun tayyor checkout va Open API taklif qiladi. Bankning rasmiy sahifasiga ko‘ra KYC tekshiruvi, merchant hujjatlari va Octobank hisobvarag‘i talab qilinadi; tekshiruv odatda 3–5 ish kuni, umumiy ulanish jarayoni o‘rtacha 7 ish kunigacha.
- Rasmiy ma’lumot: https://octobank.uz/uz/business/e-commerce

## Tavsiya etilgan tartib
1. Dastlab Click Business orqali qonuniy merchant maqomini va QR/hisob orqali to‘lov qabul qilish imkoniyatini rasmiylashtirish.
2. MBM xizmatlari, yakuniy narxlar, qaytarish shartlari va mijozga topshiriladigan natijani aniq belgilash.
3. Supabase Free loyihasini yaratib, `supabase/schema.sql` va keyin `supabase/billing.sql` ni SQL Editor'da bajarish.
4. Faqat Project URL va public anon/publishable keyni `supabase-config.js` ga kiritish. Service-role yoki merchant secret hech qachon brauzerga joylanmaydi.
5. Click/Payme webhook'ini server/Edge Function'da tekshirib, faqat tasdiqlangan to‘lovdan keyin ledger yozuvini `posted` qilish.
6. Sinov to‘lovi, qaytarish, takroriy callback va noto‘g‘ri imzo holatlarini tekshirgandan keyingina real to‘lovni yoqish.

## Muhim cheklov
To‘lov provayderining merchant tasdig‘i, haqiqiy Supabase loyiha kalitlari va server secret'lari bo‘lmasdan haqiqiy pul qabul qilishni xavfsiz tarzda faollashtirib bo‘lmaydi. Demo tugmasi yoki soxta balans yaratish daromad hisoblanmaydi.
