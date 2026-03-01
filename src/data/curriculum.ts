export interface CurriculumSubSection {
  subtitle: string;
  items: string[];
}

export interface CurriculumSection {
  title: string;
  subsections: CurriculumSubSection[];
}

export interface GradeData {
  grade: number;
  reading: CurriculumSection[];
  writing: CurriculumSection[];
  speakingListening: CurriculumSection[];
  vietnameseKnowledge: string[];
  literatureKnowledge: string[];
  suggestedTexts: string[];
}

export const curriculumData: GradeData[] = [
  {
    grade: 6,
    reading: [
      { 
        title: "Văn bản văn học", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nêu được ấn tượng chung về văn bản; nhận biết được các chi tiết tiêu biểu, đề tài, câu chuyện, nhân vật trong tính chỉnh thể tác phẩm.", "Nhận biết được chủ đề của văn bản.", "Nhận biết được tình cảm, cảm xúc của người viết thể hiện qua ngôn ngữ văn bản.", "Tóm tắt được văn bản một cách ngắn gọn."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết được một số yếu tố của truyện truyền thuyết, cổ tích, đồng thoại như: cốt truyện, nhân vật, lời người kể chuyện và lời nhân vật.", "Nhận biết và phân tích được đặc điểm nhân vật thể hiện qua hình dáng, cử chỉ, hành động, ngôn ngữ, ý nghĩ của nhân vật.", "Nhận biết được người kể chuyện ngôi thứ nhất và người kể chuyện ngôi thứ ba.", "Nhận biết được số tiếng, số dòng, vần, nhịp của thơ lục bát.", "Nhận biết và bước đầu nhận xét được nét độc đáo của bài thơ thể hiện qua từ ngữ, hình ảnh, biện pháp tu từ.", "Nhận biết và nêu được tác dụng của các yếu tố tự sự và miêu tả trong thơ.", "Nhận biết được hình thức ghi chép, cách kể sự việc, người kể chuyện ngôi thứ nhất của hồi kí hoặc du kí."] },
          { subtitle: "Liên hệ, so sánh, kết nối", items: ["Nhận biết được những điểm giống nhau và khác nhau giữa hai nhân vật trong hai văn bản.", "Nêu được bài học về cách nghĩ và cách ứng xử của cá nhân do văn bản đã đọc gợi ra."] },
          { subtitle: "Đọc mở rộng", items: ["Trong 1 năm học, đọc tối thiểu 35 văn bản văn học (bao gồm cả văn bản được hướng dẫn đọc trên mạng Internet) có thể loại và độ dài tương đương với các văn bản đã học.", "Học thuộc lòng một số đoạn thơ, bài thơ yêu thích trong chương trình."] }
        ]
      },
      { 
        title: "Văn bản nghị luận", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nhận biết được các ý kiến, lí lẽ, bằng chứng trong văn bản; chỉ ra được mối liên hệ giữa các ý kiến, lí lẽ, bằng chứng.", "Tóm tắt được các nội dung chính trong một văn bản nghị luận có nhiều đoạn."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết được đặc điểm nổi bật của văn bản nghị luận."] },
          { subtitle: "Liên hệ, so sánh, kết nối", items: ["Nhận ra được ý nghĩa của vấn đề đặt ra trong văn bản đối với suy nghĩ, tình cảm của bản thân."] }
        ]
      },
      { 
        title: "Văn bản thông tin", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nhận biết được các chi tiết trong văn bản; chỉ ra được mối liên hệ giữa các chi tiết, dữ liệu với thông tin cơ bản của văn bản.", "Tóm tắt được các ý chính của mỗi đoạn trong một văn bản thông tin có nhiều đoạn."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết và hiểu được tác dụng của nhan đề, sa pô, đề mục, chữ đậm, số thứ tự và dấu đầu dòng trong văn bản.", "Nhận biết được văn bản thuật lại một sự kiện, nêu được mối quan hệ giữa đặc điểm văn bản với mục đích của nó.", "Nhận biết được cách triển khai văn bản thông tin theo trật tự thời gian và theo quan hệ nhân quả."] },
          { subtitle: "Liên hệ, so sánh, kết nối", items: ["Nhận biết được vai trò của các phương tiện giao tiếp phi ngôn ngữ (hình ảnh, số liệu,...).", "Chỉ ra được những vấn đề đặt ra trong văn bản có liên quan đến suy nghĩ và hành động của bản thân."] }
        ]
      }
    ],
    writing: [
      { 
        title: "Quy trình viết", 
        subsections: [
          { subtitle: "Các bước", items: ["Biết viết văn bản bảo đảm các bước: chuẩn bị trước khi viết (xác định đề tài, mục đích, thu thập tư liệu); tìm ý và lập dàn ý; viết bài; xem lại và chỉnh sửa, rút kinh nghiệm."] }
        ]
      },
      { 
        title: "Thực hành viết", 
        subsections: [
          { subtitle: "Kiểu văn bản", items: ["Viết được bài văn kể lại một trải nghiệm của bản thân; dùng người kể chuyện ngôi thứ nhất chia sẻ trải nghiệm và thể hiện cảm xúc trước sự việc được kể.", "Viết được bài văn kể lại một truyền thuyết hoặc cổ tích.", "Viết được bài văn tả cảnh sinh hoạt.", "Bước đầu biết làm bài thơ lục bát; viết đoạn văn ghi lại cảm xúc của mình sau khi đọc một bài thơ lục bát.", "Bước đầu biết viết bài văn trình bày ý kiến về một hiện tượng mà mình quan tâm: nêu được vấn đề và suy nghĩ của người viết, đưa ra được lí lẽ và bằng chứng để làm sáng tỏ cho ý kiến của mình.", "Bước đầu biết viết văn bản thuyết minh thuật lại một sự kiện.", "Viết được biên bản ghi chép đúng quy cách, nêu đầy đủ các nội dung chính về một vụ việc hay một cuộc họp, cuộc thảo luận.", "Tóm tắt được nội dung chính của một số văn bản đơn giản đã đọc bằng sơ đồ."] }
        ]
      }
    ],
    speakingListening: [
      { 
        title: "Nói", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Kể được một trải nghiệm đáng nhớ đối với bản thân, thể hiện cảm xúc và suy nghĩ về trải nghiệm đó.", "Kể được một truyền thuyết hoặc cổ tích một cách sinh động, biết sử dụng các yếu tố hoang đường, kì ảo để tăng tính hấp dẫn trong khi kể.", "Trình bày được ý kiến về một vấn đề trong đời sống."] }
        ]
      },
      { 
        title: "Nghe", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Tóm tắt được nội dung trình bày của người khác."] }
        ]
      },
      { 
        title: "Nói nghe tương tác", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Biết tham gia thảo luận trong nhóm nhỏ về một vấn đề cần có giải pháp thống nhất, biết đặt câu hỏi và trả lời, biết nêu một vài đề xuất dựa trên các ý tưởng được trình bày trong quá trình thảo luận."] }
        ]
      }
    ],
    vietnameseKnowledge: ["Từ đơn và từ phức, từ ghép và từ láy", "Từ đa nghĩa và từ đồng âm", "Nghĩa của một số thành ngữ thông dụng", "Nghĩa của một số yếu tố Hán Việt thông dụng (ví dụ: bất, phi) và nghĩa của những từ có yếu tố Hán Việt đó", "Các thành phần chính của câu: mở rộng thành phần chính của câu bằng cụm từ", "Trạng ngữ: đặc điểm, chức năng liên kết câu", "Công dụng của dấu chấm phẩy (đánh dấu ranh giới giữa các bộ phận trong một chuỗi liệt kê phức tạp); dấu ngoặc kép (đánh dấu cách hiểu một từ ngữ không theo nghĩa thông thường)", "Biện pháp tu từ ẩn dụ, hoán dụ: đặc điểm và tác dụng", "Đoạn văn và văn bản: đặc điểm và chức năng", "Lựa chọn từ ngữ và một số cấu trúc câu phù hợp với việc thể hiện nghĩa của văn bản"],
    literatureKnowledge: ["Tính biểu cảm của văn bản văn học", "Chi tiết và mối liên hệ giữa các chi tiết trong văn bản văn học", "Đề tài, chủ đề của văn bản; tình cảm, cảm xúc của người viết", "Các yếu tố: cốt truyện, nhân vật, lời người kể chuyện và lời nhân vật trong truyền thuyết, cổ tích, đồng thoại", "Người kể chuyện ngôi thứ nhất và người kể chuyện ngôi thứ ba", "Các yếu tố hình thức của thơ lục bát: số tiếng, số dòng, vần, nhịp", "Nhan đề, dòng thơ, khổ thơ, vần, nhịp, ngôn từ và tác dụng của các yếu tố đó trong bài thơ", "Yếu tố tự sự, miêu tả trong thơ", "Hình thức ghi chép, cách kể sự việc, người kể chuyện ngôi thứ nhất trong hồi kí hoặc du kí"],
    suggestedTexts: ["Truyền thuyết, cổ tích, đồng thoại, truyện ngắn", "Thơ, thơ lục bát", "Hồi kí hoặc du kí", "Nghị luận xã hội", "Nghị luận văn học", "Văn bản thuật lại một sự kiện", "Biên bản ghi chép", "Sơ đồ tóm tắt nội dung"]
  },
  {
    grade: 7,
    reading: [
      { 
        title: "Văn bản văn học", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nêu được ấn tượng chung về văn bản; nhận biết được các chi tiết tiêu biểu, đề tài, câu chuyện, nhân vật trong tính chỉnh thể của tác phẩm.", "Nhận biết được chủ đề, thông điệp mà văn bản muốn gửi đến người đọc.", "Nhận biết được tình cảm, cảm xúc của người viết thể hiện qua ngôn ngữ văn bản.", "Tóm tắt được văn bản một cách ngắn gọn."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết được một số yếu tố của tục ngữ: số lượng câu, chữ, vần.", "Nhận biết được một số yếu tố của truyện ngụ ngôn và truyện khoa học viễn tưởng như: đề tài, sự kiện, tình huống, cốt truyện, nhân vật không gian, thời gian.", "Nhận biết được tính cách nhân vật thể hiện qua cử chỉ, hành động, lời thoại; qua ý nghĩ của các nhân vật khác trong truyện; qua lời người kể chuyện.", "Nhận biết và nêu được tác dụng của việc thay đổi kiểu người kể chuyện (ngôi thứ nhất và ngôi thứ ba).", "Nhận biết và nhận xét được nét độc đáo của bài thơ thể hiện qua từ ngữ, hình ảnh, vần, nhịp, biện pháp tu từ.", "Nhận biết được chất trữ tình, cái tôi, ngôn ngữ của tuỳ bút, tản văn."] },
          { subtitle: "Liên hệ, so sánh, kết nối", items: ["Nêu được những trải nghiệm trong cuộc sống giúp bản thân hiểu thêm về nhân vật, sự việc trong tác phẩm văn học.", "Thể hiện được thái độ đồng tình hoặc không đồng tình với thái độ, tình cảm và cách giải quyết vấn đề của tác giả."] }
        ]
      },
      { 
        title: "Văn bản nghị luận", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nhận biết được các ý kiến, lí lẽ, bằng chứng trong văn bản; chỉ ra mối liên hệ giữa các ý kiến, lí lẽ, bằng chứng.", "Xác định được mục đích và nội dung chính của văn bản."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết được đặc điểm của văn bản nghị luận về một vấn đề đời sống và nghị luận phân tích một tác phẩm văn học."] }
        ]
      },
      { 
        title: "Văn bản thông tin", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nhận biết được thông tin cơ bản của văn bản.", "Nhận biết được vai trò của các chi tiết trong việc thể hiện thông tin cơ bản của văn bản."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết được đặc điểm văn bản giới thiệu một quy tắc hoặc luật lệ trong trò chơi hay hoạt động.", "Nhận biết và hiểu được tác dụng của cước chú, tài liệu tham khảo trong văn bản thông tin.", "Nhận biết được cách triển khai các ý tưởng và thông tin trong văn bản (trật tự thời gian, quan hệ nhân quả, mức độ quan trọng)."] }
        ]
      }
    ],
    writing: [
      { 
        title: "Thực hành viết", 
        subsections: [
          { subtitle: "Kiểu văn bản", items: ["Viết được bài văn kể lại sự việc có thật liên quan đến nhân vật hoặc sự kiện lịch sử; bài viết có sử dụng các yếu tố miêu tả.", "Viết được bài văn biểu cảm (về con người hoặc sự việc).", "Bước đầu biết làm một bài thơ bốn chữ hoặc năm chữ; viết đoạn văn ghi lại cảm xúc của mình sau khi đọc một bài thơ bốn, năm chữ.", "Bước đầu biết viết bài văn nghị luận về một vấn đề trong đời sống trình bày rõ vấn đề và ý kiến.", "Bước đầu biết viết bài phân tích đặc điểm nhân vật trong một tác phẩm văn học.", "Bước đầu biết viết văn bản thuyết minh về một quy tắc hay luật lệ trong trò chơi hay hoạt động.", "Viết được văn bản tường trình rõ ràng, đầy đủ, đúng quy cách."] }
        ]
      }
    ],
    speakingListening: [
      { 
        title: "Nói", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Trình bày được ý kiến về một vấn đề đời sống, nêu rõ ý kiến và các lí lẽ, bằng chứng thuyết phục.", "Biết kể một truyện cười. Biết sử dụng và thưởng thức những cách nói thú vị, dí dỏm, hài hước.", "Giải thích được quy tắc hoặc luật lệ trong một trò chơi hay hoạt động."] }
        ]
      },
      { 
        title: "Nghe", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Tóm tắt được các ý chính do người khác trình bày."] }
        ]
      }
    ],
    vietnameseKnowledge: ["Thành ngữ và tục ngữ: đặc điểm và chức năng", "Thuật ngữ: đặc điểm và chức năng", "Nghĩa của một số yếu tố Hán Việt thông dụng (ví dụ: quốc, gia) và nghĩa của những từ có yếu tố Hán Việt đó", "Ngữ cảnh và nghĩa của từ trong ngữ cảnh", "Số từ, phó từ: đặc điểm và chức năng", "Các thành phần chính và thành phần trạng ngữ trong câu: mở rộng thành phần chính và trạng ngữ bằng cụm từ", "Công dụng của dấu chấm lửng", "Biện pháp tu từ nói quá, nói giảm nói tránh", "Liên kết và mạch lạc của văn bản"],
    literatureKnowledge: ["Giá trị nhận thức của văn học", "Đề tài và chủ đề của văn bản; mối liên hệ giữa chi tiết với chủ đề", "Hình thức của tục ngữ", "Đề tài, sự kiện, tình huống, cốt truyện, không gian, thời gian, nhân vật của truyện ngụ ngôn và truyện khoa học viễn tưởng", "Người kể chuyện ngôi thứ nhất và người kể chuyện ngôi thứ ba; tác dụng của mỗi kiểu người kể chuyện", "Yếu tố hình thức của thơ bốn, năm chữ: số lượng câu, chữ, vần, nhịp", "Chất trữ tình, cái tôi, ngôn ngữ của tuỳ bút, tản văn"],
    suggestedTexts: ["Tục ngữ", "Ngụ ngôn", "Truyện ngắn", "Khoa học viễn tưởng", "Thơ bốn chữ, năm chữ", "Tuỳ bút, tản văn", "Nghị luận xã hội", "Nghị luận văn học", "Văn bản giới thiệu quy tắc hoặc luật lệ", "Văn bản tường trình"]
  },
  {
    grade: 8,
    reading: [
      { 
        title: "Văn bản văn học", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nêu được nội dung bao quát của văn bản; nhận biết được các chi tiết tiêu biểu, đề tài, câu chuyện, nhân vật.", "Nhận biết và phân tích được chủ đề, tư tưởng, thông điệp mà văn bản muốn gửi đến người đọc.", "Nhận biết và phân tích được tình cảm, cảm xúc, cảm hứng chủ đạo của người viết."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết và phân tích được vai trò của tưởng tượng trong tiếp nhận văn bản văn học.", "Nhận biết được một số yếu tố của truyện cười, truyện lịch sử như: cốt truyện, bối cảnh, nhân vật, ngôn ngữ.", "Nhận biết và phân tích được cốt truyện đơn tuyến và cốt truyện đa tuyến.", "Nhận biết và phân tích được tác dụng của một số thủ pháp nghệ thuật chính của thơ trào phúng.", "Nhận biết được một số yếu tố thi luật của thơ thất ngôn bát cú và thơ tứ tuyệt luật Đường.", "Nhận biết và phân tích được một số yếu tố của hài kịch như: xung đột, hành động, nhân vật, lời thoại."] }
        ]
      },
      { 
        title: "Văn bản nghị luận", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nhận biết được luận đề, luận điểm, lí lẽ và bằng chứng tiêu biểu trong văn bản.", "Phân tích được mối liên hệ giữa luận đề, luận điểm, lí lẽ và bằng chứng."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Phân biệt được lí lẽ, bằng chứng khách quan với ý kiến, đánh giá chủ quan của người viết."] }
        ]
      },
      { 
        title: "Văn bản thông tin", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Phân tích được thông tin cơ bản của văn bản.", "Phân tích được vai trò của các chi tiết trong việc thể hiện thông tin cơ bản của văn bản."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết và phân tích được đặc điểm của một số kiểu văn bản thông tin: giải thích hiện tượng tự nhiên; giới thiệu cuốn sách hoặc bộ phim.", "Nhận biết và phân tích được cách trình bày thông tin (trật tự thời gian, quan hệ nhân quả, so sánh và đối chiếu)."] }
        ]
      }
    ],
    writing: [
      { 
        title: "Thực hành viết", 
        subsections: [
          { subtitle: "Kiểu văn bản", items: ["Viết được bài văn kể lại một chuyến đi hay một hoạt động xã hội đã để lại cho bản thân nhiều suy nghĩ và tình cảm sâu sắc.", "Bước đầu biết làm một bài thơ tự do (sáu, bảy chữ). Viết được đoạn văn ghi lại cảm nghĩ về một bài thơ tự do.", "Viết được văn bản nghị luận về một vấn đề của đời sống, trình bày rõ vấn đề và ý kiến (đồng tình hay phản đối).", "Viết được bài phân tích một tác phẩm văn học: nêu được chủ đề; dẫn ra và phân tích được tác dụng của một vài nét đặc sắc về nghệ thuật.", "Viết được văn bản thuyết minh giải thích một hiện tượng tự nhiên hoặc giới thiệu một cuốn sách.", "Viết được văn bản kiến nghị về một vấn đề đời sống."] }
        ]
      }
    ],
    speakingListening: [
      { 
        title: "Nói", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Trình bày được ý kiến về một vấn đề xã hội; nêu rõ ý kiến và các luận điểm; sử dụng lí lẽ và bằng chứng thuyết phục.", "Biết trình bày bài giới thiệu ngắn về một cuốn sách: cung cấp thông tin quan trọng nhất; nêu được đề tài hay chủ đề và một số nét đặc sắc về nghệ thuật."] }
        ]
      },
      { 
        title: "Nghe", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Nghe và tóm tắt được nội dung thuyết trình của người khác.", "Nắm bắt được nội dung chính mà nhóm đã trao đổi, thảo luận và trình bày lại được nội dung đó."] }
        ]
      }
    ],
    vietnameseKnowledge: ["Nghĩa của một số thành ngữ và tục ngữ tương đối thông dụng", "Sắc thái nghĩa của từ ngữ và việc lựa chọn từ ngữ", "Từ tượng hình và từ tượng thanh: đặc điểm và tác dụng", "Nghĩa của một số yếu tố Hán Việt thông dụng (ví dụ: vô, hữu)", "Trợ từ, thán từ: đặc điểm và chức năng", "Thành phần biệt lập trong câu: đặc điểm và chức năng", "Câu kể, câu hỏi, câu khiến, câu cảm; câu khẳng định và câu phủ định", "Biện pháp tu từ đảo ngữ, câu hỏi tu từ", "Nghĩa tường minh và nghĩa hàm ẩn của câu", "Các đoạn văn diễn dịch, quy nạp, song song, phối hợp"],
    literatureKnowledge: ["Tưởng tượng trong tác phẩm văn học", "Nhan đề và cách đặt nhan đề văn bản", "Đề tài và chủ đề, cách xác định chủ đề; kết cấu", "Cốt truyện, bối cảnh, nhân vật, ngôn ngữ trong truyện cười, truyện lịch sử", "Cốt truyện đơn tuyến và cốt truyện đa tuyến", "Các thủ pháp nghệ thuật chính của thơ trào phúng", "Thi luật của thơ thất ngôn bát cú và thơ tứ tuyệt luật Đường", "Yếu tố hình thức của một bài thơ: từ ngữ, hình ảnh, bố cục, mạch cảm xúc", "Xung đột, hành động, nhân vật, lời thoại, thủ pháp trào phúng trong hài kịch"],
    suggestedTexts: ["Truyện cười", "Truyện ngắn", "Truyện lịch sử", "Thơ trào phúng", "Thơ Đường luật", "Thơ sáu, bảy chữ", "Hài kịch", "Nghị luận xã hội", "Nghị luận văn học", "Văn bản thuyết minh giải thích hiện tượng tự nhiên", "Văn bản giới thiệu một cuốn sách", "Văn bản kiến nghị"]
  },
  {
    grade: 9,
    reading: [
      { 
        title: "Văn bản văn học", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nêu được nội dung bao quát của văn bản; bước đầu biết phân tích các chi tiết tiêu biểu, đề tài, câu chuyện, nhân vật trong tính chỉnh thể.", "Nhận biết và phân tích được chủ đề, tư tưởng, thông điệp.", "Nhận biết và phân tích được tình cảm, cảm xúc, cảm hứng chủ đạo của người viết."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết và phân tích được mối quan hệ giữa nội dung và hình thức của văn bản văn học.", "Nhận biết và phân tích được một số yếu tố của truyện thơ Nôm như: cốt truyện, nhân vật, lời thoại.", "Nhận biết và phân tích được một số yếu tố trong truyện truyền kì, truyện trinh thám như: không gian, thời gian, chi tiết, cốt truyện, nhân vật chính.", "Nhận biết và phân biệt được lời người kể chuyện và lời nhân vật; lời đối thoại và lời độc thoại.", "Nhận biết và phân tích được một số yếu tố về thi luật của thơ song thất lục bát.", "Nhận biết và phân tích được nét độc đáo về hình thức của bài thơ thể hiện qua bố cục, kết cấu, ngôn ngữ, biện pháp tu từ.", "Nhận biết và phân tích được một số yếu tố của bi kịch như: xung đột, hành động, cốt truyện, nhân vật, lời thoại."] }
        ]
      },
      { 
        title: "Văn bản nghị luận", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nhận biết và phân tích được luận đề, luận điểm, lí lẽ và bằng chứng tiêu biểu.", "Phân tích được mối liên hệ giữa luận đề, luận điểm, lí lẽ và bằng chứng.", "Biết nhận xét, đánh giá tính chất đúng và sai của vấn đề đặt ra trong văn bản."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết và đánh giá được cách thuyết phục thường dùng trong quảng cáo thương mại.", "Phân biệt được cách trình bày vấn đề khách quan và cách trình bày chủ quan."] }
        ]
      },
      { 
        title: "Văn bản thông tin", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Phân tích được thông tin cơ bản của văn bản; giải thích được ý nghĩa của nhan đề.", "Đánh giá được vai trò của các chi tiết quan trọng trong văn bản."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết và phân tích được đặc điểm của văn bản giới thiệu một danh lam thắng cảnh hoặc di tích lịch sử, bài phỏng vấn.", "Nhận biết và phân tích được tác dụng của cách trình bày thông tin (trật tự thời gian, quan hệ nhân quả, các đối tượng phân loại, so sánh và đối chiếu)."] }
        ]
      }
    ],
    writing: [
      { 
        title: "Thực hành viết", 
        subsections: [
          { subtitle: "Kiểu văn bản", items: ["Viết được một truyện kể sáng tạo, có thể mô phỏng một truyện đã đọc; sử dụng các yếu tố miêu tả và biểu cảm.", "Bước đầu biết làm một bài thơ tám chữ. Viết được đoạn văn ghi lại cảm nghĩ về một bài thơ tám chữ.", "Viết được một bài văn nghị luận về một vấn đề cần giải quyết; trình bày được giải pháp khả thi và có sức thuyết phục.", "Viết được một văn bản nghị luận phân tích một tác phẩm văn học: phân tích nội dung chủ đề, những nét đặc sắc về hình thức nghệ thuật.", "Viết được bài thuyết minh về một danh lam thắng cảnh hay một di tích lịch sử, có sử dụng các sơ đồ, bảng biểu, hình ảnh minh hoạ.", "Viết được một quảng cáo hoặc tờ rơi về một sản phẩm hay một hoạt động."] }
        ]
      }
    ],
    speakingListening: [
      { 
        title: "Nói", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Biết kể một câu chuyện tưởng tượng (có bối cảnh, nhân vật, cốt truyện,...).", "Trình bày được ý kiến về một sự việc có tính thời sự.", "Thuyết minh được về một danh lam thắng cảnh hay một di tích lịch sử, có sử dụng các sơ đồ, bảng biểu, hình ảnh minh hoạ."] }
        ]
      },
      { 
        title: "Nghe", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Nghe và nhận biết được tính thuyết phục của một ý kiến; chỉ ra được những hạn chế như lập luận thiếu logic, bằng chứng chưa đủ."] }
        ]
      }
    ],
    vietnameseKnowledge: ["Sự khác biệt về nghĩa của một số yếu tố Hán Việt dễ gây nhầm lẫn", "Điển tích, điển cố: đặc điểm và tác dụng", "Nghĩa và cách dùng tên viết tắt các tổ chức quốc tế quan trọng", "Biến đổi và mở rộng cấu trúc câu (thay đổi trật tự thành phần, thêm thành phần phụ,...)", "Lựa chọn câu đơn – câu ghép, các kiểu câu ghép, các kết từ để nối các vế câu ghép", "Câu rút gọn và câu đặc biệt: đặc điểm và chức năng", "Biện pháp tu từ chơi chữ, điệp thanh và điệp vần", "Sự khác nhau giữa cách dẫn trực tiếp và cách dẫn gián tiếp; cách dùng dấu câu khi dẫn"],
    literatureKnowledge: ["Nội dung và hình thức văn bản văn học", "Cảm hứng chủ đạo và tư tưởng của tác phẩm", "Cốt truyện, nhân vật; lời thoại trong truyện thơ Nôm", "Không gian, thời gian, chi tiết, cốt truyện, nhân vật chính, lời người kể chuyện trong truyện truyền kì và truyện trinh thám", "Lời người kể chuyện và lời nhân vật; lời đối thoại và lời độc thoại", "Thơ song thất lục bát: khổ thơ, số chữ, số dòng, vần, nhịp", "Xung đột, hành động, cốt truyện, nhân vật, lời thoại trong kịch bản văn học (bi kịch)", "Sơ giản về lịch sử văn học và vai trò của lịch sử văn học trong đọc hiểu văn bản"],
    suggestedTexts: ["Truyện truyền kì, truyện trinh thám", "Thơ song thất lục bát", "Truyện thơ Nôm", "Thơ tám chữ", "Bi kịch", "Nghị luận xã hội", "Nghị luận văn học", "Văn bản giới thiệu danh lam thắng cảnh hoặc di tích lịch sử", "Bài phỏng vấn"]
  },
  {
    grade: 10,
    reading: [
      { 
        title: "Văn bản văn học", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Biết nhận xét nội dung bao quát của văn bản; biết phân tích các chi tiết tiêu biểu, đề tài, câu chuyện, nhân vật và mối quan hệ của chúng.", "Phân tích và đánh giá được chủ đề, tư tưởng, thông điệp.", "Phân tích và đánh giá được tình cảm, cảm xúc, cảm hứng chủ đạo. Phát hiện được các giá trị đạo đức, văn hoá."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết và phân tích được một số yếu tố của sử thi, truyện thần thoại như: không gian, thời gian, cốt truyện, nhân vật, lời người kể chuyện và lời nhân vật.", "Nhận biết và phân tích được một số yếu tố của truyện như: nhân vật, câu chuyện, người kể chuyện ngôi thứ 3 (toàn tri) và người kể chuyện ngôi thứ nhất (hạn tri), điểm nhìn.", "Phân tích và đánh giá được giá trị thẩm mĩ của một số yếu tố trong thơ như từ ngữ, hình ảnh, vần, nhịp, đối, chủ thể trữ tình, nhân vật trữ tình.", "Nhận biết và phân tích được một số yếu tố của văn bản chèo hoặc tuồng như: đề tài, tính vô danh, tích truyện, nhân vật, lời thoại, phương thức lưu truyền."] },
          { subtitle: "Liên hệ, so sánh, kết nối", items: ["Vận dụng được những hiểu biết về tác giả Nguyễn Trãi để đọc hiểu một số tác phẩm của tác giả này.", "Nhận biết và phân tích được bối cảnh lịch sử – văn hoá được thể hiện trong văn bản văn học.", "Liên hệ để thấy được một số điểm gần gũi về nội dung giữa các tác phẩm văn học thuộc hai nền văn hoá khác nhau."] }
        ]
      },
      { 
        title: "Văn bản nghị luận", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nhận biết và phân tích được nội dung của luận đề, luận điểm, lí lẽ và bằng chứng tiêu biểu.", "Xác định được ý nghĩa của văn bản. Phân tích được mối quan hệ giữa các luận điểm, lí lẽ và bằng chứng; vai trò của chúng trong việc thể hiện nội dung chính."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết và phân tích được cách sắp xếp, trình bày luận điểm, lí lẽ và bằng chứng của tác giả."] }
        ]
      },
      { 
        title: "Văn bản thông tin", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Biết suy luận và phân tích mối liên hệ giữa các chi tiết và vai trò của chúng trong việc thể hiện thông tin chính.", "Phân tích và đánh giá được đề tài, thông tin cơ bản, cách đặt nhan đề; nhận biết được mục đích của người viết."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết được một số dạng văn bản thông tin tổng hợp: thuyết minh có lồng ghép một hay nhiều yếu tố như miêu tả, tự sự, biểu cảm, nghị luận.", "Nhận biết và phân tích được sự kết hợp giữa phương tiện giao tiếp ngôn ngữ và các phương tiện giao tiếp phi ngôn ngữ."] }
        ]
      }
    ],
    writing: [
      { 
        title: "Thực hành viết", 
        subsections: [
          { subtitle: "Kiểu văn bản", items: ["Viết được một văn bản nghị luận về một vấn đề xã hội; trình bày rõ quan điểm và hệ thống các luận điểm; có cấu trúc chặt chẽ; sử dụng các bằng chứng thuyết phục.", "Viết được một văn bản nghị luận phân tích, đánh giá một tác phẩm văn học: chủ đề, những nét đặc sắc về hình thức nghệ thuật.", "Viết được một bài luận thuyết phục người khác từ bỏ một thói quen hay một quan niệm.", "Viết được một bài luận về bản thân.", "Viết được bản nội quy hoặc bản hướng dẫn ở nơi công cộng.", "Viết được báo cáo kết quả nghiên cứu về một vấn đề, có sử dụng trích dẫn, cước chú và các phương tiện hỗ trợ phù hợp."] }
        ]
      }
    ],
    speakingListening: [
      { 
        title: "Nói", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Biết thuyết trình về một vấn đề xã hội có sử dụng kết hợp phương tiện ngôn ngữ với các phương tiện giao tiếp phi ngôn ngữ.", "Trình bày được báo cáo về một kết quả nghiên cứu hay hoạt động trải nghiệm.", "Biết giới thiệu, đánh giá về nội dung và nghệ thuật của một tác phẩm văn học (theo lựa chọn cá nhân)."] }
        ]
      },
      { 
        title: "Nghe", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Nghe và nắm bắt được nội dung thuyết trình, quan điểm của người nói. Biết nhận xét về nội dung và hình thức thuyết trình."] }
        ]
      }
    ],
    vietnameseKnowledge: ["Lỗi dùng từ và cách sửa", "Lỗi về trật tự từ và cách sửa", "Biện pháp tu từ chêm xen, liệt kê: đặc điểm và tác dụng", "Lỗi về liên kết đoạn văn và văn bản: dấu hiệu nhận biết và cách chỉnh sửa", "Cách đánh dấu phần bị tỉnh lược trong văn bản, cách chú thích trích dẫn và ghi cước chú", "Phương tiện giao tiếp phi ngôn ngữ: hình ảnh, số liệu, biểu đồ, sơ đồ,..."],
    literatureKnowledge: ["Cảm hứng chủ đạo của tác phẩm", "Câu chuyện, người kể chuyện ngôi thứ ba (toàn tri), người kể chuyện ngôi thứ nhất (hạn tri), điểm nhìn trong truyện", "Một số yếu tố của sử thi, truyện thần thoại: không gian, thời gian, cốt truyện, nhân vật, lời người kể chuyện và lời nhân vật; giá trị và sức sống của sử thi", "Giá trị thẩm mĩ của một số yếu tố hình thức trong thơ", "Một số yếu tố của kịch bản chèo hoặc tuồng dân gian: tính vô danh, đề tài, tích truyện, nhân vật, lời thoại, phương thức lưu truyền", "Bối cảnh lịch sử hoặc bối cảnh văn hoá, xã hội và tác phẩm"],
    suggestedTexts: ["Thần thoại", "Sử thi", "Truyện", "Thơ", "Chèo hoặc tuồng", "Nghị luận xã hội", "Nghị luận văn học", "Báo cáo nghiên cứu", "Nội quy, bản hướng dẫn"]
  },
  {
    grade: 11,
    reading: [
      { 
        title: "Văn bản văn học", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Phân tích được các chi tiết tiêu biểu, đề tài, câu chuyện, sự kiện, nhân vật và mối quan hệ của chúng; nhận xét được những chi tiết quan trọng.", "Phân tích và đánh giá được chủ đề, tư tưởng, thông điệp; phân biệt chủ đề chính, chủ đề phụ.", "Phân tích và đánh giá được tình cảm, cảm xúc, cảm hứng chủ đạo; phát hiện được các giá trị văn hoá, triết lí nhân sinh."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết và phân tích được một số đặc điểm cơ bản của ngôn ngữ văn học. Phân tích được tính đa nghĩa của ngôn từ.", "Nhận biết và phân tích được một số yếu tố của truyện thơ dân gian và truyện thơ Nôm: cốt truyện, nhân vật, người kể chuyện, độc thoại nội tâm, bút pháp miêu tả.", "Nhận biết và phân tích được một số yếu tố của truyện ngắn hiện đại: không gian, thời gian, câu chuyện, nhân vật, điểm nhìn, sự thay đổi điểm nhìn, sự nối kết.", "Nhận biết và phân tích được vai trò của yếu tố tượng trưng trong thơ. Đánh giá được giá trị thẩm mĩ của ngôn từ, cấu tứ, hình thức bài thơ.", "Nhận biết và phân tích được một số yếu tố của bi kịch: xung đột, hành động, lời thoại, nhân vật, cốt truyện, hiệu ứng thanh lọc.", "Nhận biết và phân tích được sự kết hợp giữa tự sự và trữ tình trong tùy bút hoặc tản văn; giữa hư cấu và phi hư cấu trong truyện kí."] },
          { subtitle: "Liên hệ, so sánh, kết nối", items: ["Vận dụng được những hiểu biết về tác giả Nguyễn Du để đọc hiểu một số tác phẩm của tác giả này.", "So sánh được hai văn bản văn học viết cùng đề tài ở các giai đoạn khác nhau; liên tưởng, mở rộng vấn đề.", "Phân tích được ý nghĩa hay tác động của văn bản văn học trong việc làm thay đổi suy nghĩ, tình cảm, cách nhìn của cá nhân."] }
        ]
      },
      { 
        title: "Văn bản nghị luận", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nhận biết và phân tích được nội dung của luận đề, các luận điểm, lí lẽ và bằng chứng tiêu biểu, độc đáo.", "Phân tích được mối quan hệ giữa các luận điểm, lí lẽ và bằng chứng; nhận biết và giải thích được sự phù hợp giữa nội dung nghị luận với nhan đề.", "Xác định được nội dung và ý nghĩa của văn bản. Nhận biết được mục đích, thái độ và tình cảm của người viết."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết và đánh giá được các lí lẽ và bằng chứng mà người viết sử dụng để bảo vệ quan điểm.", "Nhận biết và phân tích được vai trò của các yếu tố thuyết minh hoặc miêu tả, tự sự trong văn bản nghị luận."] }
        ]
      },
      { 
        title: "Văn bản thông tin", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Biết suy luận và phân tích mối liên hệ giữa các chi tiết và vai trò của chúng trong việc thể hiện thông tin chính.", "Phân tích và đánh giá được đề tài, thông tin cơ bản, cách đặt nhan đề; nhận biết được thái độ và quan điểm của người viết."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết được bố cục, mạch lạc của văn bản, cách trình bày dữ liệu, thông tin và đánh giá hiệu quả của chúng.", "Phân tích và đánh giá được tác dụng của các yếu tố hình thức (bao gồm phương tiện giao tiếp phi ngôn ngữ) để làm tăng hiệu quả biểu đạt."] }
        ]
      }
    ],
    writing: [
      { 
        title: "Thực hành viết", 
        subsections: [
          { subtitle: "Kiểu văn bản", items: ["Viết được văn bản nghị luận về một vấn đề xã hội; trình bày rõ quan điểm và hệ thống các luận điểm; cấu trúc chặt chẽ, có mở đầu và kết thúc gây ấn tượng.", "Viết được văn bản nghị luận về một tác phẩm văn học hoặc một bộ phim, bài hát, bức tranh, pho tượng; nêu và nhận xét về nội dung, nghệ thuật.", "Viết được bài thuyết minh có lồng ghép một hay nhiều yếu tố như miêu tả, tự sự, biểu cảm, nghị luận.", "Viết được báo cáo nghiên cứu về một vấn đề tự nhiên hoặc xã hội; biết sử dụng các thao tác cơ bản; biết trích dẫn, cước chú, lập danh mục tài liệu."] }
        ]
      }
    ],
    speakingListening: [
      { 
        title: "Nói", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Biết trình bày ý kiến đánh giá, bình luận một vấn đề xã hội; kết cấu bài có ba phần rõ ràng; có nêu và phân tích các ý kiến trái ngược.", "Biết giới thiệu một tác phẩm nghệ thuật theo lựa chọn cá nhân (văn học, điện ảnh, âm nhạc, hội hoạ).", "Trình bày được báo cáo kết quả nghiên cứu về một vấn đề đáng quan tâm; sử dụng kết hợp phương tiện ngôn ngữ với phương tiện phi ngôn ngữ."] }
        ]
      },
      { 
        title: "Nghe", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Nắm bắt được nội dung thuyết trình và quan điểm của người nói. Nêu được nhận xét, đánh giá về nội dung và cách thức thuyết trình."] }
        ]
      }
    ],
    vietnameseKnowledge: ["Cách giải thích nghĩa của từ", "Lỗi về thành phần câu và cách sửa", "Biện pháp tu từ lặp cấu trúc, đối: đặc điểm và tác dụng", "Một số hiện tượng phá vỡ những quy tắc ngôn ngữ thông thường: đặc điểm và tác dụng", "Đặc điểm cơ bản của ngôn ngữ viết và ngôn ngữ nói", "Phương tiện giao tiếp phi ngôn ngữ: hình ảnh, số liệu, biểu đồ, sơ đồ,..."],
    literatureKnowledge: ["Chủ thể sáng tạo, thái độ và tư tưởng của tác giả trong văn bản", "Văn bản có nhiều chủ đề, chủ đề chính và chủ đề phụ; tính dân tộc và tính nhân loại", "Đặc điểm của ngôn ngữ văn học và tính đa nghĩa của ngôn từ", "Đặc điểm của truyện thơ dân gian, truyện thơ Nôm, truyện ngắn hiện đại, bi kịch, kí", "Xung đột (mâu thuẫn) bên trong và xung đột bên ngoài", "Ý nghĩa, tác dụng của yếu tố tự sự trong thơ", "Vai trò của yếu tố tượng trưng trong thơ"],
    suggestedTexts: ["Sử thi, truyện ngắn và tiểu thuyết hiện đại", "Thơ, truyện thơ Nôm", "Bi kịch", "Truyện kí, tuỳ bút hoặc tản văn", "Nghị luận xã hội", "Nghị luận văn học", "Văn bản thông tin tổng hợp", "Báo cáo nghiên cứu"]
  },
  {
    grade: 12,
    reading: [
      { 
        title: "Văn bản văn học", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Phân tích được các chi tiết tiêu biểu, đề tài, câu chuyện, sự kiện, nhân vật; đánh giá được vai trò của những chi tiết quan trọng.", "Phân tích và đánh giá được chủ đề, tư tưởng, thông điệp; phân tích sự phù hợp giữa chủ đề, tư tưởng và cảm hứng chủ đạo.", "Phân tích và đánh giá được giá trị nhận thức, giáo dục và thẩm mĩ; phát hiện được các giá trị văn hoá, triết lí nhân sinh."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết được một số đặc điểm cơ bản của phong cách cổ điển, hiện thực và lãng mạn qua các tác phẩm tiêu biểu.", "Nhận biết và phân tích được một số yếu tố của truyện truyền kì; đánh giá vai trò của yếu tố kì ảo.", "Nhận biết và phân tích được một số yếu tố của tiểu thuyết (hiện đại, hậu hiện đại) như: ngôn ngữ, diễn biến tâm lí, hành động.", "Phân tích và đánh giá được sự phù hợp của người kể chuyện, điểm nhìn trong việc thể hiện chủ đề.", "Nhận biết và phân tích được một số yếu tố của thơ trữ tình hiện đại như: ngôn ngữ, hình tượng, biểu tượng, yếu tố tượng trưng, siêu thực.", "Nhận biết và phân tích được một số yếu tố của hài kịch: ngôn ngữ, xung đột, hành động, nhân vật, kết cấu, tình huống.", "Nhận biết và phân tích được một số yếu tố của phóng sự, nhật kí hoặc hồi kí: tính phi hư cấu và một số thủ pháp nghệ thuật."] },
          { subtitle: "Liên hệ, so sánh, kết nối", items: ["Vận dụng được những hiểu biết về tác giả Hồ Chí Minh để đọc hiểu một số tác phẩm của tác giả này.", "Nhận biết và phân tích được quan điểm của người viết về lịch sử, văn hoá.", "Vận dụng được kinh nghiệm đọc, trải nghiệm và kiến thức văn học để đánh giá, phê bình văn bản văn học."] }
        ]
      },
      { 
        title: "Văn bản nghị luận", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Nhận biết, phân tích được nội dung của luận đề, luận điểm, lí lẽ và bằng chứng tiêu biểu, độc đáo; đánh giá được mức độ phù hợp giữa nội dung và nhan đề.", "Biết tiếp nhận, đánh giá nội dung với tư duy phê phán; nhận biết được mục đích, quan điểm của người viết."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Phân tích và đánh giá được cách tác giả sử dụng một số thao tác nghị luận (chứng minh, giải thích, bình luận, so sánh, phân tích hoặc bác bỏ).", "Phân tích được các biện pháp tu từ, từ ngữ, câu khẳng định, phủ định và đánh giá hiệu quả của chúng.", "Nhận biết và phân tích được vai trò của cách lập luận và ngôn ngữ biểu cảm trong văn bản nghị luận."] }
        ]
      },
      { 
        title: "Văn bản thông tin", 
        subsections: [
          { subtitle: "Đọc hiểu nội dung", items: ["Biết suy luận và phân tích mối liên hệ giữa các chi tiết, dữ liệu và vai trò của chúng.", "Phân tích và đánh giá được đề tài, thông tin cơ bản, cách đặt nhan đề; đánh giá được thái độ và quan điểm của người viết."] },
          { subtitle: "Đọc hiểu hình thức", items: ["Nhận biết được bố cục, mạch lạc của văn bản; đánh giá được sự phù hợp giữa nội dung và nhan đề; đề xuất được các nhan đề khác.", "Đánh giá được cách chọn lọc, sắp xếp các thông tin. Phân biệt được dữ liệu sơ cấp và thứ cấp; nhận biết và đánh giá được tính mới mẻ, cập nhật, độ tin cậy."] }
        ]
      }
    ],
    writing: [
      { 
        title: "Thực hành viết", 
        subsections: [
          { subtitle: "Kiểu văn bản", items: ["Viết được một bài phát biểu trong lễ phát động một phong trào hoặc một hoạt động xã hội; trình bày rõ hệ thống luận điểm; có cấu trúc chặt chẽ.", "Viết được văn bản nghị luận về một vấn đề có liên quan đến tuổi trẻ.", "Viết được văn bản nghị luận so sánh, đánh giá hai tác phẩm văn học.", "Viết được văn bản dưới hình thức thư trao đổi công việc hoặc một vấn đề đáng quan tâm.", "Viết được báo cáo kết quả của bài tập dự án hay kết quả nghiên cứu về một vấn đề tự nhiên hoặc xã hội; có sử dụng sơ đồ, bảng biểu."] }
        ]
      }
    ],
    speakingListening: [
      { 
        title: "Nói", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Biết trình bày so sánh, đánh giá hai tác phẩm văn học.", "Biết thuyết trình về một vấn đề liên quan đến cơ hội và thách thức đối với đất nước.", "Biết trình bày báo cáo kết quả của bài tập dự án, sử dụng các phương tiện hỗ trợ phù hợp."] }
        ]
      },
      { 
        title: "Nghe", 
        subsections: [
          { subtitle: "Yêu cầu", items: ["Nắm bắt được nội dung và quan điểm của bài thuyết trình. Nhận xét, đánh giá được nội dung và cách thức thuyết trình."] }
        ]
      }
    ],
    vietnameseKnowledge: ["Giữ gìn và phát triển tiếng Việt", "Lỗi logic, lỗi câu mơ hồ và cách sửa", "Biện pháp tu từ nói mỉa, nghịch ngữ: đặc điểm và tác dụng", "Đặc điểm cơ bản của ngôn ngữ trang trọng và ngôn ngữ thân mật: hiểu và vận dụng", "Phương tiện giao tiếp phi ngôn ngữ: hình ảnh, số liệu, biểu đồ, sơ đồ,..."],
    literatureKnowledge: ["Chức năng nhận thức, giáo dục và thẩm mĩ của văn học", "Sự phù hợp giữa chủ đề, tư tưởng và cảm hứng chủ đạo", "Một số biểu hiện của phong cách nghệ thuật trong văn học dân gian, trung đại, hiện đại, xu hướng hiện thực và lãng mạn", "Diễn biến tâm lí của nhân vật và cách thức thể hiện tâm lí nhân vật của nhà văn", "Mối quan hệ của người kể chuyện, điểm nhìn trong việc thể hiện chủ đề của văn bản", "Sơ giản về lịch sử văn học và vai trò của kiến thức nền về lịch sử văn học trong đọc hiểu văn bản"],
    suggestedTexts: ["Truyện truyền kì, truyện ngắn và tiểu thuyết hiện đại", "Thơ trữ tình hiện đại", "Hài kịch", "Phóng sự, nhật kí hoặc hồi kí", "Nghị luận xã hội", "Nghị luận văn học", "Văn bản thông tin tổng hợp", "Báo cáo nghiên cứu, thư trao đổi công việc"]
  }
];
