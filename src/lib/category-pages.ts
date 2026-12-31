import type { Locale } from "./i18n";

interface CategoryCopy {
  /** Page title and H1, built around the phrase people search for. */
  title: string;
  description: string;
  intro: string;
}

interface CategoryPage {
  copy: Record<Locale, CategoryCopy>;
  /** Magazine stories shown under the list, in this order. */
  articles: string[];
}

/**
 * Categories with their own indexable page at /places/category/<category>.
 * A category left out here stays a plain filter of the directory.
 */
export const CATEGORY_PAGES: Record<string, CategoryPage> = {
  "korean-restaurant": {
    articles: [
      "pattaya-korean-restaurants-complete-guide",
      "pattaya-24h-late-night-korean-food-guide",
      "pattaya-korea-town-food-tour",
    ],
    copy: {
      ko: {
        title: "파타야 한식당 추천: 삼겹살·국밥·24시 맛집",
        description:
          "파타야 한식당을 지역, 가격대, 영업시간과 함께 모았습니다. 삼겹살과 갈비, 국밥, 24시간 해장집, 새벽 포차까지 한눈에 비교하세요.",
        intro:
          "파타야 한식당은 센트럴과 북부 파타야에 몰려 있습니다. 국밥이나 찌개 한 끼는 1인 200~400밧, 고기를 구우면 400~600밧 정도를 생각하면 됩니다.\n\n밤늦게 도착했거나 해장이 급하다면 24시간 여는 국밥집과 새벽까지 하는 포차도 있으니 영업시간을 먼저 확인하세요.",
      },
      en: {
        title: "Korean Restaurants in Pattaya: BBQ, Soups & Late-Night Spots",
        description:
          "Korean restaurants in Pattaya with area, price range and opening hours. Compare Korean BBQ, hearty soups, 24-hour kitchens and late-night pubs.",
        intro:
          "Most Korean restaurants in Pattaya are in the central and northern parts of the city. Expect about THB 200–400 per person for a soup or stew, and THB 400–600 for barbecue.\n\nArriving late? Several soup houses never close, and some pubs serve until the early morning, so check the hours on each card.",
      },
      th: {
        title: "ร้านอาหารเกาหลี พัทยา: ปิ้งย่าง ซุปร้อน และร้านเปิดดึก",
        description:
          "รวมร้านอาหารเกาหลีในพัทยา พร้อมย่าน ช่วงราคา และเวลาเปิดปิด ทั้งหมูย่างเกาหลี ซุปร้อน ร้านเปิด 24 ชั่วโมง และร้านนั่งดื่มถึงเช้ามืด",
        intro:
          "ร้านอาหารเกาหลีในพัทยาส่วนใหญ่อยู่แถวพัทยากลางและพัทยาเหนือ ซุปหรือสตูว์หนึ่งมื้อราว 200–400 บาทต่อคน ถ้าเป็นปิ้งย่างราว 400–600 บาท\n\nมาถึงดึกก็ไม่ต้องห่วง มีร้านซุปที่เปิด 24 ชั่วโมงและร้านนั่งดื่มที่เปิดถึงเช้ามืด ดูเวลาเปิดได้ที่การ์ดของแต่ละร้าน",
      },
      ja: {
        title: "パタヤの韓国料理おすすめ：焼肉・スープ・深夜営業の店",
        description:
          "パタヤの韓国料理店をエリア、価格帯、営業時間つきで紹介。サムギョプサルやカルビ、クッパ、24時間営業の店、深夜の居酒屋まで比較できます。",
        intro:
          "パタヤの韓国料理店はセントラルと北パタヤに集まっています。クッパやチゲなら1人200～400バーツ、焼肉なら400～600バーツほどが目安です。\n\n夜遅くに着いた日は、24時間営業のクッパ店や明け方まで開く居酒屋もあります。各店の営業時間を先に確認してください。",
      },
      zh: {
        title: "芭提雅韩国料理推荐：韩国烤肉、汤饭与深夜餐厅",
        description:
          "汇总芭提雅的韩国餐厅，附区域、价位和营业时间。烤五花肉、排骨、汤饭、24小时店和深夜酒馆，一页比较。",
        intro:
          "芭提雅的韩国餐厅主要集中在市中心和北芭提雅。汤饭或炖锅每人约200–400泰铢，烤肉约400–600泰铢。\n\n晚到也不用担心，有24小时营业的汤饭店，也有开到凌晨的酒馆，出发前先看看每家的营业时间。",
      },
    },
  },
  "thai-restaurant": {
    articles: [
      "pattaya-thai-food-10-beyond-pad-thai",
      "pattaya-seafood-ocean-view-thai-guide",
    ],
    copy: {
      ko: {
        title: "파타야 태국 음식 맛집 추천: 로컬 식당부터 오션뷰까지",
        description:
          "파타야 태국 음식 맛집을 지역과 가격대로 정리했습니다. 100밧대 로컬 식당, 24시간 식당, 연못 정원 레스토랑, 바다 전망 식당을 비교하세요.",
        intro:
          "가볍게 한 끼면 1인 200~400밧인 로컬 식당으로, 분위기를 내고 싶다면 바다가 보이는 프라탐낙 언덕 쪽으로 가보세요. 가족과 함께라면 연못과 정원이 있는 대형 식당이 편합니다.\n\n팟타이와 똠얌 다음에 뭘 시킬지 고민된다면 아래 매거진에서 메뉴부터 골라보세요.",
      },
      en: {
        title: "Thai Restaurants in Pattaya: Local Favourites to Sea Views",
        description:
          "Thai restaurants in Pattaya by area and price. Compare low-cost local kitchens, 24-hour spots, garden restaurants and sea-view tables.",
        intro:
          "For an easy meal, local kitchens run about THB 200–400 per person. For atmosphere, head to Pratumnak Hill, where several tables look out over the sea. Families tend to be comfortable at the large garden restaurants with ponds.\n\nNot sure what to order after pad thai? Start with the magazine story below.",
      },
      th: {
        title: "ร้านอาหารไทย พัทยา อร่อย บรรยากาศดี ตั้งแต่ร้านท้องถิ่นถึงวิวทะเล",
        description:
          "รวมร้านอาหารไทยในพัทยาแยกตามย่านและราคา ทั้งร้านท้องถิ่นราคาเบา ร้านเปิด 24 ชั่วโมง ร้านสวนริมบ่อปลา และร้านวิวทะเล",
        intro:
          "อยากกินง่าย ๆ ร้านท้องถิ่นอยู่ราว 200–400 บาทต่อคน ถ้าอยากได้บรรยากาศ ลองไปแถวเขาพระตำหนักที่มีร้านวิวทะเลหลายร้าน ส่วนครอบครัวใหญ่เหมาะกับร้านสวนที่มีบ่อปลาและที่นั่งกว้าง\n\nยังไม่รู้จะสั่งอะไร ดูเมนูแนะนำในแมกกาซีนด้านล่างได้เลย",
      },
      ja: {
        title: "パタヤのタイ料理レストランおすすめ：ローカル店から海の見える店まで",
        description:
          "パタヤのタイ料理レストランをエリアと価格帯で整理。手頃なローカル食堂、24時間営業の店、庭園レストラン、海の見える店を比較できます。",
        intro:
          "気軽な一食なら1人200～400バーツほどのローカル食堂へ。雰囲気を楽しむなら、海の見える店が多いプラタムナックの丘がおすすめです。家族連れには池や庭のある大型店が過ごしやすいでしょう。\n\nパッタイの次に何を頼むか迷ったら、下のマガジンからどうぞ。",
      },
      zh: {
        title: "芭提雅泰国菜餐厅推荐：从本地小馆到海景餐厅",
        description:
          "按区域和价位整理芭提雅泰国菜餐厅：平价本地小馆、24小时餐厅、庭院餐厅和海景餐厅，一页比较。",
        intro:
          "想简单吃一顿，本地小馆每人约200–400泰铢；想要氛围，可以去Pratumnak山一带，那里有好几家能看海的餐厅。带家人的话，有池塘和庭院的大型餐厅更舒服。\n\n吃过泰式炒河粉后不知道点什么？先看看下面的杂志文章。",
      },
    },
  },
  seafood: {
    articles: [
      "pattaya-seafood-ocean-view-thai-guide",
      "pattaya-naklua-one-day-food-course",
    ],
    copy: {
      ko: {
        title: "파타야 해산물 맛집 추천: 시푸드 뷔페부터 바다 앞 식당까지",
        description:
          "파타야 해산물 맛집을 좀티엔, 나끌루아, 워킹스트리트별로 비교하세요. 해산물 뷔페, 푸팟퐁커리, 새우구이 식당의 가격대와 영업시간을 정리했습니다.",
        intro:
          "해산물 식당은 지역마다 성격이 다릅니다. 좀티엔에는 400밧 안팎부터 시작하는 숯불구이 뷔페가 있고, 나끌루아에는 바다를 보며 먹는 식당이 많습니다. 워킹스트리트는 가격이 높은 대신 밤 분위기가 좋습니다.\n\n게와 랍스터는 무게로 계산하는 곳이 많으니 주문 전에 킬로당 가격을 꼭 확인하세요.",
      },
      en: {
        title: "Pattaya Seafood Restaurants: Buffets, Beachfront & Local Picks",
        description:
          "Seafood restaurants in Pattaya compared by area: Jomtien buffets, Naklua beachfront tables and Walking Street seafood halls, with prices and hours.",
        intro:
          "Each area has its own style. Jomtien has charcoal-grill buffets from around THB 400, Naklua has plenty of tables facing the sea, and Walking Street costs more but comes with the night-time buzz.\n\nCrab and lobster are often priced by weight, so ask for the price per kilo before you order.",
      },
      th: {
        title: "อาหารทะเล พัทยา: บุฟเฟ่ต์ซีฟู้ด ร้านริมทะเล และร้านท้องถิ่น",
        description:
          "รวมร้านอาหารทะเลพัทยาแยกตามย่าน จอมเทียน นาเกลือ และวอล์กกิ้งสตรีท พร้อมช่วงราคาและเวลาเปิด ทั้งบุฟเฟ่ต์และร้านริมทะเล",
        intro:
          "แต่ละย่านมีเสน่ห์ต่างกัน จอมเทียนมีบุฟเฟ่ต์ปิ้งย่างซีฟู้ดเริ่มราว 400 บาท นาเกลือมีร้านนั่งกินมองทะเลหลายร้าน ส่วนวอล์กกิ้งสตรีทราคาสูงกว่าแต่ได้บรรยากาศกลางคืน\n\nปูและล็อบสเตอร์มักคิดตามน้ำหนัก ถามราคาต่อกิโลก่อนสั่งทุกครั้ง",
      },
      ja: {
        title: "パタヤのシーフードレストランおすすめ：食べ放題から海辺の店まで",
        description:
          "パタヤのシーフードレストランをジョムティエン、ナクルア、ウォーキングストリート別に比較。食べ放題や海辺の店の価格帯と営業時間を掲載。",
        intro:
          "エリアごとに個性があります。ジョムティエンには400バーツ前後からの炭火焼き食べ放題、ナクルアには海を眺めて食べる店が多く、ウォーキングストリートは高めでも夜のにぎわいが魅力です。\n\nカニやロブスターは量り売りの店が多いので、注文前に1キロあたりの値段を確認しましょう。",
      },
      zh: {
        title: "芭提雅海鲜餐厅推荐：海鲜自助、海景餐厅与本地小馆",
        description:
          "按Jomtien、Naklua、步行街对比芭提雅海鲜餐厅，附价位和营业时间：海鲜自助、海边餐厅、本地人气店。",
        intro:
          "每个区域各有特点：Jomtien有约400泰铢起的炭烤海鲜自助，Naklua有不少看海用餐的店，步行街价格较高，但夜晚气氛十足。\n\n螃蟹和龙虾常按重量计价，点餐前请先问清每公斤的价格。",
      },
    },
  },
  "japanese-restaurant": {
    articles: ["pattaya-japanese-10-lunch-to-late-night"],
    copy: {
      ko: {
        title: "파타야 일식 맛집 추천: 스시·라멘·야키니쿠·이자카야",
        description:
          "파타야 일식 맛집을 메뉴와 가격대로 비교하세요. 가성비 스시와 라멘부터 야키니쿠, 이자카야, 오마카세까지 지역과 영업시간을 정리했습니다.",
        intro:
          "라멘이나 덮밥은 1인 200~400밧이면 충분하고, 와규 야키니쿠는 600밧대부터, 오마카세는 2,000밧 이상을 생각해야 합니다.\n\n센트럴 파타야에 가장 많이 모여 있고, 터미널21이 있는 북부 파타야에서는 쇼핑하다 들르기 좋습니다.",
      },
      en: {
        title: "Japanese Restaurants in Pattaya: Sushi, Ramen, Yakiniku & Izakaya",
        description:
          "Japanese restaurants in Pattaya compared by style and price, from good-value sushi and ramen to yakiniku, izakaya and omakase, with hours and areas.",
        intro:
          "Ramen or a rice bowl is about THB 200–400 per person, wagyu yakiniku starts from around THB 600, and omakase runs THB 2,000 or more.\n\nCentral Pattaya has the widest choice, while North Pattaya is handy if you are already shopping at Terminal 21.",
      },
      th: {
        title: "ร้านอาหารญี่ปุ่น พัทยา: ซูชิ ราเมง ยากินิกุ และอิซากายะ",
        description:
          "รวมร้านอาหารญี่ปุ่นในพัทยา เทียบตามประเภทและราคา ตั้งแต่ซูชิ ราเมงราคาเบา ไปจนถึงยากินิกุ อิซากายะ และโอมากาเสะ",
        intro:
          "ราเมงหรือข้าวหน้าต่าง ๆ อยู่ราว 200–400 บาทต่อคน ยากินิกุเนื้อวากิวเริ่มราว 600 บาท ส่วนโอมากาเสะ 2,000 บาทขึ้นไป\n\nพัทยากลางมีให้เลือกมากที่สุด ถ้าเดินเทอร์มินอล 21 อยู่แล้ว พัทยาเหนือก็แวะสะดวก",
      },
      ja: {
        title: "パタヤの日本食おすすめ：寿司・ラーメン・焼肉・居酒屋",
        description:
          "パタヤの日本食レストランをジャンルと価格帯で比較。手頃な寿司やラーメンから焼肉、居酒屋、おまかせまで、エリアと営業時間つきで紹介します。",
        intro:
          "ラーメンや丼は1人200～400バーツ、和牛焼肉は600バーツ前後から、おまかせは2,000バーツ以上が目安です。\n\n店が最も多いのはセントラルパタヤ。北パタヤはターミナル21での買い物ついでに寄るのに便利です。",
      },
      zh: {
        title: "芭提雅日本料理推荐：寿司、拉面、烤肉与居酒屋",
        description:
          "按类型和价位对比芭提雅日料店：平价寿司和拉面、和牛烤肉、居酒屋、Omakase，附区域和营业时间。",
        intro:
          "拉面或盖饭每人约200–400泰铢，和牛烤肉约600泰铢起，Omakase则要2,000泰铢以上。\n\n市中心选择最多；如果正好在Terminal 21购物，北芭提雅的店顺路又方便。",
      },
    },
  },
  "chinese-restaurant": {
    articles: ["pattaya-chinese-10-dim-sum-to-mala"],
    copy: {
      ko: {
        title: "파타야 중식당 추천: 마라·훠궈·딤섬 맛집",
        description:
          "파타야 중식당을 한곳에 모았습니다. 마라탕과 훠궈, 딤섬, 란저우 우육면까지 지역, 가격대, 영업시간을 비교하세요.",
        intro:
          "국수나 분식 한 그릇은 200밧 안팎, 훠궈는 1인 400밧대부터 시작합니다. 새벽까지 여는 훠궈집과 24시간 국숫집이 있어 늦은 밤에도 갈 곳이 있습니다.\n\n혼자라면 재료를 골라 담는 마라탕이나 국숫집이 편합니다.",
      },
      en: {
        title: "Chinese Restaurants in Pattaya: Hotpot, Mala & Dim Sum",
        description:
          "Chinese restaurants in Pattaya in one place. Compare hotpot, mala, dim sum and hand-pulled noodles by area, price and opening hours.",
        intro:
          "A bowl of noodles costs around THB 200, and hotpot starts from about THB 400 per person. Some hotpot places stay open into the early morning and a few noodle shops never close.\n\nEating alone? Pick-your-own mala bowls and noodle shops are the easiest choice.",
      },
      th: {
        title: "ร้านอาหารจีน พัทยา: หม้อไฟ หมาล่า และติ่มซำ",
        description:
          "รวมร้านอาหารจีนในพัทยา ทั้งหม้อไฟ หมาล่า ติ่มซำ และบะหมี่หลานโจว เทียบย่าน ราคา และเวลาเปิดปิดได้ในหน้าเดียว",
        intro:
          "บะหมี่หนึ่งชามราว 200 บาท หม้อไฟเริ่มประมาณ 400 บาทต่อคน มีทั้งร้านหม้อไฟที่เปิดถึงเช้ามืดและร้านบะหมี่ที่เปิด 24 ชั่วโมง\n\nถ้ามาคนเดียว หมาล่าแบบเลือกวัตถุดิบเองหรือร้านบะหมี่จะนั่งสบายที่สุด",
      },
      ja: {
        title: "パタヤの中華料理おすすめ：火鍋・麻辣・点心",
        description:
          "パタヤの中華料理店をまとめて紹介。火鍋、麻辣湯、点心、蘭州牛肉麺まで、エリア・価格帯・営業時間を比較できます。",
        intro:
          "麺類は1杯200バーツ前後、火鍋は1人400バーツ台から。明け方まで開く火鍋店や24時間営業の麺の店もあり、深夜でも困りません。\n\n一人なら、具材を選ぶ麻辣湯や麺の店が入りやすいでしょう。",
      },
      zh: {
        title: "芭提雅中餐厅推荐：火锅、麻辣烫与点心",
        description:
          "芭提雅中餐厅一页看全：火锅、麻辣烫、点心、兰州牛肉面，按区域、价位和营业时间比较。",
        intro:
          "一碗面约200泰铢，火锅每人约400泰铢起。有开到凌晨的火锅店，也有24小时营业的面馆，深夜也有地方吃。\n\n一个人的话，自选食材的麻辣烫或面馆最方便。",
      },
    },
  },
  restaurant: {
    articles: ["pattaya-steakhouse-complete-guide"],
    copy: {
      ko: {
        title: "파타야 스테이크 & 양식 맛집 추천",
        description:
          "파타야 스테이크 하우스와 양식 맛집을 가격대별로 비교하세요. 가성비 스테이크부터 와규, 드라이에이징, 파인다이닝까지 정리했습니다.",
        intro:
          "파타야는 스테이크를 비교적 부담 없이 즐길 수 있는 도시입니다. 펍이나 그릴 식당은 400밧대부터, 와규나 파인다이닝은 2,000밧 이상까지 폭이 넓습니다.\n\n센트럴 파타야에 가장 많고, 조용한 저녁을 원한다면 프라탐낙 언덕 쪽이 좋습니다.",
      },
      en: {
        title: "Pattaya Steakhouses & Western Restaurants",
        description:
          "Steakhouses and Western restaurants in Pattaya by price, from casual grills and pubs to wagyu, dry-aged cuts and fine dining.",
        intro:
          "Steak in Pattaya covers a wide range: pubs and grills start from around THB 400, while wagyu and fine dining can pass THB 2,000 per person.\n\nCentral Pattaya has the most choice. For a quieter dinner, look at Pratumnak Hill.",
      },
      th: {
        title: "ร้านสเต็ก พัทยา และร้านอาหารฝรั่งแนะนำ",
        description:
          "รวมร้านสเต็กและอาหารตะวันตกในพัทยาแยกตามราคา ตั้งแต่ร้านกริลล์และผับ ไปจนถึงเนื้อวากิว ดรายเอจ และไฟน์ไดนิ่ง",
        intro:
          "สเต็กในพัทยามีให้เลือกหลายระดับ ผับและร้านกริลล์เริ่มราว 400 บาท ส่วนวากิวหรือไฟน์ไดนิ่งอาจเกิน 2,000 บาทต่อคน\n\nพัทยากลางมีร้านมากที่สุด ถ้าอยากได้มื้อเย็นเงียบ ๆ ลองดูแถวเขาพระตำหนัก",
      },
      ja: {
        title: "パタヤのステーキハウス＆洋食レストランおすすめ",
        description:
          "パタヤのステーキハウスと洋食店を価格帯別に比較。気軽なグリルやパブから和牛、ドライエイジング、ファインダイニングまで紹介します。",
        intro:
          "パタヤのステーキは幅が広く、パブやグリルなら400バーツ台から、和牛やファインダイニングは1人2,000バーツを超えることもあります。\n\n店が多いのはセントラルパタヤ。静かな夕食ならプラタムナックの丘へ。",
      },
      zh: {
        title: "芭提雅牛排馆与西餐厅推荐",
        description:
          "按价位对比芭提雅牛排馆和西餐厅：平价烤肉馆、酒吧餐厅、和牛、干式熟成与精致餐饮。",
        intro:
          "芭提雅的牛排选择很宽：酒吧和烤肉馆约400泰铢起，和牛或精致餐饮每人可能超过2,000泰铢。\n\n市中心店最多；想安静吃顿晚餐，可以去Pratumnak山一带。",
      },
    },
  },
  cafe: {
    articles: ["pattaya-cafe-10-half-day-guide", "pattaya-rainy-day-soups-cafes"],
    copy: {
      ko: {
        title: "파타야 카페 추천: 오션뷰·감성·브런치 카페",
        description:
          "파타야 카페를 지역별로 모았습니다. 바다가 보이는 카페, 로스터리, 브런치와 디저트 카페를 가격대와 영업시간으로 비교하세요.",
        intro:
          "커피 한 잔은 대개 200밧을 넘지 않습니다. 센트럴 파타야에 가장 많지만, 시간이 있다면 좀티엔이나 나끌루아까지 나가볼 만합니다. 바다나 정원이 보이는 넓은 카페를 만나기 쉽습니다.\n\n문을 일찍 닫는 곳이 많으니 늦은 오후에 간다면 영업시간을 먼저 확인하세요.",
      },
      en: {
        title: "Pattaya Cafes: Sea Views, Brunch & Specialty Coffee",
        description:
          "Cafes in Pattaya by area. Compare sea-view cafes, roasteries, brunch spots and dessert cafes with price range and opening hours.",
        intro:
          "A coffee rarely costs more than THB 200. Central Pattaya has the most cafes, but Jomtien and Naklua are worth the ride for roomier places with sea or garden views.\n\nMany close early, so check the hours if you are heading out in the late afternoon.",
      },
      th: {
        title: "คาเฟ่ พัทยา: ติดทะเล บรันช์ และกาแฟสเปเชียลตี้",
        description:
          "รวมคาเฟ่พัทยาแยกตามย่าน ทั้งคาเฟ่วิวทะเล โรงคั่วกาแฟ ร้านบรันช์ และร้านขนม พร้อมช่วงราคาและเวลาเปิดปิด",
        intro:
          "กาแฟหนึ่งแก้วส่วนใหญ่ไม่เกิน 200 บาท พัทยากลางมีคาเฟ่มากที่สุด แต่ถ้ามีเวลา ลองไปจอมเทียนหรือนาเกลือ จะเจอร้านกว้าง ๆ ที่มองเห็นทะเลหรือสวน\n\nหลายร้านปิดเร็ว ถ้าจะไปช่วงบ่ายแก่ ๆ ดูเวลาเปิดปิดก่อนออกเดินทาง",
      },
      ja: {
        title: "パタヤのカフェおすすめ：海が見える店・ブランチ・自家焙煎",
        description:
          "パタヤのカフェをエリア別に紹介。海の見えるカフェ、ロースタリー、ブランチやスイーツの店を価格帯と営業時間で比較できます。",
        intro:
          "コーヒー1杯はたいてい200バーツ以内。数が多いのはセントラルパタヤですが、時間があればジョムティエンやナクルアへ。海や庭を眺められる広々とした店に出会えます。\n\n早く閉まる店も多いので、夕方に行くなら営業時間を先に確認しましょう。",
      },
      zh: {
        title: "芭提雅咖啡厅推荐：海景咖啡、早午餐与精品咖啡",
        description:
          "按区域整理芭提雅咖啡厅：海景咖啡馆、自家烘焙、早午餐和甜品店，附价位和营业时间。",
        intro:
          "一杯咖啡大多不超过200泰铢。市中心咖啡厅最多，但时间充裕的话，值得去Jomtien或Naklua，那里更容易遇到能看海或看花园的宽敞店面。\n\n不少店打烊较早，傍晚前往请先确认营业时间。",
      },
    },
  },
  "pool-villa": {
    articles: ["koh-larn-pool-villa-guide"],
    copy: {
      ko: {
        title: "파타야 풀빌라 추천: 가격대별 독채와 코란섬 숙소",
        description:
          "파타야 풀빌라를 가격과 위치로 비교하세요. 단체 여행에 맞는 시내 독채 풀빌라와 커플용 코란섬 빌라의 1박 요금, 시설을 정리했습니다.",
        intro:
          "먼저 인원부터 정하세요. 여럿이 함께라면 시내의 독채 풀빌라가 맞고, 1박 7,500~15,000밧 정도입니다. 둘이 조용히 쉬고 싶다면 코란섬 숙소가 1박 1,500~7,200밧 선입니다.\n\n요금은 날짜와 인원에 따라 달라집니다. 코란섬은 객실마다 개인 풀인지 공용 수영장인지 다르니 예약 전에 확인하세요.",
      },
      en: {
        title: "Pattaya Pool Villas: Private City Villas & Koh Larn Stays",
        description:
          "Pool villas in Pattaya compared by price and location: private city villas for groups and Koh Larn island villas for couples, with nightly rates.",
        intro:
          "Start with your group size. For a group, private villas in the city run about THB 7,500–15,000 a night. For a quiet stay for two, Koh Larn places range from about THB 1,500 to 7,200.\n\nRates change with dates and guests. On Koh Larn some rooms have a private pool and others share one, so confirm before booking.",
      },
      th: {
        title: "พูลวิลล่า พัทยา: บ้านพักส่วนตัวในเมืองและที่พักเกาะล้าน",
        description:
          "เทียบพูลวิลล่าพัทยาตามราคาและทำเล ทั้งบ้านทั้งหลังในเมืองสำหรับกลุ่มเพื่อน และที่พักเกาะล้านสำหรับคู่รัก พร้อมราคาต่อคืน",
        intro:
          "เริ่มจากจำนวนคนก่อน ถ้ามาเป็นกลุ่ม พูลวิลล่าทั้งหลังในเมืองอยู่ราว 7,500–15,000 บาทต่อคืน ถ้ามาสองคนอยากพักเงียบ ๆ ที่พักบนเกาะล้านอยู่ราว 1,500–7,200 บาท\n\nราคาเปลี่ยนตามวันและจำนวนคน ที่เกาะล้านบางห้องมีสระส่วนตัว บางแห่งใช้สระรวม ควรเช็กก่อนจอง",
      },
      ja: {
        title: "パタヤのプールヴィラおすすめ：市内の一棟貸しとラン島の宿",
        description:
          "パタヤのプールヴィラを料金と立地で比較。グループ向けの市内一棟貸しと、カップル向けのラン島ヴィラの1泊料金と設備をまとめました。",
        intro:
          "まずは人数から。グループなら市内の一棟貸しで1泊7,500～15,000バーツほど。二人で静かに過ごすなら、ラン島の宿が1泊1,500～7,200バーツほどです。\n\n料金は日程と人数で変わります。ラン島は専用プールの部屋と共用プールの宿があるので、予約前に確認してください。",
      },
      zh: {
        title: "芭提雅泳池别墅推荐：市区独栋与格兰岛住宿",
        description:
          "按价格和位置对比芭提雅泳池别墅：适合多人的市区独栋，以及适合情侣的格兰岛别墅，附每晚价格和设施。",
        intro:
          "先看人数。多人同行适合市区独栋别墅，每晚约7,500–15,000泰铢；两个人想安静度假，格兰岛的住宿每晚约1,500–7,200泰铢。\n\n价格随日期和人数变动。格兰岛有的房间带私人泳池，有的是公用泳池，预订前请确认。",
      },
    },
  },
  spa: {
    articles: ["pattaya-golf-healing-sauna-course"],
    copy: {
      ko: {
        title: "파타야 마사지 & 스파 추천: 가격과 영업시간",
        description:
          "파타야 마사지와 스파를 가격, 영업시간과 함께 비교하세요. 타이·발 마사지부터 한국식 세신 사우나까지 한눈에 정리했습니다.",
        intro:
          "발 마사지나 타이 마사지는 60분 300밧부터 있고, 한국식 세신은 2,300밧부터입니다. 라운딩이나 물놀이로 지친 날이라면 사우나와 세신을 함께 받는 것도 방법입니다.\n\n남성 전용으로 운영하는 곳이 있으니 커플이나 가족이라면 매장 소개를 먼저 확인하세요.",
      },
      en: {
        title: "Massage & Spa in Pattaya",
        description: "Massage and spa venues in Pattaya with prices and hours.",
        intro:
          "Foot and Thai massage start from around THB 300 for 60 minutes. Some venues are for men only, so check the details first.",
      },
      th: {
        title: "นวดและสปา พัทยา",
        description: "รวมร้านนวดและสปาในพัทยา พร้อมราคาและเวลาเปิดปิด",
        intro:
          "นวดเท้าและนวดไทยเริ่มราว 300 บาทต่อ 60 นาที บางร้านรับเฉพาะผู้ชาย ควรอ่านรายละเอียดก่อน",
      },
      ja: {
        title: "パタヤのマッサージ＆スパおすすめ：料金と営業時間",
        description:
          "パタヤのマッサージとスパを料金・営業時間つきで比較。タイ古式や足マッサージから韓国式あかすりサウナまで紹介します。",
        intro:
          "足マッサージやタイ古式は60分300バーツから、韓国式あかすりは2,300バーツからが目安です。ゴルフや海で疲れた日は、サウナとあかすりを組み合わせるのもおすすめ。\n\n男性専用の店もあるので、カップルや家族は各店の紹介を先に確認してください。",
      },
      zh: {
        title: "芭提雅按摩与水疗推荐：价格和营业时间",
        description:
          "对比芭提雅按摩和水疗店的价格与营业时间，从泰式按摩、足底按摩到韩式搓澡桑拿。",
        intro:
          "足底或泰式按摩60分钟约300泰铢起，韩式搓澡约2,300泰铢起。打完球或玩完水的日子，不妨把桑拿和搓澡一起安排上。\n\n部分店仅接待男性，情侣或家庭出行请先看店铺介绍。",
      },
    },
  },
  activity: {
    articles: [],
    copy: {
      ko: {
        title: "파타야 가볼만한 곳: 입장권 관광지·액티비티",
        description:
          "파타야 관광지와 액티비티를 지역, 영업시간, 요금과 함께 모았습니다. 농눅 빌리지, 진리의 성전, 워터파크, 동물원, 공연, 아이와 갈 곳까지 비교하세요.",
        intro:
          "파타야에는 정원·동물원·워터파크처럼 아이와 가기 좋은 곳부터 카바레 공연, 스카이다이빙 같은 어른용 체험까지 있습니다.\n\n사타힙과 시라차의 관광지는 시내에서 거리가 있으니 하루 일정으로 묶고, 입장 요금은 판매처와 시기에 따라 다르니 예매 전에 확인하세요.",
      },
      en: {
        title: "Things to Do in Pattaya: Attractions & Activities",
        description:
          "Pattaya attractions and activities with area, opening hours and prices: Nong Nooch garden, the Sanctuary of Truth, water parks, zoos, shows and places for children.",
        intro:
          "Pattaya ranges from gardens, zoos and water parks that suit children to cabaret shows and skydiving for adults.\n\nSights in Sattahip and Si Racha are a drive from the city, so plan a day for them. Ticket prices differ by seller and season, so check before booking.",
      },
      th: {
        title: "ที่เที่ยวพัทยา: สถานที่ท่องเที่ยวและกิจกรรม",
        description:
          "รวมที่เที่ยวและกิจกรรมในพัทยา พร้อมย่าน เวลาเปิด และราคา ทั้งสวนนงนุช ปราสาทสัจธรรม สวนน้ำ สวนสัตว์ โชว์ และที่เที่ยวสำหรับเด็ก",
        intro:
          "พัทยามีทั้งสวน สวนสัตว์ สวนน้ำที่เหมาะกับเด็ก ไปจนถึงคาบาเรต์โชว์และกระโดดร่มสำหรับผู้ใหญ่\n\nที่เที่ยวแถวสัตหีบและศรีราชาอยู่ห่างจากตัวเมือง ควรจัดเป็นทริปหนึ่งวัน ราคาตั๋วต่างกันตามผู้ขายและช่วงเวลา ควรตรวจก่อนจอง",
      },
      ja: {
        title: "パタヤ観光おすすめ：人気スポットとアクティビティ",
        description:
          "パタヤの観光地とアクティビティをエリア、営業時間、料金つきで紹介。ノンヌット、真理の聖域、ウォーターパーク、動物園、ショー、子連れスポットまで。",
        intro:
          "パタヤには庭園、動物園、ウォーターパークなど子連れ向きの場所から、キャバレーショーやスカイダイビングまであります。\n\nサッタヒープやシラチャは市内から距離があるので一日かけて。料金は販売元や時期で違うため予約前に確認してください。",
      },
      zh: {
        title: "芭提雅景点推荐：门票景点与玩乐项目",
        description:
          "汇总芭提雅景点和玩乐项目，附区域、营业时间和价格：东芭乐园、真理寺、水上乐园、动物园、表演秀和亲子去处。",
        intro:
          "芭提雅既有适合带孩子的园林、动物园和水上乐园，也有歌舞秀和高空跳伞等成人项目。\n\n梭桃邑和是拉差的景点离市区较远，建议安排一整天。门票价格因渠道和时间不同，请订票前确认。",
      },
    },
  },
  rental: {
    articles: ["koh-larn-overnight-scooter-trip"],
    copy: {
      ko: {
        title: "파타야 코란섬 오토바이 렌탈 추천: 가격과 주의점",
        description:
          "파타야 코란섬 오토바이 렌탈 업체의 하루 요금, 영업시간, 위치를 비교하세요. 선착장 근처 스쿠터와 전기자전거, 면허와 보증금 주의점까지.",
        intro:
          "코란섬에서 스쿠터는 하루 200~300밧 정도이고, 대부분 배에서 내리는 선착장 근처에서 빌릴 수 있습니다.\n\n이륜차 면허와 헬멧은 꼭 챙기세요. 언덕과 급커브가 많습니다. 출발 전에 차체를 영상으로 찍어두고, 여권 대신 현금 보증금을 맡기는 편이 안전합니다.",
      },
      en: {
        title: "Koh Larn Motorbike Rental, Pattaya: Prices & Tips",
        description:
          "Compare Koh Larn motorbike and scooter rental shops near Pattaya: daily prices, hours and locations, plus licence and deposit tips.",
        intro:
          "A scooter on Koh Larn costs about THB 200–300 a day, and most shops are near the pier where the ferry lands.\n\nBring a motorcycle licence and wear a helmet, as the island is hilly with sharp bends. Film the bike before you leave, and offer a cash deposit rather than your passport.",
      },
      th: {
        title: "เช่ามอเตอร์ไซค์ เกาะล้าน พัทยา: ราคาและข้อควรรู้",
        description:
          "เทียบร้านเช่ามอไซค์เกาะล้าน พัทยา ทั้งราคาต่อวัน เวลาเปิด และทำเลใกล้ท่าเรือ พร้อมเรื่องใบขับขี่และเงินมัดจำ",
        intro:
          "เช่ามอไซค์บนเกาะล้านราววันละ 200–300 บาท ร้านส่วนใหญ่อยู่ใกล้ท่าเรือที่ลงจากเรือ\n\nควรมีใบขับขี่รถจักรยานยนต์และสวมหมวกกันน็อก เพราะเนินชันและโค้งเยอะ ถ่ายวิดีโอรอบคันก่อนออกรถ และวางมัดจำเป็นเงินสดแทนพาสปอร์ตหรือบัตรประชาชนจะปลอดภัยกว่า",
      },
      ja: {
        title: "パタヤ・ラン島のバイクレンタル：料金と注意点",
        description:
          "パタヤ沖ラン島のバイクレンタル店を1日料金、営業時間、場所で比較。桟橋近くのスクーターや電動自転車、免許と保証金の注意点も。",
        intro:
          "ラン島のスクーターは1日200～300バーツほど。多くの店は船が着く桟橋の近くにあります。\n\n二輪の免許とヘルメットは必須です。坂と急カーブが多いので慎重に。出発前に車体を動画で撮り、パスポートではなく現金を保証金にするほうが安心です。",
      },
      zh: {
        title: "芭提雅格兰岛摩托车租赁：价格与注意事项",
        description:
          "对比芭提雅格兰岛摩托车租赁店的日租价格、营业时间和位置，并附驾照与押金注意事项。",
        intro:
          "格兰岛的小摩托每天约200–300泰铢，多数租车店就在下船的码头附近。\n\n请备好摩托车驾照并戴头盔，岛上坡多弯急。出发前给车拍段视频，押金尽量用现金，不要抵押护照。",
      },
    },
  },
};

export function hasCategoryPage(category: string): boolean {
  return Object.prototype.hasOwnProperty.call(CATEGORY_PAGES, category);
}

/** Link to a category: its own page when it has one, else the filtered list. */
export function categoryHref(locale: Locale, category: string): string {
  return hasCategoryPage(category)
    ? `/${locale}/places/category/${category}`
    : `/${locale}/places?category=${category}`;
}
