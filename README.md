# 📚 فروشگاه کتاب — پروژه‌ی MERN

یک اپلیکیشن کامل مدیریت کتاب با **MongoDB + Express + React + Node.js**.
رابط کاربری کاملاً **فارسی و راست‌به‌چپ (RTL)** است و می‌توانید کتاب‌ها را
ایجاد، مشاهده، ویرایش و حذف کنید (CRUD کامل).

> این پروژه بر پایه‌ی دوره‌ی آموزشی ساخت فروشگاه کتاب با MERN نوشته شده و
> سپس فارسی‌سازی و برای اجرای محلی بازسازی شده است.

---

## ✨ امکانات

- نمایش فهرست کتاب‌ها به دو حالت **جدول** و **کارت**
- نمایش جزئیات هر کتاب (با تاریخ شمسی)
- ایجاد، ویرایش و حذف کتاب با پیام‌های موفقیت/خطای فارسی (snackbar)
- مودال نمایش سریع اطلاعات کتاب
- طراحی ریسپانسیو با Tailwind CSS و فونت **Vazirmatn**
- رابط کاربری کامل RTL (`dir="rtl"`)
- **اجرای بدون دیتابیس**: اگر MongoDB در دسترس نباشد، سرور به‌صورت خودکار
  از یک حافظه‌ی موقت (in-memory) با چند کتاب نمونه استفاده می‌کند تا برنامه
  همیشه بالا بیاید.

---

## 🧱 تکنولوژی‌ها

| لایه | تکنولوژی |
|---|---|
| فرانت‌اند | React 18، Vite، Tailwind CSS، React Router، Axios، notistack، react-icons |
| بک‌اند | Node.js، Express 4، Mongoose 7، CORS |
| دیتابیس | MongoDB (یا حافظه‌ی موقت) |

---

## 📁 ساختار پروژه

```
Book-Store-MERN-Stack/
├── backend/
│   ├── config.js                 # پورت و آدرس دیتابیس (از متغیر محیطی)
│   ├── index.js                  # راه‌اندازی Express، CORS، سرو بیلد فرانت
│   ├── .env.example              # نمونه‌ی متغیرهای محیطی
│   ├── data/
│   │   └── booksRepository.js    # لایه‌ی داده: MongoDB یا حافظه‌ی موقت
│   ├── models/
│   │   └── bookModel.js          # اسکیمای کتاب (title, author, publishYear)
│   └── routes/
│       └── booksRoute.js         # مسیرهای CRUD کتاب
└── frontend/
    ├── index.html                # lang="fa" و dir="rtl"
    ├── vite.config.js            # پروکسی /books و /api به بک‌اند
    ├── tailwind.config.js
    └── src/
        ├── config.js             # API_BASE
        ├── App.jsx               # مسیرهای React Router
        ├── main.jsx              # نقطه‌ی ورود، Router و SnackbarProvider
        ├── index.css             # Tailwind + فونت فارسی
        ├── components/
        │   ├── BackButton.jsx
        │   ├── Spinner.jsx
        │   └── home/
        │       ├── BooksTable.jsx
        │       ├── BooksCard.jsx
        │       ├── BookSingleCard.jsx
        │       └── BookModal.jsx
        └── pages/
            ├── Home.jsx          # فهرست کتاب‌ها
            ├── ShowBook.jsx      # جزئیات کتاب
            ├── CreateBooks.jsx   # ایجاد کتاب
            ├── EditBook.jsx      # ویرایش کتاب
            └── DeleteBook.jsx    # حذف کتاب
```

---

## 🚀 اجرای پروژه

### پیش‌نیازها
- Node.js نسخه‌ی ۱۸ یا بالاتر
- npm
- MongoDB (اختیاری — بدون آن هم برنامه با حافظه‌ی موقت اجرا می‌شود)

### ۱) نصب وابستگی‌ها

```bash
# بک‌اند
cd backend
npm install

# فرانت‌اند (در ترمینال جدید)
cd frontend
npm install
```

### ۲) تنظیم دیتابیس (اختیاری اما توصیه‌شده)

فایل `backend/.env.example` را ببینید. متغیرها از محیط خوانده می‌شوند:

```bash
export MONGODB_URL="mongodb://127.0.0.1:27017/books-collection"
export PORT=5555
```

- **MongoDB محلی:** `mongodb://127.0.0.1:27017/books-collection`
- **MongoDB Atlas:** رشته‌ی اتصال کلاستر خود را از پنل Atlas کپی کنید.
- اگر این متغیر تنظیم نشود، مقدار پیش‌فرض `mongodb://127.0.0.1:27017/books-collection` استفاده می‌شود.

> اگر MongoDB در دسترس نباشد، در لاگ سرور پیام «اجرای برنامه با حافظه‌ی موقت
> (in-memory)» را می‌بینید و ۶ کتاب نمونه‌ی فارسی بارگذاری می‌شود.
> ⚠️ داده‌های حافظه‌ی موقت با هر بار ری‌استارت پاک می‌شوند.

### ۳) اجرا

```bash
# بک‌اند (پورت 5555)
cd backend
npm run dev      # با nodemon
# یا
npm start

# فرانت‌اند (پورت 3000)
cd frontend
npm run dev
```

سپس مرورگر را باز کنید: **http://localhost:3000**

---

## 🔌 API

آدرس پایه: `http://localhost:5555`

| متد | مسیر | توضیح |
|---|---|---|
| `GET` | `/` | پیام خوش‌آمدگویی |
| `GET` | `/api/health` | وضعیت سرور و دیتابیس (`mongodb` یا `in-memory`) |
| `GET` | `/books` | دریافت فهرست همه‌ی کتاب‌ها |
| `GET` | `/books/:id` | دریافت یک کتاب |
| `POST` | `/books` | ایجاد کتاب جدید |
| `PUT` | `/books/:id` | ویرایش کتاب |
| `DELETE` | `/books/:id` | حذف کتاب |

### نمونه‌ی بدنه‌ی درخواست (ایجاد/ویرایش)

```json
{
  "title": "بوف کور",
  "author": "صادق هدایت",
  "publishYear": 1937
}
```

هر سه فیلد `title`، `author` و `publishYear` الزامی هستند.

### نمونه‌ی پاسخ `GET /books`

```json
{
  "count": 1,
  "data": [
    {
      "_id": "1",
      "title": "بوف کور",
      "author": "صادق هدایت",
      "publishYear": 1937,
      "createdAt": "2026-12-07T11:50:57.660Z",
      "updatedAt": "2026-12-07T11:50:57.660Z"
    }
  ]
}
```

---

## 🔗 نحوه‌ی اتصال فرانت‌اند به بک‌اند

فرانت‌اند هیچ آدرس هاردکد شده‌ای ندارد. مقدار `API_BASE` در
`frontend/src/config.js` به‌صورت پیش‌فرض رشته‌ی خالی است (same-origin):

- **در حالت توسعه:** Vite مسیرهای `/books` و `/api` را به `127.0.0.1:5555` پروکسی می‌کند
  (تنظیم `server.proxy` در `frontend/vite.config.js`) — پس مرورگر فقط با دامنه‌ی خودِ
  dev server صحبت می‌کند و مشکلات `localhost` و mixed-content پیش نمی‌آید.
- **در حالت production:** Express خودِ پوشه‌ی `frontend/dist` را سرو می‌کند.

برای اتصال به یک API روی دامنه‌ی دیگر، متغیر `VITE_API_BASE` را تنظیم کنید:

```bash
VITE_API_BASE="https://api.example.com" npm run build
```

---

## 🏗️ ساخت نسخه‌ی production

```bash
cd frontend
npm run build          # خروجی در frontend/dist

cd ../backend
npm start              # Express هم API و هم SPA را سرو می‌کند
```

سپس: **http://localhost:5555**

---

## 🌙 نکات پیاده‌سازی

- **`backend/data/booksRepository.js`** یک لایه‌ی انتزاعی روی مدل Mongoose است؛
  همین فایل تعیین می‌کند از دیتابیس واقعی استفاده شود یا از آرایه‌ی درون‌حافظه‌ای.
  به‌خاطر همین، مسیرهای API بدون تغییر با هر دو حالت کار می‌کنند.
- **Fallback مسیرهای SPA:** در `backend/index.js` هر مسیری که با `/api/` شروع نشود
  به `index.html` بازگردانده می‌شود تا رفرش کردن صفحاتی مثل `/books/edit/:id` خطای ۴۰۴ ندهد.
- **همه‌چیز RTL:** جهت آیکون بازگشت، ترازبندی فرم‌ها و `title`های فارسی برای دسترس‌پذیری تنظیم شده است.
- **تاریخ‌ها** در صفحه‌ی جزئیات با `Intl.DateTimeFormat('fa-IR')` شمسی نمایش داده می‌شوند.

---

## 🧪 بررسی سریع سلامت سیستم

```bash
curl http://localhost:5555/api/health
# {"status":"ok","database":"in-memory"}
```

---

## 📄 مجوز

ISC — استفاده و تغییر آزاد است.
