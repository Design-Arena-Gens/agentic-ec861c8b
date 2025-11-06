import Image from 'next/image';
import Link from 'next/link';

const featuredCars = [
  {
    name: 'Geely Coolray',
    description:
      'SUV cỡ nhỏ mạnh mẽ, kiểu dáng trẻ trung với động cơ 1.5L Turbo, công nghệ an toàn toàn diện.',
    specs: ['Động cơ 1.5L Turbo 177 HP', 'Hộp số 7 cấp ly hợp kép', 'Hệ thống an toàn 360°'],
    image: 'https://cdn.pixabay.com/photo/2017/05/29/16/56/modern-car-2354678_1280.jpg'
  },
  {
    name: 'Geely Monjaro',
    description:
      'SUV hạng D sang trọng với khoang nội thất rộng rãi, tích hợp công nghệ thông minh của Geely.',
    specs: ['Động cơ 2.0L Turbo 235 HP', 'AWD thông minh', 'Màn hình 12.3" kép'],
    image: 'https://cdn.pixabay.com/photo/2017/04/28/15/35/suv-2261522_1280.jpg'
  },
  {
    name: 'Geely EX5 (EV)',
    description:
      'SUV điện hoàn toàn thân thiện môi trường, phạm vi di chuyển 450km mỗi lần sạc.',
    specs: ['Pin 70 kWh', 'Phạm vi 450 km', 'Hỗ trợ sạc nhanh DC'],
    image: 'https://cdn.pixabay.com/photo/2016/11/18/13/47/electric-car-1839295_1280.jpg'
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-silver to-white">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center opacity-90" />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 py-24 md:flex-row md:py-32">
          <div className="w-full text-center md:w-1/2 md:text-left">
            <span className="inline-flex items-center rounded-full bg-white/80 px-4 py-1 text-sm font-medium text-slate-700 shadow-md">
              Chuyên viên kinh doanh xe Geely An Giang
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white drop-shadow md:text-5xl">
              Nguyễn Phước Thành
            </h1>
            <p className="mt-4 text-lg text-white/90">
              Đồng hành cùng khách hàng tại An Giang lựa chọn mẫu xe Geely phù hợp nhất, cam kết tư vấn tận tâm và thủ tục nhanh chóng.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 md:flex-row md:items-start">
              <Link
                href="https://zalo.me/0939681703"
                className="rounded-full bg-primary px-6 py-3 text-base font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:scale-[1.02] hover:bg-primary/90"
              >
                Liên hệ Zalo ngay
              </Link>
              <a
                href="tel:0939681703"
                className="rounded-full bg-white/90 px-6 py-3 text-base font-semibold text-primary shadow-lg shadow-slate-900/10 transition hover:bg-white"
              >
                Gọi 0939 681 703
              </a>
            </div>
          </div>
          <div className="relative flex w-full items-center justify-center md:w-1/2">
            <div className="absolute -inset-6 rounded-3xl bg-white/20 blur-3xl" />
            <Image
              src="https://images.unsplash.com/photo-1619767886558-efdc259cde1b?auto=format&fit=crop&w=1200&q=80"
              alt="Geely showroom"
              width={600}
              height={400}
              className="relative z-10 rounded-3xl object-cover shadow-2xl shadow-blue-900/30"
              priority
            />
          </div>
        </div>
      </header>

      <section id="about" className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-[3fr,2fr] md:items-center">
          <div>
            <h2 className="section-title">Giới thiệu</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Với kinh nghiệm nhiều năm làm việc tại showroom Geely An Giang, Thành hiểu rõ nhu cầu của khách hàng địa phương
              và luôn sẵn sàng tư vấn giải pháp tài chính - sản phẩm tối ưu. Thành hỗ trợ khách hàng từ khâu chọn xe, lái thử,
              báo giá đến hoàn thiện giấy tờ và giao xe đúng hẹn.
            </p>
            <div className="mt-8 grid gap-4 text-sm text-slate-600 md:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 shadow-card">
                <p className="font-semibold text-primary">Showroom</p>
                <p className="mt-1">Geely An Giang</p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-card">
                <p className="font-semibold text-primary">Địa chỉ</p>
                <p className="mt-1">10/18 Trần Hưng Đạo, Mỹ Thới, An Giang</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-primary/10 via-white to-primary/5 p-8 shadow-inner">
            <p className="text-sm uppercase tracking-wide text-primary">Thông tin liên hệ</p>
            <p className="mt-4 text-2xl font-semibold text-slate-900">0939 681 703 (Zalo)</p>
            <p className="mt-2 text-slate-600">phuocthanh120696@gmail.com</p>
            <p className="mt-2 text-slate-600">Tư vấn 24/7 - Giao xe nhanh chóng</p>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              <span className="inline-flex items-center gap-2 text-slate-600">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Hỗ trợ trả góp linh hoạt
              </span>
              <span className="inline-flex items-center gap-2 text-slate-600">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Cam kết giá tốt & khuyến mãi hấp dẫn
              </span>
              <span className="inline-flex items-center gap-2 text-slate-600">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Chăm sóc trọn đời sau bán hàng
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="section-title">Sản phẩm nổi bật</h2>
              <p className="mt-4 max-w-xl text-lg text-slate-600">
                Ba mẫu xe Geely được khách hàng An Giang yêu thích nhất, đáp ứng đa dạng nhu cầu từ gia đình đến doanh nhân và
                xu hướng xe điện.
              </p>
            </div>
            <a
              href="https://zalo.me/0939681703"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-primary/90"
            >
              Nhận báo giá nhanh
            </a>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {featuredCars.map((car) => (
              <div key={car.name} className="group flex flex-col rounded-3xl bg-silver p-8 shadow-card transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-white">
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-slate-900">{car.name}</h3>
                <p className="mt-3 text-slate-600">{car.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {car.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-primary" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-white to-primary/5" />
        <div className="relative z-10 mx-auto grid max-w-5xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="section-title">Tư vấn &amp; Liên hệ</h2>
            <p className="mt-4 text-lg text-slate-600">
              Vui lòng để lại thông tin, Thành sẽ liên hệ lại trong thời gian sớm nhất để tư vấn chi tiết về chương trình ưu đãi,
              lái thử và giải pháp tài chính phù hợp.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <p>📞 Hotline: <a href="tel:0939681703" className="font-semibold text-primary">0939 681 703</a></p>
              <p>📍 Showroom: Geely An Giang - 10/18 Trần Hưng Đạo, Mỹ Thới, An Giang</p>
              <p>✉️ Email: <a href="mailto:phuocthanh120696@gmail.com" className="font-semibold text-primary">phuocthanh120696@gmail.com</a></p>
            </div>
          </div>
          <form className="rounded-3xl bg-white p-8 shadow-2xl shadow-blue-900/10">
            <div className="grid gap-5">
              <div>
                <label htmlFor="name" className="text-sm font-semibold text-slate-700">
                  Họ và tên
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Nguyễn Văn A"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-silver/50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="text-sm font-semibold text-slate-700">
                  Số điện thoại
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="0939 681 703"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-silver/50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-semibold text-slate-700">
                  Nhu cầu của bạn
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tôi muốn tìm hiểu về Geely Monjaro..."
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-silver/50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-primary px-6 py-3 text-base font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:scale-[1.01] hover:bg-primary/90"
              >
                Gửi yêu cầu tư vấn
              </button>
              <p className="text-xs text-slate-500">
                * Form gửi trực tuyến sẽ được chuyển tới Thành. Vui lòng liên hệ trực tiếp qua Zalo/điện thoại nếu cần hỗ trợ khẩn.
              </p>
            </div>
          </form>
        </div>
      </section>

      <footer className="bg-slate-900 py-10 text-slate-300">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left">
          <div>
            <p className="text-lg font-semibold text-white">Nguyễn Phước Thành</p>
            <p>Chuyên viên kinh doanh xe Geely An Giang</p>
          </div>
          <div className="space-y-1 text-sm">
            <p>Hotline/Zalo: <a className="font-semibold text-white" href="https://zalo.me/0939681703">0939 681 703</a></p>
            <p>Email: <a className="font-semibold text-white" href="mailto:phuocthanh120696@gmail.com">phuocthanh120696@gmail.com</a></p>
            <p>Showroom: Geely An Giang - 10/18 Trần Hưng Đạo, Mỹ Thới, An Giang</p>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} Nguyễn Phước Thành. All rights reserved.</p>
      </footer>
    </main>
  );
}
