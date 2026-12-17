/* ============================================================
   STORE CONFIG — edit THIS file only. No code knowledge needed.
   - Change store name, WhatsApp number, contacts below.
   - Add a product: copy one { ... } block, change id/name/price.
   - price = number in IDR (e.g. 45000). badge: "new"|"best"|"promo"|null
   - name/description support id (Indonesian), en (English), ko (Korean).
   - variants: list of choices the buyer picks (size/color/etc.).
   - hue: 0-360, controls the generated product artwork color.
   Sample products below are fictional demo data — replace them.
   ============================================================ */
window.STORE_CONFIG = {
  store: {
    name: "NusaRasa",
    tagline: { id: "Produk pilihan dari pengrajin & petani lokal", en: "Handpicked goods from local makers & farmers", ko: "현지 장인과 농부의 엄선 상품" },
    whatsapp: "6281234567890", /* <-- REPLACE with the seller's WhatsApp number (country code, digits only) */
    email: "halo@example.com",
    instagram: "https://instagram.com/",
    address: { id: "Jl. Contoh No. 1, Yogyakarta, Indonesia", en: "1 Example Street, Yogyakarta, Indonesia", ko: "인도네시아 족자카르타 예시로 1" },
    currency: "IDR",
    locale: "id-ID"
  },
  categories: [
    { id: "food",    label: { id: "Makanan",  en: "Food",    ko: "식품" } },
    { id: "drink",   label: { id: "Minuman",  en: "Drinks",  ko: "음료" } },
    { id: "craft",   label: { id: "Kerajinan",en: "Crafts",  ko: "공예" } },
    { id: "care",    label: { id: "Perawatan",en: "Care",    ko: "케어" } }
  ],
  products: [
    { id:"kopi-arabika", category:"drink", price:89000, oldPrice:110000, badge:"promo", hue:28, variants:["200g","500g","1kg"],
      name:{id:"Kopi Arabika Sangrai",en:"Roasted Arabica Coffee",ko:"로스팅 아라비카 커피"},
      description:{id:"Biji arabika sangrai medium, catatan cokelat dan karamel. Digiling sesuai pesanan.",en:"Medium-roast arabica beans with chocolate and caramel notes. Ground to order.",ko:"초콜릿과 캐러멜 향의 미디엄 로스트 아라비카. 주문 시 분쇄."} },
    { id:"madu-hutan", category:"food", price:125000, badge:"best", hue:42, variants:["250ml","500ml"],
      name:{id:"Madu Hutan Murni",en:"Pure Forest Honey",ko:"순수 숲꿀"},
      description:{id:"Madu hutan tanpa tambahan gula, dipanen lestari oleh kelompok tani.",en:"Forest honey with no added sugar, sustainably harvested by a farmer group.",ko:"설탕 무첨가 숲꿀, 농민 그룹이 지속 가능하게 채취."} },
    { id:"keripik-singkong", category:"food", price:22000, badge:"new", hue:95, variants:["Original","Balado","Keju"],
      name:{id:"Keripik Singkong Renyah",en:"Crispy Cassava Chips",ko:"바삭한 카사바 칩"},
      description:{id:"Singkong pilihan diiris tipis, digoreng renyah, bumbu merata.",en:"Thin-sliced selected cassava, fried crisp with even seasoning.",ko:"얇게 썬 카사바를 바삭하게 튀긴 칩."} },
    { id:"teh-melati", category:"drink", price:48000, badge:null, hue:140, variants:["50g","100g"],
      name:{id:"Teh Melati Premium",en:"Premium Jasmine Tea",ko:"프리미엄 자스민차"},
      description:{id:"Daun teh pilihan dipadukan bunga melati segar, aroma lembut.",en:"Selected tea leaves blended with fresh jasmine, gentle aroma.",ko:"신선한 자스민과 블렌딩한 엄선 찻잎."} },
    { id:"tas-anyaman", category:"craft", price:175000, badge:"best", hue:18, variants:["Natural","Cokelat","Hitam"],
      name:{id:"Tas Anyaman Pandan",en:"Woven Pandan Bag",ko:"판단 잎 직조 가방"},
      description:{id:"Anyaman daun pandan buatan tangan, kuat dan ringan untuk harian.",en:"Hand-woven pandan leaf bag, strong and light for everyday use.",ko:"수작업 판단 잎 가방, 튼튼하고 가벼움."} },
    { id:"batik-scarf", category:"craft", price:149000, badge:"new", hue:265, variants:["Biru","Merah","Hijau"],
      name:{id:"Syal Batik Tulis",en:"Hand-Drawn Batik Scarf",ko:"수작업 바틱 스카프"},
      description:{id:"Motif batik tulis di atas kain katun lembut, tiap helai unik.",en:"Hand-drawn batik motif on soft cotton; every piece is unique.",ko:"부드러운 면에 손으로 그린 바틱 문양."} },
    { id:"sabun-kelapa", category:"care", price:35000, badge:null, hue:170, variants:["Original","Sereh","Kopi"],
      name:{id:"Sabun Minyak Kelapa",en:"Coconut Oil Soap",ko:"코코넛 오일 비누"},
      description:{id:"Sabun batang dari minyak kelapa, busa lembut, tanpa pewarna buatan.",en:"Bar soap from coconut oil, gentle lather, no artificial colorants.",ko:"코코넛 오일 비누, 부드러운 거품."} },
    { id:"minyak-atsiri", category:"care", price:68000, badge:"promo", hue:200, oldPrice:85000, variants:["10ml","30ml"],
      name:{id:"Minyak Atsiri Sereh",en:"Lemongrass Essential Oil",ko:"레몬그라스 에센셜 오일"},
      description:{id:"Minyak atsiri sereh murni untuk diffuser atau pijat (encerkan dulu).",en:"Pure lemongrass essential oil for diffusers or massage (dilute first).",ko:"디퓨저·마사지용 순수 레몬그라스 오일(희석 필요)."} },
    { id:"gula-aren", category:"food", price:38000, badge:null, hue:32, variants:["500g","1kg"],
      name:{id:"Gula Aren Organik",en:"Organic Palm Sugar",ko:"유기농 팜슈가"},
      description:{id:"Gula aren cetak dari nira segar, manis karamel alami.",en:"Molded palm sugar from fresh sap, natural caramel sweetness.",ko:"신선한 수액으로 만든 팜슈가."} },
    { id:"cokelat-bar", category:"food", price:45000, badge:"new", hue:12, variants:["70%","85%","Susu"],
      name:{id:"Cokelat Bar Kakao Lokal",en:"Local Cacao Chocolate Bar",ko:"현지 카카오 초콜릿 바"},
      description:{id:"Cokelat bean-to-bar dari kakao petani lokal, tanpa pengawet.",en:"Bean-to-bar chocolate from local farmers' cacao, no preservatives.",ko:"현지 농부 카카오로 만든 빈투바 초콜릿."} },
    { id:"jahe-instan", category:"drink", price:30000, badge:null, hue:50, variants:["10 sachet","20 sachet"],
      name:{id:"Jahe Merah Instan",en:"Instant Red Ginger Drink",ko:"인스턴트 붉은 생강차"},
      description:{id:"Seduh jahe merah dan gula aren, hangat untuk malam hari.",en:"Red ginger and palm sugar brew, warming for the evening.",ko:"붉은 생강과 팜슈가 음료."} },
    { id:"lilin-aroma", category:"care", price:59000, badge:"best", hue:320, variants:["Vanila","Kopi","Melati"],
      name:{id:"Lilin Aroma Kedelai",en:"Soy Scented Candle",ko:"소이 향초"},
      description:{id:"Lilin wax kedelai dengan sumbu kapas, aroma lembut tidak menyengat.",en:"Soy-wax candle with cotton wick, soft non-overpowering scent.",ko:"면 심지의 소이 왁스 향초."} }
  ]
};
