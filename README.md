# מסלול מהיר

אפליקציית ווב פשוטה: מזינים נקודת התחלה ורשימת יעדים, ומקבלים את הסדר היעיל ביותר לבקר בהם, עם קישור פתיחה ב-Google Maps וב-Waze לכל עצירה.

## דרישות

- Node.js 18 ומעלה
- מפתח Google Maps API (חינמי לשימוש אישי)

## הגדרת מפתח Google Maps

1. כנס ל-[Google Cloud Console](https://console.cloud.google.com) וצור פרויקט חדש.
2. ב-**APIs & Services → Library** הפעל את ה-API-ים הבאים:
   - **Maps JavaScript API**
   - **Places API**
   - **Directions API**
3. ב-**APIs & Services → Credentials** צור מפתח API חדש (Create credentials → API key).
4. הגבל את המפתח (חשוב מאוד!):
   - **Application restrictions**: HTTP referrers → הוסף את:
     - `http://localhost:*/*`
     - `https://<your-app>.vercel.app/*` (לאחר ההעלאה ל-Vercel)
   - **API restrictions**: בחר את שלושת ה-API-ים שהפעלת לעיל.
5. הגדר חיוב (Billing). Google מעניק קרדיט חינמי של $200 לחודש — מספיק לשימוש אישי בקלות.

## הרצה מקומית

```powershell
# 1. התקנת תלויות
npm install

# 2. הגדרת מפתח ה-API
#    צור קובץ בשם .env בתיקיית הפרויקט עם השורה:
#    VITE_GOOGLE_MAPS_API_KEY=המפתח_שלך_כאן
#    הקובץ .env נמצא ב-.gitignore ולכן לא ייכנס לגיט.

# 3. הפעלה
npm run dev
```

> ⚠️ **חשוב לאבטחה**: לעולם אל תעלה את הקובץ `.env` לגיט. כן צריך לוודא שהמפתח מוגבל לפי HTTP referrers ב-Google Cloud Console — אחרת כל מי שירכוש את ה-URL יוכל להשתמש במפתח שלך.

פתח בדפדפן את הכתובת שמופיעה במסוף (בדרך כלל `http://localhost:5173`).

## פריסה ל-Vercel

1. צור מאגר ב-GitHub:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-user>/<repo>.git
   git push -u origin main
   ```
2. כנס ל-[vercel.com](https://vercel.com), התחבר עם GitHub, ולחץ **Import Project**.
3. בעמוד ההגדרות, ב-**Environment Variables**, הוסף:
   - שם: `VITE_GOOGLE_MAPS_API_KEY`
   - ערך: המפתח שלך
4. לחץ **Deploy**.
5. לאחר ההעלאה, חזור ל-Google Cloud Console והוסף את כתובת ה-Vercel שלך (`https://*.vercel.app/*`) להגבלות ה-HTTP referrers של המפתח.

לאחר הפריסה, אבא יכול לפתוח את הקישור בטלפון ולעשות **"Add to Home Screen"** כדי שזה ייראה כמו אפליקציה אמיתית.

## מבנה הקוד

```
src/
├── App.jsx                       # קומפוננטת על
├── main.jsx                      # נקודת כניסה של React
├── styles.css                    # Tailwind + עיצוב הדרופדאון של Places בעברית
├── lib/
│   ├── googleMaps.js             # טעינת ה-SDK של Google
│   ├── route.js                  # חישוב המסלול האופטימלי
│   └── externalNav.js            # קישורים ל-Google Maps / Waze
└── components/
    ├── AddressAutocomplete.jsx   # שדה הזנת כתובת עם השלמה אוטומטית
    ├── StartLocationInput.jsx    # נקודת התחלה (GPS או כתובת)
    ├── AddressList.jsx           # רשימת יעדים
    ├── RoundTripToggle.jsx       # בורר חזרה לנקודת ההתחלה
    └── RouteResult.jsx           # הצגת המסלול המסודר
```

## איך זה עובד

האפליקציה משתמשת ב-Google Directions API עם הפרמטר `optimizeWaypoints: true`. גוגל מקבלת את כל היעדים ומחזירה את הסדר היעיל ביותר לבקר בהם — לא חישוב משלנו, אלא אופטימיזציה אמיתית של גוגל המתחשבת בכבישים אמיתיים, פקקים סטטיסטיים, וכיווני נסיעה.
