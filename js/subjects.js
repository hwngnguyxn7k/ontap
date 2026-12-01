/**
 * Danh sách các môn học hiển thị trên trang chủ (home.html).
 * Để thêm môn học mới sau này:
 * 1. Tạo file dữ liệu câu hỏi trong ./js/data/<mon>-data.js
 * 2. Tạo file HTML tương ứng (nhân bản từ triet.html hoặc pl-shtt.html)
 * 3. Thêm 1 object mới vào mảng SUBJECTS bên dưới.
 */
window.SUBJECTS = [
  {
    id: 'triet',
    code: 'MLN',
    title: 'Triết Học Mác – Lênin',
    subtitle: 'Đề cương gốc & 4 phần bổ sung',
    description:
      'Ngân hàng câu hỏi trắc nghiệm theo từng chương, hỗ trợ lọc câu sai, đánh dấu sao và thi thử bấm giờ.',
    href: './triet.html',
    totalQuestions: 300,
    partsCount: 5,
    examLabel: '40 câu • 60 phút',
    practiceKey: 'triet_hoc_300_practice_v2',
    historyKey: 'triet_hoc_300_exam_history_v2',
    tone: 'ocean',
    tags: ['Đề cương gốc', '4 phần bổ sung']
  },
  {
    id: 'pl-shtt',
    code: 'PL & SHTT',
    title: 'Pháp Luật Đại Cương & SHTT',
    subtitle: '10 chuyên đề pháp luật trọng tâm',
    description:
      'Bao gồm Nhà nước & Pháp luật, Hiến pháp, Hành chính, Hình sự, Dân sự, HNGĐ, Lao động, Sở hữu trí tuệ, Thương mại, Đất đai.',
    href: './pl-shtt.html',
    totalQuestions: 239,
    partsCount: 10,
    examLabel: '40 câu • 60 phút',
    practiceKey: 'pl_shtt_239_practice_v1',
    historyKey: 'pl_shtt_239_exam_history_v1',
    tone: 'forest',
    tags: ['10 phần', 'Sở hữu trí tuệ']
  }
];
