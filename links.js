// HƯỚNG DẪN THÊM LINK MỚI:
// 1. Mở file này trên GitHub và bấm biểu tượng bút chì (Edit).
// 2. Thêm 1 dòng vào nhóm tương ứng theo mẫu:
//    { name: "Tên nút", path: "/duong-dan", desc: "Mô tả ngắn" },
//    - path có thể là đuôi ngắn (vd: "/dms") -> tự ghép với baseUrl bên dưới
//    - hoặc link đầy đủ (vd: "https://...") -> mở thẳng link đó
// 3. Bấm "Commit changes" để lưu (web tự cập nhật sau ~1 phút).

window.PORTAL_CONFIG = {
  title: "Sale Admin Portal",
  subtitle: "VinFast Hà Tĩnh — Danh mục đường dẫn nội bộ",
  baseUrl: "https://saleadmin.vinfasthatinh.com.vn",
  groups: [
    {
      title: "Hệ thống hiện tại",
      items: [
        { name: "DMS", path: "/dms", desc: "Truy cập hệ thống DMS hiện tại" },
        { name: "Claim", path: "/claim", desc: "Truy cập hệ thống Claim hiện tại" }
      ]
    },
    {
      title: "Hệ thống cũ",
      items: [
        { name: "DMS cũ N508", path: "/dmscuN508", desc: "Tra cứu DMS cũ mã N508" },
        { name: "DMS cũ N529", path: "/dmscuN529", desc: "Tra cứu DMS cũ mã N529" },
        { name: "Claim DMS cũ", path: "/claimdmscu", desc: "Tra cứu Claim trên DMS cũ" }
      ]
    }
  ]
};
