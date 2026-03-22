# Strength OS

تطبيق ويب شخصي مبني باستخدام **Next.js + TypeScript + Tailwind CSS**، ومجهز الآن ليعمل مع **Supabase** عبر **Email/Password auth** مع واجهة **عربي / إنجليزي**.

## الصفحات الجاهزة

- Login / Sign up
- Dashboard
- New Session
- Exercise Details
- History
- Stats
- Goals
- Settings

## الإعداد مع Supabase

### 1) أنشئ ملف البيئة

انسخ المثال التالي إلى `.env.local`:

```bash
cp .env.example .env.local
```

ثم ضع القيم الحقيقية:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
```

### 2) طبّق مخطط قاعدة البيانات

افتح **Supabase SQL Editor** ثم نفّذ محتوى الملف:

- `supabase/schema.sql`

### 3) شغّل التطبيق محليًا

```bash
npm install
npm run dev
```

ثم افتح `http://localhost:3000`.

## التدفق الكامل للتجربة

1. أنشئ حسابًا جديدًا أو سجّل الدخول من صفحة **Login**.
2. بعد تسجيل الدخول سيقوم التطبيق بمحاولة seed للبيانات الافتراضية داخل Supabase.
3. انتقل إلى **Dashboard** لمراجعة readiness score والتوصيات.
4. افتح **New Session** وسجّل الحصة المقترحة.
5. راجع **History** و **Stats** للتأكد من ظهور البيانات الجديدة.
6. عدّل **Goals** و **Settings** للتأكد من الحفظ المحلي/السحابي.

## ملاحظات مهمة

- إذا لم تتوفر متغيرات Supabase، سيبقى التطبيق يعمل في وضع محلي باستخدام البيانات الافتراضية.
- إذا كانت جداول Supabase غير مهيأة بعد، فلن تكتمل المزامنة السحابية حتى يتم تنفيذ `supabase/schema.sql`.
- منطق Progressive Overload ما يزال أوليًا لكنه متصل الآن بتدفق بيانات شخصي قابل للتطوير.
