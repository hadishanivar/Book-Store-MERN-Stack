export const PORT = process.env.PORT || 5555;

// آدرس دیتابیس از متغیر محیطی خوانده می‌شود (این پروژه به‌صورت پیش‌فرض
// از MongoDB Atlas استفاده می‌کرد که آدرس آن هاردکد شده بود).
// مثال: MONGODB_URL="mongodb://127.0.0.1:27017/books-collection"
export const mongoDBURL =
  process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/books-collection';
