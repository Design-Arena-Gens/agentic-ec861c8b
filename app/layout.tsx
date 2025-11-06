import type { Metadata } from 'next';
import { Be_Vietnam_Pro } from 'next/font/google';
import './globals.css';

const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600']
});

export const metadata: Metadata = {
  title: 'Nguyễn Phước Thành | Chuyên viên kinh doanh xe Geely An Giang',
  description:
    'Nguyễn Phước Thành - Chuyên viên kinh doanh xe Geely An Giang. Tư vấn các dòng xe Geely Coolray, Monjaro, EX5 và hỗ trợ khách hàng tại An Giang.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className={beVietnam.className}>{children}</body>
    </html>
  );
}
