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
  name: "SEOINO",
  description: "مقاله‌ها و تمرین‌های مرتباط با سئو",
  url: "https://seo-ino.github.io",
  author: "تیم سئو اینو",
  gaId: "GTM-TD56R526",
  googleVerification: "XATTDDBgjIHFf0rof60yQnoqbWtYbVHMbGvguEJHkG4",
};
