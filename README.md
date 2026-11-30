# موقع م. أدهم البنا

صفحة واحدة (HTML + CSS + JS بدون أي build). الرابط: https://adhamalbanna.github.io

## تعديل البيانات
كل شيء قابل للتعديل في `js/main.js`:
- `CONFIG`: رقم واتساب، ومفتاح الصورة الشخصية.
- `SOCIALS`: روابط الحسابات.
- `SERVICES`: بطاقات الخدمات.
- `PROJECTS`: المشاريع.
- `T`: كل النصوص بالعربية والإنجليزية.

## الصورة الشخصية والسيرة الذاتية
- ضع صورتك في `images/profile.jpg` ثم اجعل `hasProfile: true` في `CONFIG`.
- ضع السيرة الذاتية في `files/Adham-Albanna-CV.pdf`.

## إضافة مشروع جديد
أضف كائناً إلى مصفوفة `PROJECTS` (انسخ أي مشروع موجود):

```js
{
  id: 'my-app', folder: 'my-app', cats: ['flutter'],   // ios | flutter | stores | services
  colors: ['#7c5cff', '#22d3ee'],
  name: { ar: 'اسم', en: 'Name' }, nameLatin: 'Name',
  short: { ar: '...', en: '...' }, long: { ar: '...', en: '...' },
  tags: ['Flutter'], year: '2026',
  images: ['1.jpg', '2.jpg'],        // داخل images/projects/my-app/
  links: [{ type: 'appstore', url: 'https://apps.apple.com/app/idXXXX' }]
}
```
اترك `images: []` لعرض placeholder بتدرّج لوني. ضع `wip: true` لشارة "قيد التطوير".

## النشر
```bash
git add .
git commit -m "Update"
git push
```
