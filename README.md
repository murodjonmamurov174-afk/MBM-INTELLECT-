# MBM INTELLECT

Rasmiy sayt: https://murodjonmamurov174-afk.github.io/MBM-INTELLECT-/

## Hozirgi holat

- Sayt GitHub Pages orqali statik HTML sifatida joylashtirilgan.
- Asosiy sahifa: `index.html`.
- Murojaat tahlili tugmasi hozircha brauzer ichidagi kalit-so'zli demo; AI serveriga so'rov yubormaydi.
- Foydalanuvchi hisobi, haqiqiy balans, to'lov qabul qilish va daromad hisoblash tizimlari ulanmagan.

## Ishga tushirish va to‘lov variantlari

O‘zbekistonda Paynet Xolis, Click Business, Payme Business va OCTO ulanish yo‘llari: [`LAUNCH_OPTIONS_UZ.md`](LAUNCH_OPTIONS_UZ.md). Saytdagi pullik pilot xizmatlarni bajarish tartibi: [`SERVICE_DELIVERY_PLAYBOOK_UZ.md`](SERVICE_DELIVERY_PLAYBOOK_UZ.md).

## Avtomatik tekshiruvlar

Har bir push va pull request'da GitHub Actions quyidagilarni tekshiradi:

- HTML ID'lari, ichki havolalar, label bog'lanishlari va JavaScript sintaksisi.
- Backend xavfsizlik qoidalari: maxfiy kalitlar brauzer fayllarida bo'lmasligi, ledger yozuvlari faqat server tomonda bajarilishi va to'lov buyurtmalari dastlab `pending` bo'lishi.

Tekshiruvlar: `node tests/smoke-check.js` va `node tests/backend-safety-check.js`.

## Ishga tushirish

GitHub Pages sozlamalarida `main` branch va `/(root)` papkasi tanlangan bo'lishi kerak. Sayt `index.html` faylidan ochiladi.

## Keyingi zarur integratsiyalar

1. Server/API: xavfsiz backend va maxfiy kalitlarni server muhitida saqlash.
2. AI: tanlangan model provayderi va API kaliti.
3. To'lov: O'zbekistonda faol merchant hisob va provayder tasdiqlagan API/webhook.
4. Hisob/balans: serverdagi ma'lumotlar bazasi, autentifikatsiya va tranzaksiya jurnali.

**Xavfsizlik:** API kalitlari, parollar va bank ma'lumotlarini ochiq HTML/JavaScript yoki GitHub repozitoriyiga joylamang.
