// elements.js — 118 element, Türkçe açıklamalar ve gerçek hayat kullanımları
const ELEMENTS = [
  {
    number: 1, symbol: "H", name: "Hidrojen", nameTr: "Hidrojen",
    mass: 1.008, category: "nonmetal",
    period: 1, group: 1,
    state: "gas", color: "#e8f4f8",
    electrons: "1",
    melt: -259.14, boil: -252.87, density: 0.0000899,
    discovered: 1766, discoverer: "Henry Cavendish",
    desc: "Evrenin en hafif ve en bol elementi. Yıldızların yakıtıdır.",
    uses: [
      { icon: "🚗", label: "Yakıt Hücreleri", detail: "Toyota Mirai gibi hidrojen araçlarda temiz enerji kaynağı" },
      { icon: "🛢️", label: "Petrol Rafinerisi", detail: "Ham petrolü rafine etmek için kullanılır (hidrojen kırma)" },
      { icon: "🌱", label: "Gübre Üretimi", detail: "Haber-Bosch prosesiyle amonyak ve gübre yapımında" },
      { icon: "🚀", label: "Uzay Roketi", detail: "NASA roketlerinde sıvı hidrojen yakıt olarak kullanılır" },
      { icon: "💧", label: "Su", detail: "H₂O — hayatın temelidir" }
    ]
  },
  {
    number: 2, symbol: "He", name: "Helium", nameTr: "Helyum",
    mass: 4.003, category: "noble-gas",
    period: 1, group: 18,
    state: "gas", color: "#d4f1d4",
    electrons: "2",
    melt: -272.2, boil: -268.93, density: 0.0001785,
    discovered: 1868, discoverer: "Pierre Janssen",
    desc: "Güneş'te keşfedilen ilk element. Son derece düşük kaynama noktasına sahip.",
    uses: [
      { icon: "🎈", label: "Balonlar", detail: "Uçan balonlarda ve hava gemilerinde yanmaz gaz" },
      { icon: "🏥", label: "MRI Makineleri", detail: "Süperiletken mıknatısları soğutmak için sıvı helyum" },
      { icon: "🔬", label: "Bilimsel Araştırma", detail: "Kriyojenik deneylerde soğutucu" },
      { icon: "🛩️", label: "Hava Balonları", detail: "Meteoroloji balonlarında ve zeplinlerde" },
      { icon: "🔧", label: "Kaynak", detail: "Argon-helyum karışımıyla paslanmaz çelik kaynağı" }
    ]
  },
  {
    number: 3, symbol: "Li", name: "Lithium", nameTr: "Lityum",
    mass: 6.941, category: "alkali-metal",
    period: 2, group: 1,
    state: "solid", color: "#ffccd5",
    electrons: "2,1",
    melt: 180.54, boil: 1342, density: 0.534,
    discovered: 1817, discoverer: "Johan August Arfwedson",
    desc: "En hafif metal elementi. Elektriksel ve termal iletkenliği yüksek.",
    uses: [
      { icon: "🔋", label: "Li-ion Batarya", detail: "Telefon, laptop ve elektrikli araçlarda enerji depolama" },
      { icon: "💊", label: "Psikiyatri", detail: "Bipolar bozukluk ve depresyon tedavisinde ilaç" },
      { icon: "✈️", label: "Havacılık", detail: "Alüminyum-lityum alaşımları ile hafif uçak yapımı" },
      { icon: "🏭", label: "Cam-Seramik", detail: "Isıya dayanıklı cam ve seramik üretiminde" },
      { icon: "☢️", label: "Nükleer", detail: "Füzyon reaktörlerinde trityum üretimi için" }
    ]
  },
  {
    number: 4, symbol: "Be", name: "Beryllium", nameTr: "Berilyum",
    mass: 9.012, category: "alkaline-earth",
    period: 2, group: 2,
    state: "solid", color: "#ffe5b4",
    electrons: "2,2",
    melt: 1287, boil: 2471, density: 1.85,
    discovered: 1798, discoverer: "Louis-Nicolas Vauquelin",
    desc: "Çok hafif ama son derece sert metal. X-ışınlarını iyi geçirir.",
    uses: [
      { icon: "🎸", label: "Hoparlör Diyaframı", detail: "Yüksek kaliteli hoparlörlerde titreşim elemanı" },
      { icon: "🚀", label: "Uzay Teleskopları", detail: "James Webb Teleskobu aynalarında berilyum kullanıldı" },
      { icon: "☢️", label: "Nükleer Reaktör", detail: "Nötron yavaşlatıcı ve reflektor olarak" },
      { icon: "🔬", label: "X-Ray Penceresi", detail: "X-ışını tüplerinde pencere malzemesi" },
      { icon: "💎", label: "Zümrüt", detail: "Be₃Al₂Si₆O₁₈ — zümrüt ve akuamarin taşlarının yapısında" }
    ]
  },
  {
    number: 5, symbol: "B", name: "Boron", nameTr: "Bor",
    mass: 10.81, category: "metalloid",
    period: 2, group: 13,
    state: "solid", color: "#d4c5f9",
    electrons: "2,3",
    melt: 2076, boil: 3927, density: 2.34,
    discovered: 1808, discoverer: "Humphry Davy",
    desc: "Türkiye dünyanın en büyük bor rezervlerine sahip ülkesidir!",
    uses: [
      { icon: "🧹", label: "Deterjan", detail: "Boraks (sodyum borat) deterjan ve temizleyicilerde" },
      { icon: "🔬", label: "Cam Fiber", detail: "Borosilikat cam (Pyrex) ve cam elyafı üretimi" },
      { icon: "💊", label: "Tıp", detail: "Borlu nötron yakalama ile kanser tedavisi (BNCT)" },
      { icon: "🏗️", label: "İzolasyon", detail: "Cam yünü ve termal izolasyon malzemelerinde" },
      { icon: "🇹🇷", label: "Türkiye Kaynağı", detail: "Dünya bor rezervlerinin %73'ü Türkiye'de, ihracat kalemi" }
    ]
  },
  {
    number: 6, symbol: "C", name: "Carbon", nameTr: "Karbon",
    mass: 12.011, category: "nonmetal",
    period: 2, group: 14,
    state: "solid", color: "#e8f4f8",
    electrons: "2,4",
    melt: 3550, boil: 4827, density: 2.267,
    discovered: -3750, discoverer: "Antik çağlardan beri bilinir",
    desc: "Yaşamın temel elementi. 10 milyondan fazla bileşik oluşturabilir.",
    uses: [
      { icon: "💎", label: "Elmas", detail: "Dünyanın en sert doğal maddesi — takı ve kesici aletler" },
      { icon: "✏️", label: "Grafit", detail: "Kalem ucu, yağlayıcı, elektrot malzemesi" },
      { icon: "🏎️", label: "Karbon Fiber", detail: "Formula 1, havacılık ve spor ekipmanlarında süper hafif malzeme" },
      { icon: "⛽", label: "Yakıt", detail: "Kömür, petrol, doğal gaz — enerji kaynakları" },
      { icon: "🧬", label: "Organik Kimya", detail: "Tüm canlı organizmaların yapı taşı" }
    ]
  },
  {
    number: 7, symbol: "N", name: "Nitrogen", nameTr: "Azot",
    mass: 14.007, category: "nonmetal",
    period: 2, group: 15,
    state: "gas", color: "#e8f4f8",
    electrons: "2,5",
    melt: -210.01, boil: -195.79, density: 0.001251,
    discovered: 1772, discoverer: "Daniel Rutherford",
    desc: "Atmosferin %78'ini oluşturur. Protein yapısında kritik rol oynar.",
    uses: [
      { icon: "🌱", label: "Gübre", detail: "Tarımsal gübrelerin temel bileşeni (üre, amonyum nitrat)" },
      { icon: "🍔", label: "Gıda Dondurma", detail: "Sıvı azotla anlık dondurma, dondurma yapımı" },
      { icon: "💉", label: "Kriyopreservasyon", detail: "Hücre, sperm ve doku bankacılığında dondurma" },
      { icon: "🏭", label: "Inert Atmosfer", detail: "Elektronik üretiminde oksidasyonu önleme" },
      { icon: "💣", label: "Patlayıcı", detail: "TNT, nitrogliserin — azot içeren patlayıcı bileşikler" }
    ]
  },
  {
    number: 8, symbol: "O", name: "Oxygen", nameTr: "Oksijen",
    mass: 15.999, category: "nonmetal",
    period: 2, group: 16,
    state: "gas", color: "#e8f4f8",
    electrons: "2,6",
    melt: -218.79, boil: -182.96, density: 0.001429,
    discovered: 1774, discoverer: "Carl Wilhelm Scheele",
    desc: "Solunum ve yanma için gerekli. Yer kabuğunun en bol elementi.",
    uses: [
      { icon: "🫁", label: "Tıbbi Oksijen", detail: "Hastanelerde solunum desteği, yoğun bakım" },
      { icon: "🔥", label: "Çelik Üretimi", detail: "BOF (Oksijen Fırını) ile ham demir çeliğe dönüştürülür" },
      { icon: "🚀", label: "Roket Yakıtı", detail: "Sıvı oksijen roket motorlarında oksitleyici" },
      { icon: "💧", label: "Su Arıtma", detail: "Ozon (O₃) ile su dezenfeksiyonu" },
      { icon: "✂️", label: "Oksijen Kesimi", detail: "Metal kesme ve kaynak işlemlerinde" }
    ]
  },
  {
    number: 9, symbol: "F", name: "Fluorine", nameTr: "Flor",
    mass: 18.998, category: "halogen",
    period: 2, group: 17,
    state: "gas", color: "#b8f0c8",
    electrons: "2,7",
    melt: -219.67, boil: -188.12, density: 0.001696,
    discovered: 1886, discoverer: "Henri Moissan",
    desc: "En reaktif ametal element. Hemen hemen her maddeyle reaksiyona girer.",
    uses: [
      { icon: "🦷", label: "Diş Macunu", detail: "Sodyum florür ile diş minesi güçlendirilir" },
      { icon: "🍳", label: "Teflon", detail: "Yapışmaz tava kaplaması PTFE (Politetrafloroetilen)" },
      { icon: "❄️", label: "Soğutucu", detail: "Freon gazları buzdolabı ve klimada (HFC'ler)" },
      { icon: "💊", label: "İlaç", detail: "Prozac, Cipro gibi pek çok ilaçta flor atomu var" },
      { icon: "☢️", label: "Uranyum Zenginleştirme", detail: "Uranyum hekzaflorür olarak nükleer yakıt işleminde" }
    ]
  },
  {
    number: 10, symbol: "Ne", name: "Neon", nameTr: "Neon",
    mass: 20.180, category: "noble-gas",
    period: 2, group: 18,
    state: "gas", color: "#d4f1d4",
    electrons: "2,8",
    melt: -248.59, boil: -246.05, density: 0.0009,
    discovered: 1898, discoverer: "William Ramsay",
    desc: "Elektrik verildiğinde turuncu-kırmızı ışık yayan soy gaz.",
    uses: [
      { icon: "🔴", label: "Neon Tabela", detail: "Reklamlarda ve dekorasyonda parlak turuncu-kırmızı ışık" },
      { icon: "💡", label: "Lazer", detail: "Helyum-neon lazerleri barkod okuyucularda" },
      { icon: "🔬", label: "Kriyojenik", detail: "Helyumdan sonra en düşük kaynama noktası (-246°C)" },
      { icon: "📺", label: "Plazma Ekran", detail: "Eski nesil plazma televizyonlarda" },
      { icon: "⚡", label: "Yıldırım Koruma", detail: "Yıldırım sayaçlarında neon içerikli tüpler" }
    ]
  },
  {
    number: 11, symbol: "Na", name: "Sodium", nameTr: "Sodyum",
    mass: 22.990, category: "alkali-metal",
    period: 3, group: 1,
    state: "solid", color: "#ffccd5",
    electrons: "2,8,1",
    melt: 97.79, boil: 882.9, density: 0.971,
    discovered: 1807, discoverer: "Humphry Davy",
    desc: "Vücudun sinir iletimi için kritik elektrolit elementi.",
    uses: [
      { icon: "🧂", label: "Sofra Tuzu", detail: "NaCl — yemek pişirmede ve gıda korumada" },
      { icon: "🛣️", label: "Yol Aydınlatma", detail: "Sodyum buharı lambaları sarı ışık verir" },
      { icon: "🧼", label: "Sabun", detail: "NaOH (kostik soda) sabun üretiminde bazik ortam" },
      { icon: "🏭", label: "Kimya Sanayii", detail: "Sodyum karbonat (soda külü) cam ve kağıt üretimi" },
      { icon: "🩺", label: "Serum", detail: "Fizyolojik serum (%0.9 NaCl) sağlık bakımında" }
    ]
  },
  {
    number: 12, symbol: "Mg", name: "Magnesium", nameTr: "Magnezyum",
    mass: 24.305, category: "alkaline-earth",
    period: 3, group: 2,
    state: "solid", color: "#ffe5b4",
    electrons: "2,8,2",
    melt: 650, boil: 1090, density: 1.738,
    discovered: 1755, discoverer: "Joseph Black",
    desc: "Klorofilin merkez atomu — fotosentezin kalbi.",
    uses: [
      { icon: "🌿", label: "Fotosentez", detail: "Klorofil molekülünün merkezinde magnezyum iyonu" },
      { icon: "✈️", label: "Hafif Alaşım", detail: "Uçak ve otomobil parçalarında alüminyumla alaşım" },
      { icon: "💊", label: "Besin Takviyesi", detail: "Kas ve sinir fonksiyonu için Mg takviyesi" },
      { icon: "🎆", label: "Havai Fişek", detail: "Yandığında beyaz-gümüş parlaklık verir" },
      { icon: "📱", label: "Laptop Kasası", detail: "Magnezyum alaşımlı ultrabook ve laptop gövdeleri" }
    ]
  },
  {
    number: 13, symbol: "Al", name: "Aluminum", nameTr: "Alüminyum",
    mass: 26.982, category: "post-transition",
    period: 3, group: 13,
    state: "solid", color: "#c8e6ff",
    electrons: "2,8,3",
    melt: 660.32, boil: 2519, density: 2.698,
    discovered: 1825, discoverer: "Hans Christian Ørsted",
    desc: "Dünyada en çok kullanılan hafif metal. Mükemmel geri dönüşüm özelliği.",
    uses: [
      { icon: "🥤", label: "Teneke Kutu", detail: "İçecek kutuları — tam geri dönüşümlü" },
      { icon: "✈️", label: "Havacılık", detail: "Uçak gövdesi, kanat yapısı, hafiflik sağlar" },
      { icon: "🏗️", label: "İnşaat", detail: "Çerçeve sistemleri, cephe kaplamaları, köprüler" },
      { icon: "⚡", label: "Elektrik İletimi", detail: "Enerji nakil hatlarında bakır yerine daha hafif kablo" },
      { icon: "🪞", label: "Ayna & Yansıtıcı", detail: "Teleskop aynaları, güneş paneli reflektörleri" }
    ]
  },
  {
    number: 14, symbol: "Si", name: "Silicon", nameTr: "Silisyum",
    mass: 28.086, category: "metalloid",
    period: 3, group: 14,
    state: "solid", color: "#d4c5f9",
    electrons: "2,8,4",
    melt: 1414, boil: 3265, density: 2.329,
    discovered: 1824, discoverer: "Jöns Jacob Berzelius",
    desc: "Dijital çağın temelidir. 'Silicon Valley' bu elementten adını alır.",
    uses: [
      { icon: "💻", label: "Yarı İletken", detail: "Transistör, mikroişlemci ve entegre devreler" },
      { icon: "☀️", label: "Güneş Paneli", detail: "Fotovoltaik hücreler ile güneş enerjisi dönüşümü" },
      { icon: "🪟", label: "Cam", detail: "SiO₂ — pencere camı, optik fiber, cam kap" },
      { icon: "🏗️", label: "Çimento-Beton", detail: "Portland çimentosunun ana bileşeni" },
      { icon: "🧴", label: "Silikon", detail: "Tıbbi implant, yapıştırıcı, yağlayıcı olarak" }
    ]
  },
  {
    number: 15, symbol: "P", name: "Phosphorus", nameTr: "Fosfor",
    mass: 30.974, category: "nonmetal",
    period: 3, group: 15,
    state: "solid", color: "#e8f4f8",
    electrons: "2,8,5",
    melt: 44.15, boil: 280.5, density: 1.82,
    discovered: 1669, discoverer: "Hennig Brand",
    desc: "DNA, RNA ve ATP'nin yapı taşı. Yaşam için zorunlu.",
    uses: [
      { icon: "🌾", label: "Gübre", detail: "Süperfosfat gübre — tarımda kritik makrobesin" },
      { icon: "🔥", label: "Kibrit", detail: "Kırmızı fosfor kibrit kutularının yan yüzeyinde" },
      { icon: "💀", label: "Pestisit", detail: "Organofosfat böcek ilaçları" },
      { icon: "🧬", label: "Biyoloji", detail: "DNA sarmalında fosfat grubu omurga görevi görür" },
      { icon: "🪬", label: "Temizlik", detail: "Çamaşır deterjanı ve bulaşık makinesinde fosfat" }
    ]
  },
  {
    number: 16, symbol: "S", name: "Sulfur", nameTr: "Kükürt",
    mass: 32.06, category: "nonmetal",
    period: 3, group: 16,
    state: "solid", color: "#e8f4f8",
    electrons: "2,8,6",
    melt: 119.36, boil: 444.72, density: 2.067,
    discovered: -2000, discoverer: "Antik çağlardan bilinir",
    desc: "Volkanların sarı elementi. Kauçuğu sertleştiren vulkanizasyonda kullanılır.",
    uses: [
      { icon: "🔋", label: "Akü Asidi", detail: "H₂SO₄ (sülfürik asit) kurşun-asit aküsünde" },
      { icon: "🌱", label: "Gübre Asidi", detail: "Kükürt dioksit ve sülfat bazlı tarımsal ürünler" },
      { icon: "🚗", label: "Lastik", detail: "Vulkanizasyon — kükürt kauçuğu çapraz bağlarla sertleştirir" },
      { icon: "💊", label: "Antibiyotik", detail: "Sülfa ilaçları — ilk sentetik antibiyotikler" },
      { icon: "🍷", label: "Şarap Koruma", detail: "SO₂ (kükürt dioksit) şaraptaki antioksidan koruyucu" }
    ]
  },
  {
    number: 17, symbol: "Cl", name: "Chlorine", nameTr: "Klor",
    mass: 35.45, category: "halogen",
    period: 3, group: 17,
    state: "gas", color: "#b8f0c8",
    electrons: "2,8,7",
    melt: -101.5, boil: -34.04, density: 0.003214,
    discovered: 1774, discoverer: "Carl Wilhelm Scheele",
    desc: "Keskin kokulu sarı-yeşil gaz. Dünya savaşlarında kimyasal silah olarak kullanıldı.",
    uses: [
      { icon: "🏊", label: "Havuz Dezenfeksiyonu", detail: "NaOCl (sodyum hipoklorit) ile su dezenfeksiyonu" },
      { icon: "💧", label: "Su Arıtma", detail: "Şehir sularının klora lanmasında mikrop öldürme" },
      { icon: "🧹", label: "PVC Plastik", detail: "Polivinil klorür boru, pencere profili, zemin kaplaması" },
      { icon: "🧼", label: "Çamaşır Suyu", detail: "NaOCl — ev temizliği ve ağartma" },
      { icon: "💊", label: "İlaç", detail: "Pek çok ilaçta klorin atomu bulunur (antihistaminler)" }
    ]
  },
  {
    number: 18, symbol: "Ar", name: "Argon", nameTr: "Argon",
    mass: 39.948, category: "noble-gas",
    period: 3, group: 18,
    state: "gas", color: "#d4f1d4",
    electrons: "2,8,8",
    melt: -189.35, boil: -185.85, density: 0.001784,
    discovered: 1894, discoverer: "Lord Rayleigh",
    desc: "Atmosferin 3. en bol gazı (%0.93). Tamamen inerttir.",
    uses: [
      { icon: "💡", label: "Akkor Ampul", detail: "Filaman oksidasyonu önlemek için ampul içinde argon" },
      { icon: "🔧", label: "MIG/TIG Kaynak", detail: "Kaynak bölgesini korumak için inert gaz atmosferi" },
      { icon: "🍷", label: "Şarap Muhafazası", detail: "Açık şarap şişesine argon ile oksidasyonu önleme" },
      { icon: "🏗️", label: "Çift Cam", detail: "Isı yalıtımlı pencerelerde camlar arası argon gazı" },
      { icon: "🔬", label: "Kriyonik", detail: "Düşük sıcaklık deneylerinde inert atmosfer sağlama" }
    ]
  },
  {
    number: 19, symbol: "K", name: "Potassium", nameTr: "Potasyum",
    mass: 39.098, category: "alkali-metal",
    period: 4, group: 1,
    state: "solid", color: "#ffccd5",
    electrons: "2,8,8,1",
    melt: 63.38, boil: 759, density: 0.862,
    discovered: 1807, discoverer: "Humphry Davy",
    desc: "Kalp ritmini ve kas kasılmasını kontrol eden hayati elektrolit.",
    uses: [
      { icon: "🍌", label: "Besin", detail: "Muz, patates — potasyum kaynağı, kalp sağlığı" },
      { icon: "🌱", label: "NPK Gübre", detail: "Bitkinin büyümesi için azot-fosfor-potasyum gübresinde" },
      { icon: "💊", label: "Tıp", detail: "Potasyum klorür serum ve elektrolit replasmanı" },
      { icon: "📷", label: "Fotoğrafçılık", detail: "Potasyum bromür film banyolarında kullanılır" },
      { icon: "🪬", label: "Sabun", detail: "KOH (potas) ile sıvı sabun yapımı" }
    ]
  },
  {
    number: 20, symbol: "Ca", name: "Calcium", nameTr: "Kalsiyum",
    mass: 40.078, category: "alkaline-earth",
    period: 4, group: 2,
    state: "solid", color: "#ffe5b4",
    electrons: "2,8,8,2",
    melt: 842, boil: 1484, density: 1.55,
    discovered: 1808, discoverer: "Humphry Davy",
    desc: "Kemik ve dişlerin temel yapı taşı. İnsan vücudunun en bol metali.",
    uses: [
      { icon: "🦷", label: "Kemik & Diş", detail: "Ca₃(PO₄)₂ — hidroksiapatit kemik mineral yapısı" },
      { icon: "🏗️", label: "Çimento", detail: "Portland çimentosunun temel bileşeni (CaO)" },
      { icon: "🍫", label: "Gıda Takviyesi", detail: "Kalsiyum karbonat süt, peynir, takviyeli gıdalarda" },
      { icon: "🌾", label: "Tarım", detail: "Kireçleme ile toprak pH düzenlemesi" },
      { icon: "💊", label: "Antasit", detail: "CaCO₃ mide asidini nötralize eder (Rennie)" }
    ]
  },
  {
    number: 21, symbol: "Sc", name: "Scandium", nameTr: "Skandiyum",
    mass: 44.956, category: "transition-metal",
    period: 4, group: 3,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,9,2",
    melt: 1541, boil: 2836, density: 2.985,
    discovered: 1879, discoverer: "Lars Fredrik Nilson",
    desc: "Nadir bulunan hafif geçiş metali. Spor ekipmanlarında değerlidir.",
    uses: [
      { icon: "🚲", label: "Spor Ekipmanı", detail: "Sc-Al alaşımı bisiklet çerçevesi, beyzbol sopası" },
      { icon: "💡", label: "Metal Halojen Lamba", detail: "Skandiyum iyodür yüksek yoğunluklu aydınlatmada" },
      { icon: "🚀", label: "Havacılık", detail: "Rus MiG uçaklarında alüminyum-skandiyum alaşımı" },
      { icon: "🔬", label: "Araştırma", detail: "Radyoizotopu nötralize edilmiş tümör takibinde" },
      { icon: "⚽", label: "FIFA Topları", detail: "Bazı top tasarımlarında yüksek dayanımlı alaşım" }
    ]
  },
  {
    number: 22, symbol: "Ti", name: "Titanium", nameTr: "Titanyum",
    mass: 47.867, category: "transition-metal",
    period: 4, group: 4,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,10,2",
    melt: 1668, boil: 3287, density: 4.507,
    discovered: 1791, discoverer: "William Gregor",
    desc: "Çelik kadar güçlü ama alüminyum kadar hafif. Vücut dokusuyla uyumlu.",
    uses: [
      { icon: "✈️", label: "Havacılık", detail: "Uçak motoru, yapısal parça — hafiflik ve dayanım" },
      { icon: "🦷", label: "Diş İmplantı", detail: "Biyouyumlu — kemikle kaynaşır (osseointegrasyon)" },
      { icon: "🏊", label: "Olimpik Yüzme", detail: "Titanyum alaşımlı rekabet havuzları ve ekipman" },
      { icon: "🎨", label: "TiO₂ Pigment", detail: "Boyada, güneş kreminde, yiyeceklerde beyaz renk" },
      { icon: "⚔️", label: "Askeri", detail: "Denizaltı, tank zırhı, askeri uçak gövdesi" }
    ]
  },
  {
    number: 23, symbol: "V", name: "Vanadium", nameTr: "Vanadyum",
    mass: 50.942, category: "transition-metal",
    period: 4, group: 5,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,11,2",
    melt: 1910, boil: 3407, density: 6.11,
    discovered: 1801, discoverer: "Andrés Manuel del Río",
    desc: "Çeliği güçlendiren metal. Akıllı enerji depolama pilleri için yükselen yıldız.",
    uses: [
      { icon: "🔧", label: "Çelik Alaşımı", detail: "Yüksek mukavemetli alaşım çeliği, inşaat demiri" },
      { icon: "🔋", label: "Redoks Pil", detail: "Vanadyum akış bataryası — büyük ölçekli enerji depolama" },
      { icon: "🛢️", label: "Petrokimya", detail: "Sülfürik asit üretiminde katalitik dönüştürücü" },
      { icon: "✈️", label: "Ti-V Alaşımı", detail: "Uzay aracı ve medikal implant alaşımı (Ti-6Al-4V)" },
      { icon: "🦐", label: "Deniz Biyolojisi", detail: "Bazı deniz omurgasızlarının kanında vanadyum" }
    ]
  },
  {
    number: 24, symbol: "Cr", name: "Chromium", nameTr: "Krom",
    mass: 51.996, category: "transition-metal",
    period: 4, group: 6,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,13,1",
    melt: 1907, boil: 2671, density: 7.14,
    discovered: 1798, discoverer: "Louis Nicolas Vauquelin",
    desc: "Paslanmaz çeliğin vazgeçilmez elementi. Mücevher gibi parlak yüzeyler için.",
    uses: [
      { icon: "🍴", label: "Paslanmaz Çelik", detail: "%10.5+ krom içeren çelik — mutfak eşyası, tıbbi alet" },
      { icon: "🚗", label: "Krom Kaplama", detail: "Otomobil parçaları, dekoratif yüzey kaplaması" },
      { icon: "💎", label: "Yakut & Zümrüt", detail: "Krom iyonu yakutlara kırmızı, zümrüde yeşil renk verir" },
      { icon: "🎨", label: "Boya Pigmenti", detail: "Krom sarısı (PbCrO₄) — Hollanda ustalarının boyası" },
      { icon: "🔩", label: "Sert Yüzey", detail: "Sert krom kaplama ile takım tezgahı parçaları" }
    ]
  },
  {
    number: 25, symbol: "Mn", name: "Manganese", nameTr: "Mangan",
    mass: 54.938, category: "transition-metal",
    period: 4, group: 7,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,13,2",
    melt: 1246, boil: 2061, density: 7.47,
    discovered: 1774, discoverer: "Carl Wilhelm Scheele",
    desc: "Çeliği güçlendiren ve yapayı cam renksizleştiren önemli metal.",
    uses: [
      { icon: "🔩", label: "Çelik Üretimi", detail: "Çeliğe sertlik ve darbe dayanımı katar" },
      { icon: "🔋", label: "Manganez Pil", detail: "MnO₂ alkalin ve çinko-manganez pillerde katot" },
      { icon: "🪟", label: "Cam Renksizleştirme", detail: "Camın yeşilimsi rengini gidermek için manganez" },
      { icon: "🎨", label: "Pigment", detail: "Mağara duvarı boyaları — Neandertaller MnO₂ kullandı" },
      { icon: "🌿", label: "Bitki Besini", detail: "Enzimlerin kofaktörü, fotosentez için gerekli" }
    ]
  },
  {
    number: 26, symbol: "Fe", name: "Iron", nameTr: "Demir",
    mass: 55.845, category: "transition-metal",
    period: 4, group: 8,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,14,2",
    melt: 1538, boil: 2861, density: 7.874,
    discovered: -5000, discoverer: "Antik çağlardan bilinir",
    desc: "Medeniyetin temeli. Kırmızı kan hücrelerinde oksijen taşır.",
    uses: [
      { icon: "🏗️", label: "Yapı Çeliği", detail: "Köprü, gökdelen, altyapı — inşaat mühendisliğinin temeli" },
      { icon: "🩸", label: "Hemoglobin", detail: "Demir oksijen bağlar — kanda oksijen taşıyıcısı" },
      { icon: "🔧", label: "Makine", detail: "Motor bloku, dişli, piston — ağır makine imalatı" },
      { icon: "🧲", label: "Mıknatıs", detail: "Elektromıknatıs, güç transformatörü çekirdeği" },
      { icon: "🍳", label: "Dökme Demir", detail: "Geleneksel dökme demir tava — üniform ısı dağılımı" }
    ]
  },
  {
    number: 27, symbol: "Co", name: "Cobalt", nameTr: "Kobalt",
    mass: 58.933, category: "transition-metal",
    period: 4, group: 9,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,15,2",
    melt: 1495, boil: 2927, density: 8.86,
    discovered: 1735, discoverer: "Georg Brandt",
    desc: "Mavi boya pigmentinin elementidir. Vitamin B12'nin kalbindedir.",
    uses: [
      { icon: "🔋", label: "Li-ion Katot", detail: "LiCoO₂ — iPhone ve laptop bataryalarında katot malzeme" },
      { icon: "🎨", label: "Mavi Pigment", detail: "Kobalt mavisi sanatçıların tercih ettiği stabil mavi" },
      { icon: "💊", label: "Vitamin B12", detail: "Siyanokobalamin — DNA sentezi için kobalt içerir" },
      { icon: "🦴", label: "Ortopedi", detail: "Co-Cr alaşımı kalça ve diz protezlerinde" },
      { icon: "☢️", label: "Radyoterapi", detail: "Co-60 izotopu kanser radyoterapisinde kullanılır" }
    ]
  },
  {
    number: 28, symbol: "Ni", name: "Nickel", nameTr: "Nikel",
    mass: 58.693, category: "transition-metal",
    period: 4, group: 10,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,16,2",
    melt: 1455, boil: 2913, density: 8.908,
    discovered: 1751, discoverer: "Axel Fredrik Cronstedt",
    desc: "Korozyona dirençli. Paslanmaz çelik ve paranın önemli bileşeni.",
    uses: [
      { icon: "🪙", label: "Para", detail: "ABD 5 cent (nickel) parası %25 nikel içerir" },
      { icon: "🍴", label: "Paslanmaz Çelik", detail: "304 serisi çelikte %8 nikel içerir" },
      { icon: "🔋", label: "NiMH Pil", detail: "Hibrit araç (Prius) ve şarj edilebilir pil" },
      { icon: "✈️", label: "Jet Motoru", detail: "Süper alaşımlar jet motoru türbininde" },
      { icon: "🎸", label: "Gitar Teli", detail: "Elektro gitar telleri nikel sarımlı" }
    ]
  },
  {
    number: 29, symbol: "Cu", name: "Copper", nameTr: "Bakır",
    mass: 63.546, category: "transition-metal",
    period: 4, group: 11,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,1",
    melt: 1084.62, boil: 2560, density: 8.96,
    discovered: -9000, discoverer: "Antik çağlardan bilinir",
    desc: "En eski kullanılan metallerden biri. Mükemmel elektrik ve ısı iletimi.",
    uses: [
      { icon: "⚡", label: "Elektrik Kablosu", detail: "Elektrik tesisatının %65'i bakır kablo" },
      { icon: "🪙", label: "Para & Bronz", detail: "Cu-Sn (bronz), Cu-Zn (pirinç) tarihsel alaşımlar" },
      { icon: "🏗️", label: "Boru Tesisatı", detail: "İçme suyu ve ısıtma sistemlerinde bakır boru" },
      { icon: "🦠", label: "Antimikrobiyal", detail: "Bakır yüzeyler bakterileri öldürür, hastane donanımı" },
      { icon: "🎺", label: "Müzik Aleti", detail: "Trompet, trombon, tuba — bakır üflemeli çalgılar" }
    ]
  },
  {
    number: 30, symbol: "Zn", name: "Zinc", nameTr: "Çinko",
    mass: 65.38, category: "transition-metal",
    period: 4, group: 12,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,2",
    melt: 419.53, boil: 907, density: 7.134,
    discovered: 1746, discoverer: "Andreas Sigismund Marggraf",
    desc: "Bağışıklık sisteminin ve yara iyileşmesinin vazgeçilmez elementi.",
    uses: [
      { icon: "🔩", label: "Galvanizleme", detail: "Çeliği pastan korumak için çinko kaplama (galvanizli çelik)" },
      { icon: "💊", label: "Soğuk-Grip", detail: "Çinko pastil ve takviye bağışıklık destekler" },
      { icon: "🧴", label: "Güneş Kremi", detail: "ZnO — fiziksel UVA/UVB filtre, bebek kremi" },
      { icon: "🔋", label: "Pil Anodu", detail: "Alkalin pillerde çinko anot görevi görür" },
      { icon: "🎸", label: "Pirinç", detail: "Cu-Zn alaşımı — kapı tokmağı, hırdavat, gitar mandalı" }
    ]
  },
  {
    number: 31, symbol: "Ga", name: "Gallium", nameTr: "Galyum",
    mass: 69.723, category: "post-transition",
    period: 4, group: 13,
    state: "solid", color: "#c8e6ff",
    electrons: "2,8,18,3",
    melt: 29.76, boil: 2229, density: 5.91,
    discovered: 1875, discoverer: "Paul-Émile Lecoq de Boisbaudran",
    desc: "Avuç içinde eriyen metal (29.8°C). LED ve güneş pilinin temel elementi.",
    uses: [
      { icon: "💡", label: "LED & Lazer", detail: "GaN (galyum nitrür) — mavi LED, verimin devrimcisi" },
      { icon: "📱", label: "Akıllı Telefon", detail: "GaAs çip telefon ve WiFi vericilerinde" },
      { icon: "☀️", label: "Güneş Pili", detail: "GaAs ve CIGS güneş hücresi, uzay uyduları için" },
      { icon: "🌡️", label: "Termometre", detail: "Cıvanın güvenli alternatifi, yüksek sıcaklık ölçümü" },
      { icon: "🎮", label: "5G Yonga", detail: "GaN transistörler 5G baz istasyonu amplifikatöründe" }
    ]
  },
  {
    number: 32, symbol: "Ge", name: "Germanium", nameTr: "Germanyum",
    mass: 72.630, category: "metalloid",
    period: 4, group: 14,
    state: "solid", color: "#d4c5f9",
    electrons: "2,8,18,4",
    melt: 938.25, boil: 2833, density: 5.323,
    discovered: 1886, discoverer: "Clemens Winkler",
    desc: "İlk transistörlerin yapıldığı yarı iletken — bilgisayar devriminin başlangıcı.",
    uses: [
      { icon: "🔬", label: "Kızılötesi Optik", detail: "Gece görüş kamerası ve termal kamera lensleri" },
      { icon: "📡", label: "Optik Fiber", detail: "GeO₂ katkısı optik fiberın kırıcı indisini artırır" },
      { icon: "💻", label: "İlk Transistör", detail: "1947'de Bell Labs'in ilk transistörü germanyumdandı" },
      { icon: "☀️", label: "Güneş Pili", detail: "Uzay uydusu güneş pilleri Ge üzerine büyütülür" },
      { icon: "🔭", label: "Dedektör", detail: "Gama ışını spektrometresi — nükleer fizik deneyleri" }
    ]
  },
  {
    number: 33, symbol: "As", name: "Arsenic", nameTr: "Arsenik",
    mass: 74.922, category: "metalloid",
    period: 4, group: 15,
    state: "solid", color: "#d4c5f9",
    electrons: "2,8,18,5",
    melt: 817, boil: 614, density: 5.73,
    discovered: 1250, discoverer: "Albertus Magnus",
    desc: "Tarihin ünlü zehri. Ancak modern teknolojide kritik yarı iletken.",
    uses: [
      { icon: "📱", label: "GaAs Yarı İletken", detail: "Mikrodalga devre ve güneş pili için GaAs bileşiği" },
      { icon: "🌾", label: "Pestisit (eski)", detail: "CCA ile ahşap koruyucu (artık kısıtlı)" },
      { icon: "💊", label: "Kanser Tedavisi", detail: "Arsenik trioksit AML lösemisinde kullanılır (Trisenox)" },
      { icon: "🔫", label: "Kurşun Sertleştirme", detail: "As katkısıyla kurşun alaşımı sertleşir" },
      { icon: "⚗️", label: "Tarihi Zehir", detail: "Viktorya dönemi cinayetlerinin favori zehri, arsenik asidi" }
    ]
  },
  {
    number: 34, symbol: "Se", name: "Selenium", nameTr: "Selenyum",
    mass: 78.971, category: "nonmetal",
    period: 4, group: 16,
    state: "solid", color: "#e8f4f8",
    electrons: "2,8,18,6",
    melt: 221, boil: 685, density: 4.809,
    discovered: 1817, discoverer: "Jöns Jacob Berzelius",
    desc: "Işığa duyarlı — fotokopinin ve güneş pilinin öncü elementi.",
    uses: [
      { icon: "📠", label: "Fotokopi", detail: "Selenyum davul eski xerografi fotokopi makinelerinin kalbinde" },
      { icon: "🏭", label: "Cam Renklendirme", detail: "Kırmızı ve turuncu cam pigmenti (Se katkısı)" },
      { icon: "💊", label: "Antioksidan", detail: "Selenyum antioksidan mineral takviye, tiroit fonksiyonu" },
      { icon: "☀️", label: "CdTe Güneş Pili", detail: "CIGS güneş hücrelerinde selenyum aktif bileşen" },
      { icon: "🍺", label: "Bira Üretimi", detail: "Maya enziminin kofaktörü olarak fermentasyon sürecinde" }
    ]
  },
  {
    number: 35, symbol: "Br", name: "Bromine", nameTr: "Brom",
    mass: 79.904, category: "halogen",
    period: 4, group: 17,
    state: "liquid", color: "#b8f0c8",
    electrons: "2,8,18,7",
    melt: -7.2, boil: 58.8, density: 3.12,
    discovered: 1826, discoverer: "Antoine Jérôme Balard",
    desc: "Oda sıcaklığında sıvı olan nadir elementlerden biri. Keskin kokulu.",
    uses: [
      { icon: "📷", label: "Film Fotoğrafçılığı", detail: "Gümüş bromür ışığa duyarlı film emülsiyonunda" },
      { icon: "🔥", label: "Alev Geciktirici", detail: "Bromlu alevmazlar plastik ve tekstilde" },
      { icon: "🏊", label: "Havuz Kimyası", detail: "Klorun alternatifi olarak havuz dezenfeksiyonu" },
      { icon: "💊", label: "Sedasyon (eski)", detail: "Kaliyum bromür 19. yüzyılda sakinleştirici olarak" },
      { icon: "🛢️", label: "Yakıt Katkısı", detail: "Kurşunlu benzinde TEL katkısının ortağı (tarihi)" }
    ]
  },
  {
    number: 36, symbol: "Kr", name: "Krypton", nameTr: "Kripton",
    mass: 83.798, category: "noble-gas",
    period: 4, group: 18,
    state: "gas", color: "#d4f1d4",
    electrons: "2,8,18,8",
    melt: -157.36, boil: -153.22, density: 0.003749,
    discovered: 1898, discoverer: "William Ramsay",
    desc: "Superman'in tek zayıflığı :) Gerçekte lazerler ve aydınlatmada kullanılır.",
    uses: [
      { icon: "💡", label: "Flaş Lambası", detail: "Fotoğraf flaşı ve hızlı aydınlatmada kripton lambası" },
      { icon: "🔬", label: "Uzunluk Standardı", detail: "1 metre Kr-86 emisyon dalgaboyu ile tanımlandı (1960-1983)" },
      { icon: "⚡", label: "Pencere Yalıtımı", detail: "Argondan iyi ısı yalıtımı için çift cam arası kripton" },
      { icon: "🔦", label: "Lazer", detail: "KrF eximer lazer — LASIK göz ameliyatında" },
      { icon: "🏋️", label: "Hava Tüpü", detail: "Derin dalış için azot yerine oksijen-kripton karışımı" }
    ]
  },
  {
    number: 37, symbol: "Rb", name: "Rubidium", nameTr: "Rubidyum",
    mass: 85.468, category: "alkali-metal",
    period: 5, group: 1,
    state: "solid", color: "#ffccd5",
    electrons: "2,8,18,8,1",
    melt: 39.31, boil: 688, density: 1.532,
    discovered: 1861, discoverer: "Robert Bunsen",
    desc: "Çok hassas atomik saatlerde kullanılan element.",
    uses: [
      { icon: "⏰", label: "Atomik Saat", detail: "Rubidyum osilatörleri GPS baz saatlerinde" },
      { icon: "🏥", label: "PET Tarama", detail: "Rb-82 kalp PET taramasında radyoizotop" },
      { icon: "📺", label: "Fotosel", detail: "Fotoçoğaltıcı tüplerde fotoemisiv katman" },
      { icon: "🔬", label: "BEC Deneyi", detail: "İlk Bose-Einstein yoğuşması Rb-87 atomlarıyla" },
      { icon: "🔭", label: "Uzay Saati", detail: "Uydu navigasyon sistemlerinde frekans standardı" }
    ]
  },
  {
    number: 38, symbol: "Sr", name: "Strontium", nameTr: "Stronsiyum",
    mass: 87.62, category: "alkaline-earth",
    period: 5, group: 2,
    state: "solid", color: "#ffe5b4",
    electrons: "2,8,18,8,2",
    melt: 777, boil: 1382, density: 2.64,
    discovered: 1790, discoverer: "Adair Crawford",
    desc: "Havai fişeklere kırmızı renk veren elementtir.",
    uses: [
      { icon: "🎆", label: "Havai Fişek", detail: "Sr nitrat ve Sr karbonat yanınca parlak kırmızı ışık" },
      { icon: "🦷", label: "Diş Macunu", detail: "Strontium klorür hassas diş macunlarında (Sensodyne)" },
      { icon: "📺", label: "CRT Ekran", detail: "Eski televizyon tüplerinde X-ışını bloke edici" },
      { icon: "☢️", label: "Nükleer Kirlilik", detail: "Sr-90 nükleer atıkta sorunlu radyoizotop" },
      { icon: "🦴", label: "Kemik Mineralürjisi", detail: "Stronsiyum ranelat osteoporoz tedavisinde (ilaç)" }
    ]
  },
  {
    number: 39, symbol: "Y", name: "Yttrium", nameTr: "İtriyum",
    mass: 88.906, category: "transition-metal",
    period: 5, group: 3,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,9,2",
    melt: 1522, boil: 3345, density: 4.472,
    discovered: 1794, discoverer: "Johan Gadolin",
    desc: "Renkli televizyon tüplerinin kırmızı fosforunun elementi.",
    uses: [
      { icon: "📺", label: "Kırmızı Fosfores", detail: "Y₂O₃:Eu CRT ekranında kırmızı ışıma maddesi" },
      { icon: "💡", label: "LED Fosfor", detail: "YAG:Ce sarı fosfor ile beyaz LED yapımı" },
      { icon: "🔬", label: "YAG Lazer", detail: "Nd:YAG lazer cerrahi ve malzeme işlemede" },
      { icon: "⚗️", label: "Süper İletken", detail: "YBCO — yüksek sıcaklık süperiletken malzeme" },
      { icon: "🦴", label: "Radyoterapi", detail: "Y-90 karaciğer kanseri ve eklem tedavisinde" }
    ]
  },
  {
    number: 40, symbol: "Zr", name: "Zirconium", nameTr: "Zirkonyum",
    mass: 91.224, category: "transition-metal",
    period: 5, group: 4,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,10,2",
    melt: 1855, boil: 4409, density: 6.511,
    discovered: 1789, discoverer: "Martin Heinrich Klaproth",
    desc: "Nükleer reaktörlerin yakıt kılıfı elementi. Zirkonyum oksit yapay elmas gibi parlak.",
    uses: [
      { icon: "⚛️", label: "Nükleer Yakıt", detail: "ZrO₂ kaplama nükleer yakıt çubuklarında koruyucu" },
      { icon: "💍", label: "Kübik Zirkonyum", detail: "ZrO₂ — sentetik pırlantanın en yaygın alternatifi" },
      { icon: "🦷", label: "Dental Zirkonyum", detail: "YSZ diş protezi ve implant üstü kronlar" },
      { icon: "🔥", label: "Refrakter", detail: "Çok yüksek erime noktası — fırın astarı malzemesi" },
      { icon: "🔬", label: "Oksijen Sensörü", detail: "Araba egzoz lambda sensöründe zirkonyum oksit" }
    ]
  },
  {
    number: 47, symbol: "Ag", name: "Silver", nameTr: "Gümüş",
    mass: 107.868, category: "transition-metal",
    period: 5, group: 11,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,18,1",
    melt: 961.8, boil: 2162, density: 10.501,
    discovered: -5000, discoverer: "Antik çağlardan bilinir",
    desc: "En yüksek elektrik ve ısı iletkenliğine sahip metal.",
    uses: [
      { icon: "💍", label: "Mücevher", detail: "925 ayar gümüş takı ve silverware" },
      { icon: "📷", label: "Fotoğraf Filmi", detail: "AgBr kristalleri ışığa duyarlı klasik film" },
      { icon: "🔌", label: "Elektrik Kontakları", detail: "En iletken metal, endüstriyel anahtar ve röle" },
      { icon: "🦠", label: "Antibakteriyal", detail: "Gümüş iyonları yara bandı ve anti-mikrop kaplama" },
      { icon: "☀️", label: "Güneş Pili", detail: "Si güneş hücresinin ön kontak gümüş pasta baskısı" }
    ]
  },
  {
    number: 50, symbol: "Sn", name: "Tin", nameTr: "Kalay",
    mass: 118.710, category: "post-transition",
    period: 5, group: 14,
    state: "solid", color: "#c8e6ff",
    electrons: "2,8,18,18,4",
    melt: 231.93, boil: 2602, density: 7.287,
    discovered: -3500, discoverer: "Antik çağlardan bilinir",
    desc: "Bronz Çağı'nın elementi. Modern lehim alaşımının vazgeçilmezi.",
    uses: [
      { icon: "🥫", label: "Konserve Kutu", detail: "Çelik üzerine kalay kaplama gıdayı korur" },
      { icon: "⚡", label: "Lehim", detail: "Sn-Ag-Cu kurşunsuz lehim elektronik devrelerde" },
      { icon: "🎺", label: "Bronz", detail: "Cu-Sn bronz alaşımı — tarihin ilk mühendislik metali" },
      { icon: "📱", label: "ITO Ekran", detail: "İndiyum kalay oksit dokunmatik ekran ve OLED katmanı" },
      { icon: "🔋", label: "Boya", detail: "Anti-statik boyalarda ve floresan lambada kalay bileşiği" }
    ]
  },
  {
    number: 56, symbol: "Ba", name: "Barium", nameTr: "Baryum",
    mass: 137.327, category: "alkaline-earth",
    period: 6, group: 2,
    state: "solid", color: "#ffe5b4",
    electrons: "2,8,18,18,8,2",
    melt: 727, boil: 1897, density: 3.594,
    discovered: 1808, discoverer: "Humphry Davy",
    desc: "Yeşil havai fişeğin ve X-ışını kontrastının elementi.",
    uses: [
      { icon: "🎆", label: "Yeşil Havai Fişek", detail: "Ba nitrat ve Ba klorat yanıkta koyu yeşil ışık" },
      { icon: "🔬", label: "X-Ray Kontrast", detail: "BaSO₄ süspansiyonu GI baryum grafisi için içilir" },
      { icon: "🏭", label: "Sondaj Çamuru", detail: "BaSO₄ (barit) petrol sondaj çamurunda yoğunlaştırıcı" },
      { icon: "📺", label: "CRT Cam", detail: "Baryum oksit CRT ekran camında X-ışınını tutar" },
      { icon: "⚗️", label: "Süper İletken", detail: "YBaCuO yüksek sıcaklık süperiletken yapısında" }
    ]
  },
  {
    number: 78, symbol: "Pt", name: "Platinum", nameTr: "Platin",
    mass: 195.084, category: "transition-metal",
    period: 6, group: 10,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,32,17,1",
    melt: 1768.3, boil: 3825, density: 21.447,
    discovered: 1735, discoverer: "Antonio de Ulloa",
    desc: "En değerli ve nadir metallerden biri. Kimyasal olarak son derece stabil.",
    uses: [
      { icon: "🚗", label: "Katalitik Konvertör", detail: "Egzoz gazlarını temizleyen Pt-Pd-Rh kataliz dönüştürücü" },
      { icon: "💍", label: "Mücevher", detail: "En prestijli nişan yüzüğü metali, korozyona dirençli" },
      { icon: "💊", label: "Kemoterapi", detail: "Cisplatin ve Carboplatin DNA'ya bağlanarak kanser öldürür" },
      { icon: "⚗️", label: "Kimyasal Kataliz", detail: "Hidrojen yakıt hücresi elektrotu, endüstriyel katalizör" },
      { icon: "🌡️", label: "RTD Sensör", detail: "Pt100/Pt1000 hassas sıcaklık ölçüm sensörleri" }
    ]
  },
  {
    number: 79, symbol: "Au", name: "Gold", nameTr: "Altın",
    mass: 196.967, category: "transition-metal",
    period: 6, group: 11,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,32,18,1",
    melt: 1064.18, boil: 2856, density: 19.282,
    discovered: -6000, discoverer: "Antik çağlardan bilinir",
    desc: "İnsanlığın en eski para ve değer sembolü. Paslanmayan, solmayan.",
    uses: [
      { icon: "💰", label: "Para & Yatırım", detail: "Merkez bankası rezervi, altın külçe, borsada işlem" },
      { icon: "💍", label: "Mücevher", detail: "18 ayar (750/1000) ile günlük takı dünyası" },
      { icon: "💻", label: "Elektronik Kontak", detail: "CPU soket, USB konnektör — korozyon yapmaz temas noktası" },
      { icon: "🚀", label: "Uzay Ekipmanı", detail: "Uydu ve uzay aracı yüzeyinde kızılötesi reflektör" },
      { icon: "🏥", label: "Tıbbi İmplant", detail: "Diş dolgusu (hâlâ kullanılan), artrit tedavisinde altın tuz" }
    ]
  },
  {
    number: 80, symbol: "Hg", name: "Mercury", nameTr: "Cıva",
    mass: 200.592, category: "transition-metal",
    period: 6, group: 12,
    state: "liquid", color: "#ffd6b0",
    electrons: "2,8,18,32,18,2",
    melt: -38.83, boil: 356.73, density: 13.534,
    discovered: -1500, discoverer: "Antik çağlardan bilinir",
    desc: "Oda sıcaklığında sıvı metal. Eski termometrelerin ve ayna kaplamasının elementi.",
    uses: [
      { icon: "🌡️", label: "Termometre (eski)", detail: "Artık yasaklı, dijital termoila ikame edildi" },
      { icon: "💡", label: "Floresan Lamba", detail: "Hg buharı UV yayar, fosfor beyaz ışığa çevirir" },
      { icon: "⚗️", label: "Kloralkali", detail: "Cl₂ ve NaOH elektrolizinde cıva katod hücreleri (eski)" },
      { icon: "🦷", label: "Amalgam Dolgu", detail: "Ag-Hg amalgam eski diş dolgusu (artık azalıyor)" },
      { icon: "🔬", label: "Bilimsel Alet", detail: "Manometre, tonometre, cıvalı anahtar" }
    ]
  },
  {
    number: 82, symbol: "Pb", name: "Lead", nameTr: "Kurşun",
    mass: 207.2, category: "post-transition",
    period: 6, group: 14,
    state: "solid", color: "#c8e6ff",
    electrons: "2,8,18,32,18,4",
    melt: 327.46, boil: 1749, density: 11.34,
    discovered: -7000, discoverer: "Antik çağlardan bilinir",
    desc: "En ağır stabil element. Radyasyona karşı en etkili kalkan.",
    uses: [
      { icon: "🔋", label: "Akü", detail: "Kurşun-asit akümülatör otomobil aküsü, UPS sistemi" },
      { icon: "☢️", label: "Radyasyon Zırhı", detail: "X-ray odası, nükleer tesis kurşun koruyucu kaplama" },
      { icon: "🔫", label: "Mermi", detail: "Mermi çekirdeği ve saçma olarak (tartışmalı, azalıyor)" },
      { icon: "🎸", label: "Kristal Cam", detail: "Kurşun kristal bardak — yüksek kırıcı indis (artık sınırlı)" },
      { icon: "🏊", label: "Ses Yalıtımı", detail: "Kurşun panel ses geçişini engeller, stüdyo duvarı" }
    ]
  },
  {
    number: 92, symbol: "U", name: "Uranium", nameTr: "Uranyum",
    mass: 238.029, category: "actinide",
    period: 7, group: 3,
    state: "solid", color: "#ffccd5",
    electrons: "2,8,18,32,21,9,2",
    melt: 1135, boil: 4131, density: 19.1,
    discovered: 1789, discoverer: "Martin Heinrich Klaproth",
    desc: "Nükleer çağın yakıtı. Bir kilogram uranyum 3000 ton kömüre eşit enerji üretir.",
    uses: [
      { icon: "⚛️", label: "Nükleer Reaktör", detail: "%3-5 zenginleştirme ile nükleer santral yakıtı" },
      { icon: "💣", label: "Nükleer Bomba", detail: "%90+ zenginleştirilmiş U-235 Hiroshima bombası" },
      { icon: "🪖", label: "Zırh Delici", detail: "Sıkıştırılmış uranyum M829 zırh delici mermi" },
      { icon: "🎨", label: "Uranium Camı", detail: "UV altında yeşil parlayan uranil cam (antik koleksiyon)" },
      { icon: "⏳", label: "Radyometrik Tarih", detail: "U-Pb izotop oranıyla milyarlarca yıl yaş tespiti" }
    ]
  },
  // Remaining key elements
  {
    number: 41, symbol: "Nb", name: "Niobium", nameTr: "Niyobyum",
    mass: 92.906, category: "transition-metal",
    period: 5, group: 5,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,12,1",
    melt: 2477, boil: 4744, density: 8.57,
    discovered: 1801, discoverer: "Charles Hatchett",
    desc: "Yüksek dayanımlı çelik alaşımının gizli bileşeni.",
    uses: [
      { icon: "🏗️", label: "Mikro Alaşım Çelik", detail: "İnce miktarda Nb çeliği dramatik şekilde güçlendirir" },
      { icon: "🚀", label: "Uzay Roketi", detail: "C-103 niyobyum alaşımı roket nozulunda" },
      { icon: "⚡", label: "Süperiletken", detail: "NbTi ve Nb₃Sn MRI mıknatıs teli" },
      { icon: "🎸", label: "Mücevher", detail: "Anodize niyobyum renkli, hipoalerjenik piercing" },
      { icon: "💻", label: "Kapasitör", detail: "Niyobyum oksit kapasitör elektronik devrelerde" }
    ]
  },
  {
    number: 42, symbol: "Mo", name: "Molybdenum", nameTr: "Molibden",
    mass: 95.95, category: "transition-metal",
    period: 5, group: 6,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,13,1",
    melt: 2623, boil: 4639, density: 10.22,
    discovered: 1778, discoverer: "Carl Wilhelm Scheele",
    desc: "En yüksek erime noktalı metallerden. Yüksek sıcaklık çeliğinin kalkanı.",
    uses: [
      { icon: "⚙️", label: "Yüksek Hız Çeliği", detail: "HSS takım çeliği, Mo sertliği ve ısı direncini artırır" },
      { icon: "🏭", label: "Kataliz", detail: "Petrokimya hidro-desülfürizasyon katalizöründe" },
      { icon: "🌱", label: "Bitki Enzimi", detail: "Nitrogenaz enziminin kofaktörü — azot fiksasyonu" },
      { icon: "⚡", label: "Elektrot", detail: "TFT LCD ekran ince film transistörünün Mo metal katmanı" },
      { icon: "🔬", label: "Mo-99 Nükleer Tıp", detail: "Tc-99m'ın ana kaynağı, tüm nükleer tıp taramalarında" }
    ]
  },
  {
    number: 44, symbol: "Ru", name: "Ruthenium", nameTr: "Rutenyum",
    mass: 101.07, category: "transition-metal",
    period: 5, group: 8,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,15,1",
    melt: 2334, boil: 4150, density: 12.41,
    discovered: 1844, discoverer: "Karl Ernst Claus",
    desc: "Nadir platin grubu metal. Katı disk sürücülerini güçlendiriyor.",
    uses: [
      { icon: "💽", label: "Sabit Disk", detail: "HDD manyetik katmanında Ru ince film (spintronik)" },
      { icon: "⚡", label: "Yakıt Hücresi", detail: "PEMFC elektrokimyasal enerji dönüşüm katalizörü" },
      { icon: "☀️", label: "DSSC Güneş Pili", detail: "Grätzel hücresi — rutenyum boya duyarlılaştırıcı" },
      { icon: "💍", label: "Platin Alaşımı", detail: "Pt-Ru alaşımı yüzük ve kalem ucunda sertleştirici" },
      { icon: "🔬", label: "Katalizör", detail: "NH₃ sentezinde ve organik kimyada katalitik hidrojenasyon" }
    ]
  },
  {
    number: 45, symbol: "Rh", name: "Rhodium", nameTr: "Rodyum",
    mass: 102.906, category: "transition-metal",
    period: 5, group: 9,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,16,1",
    melt: 1964, boil: 3695, density: 12.41,
    discovered: 1803, discoverer: "William Hyde Wollaston",
    desc: "Dünyanın en pahalı metallerinden biri. Catalytic converter'ın kalbi.",
    uses: [
      { icon: "🚗", label: "Egzoz Katalizörü", detail: "Rh NOx gazlarını N₂'ye indirgeyerek hava kirliliği azaltır" },
      { icon: "💍", label: "Rodyum Kaplama", detail: "Beyaz altın mücevher üstü rhodium kaplama parlak görünüm" },
      { icon: "🔬", label: "Kimya Katalizörü", label2: "", detail: "Asetik asit üretimi, hidrojenleme reaksiyonları" },
      { icon: "🏭", label: "Cam Elyaf", detail: "Fiberglas çekiminde rodyum-platin karışımlı çekme bushing" },
      { icon: "💡", label: "Termoeleman", detail: "Yüksek sıcaklık Pt-Rh termoeleman (tür R, S, B)" }
    ]
  },
  {
    number: 46, symbol: "Pd", name: "Palladium", nameTr: "Paladyum",
    mass: 106.42, category: "transition-metal",
    period: 5, group: 10,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,18,0",
    melt: 1554.9, boil: 2963, density: 12.023,
    discovered: 1803, discoverer: "William Hyde Wollaston",
    desc: "Hidrojen gazı emen nadir metal. Katalitik konvertör ve mücevherat.",
    uses: [
      { icon: "🚗", label: "Katalitik Konvertör", detail: "HC ve CO emisyonu palladyum üzerinde temizlenir" },
      { icon: "💍", label: "Beyaz Altın", detail: "Au-Pd alaşımı gerçek beyaz altın mücevher" },
      { icon: "⚡", label: "MLCC Kapasitör", detail: "Çok katmanlı seramik kapasitörde Pd elektrot" },
      { icon: "💊", label: "Kemoterapi", detail: "Deneysel Pd bazlı anti-kanser kompleksler" },
      { icon: "🔬", label: "Hidrojen Depolama", detail: "Pd içinden hidrojen geçer — saf H₂ üretim membranı" }
    ]
  },
  {
    number: 48, symbol: "Cd", name: "Cadmium", nameTr: "Kadmiyum",
    mass: 112.414, category: "transition-metal",
    period: 5, group: 12,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,18,2",
    melt: 321.07, boil: 767, density: 8.69,
    discovered: 1817, discoverer: "Friedrich Strohmeyer",
    desc: "Toksik ağır metal. NiCd pillerin ve CdTe güneş pillerinin elementi.",
    uses: [
      { icon: "🔋", label: "NiCd Pil", detail: "Eski şarjlı aletlerde nikel-kadmiyum batarya" },
      { icon: "☀️", label: "CdTe Güneş Pili", detail: "CdTe ince film paneli düşük maliyetli güneş enerjisi" },
      { icon: "🎨", label: "Kadmiyum Sarısı", detail: "Sanatçıların turuncu-sarı pigmenti CdS" },
      { icon: "⚙️", label: "Kaplama", detail: "Havacılık parçaları korozyon koruması için Cd kaplama" },
      { icon: "🔬", label: "CdSe Nanokristali", detail: "Kuantum nokta LED ve biyo-görüntüleme sensörü" }
    ]
  },
  {
    number: 49, symbol: "In", name: "Indium", nameTr: "İndiyum",
    mass: 114.818, category: "post-transition",
    period: 5, group: 13,
    state: "solid", color: "#c8e6ff",
    electrons: "2,8,18,18,3",
    melt: 156.6, boil: 2072, density: 7.31,
    discovered: 1863, discoverer: "Ferdinand Reich",
    desc: "Dokunmatik ekranların ve LCD'lerin kritik elementi.",
    uses: [
      { icon: "📱", label: "ITO Elektrotu", detail: "İndiyum kalay oksit şeffaf elektrot dokunmatik ekranda" },
      { icon: "💊", label: "Nükleer Tıp", detail: "In-111 ile beyaz kan hücresi taraması" },
      { icon: "🏎️", label: "Yüksek Performans Yatak", detail: "F1 motor yatağı kaplama, düşük sürtünme" },
      { icon: "☀️", label: "CIGS Güneş Hücresi", detail: "CuInGaSe₂ ince film güneş pili katmanı" },
      { icon: "🔬", label: "III-V Yarı İletken", detail: "InP lazer diyot, InAs sensör" }
    ]
  },
  {
    number: 51, symbol: "Sb", name: "Antimony", nameTr: "Antimon",
    mass: 121.760, category: "metalloid",
    period: 5, group: 15,
    state: "solid", color: "#d4c5f9",
    electrons: "2,8,18,18,5",
    melt: 630.63, boil: 1587, density: 6.68,
    discovered: 1450, discoverer: "Vannoccio Biringuccio",
    desc: "Eski Mısır'da göz makyajı (kohl). Bugün alev geciktirici ve yarı iletken.",
    uses: [
      { icon: "🔥", label: "Alev Geciktirici", detail: "Sb₂O₃ halojenlü alev geciktiricilerin sinerjisti" },
      { icon: "🔋", label: "Kurşun Alaşımı", detail: "Sb katkısı kurşun-asit akü plakasını güçlendirir" },
      { icon: "💻", label: "Yarı İletken Katkı", detail: "N-tipi yarı iletken üretiminde elektron donörü" },
      { icon: "🎨", label: "Pigment", detail: "Naples sarısı (antimon kurşunu) eski boya pigmenti" },
      { icon: "🔬", label: "InSb Sensör", detail: "Kızılötesi detektörler için InSb kristali" }
    ]
  },
  {
    number: 52, symbol: "Te", name: "Tellurium", nameTr: "Telür",
    mass: 127.60, category: "metalloid",
    period: 5, group: 16,
    state: "solid", color: "#d4c5f9",
    electrons: "2,8,18,18,6",
    melt: 449.51, boil: 988, density: 6.24,
    discovered: 1782, discoverer: "Franz-Joseph Müller von Reichenstein",
    desc: "Nadir metaloit. Yeniden yazılabilir CD/DVD ve güneş pilinin kritik elementi.",
    uses: [
      { icon: "💿", label: "DVD-RW Disk", detail: "GeSbTe faz değişim malzeme yeniden yazılabilir optik disk" },
      { icon: "☀️", label: "CdTe Güneş Pili", detail: "CdTe ince film güneş hücresi, First Solar panelleri" },
      { icon: "🔧", label: "Çelik Katkı", detail: "Te katkısı ile işlenebilirlik artışı (free-machining steel)" },
      { icon: "🔬", label: "Termoelektrik", detail: "Bi₂Te₃ termoelektrik soğutucu ve jeneratör" },
      { icon: "🔭", label: "NIM Dedektör", detail: "CdZnTe X-ışını ve gama dedektörü" }
    ]
  },
  {
    number: 53, symbol: "I", name: "Iodine", nameTr: "İyot",
    mass: 126.904, category: "halogen",
    period: 5, group: 17,
    state: "solid", color: "#b8f0c8",
    electrons: "2,8,18,18,7",
    melt: 113.7, boil: 184.3, density: 4.94,
    discovered: 1811, discoverer: "Bernard Courtois",
    desc: "Tiroit bezi için hayati mineral. En ağır halojen.",
    uses: [
      { icon: "🩺", label: "Antiseptik", detail: "Povidon-iyot (Batticon) yara temizliği" },
      { icon: "🦋", label: "Tiroit Hormonu", detail: "T3 ve T4 tiroit hormonu iyot içerir (guatr önleme)" },
      { icon: "🧂", label: "İyotlu Tuz", detail: "KI katkılı sofra tuzu — guatr hastalığını önler" },
      { icon: "☢️", label: "Nükleer Tıp", detail: "I-131 ile tiroit kanseri ve hipertroidi tedavisi" },
      { icon: "💡", label: "Halojen Lamba", detail: "WI₂ regeneratif döngüsü uzun ömürlü akkor lamba" }
    ]
  },
  {
    number: 54, symbol: "Xe", name: "Xenon", nameTr: "Ksenon",
    mass: 131.293, category: "noble-gas",
    period: 5, group: 18,
    state: "gas", color: "#d4f1d4",
    electrons: "2,8,18,18,8",
    melt: -111.7, boil: -108.1, density: 0.005887,
    discovered: 1898, discoverer: "William Ramsay",
    desc: "Araba far lambalarının ve uzay roketi (iyon motoru) yakıtının elementi.",
    uses: [
      { icon: "🚗", label: "HID Far Lambası", detail: "Xenon HID/Bi-Xenon farlar — mavi-beyaz keskin ışık" },
      { icon: "🚀", label: "İyon Motoru", detail: "Uzay araçlarında Xe iyonize edilerek itki sağlanır" },
      { icon: "🏥", label: "Genel Anestezi", detail: "Ksenon anestezik gaz — süper güvenli, hızlı iyileşme" },
      { icon: "🔬", label: "NMR Kontrast", detail: "Hiperpolarize Xe-129 MRI akciğer görüntüleme" },
      { icon: "💡", label: "Arama Projektörü", detail: "Yüksek yoğunluklu ksenon ark lambası sinema ve sahne" }
    ]
  },
  {
    number: 55, symbol: "Cs", name: "Cesium", nameTr: "Sezyum",
    mass: 132.905, category: "alkali-metal",
    period: 6, group: 1,
    state: "solid", color: "#ffccd5",
    electrons: "2,8,18,18,8,1",
    melt: 28.44, boil: 671, density: 1.93,
    discovered: 1860, discoverer: "Robert Bunsen",
    desc: "SI biriminin saniyesini tanımlayan element. Zaman'ın standartı.",
    uses: [
      { icon: "⏱️", label: "Atomik Saat", detail: "Cs-133 hiperince geçişi 1 saniyeyi tanımlar (SI)" },
      { icon: "📡", label: "GPS Sistemi", detail: "GPS uydu saatleri sezyum atomik saate göre ayarlı" },
      { icon: "🛢️", label: "Petrol Sondaj", detail: "Cs formate sıvı yüksek yoğunluklu sondaj çamuru" },
      { icon: "📷", label: "Fotoçoğaltıcı", detail: "Cs fotoemisif tur vakumlu dedektör ve night vision" },
      { icon: "🔬", label: "İyon İtici", detail: "Cs+ iyonu iyon bombardımanlı yüzey analiz cihazı" }
    ]
  },
  {
    number: 57, symbol: "La", name: "Lanthanum", nameTr: "Lantanyum",
    mass: 138.905, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,18,9,2",
    melt: 920, boil: 3464, density: 6.15,
    discovered: 1839, discoverer: "Carl Gustaf Mosander",
    desc: "Nadir toprak metallerinin başı. Yüksek kırıcı indisli lens camının elementi.",
    uses: [
      { icon: "📷", label: "Optik Lens", detail: "Lantanyum borosilikat yüksek kırıcı indis kamera lensi" },
      { icon: "🔋", label: "NiMH Pil", detail: "LaNi₅ alaşımı Prius bataryasında hidrojen depolama" },
      { icon: "🎬", label: "Kamera Arc Lambası", detail: "Film stüdyosu spot lambalarında lanthanum elektrodu" },
      { icon: "🏭", label: "FCC Katalizörü", detail: "Petrol rafineri fluid catalytic cracking katalizörü" },
      { icon: "🔬", label: "Süperiletken", detail: "LaH₁₀ yüksek basınçta yüksek Tc süperiletken" }
    ]
  },
  {
    number: 60, symbol: "Nd", name: "Neodymium", nameTr: "Neodim",
    mass: 144.242, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,22,8,2",
    melt: 1016, boil: 3074, density: 7.01,
    discovered: 1885, discoverer: "Carl Auer von Welsbach",
    desc: "Dünyanın en güçlü mıknatısının elementi. Rüzgar türbininin kalbi.",
    uses: [
      { icon: "🧲", label: "Nd-Fe-B Mıknatıs", detail: "Dünyanın en güçlü kalıcı mıknatısı, elektrik motoru" },
      { icon: "🚗", label: "Elektrikli Araç", detail: "Tesla ve tüm EV motorları neodim mıknatısı kullanır" },
      { icon: "💡", label: "Nd:YAG Lazer", detail: "Cerrahi, metal kesim, lazer gösterisi" },
      { icon: "🎨", label: "Cam Rengi", detail: "Nd oxide cam maviden kırmızıya değişen renk etkisi" },
      { icon: "🎧", label: "Kulaklık Mıknatısı", detail: "Premium kulaklık ve hoparlörde neodim mıknatıs sürücü" }
    ]
  },
  {
    number: 62, symbol: "Sm", name: "Samarium", nameTr: "Samaryum",
    mass: 150.36, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,24,8,2",
    melt: 1072, boil: 1794, density: 7.52,
    discovered: 1879, discoverer: "Paul-Émile Lecoq de Boisbaudran",
    desc: "Yüksek sıcaklık ortamında mükemmel güçlü mıknatıs alaşımı.",
    uses: [
      { icon: "🧲", label: "SmCo Mıknatısı", detail: "Yüksek sıcaklık stabil mıknatıs, havacılık ve savunma" },
      { icon: "☢️", label: "Nükleer Reaktör", detail: "Sm nötron emici kontrol çubuğu malzemesi" },
      { icon: "💊", label: "Kemik Kanseri", detail: "Sm-153 lexidronam kemik metastazı ağrı kesici" },
      { icon: "🔬", label: "Katalizör", detail: "Sm₂O₃ organik dönüşümlerde Lewis asit katalizörü" },
      { icon: "🎙️", label: "Mikrofon Mıknatısı", detail: "Erken dinamik mikrofon ve hoparlörlerde SmCo" }
    ]
  },
  {
    number: 63, symbol: "Eu", name: "Europium", nameTr: "Avrupiyum",
    mass: 151.964, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,25,8,2",
    melt: 822, boil: 1596, density: 5.24,
    discovered: 1901, discoverer: "Eugène-Anatole Demarçay",
    desc: "Euro banknotlarını koruyan element! Anti-sahtecilik fosfor.",
    uses: [
      { icon: "💶", label: "Euro Anti-Sahtecilik", detail: "Euro banknotlarda UV altında parlayan Eu fosforlar" },
      { icon: "📺", label: "Kırmızı Fosfores", detail: "Y₂O₃:Eu CRT TV kırmızı nokta, Eu³⁺ kırmızı ışıma" },
      { icon: "💡", label: "Floresan Lamba", detail: "Trifosfat floresan lamba kırmızı ve mavi Eu fosfor" },
      { icon: "🔬", label: "Biyo-İşaret", detail: "Eu şelat floresan zaman çözümlü biyoassay" },
      { icon: "📱", label: "OLED", detail: "Eu kompleksleri emissif OLED katmanında araştırılıyor" }
    ]
  },
  {
    number: 64, symbol: "Gd", name: "Gadolinium", nameTr: "Gadolinyum",
    mass: 157.25, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,25,9,2",
    melt: 1313, boil: 3273, density: 7.9,
    discovered: 1880, discoverer: "Jean Charles Galissard de Marignac",
    desc: "MRI kontrast maddesinin elementi. Nötr hayalet görüntülemesini mümkün kılar.",
    uses: [
      { icon: "🏥", label: "MRI Kontrast", detail: "Gd-DTPA (Magnevist) MRI'da damar ve tümör kontrast maddesi" },
      { icon: "☢️", label: "Nötron Emici", detail: "En yüksek nötron yakalama kesiti — reaktör zehirleme" },
      { icon: "🔬", label: "Spektroskopi", detail: "Nötron saçılma deneyi standardı" },
      { icon: "🧲", label: "Manyeto-kalori", detail: "Gd manyetik soğutma prototipi — enerji verimli soğutma" },
      { icon: "💡", label: "CD Fosfor", detail: "Gd₂O₂S:Tb X-ray görüntüleme intensifier paneli" }
    ]
  },
  {
    number: 66, symbol: "Dy", name: "Dysprosium", nameTr: "Disprosyum",
    mass: 162.500, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,28,8,2",
    melt: 1407, boil: 2562, density: 8.55,
    discovered: 1886, discoverer: "Paul-Émile Lecoq de Boisbaudran",
    desc: "Neodim mıknatısları yüksek sıcaklıkta güçlü tutan kritik katkı.",
    uses: [
      { icon: "🧲", label: "Nd Mıknatıs Katkısı", detail: "Dy katkısı Nd-Fe-B mıknatısın 200°C'de performansını korur" },
      { icon: "🚗", label: "EV Motor", detail: "Elektrikli araç motorunun yüksek sıcaklık kararlılığı" },
      { icon: "💡", label: "Metal Halojen Lamba", detail: "Dy iyodür yüksek yoğunluklu aydınlatma lambası" },
      { icon: "☢️", label: "Nükleer Dozimetre", detail: "Dy aktivasyonlu termolüminesans dozimetre (TLD)" },
      { icon: "🔬", label: "Manyetik Soğutma", detail: "Düşük sıcaklık manyeto-kalori malzeme araştırması" }
    ]
  },
  {
    number: 67, symbol: "Ho", name: "Holmium", nameTr: "Holmiyum",
    mass: 164.930, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,29,8,2",
    melt: 1461, boil: 2720, density: 8.795,
    discovered: 1878, discoverer: "Marc Delafontaine",
    desc: "En yüksek manyetik moment değerine sahip doğal element.",
    uses: [
      { icon: "💊", label: "Lazer Cerrahisi", detail: "Ho:YAG lazer böbrek taşı kırma ve yumuşak doku cerrahisi" },
      { icon: "🧲", label: "Mıknatıs Kutbu", detail: "Ho kutup parçaları nötron saçılma mıknatısında" },
      { icon: "🔬", label: "NMR Shift", detail: "Holmiyum komplex NMR kimyasal kayma reaktifi" },
      { icon: "☢️", label: "Nötron Yutma", detail: "Nükleer reaktörde güvenlik ve kontrol" },
      { icon: "🎨", label: "Cam Rengi", detail: "Holmiyum oksit kırmızı-sarı cam renklendirme" }
    ]
  },
  {
    number: 68, symbol: "Er", name: "Erbium", nameTr: "Erbiyum",
    mass: 167.259, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,30,8,2",
    melt: 1529, boil: 2868, density: 9.066,
    discovered: 1843, discoverer: "Carl Gustaf Mosander",
    desc: "Optik fiber internet altyapısının amplifikasyon elementi.",
    uses: [
      { icon: "📡", label: "Optik Fiber Amplifikasyon", detail: "EDFA (Er doped fiber amp) internet omurgasının kalbi" },
      { icon: "💊", label: "Er:YAG Lazer", detail: "Diş tedavisi ve deri yenileme lazer cerrahisi" },
      { icon: "🎨", label: "Cam Rengi", detail: "Er₂O₃ pembe renk cam ve seramik pigmenti" },
      { icon: "🌡️", label: "Kriyojen Soğutma", detail: "Er₃Ni manyeto-kalori soğutma malzeme" },
      { icon: "🔬", label: "Metalurji", detail: "Vanadyum alaşımına erbiyum katkısı mekanik özellik artışı" }
    ]
  },
  {
    number: 70, symbol: "Yb", name: "Ytterbium", nameTr: "İterbiyum",
    mass: 173.054, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,32,8,2",
    melt: 824, boil: 1196, density: 6.965,
    discovered: 1878, discoverer: "Jean Charles Galissard de Marignac",
    desc: "Fiber lazer teknolojisinin yükselen yıldızı.",
    uses: [
      { icon: "⚡", label: "Fiber Lazer", detail: "Yb fiber lazer metal kesim ve kaynak sanayiinin devrimcisi" },
      { icon: "⏱️", label: "Optik Atomik Saat", detail: "Yb optik saati Cs saatinden 100x daha hassas" },
      { icon: "🔬", label: "Baskı Sensörü", detail: "Yb yüksek basınç altında rezistans değişimi" },
      { icon: "💊", label: "X-Ray Kontrast", detail: "Yb bazlı CT kontrast araştırma aşamasında" },
      { icon: "🏭", label: "Çelik Katkı", detail: "Yb katkısıyla tane incelme ve özellik geliştirme" }
    ]
  },
  {
    number: 71, symbol: "Lu", name: "Lutetium", nameTr: "Lutetyum",
    mass: 174.967, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,32,9,2",
    melt: 1652, boil: 3402, density: 9.841,
    discovered: 1907, discoverer: "Georges Urbain",
    desc: "En ağır lantanit. PET tarama dedektörünün son nesil malzemesi.",
    uses: [
      { icon: "🏥", label: "PET Tarama", detail: "Lu₂SiO₅:Ce scintillator PET dedektör kristali" },
      { icon: "💊", label: "PSMA Tedavisi", detail: "Lu-177 DOTATATE prostat kanseri hedefli radyoterapi" },
      { icon: "⚗️", label: "Petrokimya Katalizörü", detail: "Lu metalosen polimerizasyon katalizörü araştırma" },
      { icon: "🔬", label: "Kronoloji", detail: "Lu-Hf izotop sistemi jeokronoloji ve meteorit yaşı" },
      { icon: "🧲", label: "Manyetik Malzeme", detail: "Lu₂Fe₁₄B alt bileşen mıknatıs araştırması" }
    ]
  },
  {
    number: 72, symbol: "Hf", name: "Hafnium", nameTr: "Hafniyum",
    mass: 178.49, category: "transition-metal",
    period: 6, group: 4,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,32,10,2",
    melt: 2233, boil: 4603, density: 13.31,
    discovered: 1923, discoverer: "Dirk Coster",
    desc: "Nükleer reaktör ve Intel işlemcilerin son nesil geçit oksidinin elementi.",
    uses: [
      { icon: "💻", label: "High-k Dielektrik", detail: "HfO₂ Intel 45nm+ CPU'larda silikon oksiti bölümledi" },
      { icon: "⚛️", label: "Nükleer Kontrol", detail: "Mükemmel nötron emicisi, denizaltı reaktör kontrol çubuğu" },
      { icon: "🚀", label: "Süper Alaşım", detail: "Hf nikel süper alaşımda jet motoru türbin kanatçığı" },
      { icon: "🔬", label: "İyon İmplant", detail: "Hafniyum iyonu yarı iletken dopant araştırması" },
      { icon: "🪟", label: "Optik Kaplama", detail: "UV/IR optik kaplama HfO₂ ince film" }
    ]
  },
  {
    number: 73, symbol: "Ta", name: "Tantalum", nameTr: "Tantal",
    mass: 180.948, category: "transition-metal",
    period: 6, group: 5,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,32,11,2",
    melt: 3017, boil: 5458, density: 16.69,
    discovered: 1802, discoverer: "Anders Gustaf Ekeberg",
    desc: "Cep telefonunun küçülmesini sağlayan element. Tartışmalı 'kanlı maden'.",
    uses: [
      { icon: "📱", label: "Tantalum Kapasitör", detail: "Telefon/laptop küçük boyutlu yüksek kapasitans kapasitör" },
      { icon: "🦴", label: "Medikal İmplant", detail: "Biyouyumlu kalça, omurga implantı ve cerrahi alet" },
      { icon: "🚀", label: "Yüksek Sıcaklık", detail: "Jet motoru nozulu, roket kılıfı refrakter malzeme" },
      { icon: "⚗️", label: "Kimyasal Reaktör", detail: "Korozyon dayanımlı tantal reaktör ve boru" },
      { icon: "💣", label: "Çatışma Madeni", detail: "Koltan (kolumbit-tantal) DRK'da silahlı grupları finanse etti" }
    ]
  },
  {
    number: 74, symbol: "W", name: "Tungsten", nameTr: "Tungsten",
    mass: 183.84, category: "transition-metal",
    period: 6, group: 6,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,32,12,2",
    melt: 3422, boil: 5555, density: 19.25,
    discovered: 1783, discoverer: "Juan José Elhuyar",
    desc: "En yüksek erime noktasına sahip metal (3422°C). Ampul filaman telinin elementi.",
    uses: [
      { icon: "💡", label: "Ampul Filamanı", detail: "W yüksek sıcaklıkta buharlaşmadan ışık saçar" },
      { icon: "🔩", label: "Sert Maden", detail: "WC (tungsten karbür) takım ucu, matkap, freze" },
      { icon: "🏋️", label: "Ağırlık Topu", detail: "Dart oku ve fishbait ağırlıklandırma" },
      { icon: "📡", label: "TIG Elektrodu", detail: "Tungsten TIG kaynak elektrodu — erimeyen tip" },
      { icon: "☢️", label: "Radyasyon Kalkanı", detail: "Kurşunun çevre dostu alternatifi X-ışını zırhı" }
    ]
  },
  {
    number: 75, symbol: "Re", name: "Rhenium", nameTr: "Renyum",
    mass: 186.207, category: "transition-metal",
    period: 6, group: 7,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,32,13,2",
    melt: 3186, boil: 5596, density: 21.02,
    discovered: 1925, discoverer: "Walter Noddack",
    desc: "Son keşfedilen stabil element. Jet motoru süper alaşımının kritik bileşeni.",
    uses: [
      { icon: "✈️", label: "Jet Motoru", detail: "Ni-Re süper alaşım tek kristal türbin kanatçığı" },
      { icon: "⚗️", label: "Katalitik Reforming", detail: "Pt-Re katalizörü düşük oktanlı yakıtı yüksek oktan benzine dönüştürür" },
      { icon: "🔬", label: "Elektron Mikroskop", detail: "Renyum W filaman elektron silah sistemi" },
      { icon: "🌡️", label: "Termoeleman", detail: "W-Re termoeleman 2300°C üzerine ölçüm" },
      { icon: "💎", label: "Nadir & Değerli", detail: "Altın ve platinden pahalı — yıllık üretim 50 ton" }
    ]
  },
  {
    number: 76, symbol: "Os", name: "Osmium", nameTr: "Osmiyum",
    mass: 190.23, category: "transition-metal",
    period: 6, group: 8,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,32,14,2",
    melt: 3033, boil: 5012, density: 22.59,
    discovered: 1803, discoverer: "Smithson Tennant",
    desc: "Dünyanın en yoğun elementi. Dolma kalem ucunun elementi.",
    uses: [
      { icon: "🖊️", label: "Dolma Kalem Ucu", detail: "Os-Ir alaşımı pürüzsüz, aşınmaz dolma kalem ucu" },
      { icon: "🔬", label: "Elektron Mikroskop", detail: "OsO₄ biyolojik doku boyama (kontrastlama) için" },
      { icon: "💡", label: "Elektrik Kontakları", detail: "Aşınmaya dirençli Os elektrik anahtar kontağı" },
      { icon: "💊", label: "Biyolojik Boyama", detail: "OsO₄ hücre zarı ve lipid boyama (dikkatli: toksik)" },
      { icon: "⚗️", label: "Kataliz", detail: "OsO₄ dihydroxylation organik sentez katalizörü" }
    ]
  },
  {
    number: 77, symbol: "Ir", name: "Iridium", nameTr: "İridyum",
    mass: 192.217, category: "transition-metal",
    period: 6, group: 9,
    state: "solid", color: "#ffd6b0",
    electrons: "2,8,18,32,15,2",
    melt: 2446, boil: 4428, density: 22.56,
    discovered: 1803, discoverer: "Smithson Tennant",
    desc: "Dinozorları yok eden asteroitin delili olan element. K-Pg sınırında yüksek konsantrasyon.",
    uses: [
      { icon: "🦕", label: "Dinozor Yok Oluşu", detail: "K-Pg sınır tabakasındaki Ir zenginliği asteroiti ispatlıyor" },
      { icon: "⚖️", label: "Uluslararası Kilogram", detail: "Pt-Ir alaşımı eski 1 kg standart prototipi (Paris'te saklı)" },
      { icon: "🚀", label: "Uzay Prob", detail: "Uzay aracı yakıt memesi, thruster — ısıya dayanımlı" },
      { icon: "🖊️", label: "Kalem Ucu", detail: "Iridium uçlu dolma kalem ve tükenmez kalem ucu" },
      { icon: "💊", label: "Kanser İlaçları", detail: "Ir kompleksleri fotodinamik kanser tedavisinde araştırılıyor" }
    ]
  },
  {
    number: 81, symbol: "Tl", name: "Thallium", nameTr: "Talyum",
    mass: 204.38, category: "post-transition",
    period: 6, group: 13,
    state: "solid", color: "#c8e6ff",
    electrons: "2,8,18,32,18,3",
    melt: 304, boil: 1473, density: 11.85,
    discovered: 1861, discoverer: "William Crookes",
    desc: "Agatha Christie'nin favori zehri. Nükleer tıpta kardiyak görüntülemede kullanılır.",
    uses: [
      { icon: "🏥", label: "Kardiyak SPECT", detail: "Tl-201 kalp kasına alım ile iskemi tespiti" },
      { icon: "🔬", label: "Kızılötesi Optik", detail: "Tl bromoiyodür (KRS-5) IR spektrometre penceresi" },
      { icon: "⚗️", label: "Süper İletken", detail: "TlBaCaCuO yüksek sıcaklık süperiletken bileşim" },
      { icon: "☢️", label: "Radyasyon Dedektörü", detail: "CsI:Tl ve NaI:Tl gama ışını scintillator" },
      { icon: "💀", label: "Tarihi Zehir", detail: "Tl₂SO₄ tatsız, kokusuz — Agatha Christie romanlarında zehir" }
    ]
  },
  {
    number: 83, symbol: "Bi", name: "Bismuth", nameTr: "Bizmut",
    mass: 208.980, category: "post-transition",
    period: 6, group: 15,
    state: "solid", color: "#c8e6ff",
    electrons: "2,8,18,32,18,5",
    melt: 271.5, boil: 1564, density: 9.747,
    discovered: 1753, discoverer: "Claude François Geoffroy",
    desc: "Gökkuşağı gibi renklenen büyüleyici kristal yapısı. Mide rahatsızlıklarının dostu.",
    uses: [
      { icon: "💊", label: "Mide Hapı", detail: "Bismol (Pepto-Bismol) ishal ve mide rahatsızlığı için" },
      { icon: "🔫", label: "Kurşunsuz Saçma", detail: "Kurşun yerine çevre dostu bismut saçma (avcılık)" },
      { icon: "🪢", label: "Düşük Eriyen Alaşım", detail: "Bi sprinkler sigorta kaplama — düşük erime noktası" },
      { icon: "🎨", label: "Pigment", detail: "Bizmut vanadat sarı pigment — kadmiyum sarısının alternatifi" },
      { icon: "💉", label: "H. pylori Tedavisi", detail: "Bizmut subsalisilat antibiyotikle mide ülseri tedavisi" }
    ]
  },
  {
    number: 84, symbol: "Po", name: "Polonium", nameTr: "Polonyum",
    mass: 209, category: "post-transition",
    period: 6, group: 16,
    state: "solid", color: "#c8e6ff",
    electrons: "2,8,18,32,18,6",
    melt: 254, boil: 962, density: 9.32,
    discovered: 1898, discoverer: "Marie Curie",
    desc: "Marie Curie'nin Polonya onuruna adlandırdığı element. Ölümcül radyoaktif.",
    uses: [
      { icon: "⚡", label: "Statik Eliminator", detail: "Po-210 alfa kaynağı endüstriyel statik yük giderici" },
      { icon: "🚀", label: "RTG Güç Kaynağı", detail: "Po-210 ısı üreteci eski Sovyet uydu güç sistemleri" },
      { icon: "☢️", label: "Araştırma", detail: "Alfa parçacığı kaynağı nükleer fizik deneyleri" },
      { icon: "🔬", label: "Nötron Kaynağı", detail: "Po-Be başlatıcı nötron üretim kaynağı" },
      { icon: "☠️", label: "Zehirleme Silahı", detail: "Litvinenko suikastı — Po-210 iz bırakmadan öldürür" }
    ]
  },
  {
    number: 86, symbol: "Rn", name: "Radon", nameTr: "Radon",
    mass: 222, category: "noble-gas",
    period: 6, group: 18,
    state: "gas", color: "#d4f1d4",
    electrons: "2,8,18,32,18,8",
    melt: -71, boil: -61.7, density: 0.00973,
    discovered: 1900, discoverer: "Friedrich Ernst Dorn",
    desc: "Evinizde sinsi tehlike. Uranyum bozunmasından oluşan radyoaktif soy gaz.",
    uses: [
      { icon: "🏥", label: "Radyoterapi (eski)", detail: "Radon kapsülleri tümör tedavisinde (artık kullanılmıyor)" },
      { icon: "🌍", label: "Deprem Öncü", detail: "Toprak radon gazı deprem öncesi ani artış gösterir" },
      { icon: "☢️", label: "Ev Tehlikesi", detail: "Bina altında biriken Rn akciğer kanseri riski — ölçtürün!" },
      { icon: "🔬", label: "Atmosfer Araştırma", detail: "Hava kütlesi hareketi ve tropopoz çalışmalarında tracer" },
      { icon: "⏳", label: "Yaşlandırma", detail: "Rn-222 / Ra-226 oranı granit yaşlandırmada" }
    ]
  },
  {
    number: 88, symbol: "Ra", name: "Radium", nameTr: "Radyum",
    mass: 226, category: "alkaline-earth",
    period: 7, group: 2,
    state: "solid", color: "#ffe5b4",
    electrons: "2,8,18,32,18,8,2",
    melt: 696, boil: 1413, density: 5.5,
    discovered: 1898, discoverer: "Marie Curie",
    desc: "Marie Curie'nin keşfettiği parlayan element. Radyumu ayırmak ömrünü kısalttı.",
    uses: [
      { icon: "🌟", label: "Işıldayan Saat", detail: "1900-1960 arası radyum boyası saatleri karanlıkta parlatırdı" },
      { icon: "🏥", label: "Kanser Tedavisi (eski)", detail: "İlk radyoterapi kaynağı Ra-226 — artık Ir-192 kullanılıyor" },
      { icon: "🔬", label: "Nötron Kaynağı", detail: "Ra-Be nötron kaynağı nükleer fizik araştırması" },
      { icon: "⚗️", label: "Araştırma Tarihi", detail: "Radyoaktivite kavramının temel keşif nesnesi" },
      { icon: "☠️", label: "Radyum Kızları", detail: "Saat fabrikası işçileri radyum boyasıyla ölümcül hastalandı" }
    ]
  },
  {
    number: 90, symbol: "Th", name: "Thorium", nameTr: "Toryum",
    mass: 232.038, category: "actinide",
    period: 7, group: 3,
    state: "solid", color: "#ffccd5",
    electrons: "2,8,18,32,18,10,2",
    melt: 1750, boil: 4788, density: 11.7,
    discovered: 1829, discoverer: "Jöns Jacob Berzelius",
    desc: "Uranyuma alternatif nükleer yakıt adayı. Hindistan toryum rezervleri dünya lideriydi.",
    uses: [
      { icon: "⚛️", label: "Alternatif Nükleer Yakıt", detail: "Th-232 → U-233 dönüşümü LFTR reaktör yakıtı" },
      { icon: "🔬", label: "TIG Elektrodu", detail: "%2 Th katkılı tungsten elektrod ark kararlılığı" },
      { icon: "💡", label: "Gaz Kandili Kılıfı", detail: "ThO₂ kılıf gaz ışığında parlama verimliliği (kısıtlı)" },
      { icon: "🪨", label: "Çerçeve Taşları", detail: "Monazit kumu toryum içerir, nadir toprak kaynağı" },
      { icon: "🔭", label: "Cam Optik", detail: "Th oksit yüksek kırma indisli optik cam (artık Nb alternatif)" }
    ]
  },
  {
    number: 91, symbol: "Pa", name: "Protactinium", nameTr: "Protaktinyum",
    mass: 231.036, category: "actinide",
    period: 7, group: 3,
    state: "solid", color: "#ffccd5",
    electrons: "2,8,18,32,20,9,2",
    melt: 1572, boil: 4000, density: 15.37,
    discovered: 1913, discoverer: "Kasimir Fajans",
    desc: "Son derece nadir ve radyoaktif. Bilimsel araştırma dışında kullanımı yok.",
    uses: [
      { icon: "🔬", label: "Bilimsel Araştırma", detail: "Çok az üretilen, esas olarak bilimsel çalışmalarda incelenir" },
      { icon: "⏳", label: "Jeokronoloji", detail: "Pa-231/Th-230 oranı derin deniz sedimanı tarihlemede" },
      { icon: "⚗️", label: "Nükleer Fizik", detail: "Aktinit dizisi araştırması için standart izotop" },
      { icon: "☢️", label: "U-233 Üretimi", detail: "Th-232 → Pa-233 → U-233 nükleer dönüşüm zinciri" },
      { icon: "🔭", label: "Astrofizik", detail: "Yıldız nükleosentez modellemesinde r-process ürünü" }
    ]
  },
  {
    number: 93, symbol: "Np", name: "Neptunium", nameTr: "Neptünyum",
    mass: 237, category: "actinide",
    period: 7, group: 3,
    state: "solid", color: "#ffccd5",
    electrons: "2,8,18,32,22,9,2",
    melt: 644, boil: 4000, density: 20.25,
    discovered: 1940, discoverer: "Edwin McMillan",
    desc: "İlk transuranyum element. Nükleer reaktörlerde uranyum yandan ürünü.",
    uses: [
      { icon: "☢️", label: "Nükleer Reaktör Ürünü", detail: "U-238 → Np-237 → Pu-238 reaksiyon zinciri" },
      { icon: "🔬", label: "Nötron Dedektörü", detail: "Np-237 çekirdek fiziği nötron doz ölçümü" },
      { icon: "🚀", label: "Pu-238 Üretimi", detail: "Np-237'den elde edilen Pu-238 uzay prob RTG kaynağı" },
      { icon: "⚗️", label: "Aktinit Kimyası", detail: "Transuranium kimyası temel araştırma elementi" },
      { icon: "⏳", label: "Yaş Belirleme", detail: "Np-237 uzun yarı ömrü (2.1 My) radyometrik tartışma" }
    ]
  },
  {
    number: 94, symbol: "Pu", name: "Plutonium", nameTr: "Plütonyum",
    mass: 244, category: "actinide",
    period: 7, group: 3,
    state: "solid", color: "#ffccd5",
    electrons: "2,8,18,32,24,8,2",
    melt: 639.4, boil: 3228, density: 19.84,
    discovered: 1940, discoverer: "Glenn T. Seaborg",
    desc: "Atom bombasının ve uzay problarının elementi. Radyolojik açıdan en tehlikelilerden.",
    uses: [
      { icon: "💣", label: "Nükleer Silah", detail: "Nagasaki'deki Fat Man bombası Pu-239 çekirdekli" },
      { icon: "⚛️", label: "MOX Nükleer Yakıt", detail: "Karışık oksit yakıt Pu+U ile reaktör enerjisi" },
      { icon: "🚀", label: "RTG Güç Kaynağı", detail: "Pu-238 Voyager, New Horizons, Cassini'yi besledi" },
      { icon: "🔬", label: "Araştırma İzotopu", detail: "Pu-239 nükleer mühendislik eğitim ve araştırma" },
      { icon: "☠️", label: "Radyolojik Tehlike", detail: "Alfa yayıcı — solunduğunda akciğer kanseri riski" }
    ]
  },
  {
    number: 95, symbol: "Am", name: "Americium", nameTr: "Amerikyum",
    mass: 243, category: "actinide",
    period: 7, group: 3,
    state: "solid", color: "#ffccd5",
    electrons: "2,8,18,32,25,8,2",
    melt: 1176, boil: 2607, density: 13.67,
    discovered: 1944, discoverer: "Glenn T. Seaborg",
    desc: "Evinizde var! Duman dedektörünün radyoaktif kalbi Am-241.",
    uses: [
      { icon: "🔥", label: "Duman Dedektörü", detail: "Am-241 alfa parçacığı duman izotopik duman alarmı" },
      { icon: "🔬", label: "Nükleer Araştırma", detail: "Nötron kaynağı laboratuvar ve ölçüm araçlarında" },
      { icon: "⚗️", label: "Ağırlık Standardı", detail: "Alfa spektrometri kalibrasyon kaynağı" },
      { icon: "🏥", label: "Medikal Ölçüm", detail: "Am-241 eski kemik dansitometresi X-ray kaynağı" },
      { icon: "🌡️", label: "Termoelektrik", detail: "Pu-238 üretimi için Am nötrona maruz bırakılır" }
    ]
  },
  {
    number: 58, symbol: "Ce", name: "Cerium", nameTr: "Seryum",
    mass: 140.116, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,19,9,2",
    melt: 798, boil: 3443, density: 6.77,
    discovered: 1803, discoverer: "Martin Heinrich Klaproth",
    desc: "En bol nadir toprak elementi. Katalitik konvertörün ve çelik iyileştiricinin elementi.",
    uses: [
      { icon: "🚗", label: "Egzoz Katalizörü", detail: "CeO₂ oksijen deposu işlevi görür, emisyon azaltır" },
      { icon: "🪟", label: "Renkli Cam UV Absorber", detail: "Ce₂O₃ UV ışığı emen optik cam katkısı" },
      { icon: "🏗️", label: "Çelik Katkısı", detail: "Ce kükürt ve oksijeni bağlar, çeliği sağlamlaştırır" },
      { icon: "💡", label: "Floresan Lamba", detail: "CeO₂:Tb yeşil fosfor floresan lamba bileşeni" },
      { icon: "🔥", label: "Çakmak Taşı", detail: "Mischmetal (Ce+La+diğer) çakma alaşımı — Feuerstein" }
    ]
  },
  {
    number: 59, symbol: "Pr", name: "Praseodymium", nameTr: "Praseodim",
    mass: 140.908, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,21,8,2",
    melt: 931, boil: 3520, density: 6.77,
    discovered: 1885, discoverer: "Carl Auer von Welsbach",
    desc: "Yeşil renkli cam ve güçlü mıknatıs alaşımının sarı-yeşil elementi.",
    uses: [
      { icon: "🧲", label: "Nd Mıknatıs", detail: "Pr neodim mıknatısı katkı elementidir (Nd-Pr-Fe-B)" },
      { icon: "🪟", label: "Kaynak Gözlüğü", detail: "Didimyum cam kaynak ve cam üfleme gözlükleri" },
      { icon: "🎨", label: "Sarı Cam Seramik", detail: "Pr sarısı seramik ve cam pigmenti (zirkon-Pr oksit)" },
      { icon: "✈️", label: "Yüksek Güçlü Magnet", detail: "Endüstriyel ve wind türbin generatör mıknatıslarında" },
      { icon: "🔬", label: "Kriyojenik Soğutma", detail: "Pr düşük sıcaklık manyetik soğutma araştırması" }
    ]
  },
  {
    number: 61, symbol: "Pm", name: "Promethium", nameTr: "Prometyum",
    mass: 145, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,23,8,2",
    melt: 1042, boil: 3000, density: 7.26,
    discovered: 1945, discoverer: "Jacob A. Marinsky",
    desc: "Doğada pratikte bulunmayan yalnızca radyoaktif lantanit.",
    uses: [
      { icon: "🔋", label: "Nükleer Pil", detail: "Pm-147 beta pili kalp pili ve uzay araçlarında (eski)" },
      { icon: "💡", label: "Karanlıkta Parıltı", detail: "Pm fosfor katmalı ışıldayan boya (radyum yerine eski)" },
      { icon: "🔬", label: "Beta Kaynağı", detail: "Bilimsel ölçüm ve kalibrasyon beta parçacık kaynağı" },
      { icon: "☢️", label: "Reaktör Ürünü", detail: "Uranyum fisyonundan üretilen yapay element" },
      { icon: "⚗️", label: "Araştırma", detail: "Lantanit kimyası araştırmasında referans element" }
    ]
  },
  {
    number: 65, symbol: "Tb", name: "Terbium", nameTr: "Terbiyum",
    mass: 158.925, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,27,8,2",
    melt: 1356, boil: 3230, density: 8.23,
    discovered: 1843, discoverer: "Carl Gustaf Mosander",
    desc: "Yeşil fosforun ve magnetostriksiyon malzemesinin elementi.",
    uses: [
      { icon: "💡", label: "Yeşil LED Fosfor", detail: "Y₃Al₅O₁₂:Tb yeşil fosfor ışıma, LED aydınlatma" },
      { icon: "🔊", label: "Sesli Aktüatör", detail: "Terfenol-D (Tb-Dy-Fe) güçlü magnetostriksiyon malzeme" },
      { icon: "💿", label: "Manyeto-Optik", detail: "Tb ince film manyeto-optik veri depolama" },
      { icon: "🔬", label: "Floresan İşaret", detail: "Tb³⁺ yeşil floresan biyoanaliz etiketi" },
      { icon: "🌿", label: "Nadir Toprak Katkı", detail: "Güçlü mıknatıs ve FCC katalizöründe minör katkı" }
    ]
  },
  {
    number: 69, symbol: "Tm", name: "Thulium", nameTr: "Tulyum",
    mass: 168.934, category: "lanthanide",
    period: 6, group: 3,
    state: "solid", color: "#c8d8e8",
    electrons: "2,8,18,31,8,2",
    melt: 1545, boil: 1950, density: 9.32,
    discovered: 1879, discoverer: "Per Teodor Cleve",
    desc: "En nadir lantanitlerden biri. Taşınabilir X-ray cihazının elementi.",
    uses: [
      { icon: "🔬", label: "Taşınabilir X-Ray", detail: "Tm-170 hastane dışı X-ray kaynağı (Tm→Yb-170)" },
      { icon: "💊", label: "Tm:YAG Lazer", detail: "Medikal lazer doku kesme ve koagülasyon" },
      { icon: "🌡️", label: "Yüksek Sıcaklık Lazer", detail: "2 µm dalgaboyu lazer fiber sensör sistemi" },
      { icon: "🔋", label: "Enerji Artırma", detail: "Upconverter materials güneş enerjisi verimliliği" },
      { icon: "⚗️", label: "Araştırma İzotopu", detail: "Nükleer spektroskopi kalibrasyon kaynağı" }
    ]
  }
];

// Grid position mapping [period, group]
const GRID_POSITIONS = {
  1:  [1,1],  2:  [1,18],
  3:  [2,1],  4:  [2,2],  5:  [2,13], 6:  [2,14], 7:  [2,15], 8:  [2,16], 9:  [2,17], 10: [2,18],
  11: [3,1],  12: [3,2],  13: [3,13], 14: [3,14], 15: [3,15], 16: [3,16], 17: [3,17], 18: [3,18],
  19: [4,1],  20: [4,2],  21: [4,3],  22: [4,4],  23: [4,5],  24: [4,6],  25: [4,7],  26: [4,8],
  27: [4,9],  28: [4,10], 29: [4,11], 30: [4,12], 31: [4,13], 32: [4,14], 33: [4,15], 34: [4,16],
  35: [4,17], 36: [4,18],
  37: [5,1],  38: [5,2],  39: [5,3],  40: [5,4],  41: [5,5],  42: [5,6],  43: [5,7],  44: [5,8],
  45: [5,9],  46: [5,10], 47: [5,11], 48: [5,12], 49: [5,13], 50: [5,14], 51: [5,15], 52: [5,16],
  53: [5,17], 54: [5,18],
  55: [6,1],  56: [6,2],  72: [6,4],  73: [6,5],  74: [6,6],  75: [6,7],  76: [6,8],
  77: [6,9],  78: [6,10], 79: [6,11], 80: [6,12], 81: [6,13], 82: [6,14], 83: [6,15], 84: [6,16],
  85: [6,17], 86: [6,18],
  87: [7,1],  88: [7,2],  104:[7,4],  105:[7,5],  106:[7,6],  107:[7,7],  108:[7,8],
  109:[7,9],  110:[7,10], 111:[7,11], 112:[7,12], 113:[7,13], 114:[7,14], 115:[7,15], 116:[7,16],
  117:[7,17], 118:[7,18]
};

const LANTHANIDES = [57,58,59,60,61,62,63,64,65,66,67,68,69,70,71];
const ACTINIDES   = [89,90,91,92,93,94,95,96,97,98,99,100,101,102,103];

const CATEGORY_COLORS = {
  "alkali-metal":    { bg: "#3d1a1a", border: "#e85d5d", text: "#ffaaaa", label: "Alkali Metal" },
  "alkaline-earth":  { bg: "#2d2010", border: "#e8a040", text: "#ffd080", label: "Toprak Alkali Metal" },
  "transition-metal":{ bg: "#1a1a2e", border: "#4a9eed", text: "#9ecfff", label: "Geçiş Metali" },
  "post-transition": { bg: "#1a2a1a", border: "#5cb85c", text: "#9cf09c", label: "Post-Geçiş Metali" },
  "metalloid":       { bg: "#1e1a2e", border: "#9b59b6", text: "#d4b0ff", label: "Metaloit (Yarı Metal)" },
  "nonmetal":        { bg: "#162028", border: "#5bc0de", text: "#a0dfff", label: "Ametal" },
  "halogen":         { bg: "#182818", border: "#5cb85c", text: "#90e890", label: "Halojen" },
  "noble-gas":       { bg: "#1a2808", border: "#a0d060", text: "#ceff80", label: "Soy Gaz" },
  "lanthanide":      { bg: "#201228", border: "#c060e0", text: "#e0a0ff", label: "Lantanit" },
  "actinide":        { bg: "#281010", border: "#e06060", text: "#ffb0b0", label: "Aktinit" },
  "unknown":         { bg: "#202020", border: "#808080", text: "#c0c0c0", label: "Bilinmiyor" }
};

window.ELEMENTS = ELEMENTS;
window.GRID_POSITIONS = GRID_POSITIONS;
window.LANTHANIDES = LANTHANIDES;
window.ACTINIDES = ACTINIDES;
window.CATEGORY_COLORS = CATEGORY_COLORS;
