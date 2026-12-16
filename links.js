// HƯỚNG DẪN THÊM HOẶC SỬA LINK:
// 1. Mở file này trên GitHub và bấm biểu tượng bút chì (Edit).
// 2. Thêm 1 dòng vào nhóm tương ứng theo mẫu:
//    { name: "Tên nút", path: "https://link-dich...", desc: "Mô tả ngắn" },
//    (Trường "slug" chỉ cần cho 5 đường dẫn ngắn cũ; link mới chỉ cần name, path, desc.)
// 3. Bấm "Commit changes" để lưu (web tự cập nhật sau ~1 phút).

window.PORTAL_CONFIG = {
  title: "Sale Admin Portal",
  subtitle: "VinFast Bình Thủy Hà Tĩnh — Danh mục đường dẫn nội bộ",
  baseUrl: "https://saleadmin.vinfasthatinh.com.vn",
  groups: [
    {
      title: "Hệ thống hiện tại",
      tone: "primary",
      items: [
        {
          name: "VSO",
          slug: "/dms",
          path: "https://docs.google.com/spreadsheets/d/1wUhH1mRGGiU1LUwgbEyNsAAlu-TN_YDgdy6gxo44b04/edit?gid=915315403#gid=915315403",
          desc: "Truy cập VSO hệ thống DMS hiện tại"
        },
        {
          name: "Claim",
          slug: "/claim",
          path: "https://docs.google.com/spreadsheets/d/1_xhv7RsSyPonRJOEeMXZY3IjzJfLddaOaCUKvK9PTcE/edit?gid=379500702#gid=379500702",
          desc: "Truy cập Claim hệ thống DMS hiện tại"
        }
      ]
    },
    {
      title: "Hệ thống cũ",
      tone: "archive",
      items: [
        {
          name: "VSO DMS cũ N508",
          slug: "/dmscuN508",
          path: "https://docs.google.com/spreadsheets/d/16CvV83I-6EHH2UGk-25aaZJSr317vsUd9j8Tuty6GtM/edit?gid=1392388858#gid=1392388858",
          desc: "Tra cứu VSO DMS cũ mã N508"
        },
        {
          name: "VSO DMS cũ N529",
          slug: "/dmscuN529",
          path: "https://docs.google.com/spreadsheets/d/1Jm7xzVgkA6oeYoR3ZYCceff49FYlLkEW-NSYAYaIKkA/edit?gid=348891491#gid=348891491",
          desc: "Tra cứu VSO DMS cũ mã N529"
        },
        {
          name: "Claim DMS cũ N508",
          slug: "/claimdmscu",
          path: "https://docs.google.com/spreadsheets/d/14lO7XQTZSnQcxwghvAVxo1HbUNl10v05BSNpw0u5KmY/edit?gid=1913575993#gid=1913575993",
          desc: "Tra cứu Claim trên DMS cũ mã N508"
        },
        {
          name: "Claim DMS cũ N529",
          slug: "/claimdmscuN529",
          path: "https://docs.google.com/spreadsheets/d/1UP4vKTTSOD9AawOY85bpFUcf2xjZ-CRI3TfINeqT0xs/edit?gid=129104083#gid=129104083",
          desc: "Tra cứu Claim trên DMS cũ mã N529"
        }
      ]
    }
  ]
};
