export interface SimAnalysisResult {
  number: string;
  pattern: string;
  price: {
    vip: number;
    market: number;
    fast: number;
    trend: { day: number; price: number }[];
  };
  fengShuiScore: number;
  aiEvaluation: string;
}

export function detectPattern(number: string): string {
  if (!number) return "CHƯA XÁC ĐỊNH";

  if (number.includes("9999999")) return "THẤT QUÝ 9 - CỬU ĐỈNH THIÊN VƯƠNG";
  if (number.includes("8888888")) return "THẤT * PHẤT * QUÝ 8 - ĐẠI PHÁT";
  if (number.includes("888888")) return "LỤC QUÝ 8 - ĐẠI PHÁT";
  if (number.includes("999999")) return "LỤC QUÝ 9 - TRƯỜNG CỬU";
  if (number.includes("11111")) return "NGŨ QUÝ 1 - NHẤT TRỤ KÌNH THIÊN";
  if (number.includes("5679")) return "SẢNH TIẾN THẦN TÀI LỚN";
  if (number.includes("0333") && number.includes("13579")) return "TAM HOA 3 KẾT HỢP TIẾN LẺ THẦN TÀI";
  if (number.includes("13579")) return "SẢNH TIẾN LẺ - THẦN TÀI TRỢ LỰC";
  if (number.includes("687979")) return "LỘC PHÁT THẦN TÀI LỚN KÉP";
  if (number.includes("6868")) return "LỘC PHÁT KÉP";
  if (number.includes("7979")) return "THẦN TÀI LỚN";
  if (number.includes("3939")) return "THẦN TÀI NHỎ";
  if (number.includes("6789")) return "SẢNH RỒNG TIẾN";
  if (number.includes("8888")) return "TỨ QUÝ 8";
  if (number.includes("9999")) return "TỨ QUÝ 9";
  if (number.includes("333")) return "TAM HOA 3 - TAM TÀI";
  
  if (number.startsWith("090") || number.startsWith("091")) {
    return "SỐ CỔ VIP";
  }

  return "SIM ĐẸP PHONG THỦY";
}

export function estimatePrice(number: string): { vip: number; market: number; fast: number; trend: { day: number; price: number }[] } {
  let vip = 7000000;
  let market = 3500000;
  let fast = 2000000;

  if (number.includes("9999999")) {
    vip = 3000000000;
    market = 2500000000;
    fast = 1800000000;
  } else if (number.includes("888888") || number.includes("999999")) {
    vip = 1500000000;
    market = 1200000000;
    fast = 900000000;
  } else if (number.includes("11111")) {
    vip = 150000000;
    market = 140000000;
    fast = 125000000;
  } else if (number.includes("687979") || number.includes("797979") || number.includes("686868")) {
    vip = 55000000;
    market = 40000000;
    fast = 35000000;
  } else if (number.includes("0333") && number.includes("13579")) {
    vip = 35000000;
    market = 25500000;
    fast = 18000000;
  } else if (number.includes("13579")) {
    vip = 25000000;
    market = 15000000;
    fast = 10000000;
  } else if (number.includes("6789")) {
    vip = 30000000;
    market = 22000000;
    fast = 15000000;
  } else if (number.includes("8888") || number.includes("9999")) {
    vip = 25000000;
    market = 18000000;
    fast = 12000000;
  } else if (number.includes("6868") || number.includes("7979")) {
    vip = 15000000;
    market = 10000000;
    fast = 7000000;
  }

  // Bonus for old prefixes
  if (number.startsWith("090") || number.startsWith("091") || number.startsWith("098")) {
    vip = Math.floor(vip * 1.5);
    market = Math.floor(market * 1.5);
    fast = Math.floor(fast * 1.5);
  }

  // Simulate real-time API market connection & 30-day trend
  const trend = [];
  let currentSimPrice = market * 0.8; // start from 30 days ago at 80% valuation roughly
  for (let i = 1; i <= 30; i++) {
    // Add random daily noise between -2% to +3.5%
    const noise = Math.random() * 0.055 - 0.02;
    currentSimPrice = currentSimPrice * (1 + noise);
    trend.push({ day: i, price: Math.round(currentSimPrice) });
  }
  // Ensure the last day converges precisely to current market price
  trend[29].price = market;

  return { vip, market, fast, trend };
}

export function calculateFengShui(number: string, birthDate?: string): number {
  if (!number) return 0;
  
  // Base random score for mockup purposes, but deterministic based on number length
  let score = 70 + (number.length % 10); 
  
  if (number.includes("68")) score += 5;
  if (number.includes("79")) score += 5;
  if (number.includes("39")) score += 5;
  if (number.includes("88")) score += 3;
  if (number.includes("99")) score += 3;
  if (number.includes("13579")) score += 10;
  if (number.includes("333")) score += 5;

  if (score > 100) score = 99; // Cap at 99

  return score;
}

export function formatCurrency(amount: number): string {
  return amount.toLocaleString("vi-VN") + " VNĐ";
}

export function generateEvaluation(number: string, score: number): string {
  if (!number) return '';

  const pattern = detectPattern(number);

  let luxuryLevel = "";
  let bossLevel = "";
  let rarity = "";
  let energy = "";
  let business = "";
  let spiritual = "";
  let market = "";

  // =========================
  // ĐỘ VIP
  // =========================

  if (number.includes("9999999") || number.includes("8888888")) {

      luxuryLevel = `
      Đây là cấp độ SIM THẤT QUÝ tối thượng.
      Trong thế giới sim số đẹp Việt Nam, dòng số này được xem là biểu tượng
      của giới siêu giàu, đại gia bất động sản, chủ tập đoàn và doanh nhân đỉnh cao.
      `;

      bossLevel = `
      Khi số này gọi tới đối tác, gần như người ta sẽ lập tức đánh giá
      chủ nhân là người có địa vị cực cao.
      Đây không còn là một số điện thoại,
      mà là biểu tượng quyền lực và đẳng cấp xã hội.
      `;

      rarity = `
      Xác suất xuất hiện tự nhiên của dạng số này cực kỳ hiếm.
      Gần như toàn bộ số thất quý đẹp đều đã nằm trong tay giới sưu tầm VIP.
      `;

      energy = `
      Dãy số mang năng lượng Đỉnh Thiên Vương / Đại Phát,
      tượng trưng cho quyền lực tối cao, sự sinh sôi nảy nở viên mãn,
      trường tồn, uy danh, tài lộc cực thịnh.
      `;
  }

  else if(number.includes("888888") || number.includes("999999")){

      luxuryLevel = `
      Đây là SIM LỤC QUÝ thuộc hàng siêu VIP.
      Sự lặp lại 6 lần tạo ra trường năng lượng bùng nổ,
      càng nhiều số lặp thì vượng khí càng mạnh.
      `;

      bossLevel = `
      Chủ nhân sử dụng số này thường được đánh giá là người thành công,
      có tiềm lực tài chính,
      kinh doanh lớn,
      làm ăn thuận lợi.
      `;

      rarity = `
      Sim lục quý đẹp hiện nay gần như không còn xuất hiện ngoài thị trường phổ thông.
      Giá trị tăng mạnh theo thời gian vì giới doanh nhân cực kỳ săn đón.
      `;

      energy = `
      Dãy số tạo ra trường năng lượng phát triển liên tục,
      tượng trưng cho phát tài,
      phát lộc,
      phát triển sự nghiệp mạnh mẽ.
      `;
  }

  else if(number.includes("11111")){

      luxuryLevel = `
      Đây là SIM NGŨ QUÝ 1 thuộc hàng siêu VIP hạng sang.
      Sự lặp lại 5 lần của con số 1 (Nhất) Thể hiện sự độc tôn, duy nhất,
      "Nhất Trụ Kình Thiên" vững vàng, bản lĩnh đứng đầu.
      `;

      bossLevel = `
      Khẳng định vị thế quyền lực tuyệt đối "Top 1" của người dẫn đầu.
      Chủ nhân của dãy số là người có bản lĩnh xuất chúng, quyết đoán,
      sinh ra để làm người tiên phong và lãnh đạo kiệt xuất.
      `;

      rarity = `
      Sim ngũ quý có giá trị đắt đỏ (hàng trăm triệu) trên thị trường, rất hiếm người sở hữu.
      Thể hiện đẳng cấp không thể chối cãi của giới tinh hoa.
      `;

      energy = `
      Trường năng lượng của ngũ quý 1 hội tụ luồng sinh khí khổng lồ,
      tượng trưng cho sự khởi đầu mỹ mãn, quyền uy vạn đại và vị trí độc tôn.
      `;
  }

  else if(number.includes("687979") || number.includes("797979") || number.includes("686868")){

      luxuryLevel = `
      Đây là dòng SIM LỘC PHÁT THẦN TÀI KÉP thuộc hàng xuất sắc.
      Sự lặp lại của các cặp số sinh tài lớn bậc nhất trong phong thủy.
      `;

      bossLevel = `
      Khẳng định vị thế và uy tín tuyệt đối của người làm kinh doanh lớn,
      tạo sự tin tưởng tuyệt đối từ đối tác trên thương trường.
      `;

      rarity = `
      Cấu trúc siêu đẹp "Lộc Phát - Thần Tài" lặp lại rất khan hiếm và đắt đỏ,
      mức giá trị luôn tăng trưởng do giới kinh doanh lớn không ngừng ráo riết theo đuổi.
      `;

      energy = `
      Trường năng lượng của thế vô địch Thần Tài giúp chiêu tài kích lộc,
      hô biến cơ hội thành tiền bạc thực tế, công việc kinh doanh hanh thông vô hạn.
      `;
  }

  else if(number.includes("6789") || number.includes("13579") || number.includes("5679")){

      luxuryLevel = `
      Đây là dạng SỐ TIẾN CỰC ĐẸP (Sảnh Tiến Rồng / Tiến Thần Tài).
      Dãy số đi lên liên tục thể hiện sự thăng tiến,
      phát triển,
      đi lên không ngừng.
      `;

      bossLevel = `
      Người sở hữu sim tiến thường mang khí chất doanh nhân,
      có chí tiến thủ mạnh,
      dễ tạo uy tín với khách hàng và đối tác.
      `;

      rarity = `
      Các dạng sảnh tiến đẹp luôn có tính thanh khoản cao,
      rất dễ mua bán trong giới chơi sim.
      `;

      energy = `
      Năng lượng phong thủy của sim tiến tượng trưng cho
      con đường công danh mở rộng,
      tiền tài tăng trưởng,
      vận khí đi lên.
      `;
  }

  else{

      luxuryLevel = `
      Đây là số sim có cấu trúc hài hòa,
      mang năng lượng phong thủy đẹp
      và có giá trị nhận diện thương hiệu cá nhân rất tốt.
      `;

      bossLevel = `
      Một số điện thoại đẹp luôn giúp chủ nhân tạo được ấn tượng mạnh hơn
      khi giao tiếp với khách hàng và đối tác.
      `;

      rarity = `
      Sim có độ dễ nhớ cao,
      cấu trúc logic,
      giúp tăng giá trị sử dụng lâu dài.
      `;

      energy = `
      Dãy số mang năng lượng cân bằng,
      tạo cảm giác ổn định,
      thu hút may mắn và tài lộc.
      `;
  }

  // =========================
  // NHÀ MẠNG
  // =========================

  if(number.startsWith("09") || number.startsWith("03")){

      market = `
      Đây là đầu số thuộc nhóm nhà mạng lớn tại Việt Nam,
      được thị trường đánh giá rất cao về thương hiệu và độ uy tín.
      `;
  } else {
      market = `
      Đầu số phong thủy thế hệ mới, có độ chuyển đổi thương hiệu tốt.
      `;
  }

  if(number.startsWith("086")){

      market += `
      Đầu số 086 được xem là đầu số PHÁT LỘC VIP,
      cực kỳ được giới kinh doanh yêu thích.
      `;
  }

  if(number.startsWith("088")){

      market += `
      Đầu số 088 tượng trưng SONG PHÁT,
      rất hợp với doanh nhân và giới đầu tư.
      `;
  }

  if(number.startsWith("089")){

      market += `
      Đầu số 089 mang ý nghĩa ĐẠI PHÁT TRƯỜNG CỬU,
      thuộc nhóm đầu số phong thủy cao cấp.
      `;
  }

  // =========================
  // PHONG THỦY
  // =========================

  if(score >= 90){

      spiritual = `
      Điểm phong thủy của sim đạt cấp độ cực cao.
      Đây là dạng số hội tụ đủ:
      Thiên khí,
      Địa khí,
      Nhân khí.
      Rất phù hợp làm số điện thoại gắn bó lâu dài.
      `;
  }

  else if(score >= 80){

      spiritual = `
      Sim có năng lượng phong thủy mạnh,
      rất phù hợp cho kinh doanh,
      giao tiếp,
      xây dựng thương hiệu cá nhân.
      `;
  }

  else{

      spiritual = `
      Sim có phong thủy khá ổn định,
      dễ sử dụng lâu dài và tạo cảm giác an tâm.
      `;
  }

  // =========================
  // KẾT LUẬN SIÊU VIP
  // =========================

  business = `
  Trong thế giới sim số đẹp,
  người sở hữu số VIP thường tạo được cảm giác:
  uy tín,
  thành công,
  đẳng cấp,
  chuyên nghiệp hơn rất nhiều.

  Một số điện thoại đẹp không chỉ là phương tiện liên lạc,
  mà còn giống như:
  danh thiếp quyền lực,
  thương hiệu cá nhân,
  tài sản sưu tầm,
  và biểu tượng địa vị xã hội.

  Đặc biệt với giới doanh nhân,
  bất động sản,
  showroom,
  tài chính,
  crypto,
  luxury,
  thì SIM VIP gần như là một phần hình ảnh thương hiệu.
  `;

  return `
    DẠNG SIM:
    ${pattern}

    -----------------------------------------

    ${luxuryLevel}

    -----------------------------------------

    ${bossLevel}

    -----------------------------------------

    ${rarity}

    -----------------------------------------

    ${energy}

    -----------------------------------------

    ${market}

    -----------------------------------------

    ${spiritual}

    -----------------------------------------

    ${business}

    =========================================
    ĐÁNH GIÁ TỔNG THỂ TỪ AI
    =========================================

    Đây là số sim có:
    ✔ Giá trị nhận diện uy tín cao
    ✔ Độ hiếm tốt
    ✔ Năng lượng phong thủy luân chuyển mạnh
    ✔ Dễ tạo đẳng cấp cá nhân
    ✔ Có giá trị đầu tư sưu tầm sinh lời lâu dài
    ✔ Có tính thanh khoản tốt trên thị trường

    Chủ nhân phù hợp:
    - Doanh nhân
    - Chủ showroom
    - Nhà đầu tư
    - Người xây dựng thương hiệu cá nhân
    - Người chơi sim cao cấp
    - Người yêu phong thủy và tài lộc
  `;
}
