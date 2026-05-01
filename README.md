Woody-Registration Project
Interactive UI/UX Registration Screen (Toy Story Edition)

This project was developed as part of a technical assignment focusing on interactive UI/UX, advanced form management, and real-time validation in React Native.

---

Project Preview
![Registration Screen Result](./assets/result_image.png)

---

מטלה: פיתוח מסך הרשמה אינטראקטיבי (Assignment Overview)
במשימה זו תורגלו ניהול טפסים, ולידציית קלט בזמן אמת ושימוש בעיצוב מותנה (Conditional Styling). המטרה היא ליצור חוויית משתמש (UX) שבה המערכת "מדברת" עם המשתמש.

דרישות הפונקציונליות (Functional Requirements):
* שם פרטי (First Name): טקסט חופשי, מינימום 2 תווים.
* שם משפחה (Last Name): אותיות באנגלית ומספרים בלבד.
* אימייל (Email): בדיקת פורמט אימייל תקין.
* טלפון (Phone): בדיקה שהקלט מכיל 10 ספרות בדיוק.
* תאריך לידה (Birth Date): לפחות מגיל 21 ומעלה (שימוש ברכיב בחירת תאריך).
* סיסמה (Password): מינימום 10 תווים, כולל לפחות ספרה אחת ואות גדולה.

עיצוב וחוויית משתמש (Design & UX):
* צבעוניות מותנית: גבול השדה משתנה לירוק (תקין) או אדום (שגיאה) בזמן ההקלדה.
* הודעות שגיאה: טקסט אדום מפורט מתחת לכל שדה לא תקין.
* כפתור הרשמה: מצב "Disabled" עד שכל השדות תקינים.
* References: עיצוב ורפרנסים בהשראת הסרט Toy Story.

---

Setup & Installation

1. Navigate to Project Folder
Open the directory containing the package.json file.
cd Woody-Registration-main/Woody-Registration-main

2. Install Dependencies
Use this command to bypass dependency conflicts between libraries:
npm install --legacy-peer-deps

3. Start the Project
Do NOT use 'node App.js' as the file contains JSX. Use Expo CLI:
npx expo start

4. Preview
Scan the QR Code using the Expo Go app on your mobile device.

---

Tech Stack
* React Native / Expo: Core environment for interface development.
* JavaScript (ES6+): Programming language used for logic.
* Regex: Validation for email and complex patterns.
* Hooks (useState, useEffect): Management of input states and conditional styling.

---

Note: This project is part of a 2026 technical course assignment focusing on frontend logic and interactive registration systems.

