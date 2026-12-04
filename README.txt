خطوات الرفع على Vercel
1) مفتاح Gemini المجاني: aistudio.google.com -> Get API key -> Create API key
2) سجّل في vercel.com (يمكنك بحساب GitHub أو Google)
3) ارفع هذا المجلد: إما عبر GitHub (أنشئ مستودع وارفع الملفات ثم Import في Vercel)
   أو عبر Vercel CLI: npm i -g vercel ثم داخل المجلد: vercel
4) في Vercel: Project -> Settings -> Environment Variables
   أضف: GEMINI_API_KEY = مفتاحك
   (اختياري) GEMINI_MODEL = اسم نموذج آخر إذا تغيّر الاسم الافتراضي
5) اعمل Redeploy بعد إضافة المتغيرات
6) الدومين: Project -> Settings -> Domains لإضافة دومينك
