// تنظیمات کلی سایت. فقط همین فایل را ویرایش کنید.
export type SiteConfig = {
  name: string;
  description: string;
  url: string; // بدون / در انتها
  author: string;
  gaId: string; // مثلاً G-XXXXXXXXXX (اختیاری)
  googleVerification: string; // کد تأیید سرچ کنسول (اختیاری)
  giscus: {
    repo: string;
    repoId: string;
    category: string;
    categoryId: string;
  };
};

export const site: SiteConfig = {
  name: "SEOINO |  یادگیری رایگان و عملی سئو با تمرین",
  description: "یادگیری سئو بااستفاده از تمرین‌های کاربردی",
  url: "https://seo-ino.github.io",
  author: "تیم سئو اینو",
  gaId: "G-11RRTT92NC",
  googleVerification: "XATTDDBgjIHFf0rof60yQnoqbWtYbVHMbGvguEJHkG4",
  giscus: {
    repo: "seo-ino/seo-ino.github.io",
    repoId: "R_kgDOWEBBJA",
    category: "Announcements",
    categoryId: "DIC_kwDOWEBBJM4DMkQb",
  },
};
