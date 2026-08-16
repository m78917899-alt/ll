# 🌸 مفاجأة من قلبي — موقع رحلة المفاجآت الرومانسي

موقع تفاعلي كامل بالعربية (RTL) مبني بـ React + Vite + Tailwind CSS + Framer Motion، بتصميم فخم Mobile First بألوان عنابي/وردي نيون وGlassmorphism، وأربع مراحل هدايا متتالية بانتقالات Page Flip واحتفالات قلوب وكونفيتي.

## 📁 هيكلة المشروع

```
src/
  data/content.js        ← كل النصوص + تاريخ العلاقة + إعدادات الصور والموسيقى (عدّلي هنا فقط)
  hooks/useAudioPlayer.js ← منطق تشغيل الموسيقى المستمر بين الصفحات
  components/
    UI.jsx                ← أزرار وعناصر نصوص مشتركة (Reveal, PrimaryButton...)
    StageTransition.jsx   ← أنيميشن Page Flip بين المراحل
    CelebrationBurst.jsx  ← احتفال القلوب والكونفيتي
    AmbientHearts.jsx     ← قلوب خلفية خفيفة
    GiftBox.jsx           ← صندوق الهدية المتحرك
    Gallery.jsx           ← جاليري الصور + Lightbox
    MusicPlayer.jsx       ← مشغل الموسيقى العائم
    screens/
      StartScreen.jsx
      GiftOneScreen.jsx
      GiftTwoScreen.jsx
      GiftThreeIntroScreen.jsx
      FinalScreen.jsx
  assets/
    images/   ← ضعي هنا photo-1.jpg ... photo-8.jpg (راجعي README داخل المجلد)
    audio/    ← ضعي هنا song.mp3 (راجعي README داخل المجلد)
```

## ✏️ التعديل السريع

كل النصوص والتاريخ ومسارات الصور/الصوت في ملف واحد:

```
src/data/content.js
```

- `RELATIONSHIP_START_DATE` → تاريخ بداية العلاقة (يُحسب منه العداد تلقائيًا)
- `STAGE_START`, `STAGE_ONE`, `STAGE_TWO`, `STAGE_THREE` → كل نصوص كل مرحلة
- الصور: ضعيها في `src/assets/images/` بالاسم `photo-1.jpg` وحتى `photo-8.jpg`
- الأغنية: ضعيها في `src/assets/audio/` باسم `song.mp3`

## ▶️ التشغيل محليًا

يتطلب Node.js (نسخة 18 أو أحدث).

```bash
npm install
npm run dev
```

بعدها افتحي الرابط الذي يظهر في الطرفية (عادة `http://localhost:5173`).

### البناء للنشر (Production)

```bash
npm run build
```

الناتج هيكون في مجلد `dist/` — ارفعيه على أي استضافة استاتيك (Vercel, Netlify, GitHub Pages...).

## ⚠️ ملاحظة مهمة

المشروع جاهز بالكامل وظيفيًا، لكنه بدون الصور الشخصية الثمانية وملف الأغنية الفعلي (لم يتم رفعهما في المحادثة). ضعيهما في المجلدين المذكورين أعلاه وهيشتغلوا فورًا بدون أي تعديل إضافي في الكود. لو الصور غير موجودة، هيظهر مكانها رسالة توضيحية بدل ما يتكسر الموقع.
