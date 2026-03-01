export interface MethodDetail {
  title: string;
  content: string[];
}

export interface TeachingMethod {
  id: string;
  category: 'reading' | 'writing' | 'speakingListening';
  title: string;
  generalGuidance: string;
  details: MethodDetail[];
}

export const teachingMethods: TeachingMethod[] = [
  {
    id: 'reading-method',
    category: 'reading',
    title: 'Phương pháp dạy Đọc',
    generalGuidance: 'Mục đích chủ yếu của dạy đọc là giúp học sinh biết đọc và tự đọc được văn bản; thông qua đó bồi dưỡng, giáo dục phẩm chất, nhân cách.',
    details: [
      {
        title: 'Dạy đọc hiểu văn bản nói chung',
        content: [
          'Yêu cầu học sinh đọc trực tiếp toàn bộ văn bản.',
          'Chú ý quan sát các yếu tố hình thức của văn bản để có ấn tượng chung và tóm tắt nội dung.',
          'Tổ chức cho học sinh tìm kiếm, phát hiện, phân tích, suy luận ý nghĩa các thông tin, thông điệp, quan điểm.',
          'Hướng dẫn học sinh liên hệ, so sánh giữa các văn bản, kết nối văn bản với bối cảnh lịch sử, văn hoá, xã hội.',
          'Kết nối văn bản với trải nghiệm cá nhân để hiểu sâu hơn giá trị của văn bản.'
        ]
      },
      {
        title: 'Dạy đọc hiểu văn bản văn học',
        content: [
          'Giải mã văn bản theo quy trình từ tri nhận văn bản ngôn từ đến khám phá thế giới hình tượng nghệ thuật.',
          'Kĩ năng tìm kiếm, diễn giải mối quan hệ giữa cái "toàn thể" và chi tiết "bộ phận".',
          'Kích hoạt việc đọc tích cực, sáng tạo ở chủ thể đọc.',
          'Phát huy vai trò "đồng sáng tạo" trong tiếp nhận tác phẩm.',
          'Sử dụng các kĩ thuật: đọc diễn cảm, đọc phân vai, kể chuyện, đóng vai giải quyết tình huống, diễn kịch.',
          'Sử dụng phiếu ghi chép, phiếu học tập, nhật kí đọc sách.'
        ]
      }
    ]
  },
  {
    id: 'writing-method',
    category: 'writing',
    title: 'Phương pháp dạy Viết',
    generalGuidance: 'Mục đích của dạy viết là rèn luyện tư duy và cách viết, qua đó giáo dục phẩm chất và phát triển nhân cách học sinh.',
    details: [
      {
        title: 'Yêu cầu chung',
        content: [
          'Chú trọng tạo ra ý tưởng và trình bày ý tưởng mạch lạc, sáng tạo, có sức thuyết phục.',
          'Hướng dẫn học sinh các bước tạo lập văn bản: Chuẩn bị -> Tìm ý -> Lập dàn ý -> Viết bài -> Chỉnh sửa.',
          'Phân tích mẫu các kiểu văn bản để nắm đặc điểm và quy trình.',
          'Sử dụng câu hỏi giúp học sinh xác định mục đích và nội dung viết.'
        ]
      },
      {
        title: 'Dạy viết ở THCS và THPT',
        content: [
          'Thu thập thông tin từ nhiều nguồn: tài liệu in, Internet, phỏng vấn, thực tế.',
          'Thảo luận, phân tích tiêu chí đánh giá bài viết.',
          'Tự chỉnh sửa và trao đổi trong nhóm để hoàn thiện.',
          'Rèn luyện tạo lập văn bản điện tử và văn bản đa phương thức.',
          'Thực hành viết từng phần: mở bài, kết bài, hoặc một số đoạn trong thân bài.'
        ]
      }
    ]
  },
  {
    id: 'speaking-listening-method',
    category: 'speakingListening',
    title: 'Phương pháp dạy Nói và Nghe',
    generalGuidance: 'Giúp học sinh có khả năng diễn đạt, trình bày bằng ngôn ngữ nói rõ ràng, tự tin; có khả năng hiểu đúng; biết tôn trọng người nói, người nghe.',
    details: [
      {
        title: 'Dạy Nói',
        content: [
          'Hướng dẫn quan sát, phân tích mẫu.',
          'Quy trình chuẩn bị bài thuyết trình và trình bày trước nhóm, tổ, lớp.',
          'Quy trình chuẩn bị và tham gia thảo luận, tranh luận.'
        ]
      },
      {
        title: 'Dạy Nghe',
        content: [
          'Hướng dẫn cách nắm bắt nội dung nghe.',
          'Cách hiểu và đánh giá quan điểm, ý định của người nói.',
          'Cách kiểm tra những thông tin chưa rõ.',
          'Thái độ nghe tích cực và tôn trọng những ý kiến khác biệt.'
        ]
      },
      {
        title: 'Nói nghe tương tác',
        content: [
          'Biết lắng nghe và đặt câu hỏi để hiểu nội dung.',
          'Biết nói theo lượt lời trong hội thoại.',
          'Sử dụng các phương tiện nghe nhìn khác để hỗ trợ lời trình bày miệng.'
        ]
      }
    ]
  }
];
