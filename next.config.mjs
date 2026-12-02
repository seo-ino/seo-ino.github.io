/** @type {import('next').NextConfig} */
const nextConfig = {
  // خروجی ایستا (HTML) برای GitHub Pages
  output: 'export',
  // آدرس‌ها به شکل /blog/slug/ ساخته می‌شوند
  trailingSlash: true,
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  // نکته: برای ریپازیتوری با نام username.github.io، basePath باید خالی بماند.
  // اگر ریپازیتوری شما نام دیگری دارد (مثلاً my-blog) این دو خط را فعال کنید:
  // basePath: '/my-blog',
  // assetPrefix: '/my-blog/',
};

export default nextConfig;
