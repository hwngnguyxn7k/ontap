/**
 * Danh sách các môn học hiển thị trên trang chủ (home.html).
 * Để thêm môn học mới sau này:
 * 1. Tạo file dữ liệu câu hỏi trong ./js/data/<mon>-data.js
 * 2. Tạo file HTML tương ứng (nhân bản từ pl-shtt.html)
 * 3. Thêm 1 object mới vào mảng SUBJECTS bên dưới.
 */
window.SUBJECTS = [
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
