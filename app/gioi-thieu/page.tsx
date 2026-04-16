import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
      <section className="rounded-[34px] bg-white/90 p-6 shadow-card backdrop-blur sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Về UniPath</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
          Một nơi để học sinh THPT tra cứu và định hướng dễ hơn.
        </h1>
        <p className="mt-5 text-base leading-8 text-slate-600">
          UniPath được tạo ra với mục tiêu giúp bạn không phải tìm kiếm thông tin tuyển sinh từ nhiều nguồn rời rạc. Thay vì
          mất thời gian tổng hợp thủ công, bạn có thể tìm trường, ngành, điểm chuẩn, điểm cộng ưu tiên và diện tuyển thẳng ngay
          trên cùng một website.
        </p>
        <p className="mt-4 text-base leading-8 text-slate-600">
          Sản phẩm hữu ích nhất khi bạn đang cần thu hẹp lựa chọn, đối chiếu nhiều ngành hoặc muốn nhìn rõ xu hướng điểm chuẩn để
          đặt mục tiêu phù hợp với năng lực của mình.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            "Tra cứu thông tin rõ ràng, dễ hiểu",
            "So sánh 2-3 lựa chọn trên cùng một màn hình",
            "Dữ liệu mẫu sẵn sàng mở rộng sang API thật",
            "Tối ưu cho cả điện thoại và máy tính"
          ].map((item) => (
            <div key={item} className="rounded-[24px] bg-slate-50 p-4 text-sm font-medium text-slate-700">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="rounded-[34px] bg-gradient-to-br from-sky via-white to-mint p-6 shadow-card sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-slate-900">UniPath hỗ trợ bạn như thế nào?</h2>
          <div className="mt-5 space-y-4 text-sm leading-7 text-slate-700">
            <p>Giúp bạn nhìn nhanh mức điểm tham khảo của từng ngành trong nhiều năm.</p>
            <p>Cho phép lọc theo tổ hợp, trường, ngành và khu vực để bớt bị rối khi tìm kiếm.</p>
            <p>Hỗ trợ so sánh để chọn ra phương án phù hợp với sở thích và mục tiêu của bạn.</p>
          </div>
        </div>

        <div className="rounded-[34px] bg-white/90 p-6 shadow-card backdrop-blur sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-slate-900">Sẵn sàng bắt đầu?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Hãy thử tìm ngành bạn quan tâm, xem điểm chuẩn và thêm vào so sánh để có góc nhìn rõ hơn trước khi ra quyết định.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/tra-cuu"
              className="rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Đi đến trang tra cứu
            </Link>
            <Link
              href="/de-an"
              className="rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
            >
              Xem đề án tuyển sinh
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
