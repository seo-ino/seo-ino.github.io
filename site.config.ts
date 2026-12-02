// تنظیمات کلی سایت. فقط همین فایل را ویرایش کنید.
export type SiteConfig = {
  name: string;
  description: string;
  url: string; // بدون / در انتها
  author: string;
  gaId: string; // مثلاً G-XXXXXXXXXX (اختیاری)
  googleVerification: string; // کد تأیید سرچ کنسول (اختیاری)
};

export const site: SiteConfig = {
  name: "سئو اینو",
  description: "آموزش سئو از صفر، همراه با تمرین عملی روی یک سایت واقعی.",
  url: "https://seo-ino.github.io",
  author: "تیم سئو اینو",
  gaId: "G-TZ1REF4SVJ",
  googleVerification: "XATTDDBgjIHFf0rof60yQnoqbWtYbVHMbGvguEJHkG4",
};
