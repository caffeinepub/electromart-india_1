import Types "../types/product-catalog";
import List "mo:core/List";
import Iter "mo:core/Iter";

module {
  public type Product = Types.Product;
  public type Category = Types.Category;
  public type ProductsPage = Types.ProductsPage;
  public type Spec = Types.Spec;

  public func getProducts(
    products : List.List<Product>,
    page : Nat,
    pageSize : Nat,
    category : ?Text,
  ) : ProductsPage {
    let filtered = switch (category) {
      case (null) { products.values() };
      case (?cat) { products.values().filter(func(p : Product) : Bool { p.category == cat }) };
    };
    let allFiltered = filtered.toArray();
    let total = allFiltered.size();
    let start = page * pageSize;
    if (start >= total) {
      return { products = []; total };
    };
    let end_ = if (start + pageSize > total) { total } else { start + pageSize };
    let pageProducts = allFiltered.sliceToArray(start, end_);
    { products = pageProducts; total };
  };

  public func getProduct(
    products : List.List<Product>,
    id : Nat,
  ) : ?Product {
    products.find(func(p : Product) : Bool { p.id == id });
  };

  public func getCategories(
    categories : List.List<Category>
  ) : [Category] {
    categories.toArray();
  };

  public func initCategories() : List.List<Category> {
    let cats = List.empty<Category>();
    cats.add({ id = "smartphones"; name = "Smartphones"; icon = "📱" });
    cats.add({ id = "laptops"; name = "Laptops"; icon = "💻" });
    cats.add({ id = "earbuds"; name = "Earbuds & Headphones"; icon = "🎧" });
    cats.add({ id = "smartwatches"; name = "Smart Watches"; icon = "⌚" });
    cats.add({ id = "appliances"; name = "Home Appliances"; icon = "🏠" });
    cats.add({ id = "accessories"; name = "Accessories"; icon = "🔌" });
    cats.add({ id = "gaming"; name = "Gaming Gadgets"; icon = "🎮" });
    cats;
  };

  public func initProducts() : List.List<Product> {
    let ps = List.empty<Product>();

    // === SMARTPHONES (10 products) ===
    ps.add({
      id = 1;
      name = "Samsung Galaxy S24 Ultra";
      description = "Flagship smartphone with titanium frame, 200MP camera, and S Pen built-in. AI-powered photography and productivity.";
      price = 124999;
      originalPrice = 134999;
      discountPercent = 7;
      category = "smartphones";
      imageUrl = "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80";
      specs = [
        { key = "Display"; value = "6.8\" QHD+ Dynamic AMOLED 2X, 120Hz" },
        { key = "Processor"; value = "Snapdragon 8 Gen 3" },
        { key = "RAM"; value = "12GB" },
        { key = "Storage"; value = "256GB" },
        { key = "Camera"; value = "200MP + 12MP + 10MP + 10MP" },
        { key = "Battery"; value = "5000mAh, 45W Fast Charging" },
        { key = "OS"; value = "Android 14 with One UI 6.1" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 2;
      name = "OnePlus 12";
      description = "Flagship with Hasselblad camera system, Snapdragon 8 Gen 3, and ultra-fast 100W charging.";
      price = 64999;
      originalPrice = 69999;
      discountPercent = 7;
      category = "smartphones";
      imageUrl = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80";
      specs = [
        { key = "Display"; value = "6.82\" LTPO AMOLED, 1-120Hz" },
        { key = "Processor"; value = "Snapdragon 8 Gen 3" },
        { key = "RAM"; value = "12GB" },
        { key = "Storage"; value = "256GB" },
        { key = "Camera"; value = "50MP Hasselblad + 48MP + 64MP" },
        { key = "Battery"; value = "5400mAh, 100W SuperVOOC" },
        { key = "OS"; value = "OxygenOS 14 (Android 14)" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 3;
      name = "Xiaomi 14 Pro";
      description = "Pro-grade Leica camera smartphone with ceramic back, Xiaomi HyperOS, and 50W wireless charging.";
      price = 89999;
      originalPrice = 99999;
      discountPercent = 10;
      category = "smartphones";
      imageUrl = "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80";
      specs = [
        { key = "Display"; value = "6.73\" LTPO AMOLED, 1-120Hz" },
        { key = "Processor"; value = "Snapdragon 8 Gen 3" },
        { key = "RAM"; value = "12GB" },
        { key = "Storage"; value = "256GB" },
        { key = "Camera"; value = "50MP Leica + 50MP + 50MP" },
        { key = "Battery"; value = "4880mAh, 120W HyperCharge" },
        { key = "OS"; value = "HyperOS (Android 14)" },
      ];
      badge = ?("New");
    });
    ps.add({
      id = 4;
      name = "Realme GT 6";
      description = "Performance powerhouse with AI-enhanced cameras, 5500mAh battery, and 120W fast charging.";
      price = 39999;
      originalPrice = 44999;
      discountPercent = 11;
      category = "smartphones";
      imageUrl = "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&q=80";
      specs = [
        { key = "Display"; value = "6.78\" AMOLED, 120Hz" },
        { key = "Processor"; value = "Snapdragon 8s Gen 3" },
        { key = "RAM"; value = "12GB" },
        { key = "Storage"; value = "256GB" },
        { key = "Camera"; value = "50MP Sony IMX906 + 50MP + 8MP" },
        { key = "Battery"; value = "5500mAh, 120W SuperVOOC" },
        { key = "OS"; value = "realme UI 5.0 (Android 14)" },
      ];
      badge = null;
    });
    ps.add({
      id = 5;
      name = "Vivo X100 Pro";
      description = "ZEISS-certified camera phone with periscope telephoto, Dimensity 9300, and 100W flash charge.";
      price = 89999;
      originalPrice = 94999;
      discountPercent = 5;
      category = "smartphones";
      imageUrl = "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&q=80";
      specs = [
        { key = "Display"; value = "6.78\" AMOLED, 120Hz, 2800 nits" },
        { key = "Processor"; value = "MediaTek Dimensity 9300" },
        { key = "RAM"; value = "16GB" },
        { key = "Storage"; value = "512GB" },
        { key = "Camera"; value = "50MP ZEISS + 50MP + 64MP Periscope" },
        { key = "Battery"; value = "5400mAh, 100W FlashCharge" },
        { key = "OS"; value = "OriginOS 4 (Android 14)" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 6;
      name = "OPPO Find X7 Ultra";
      description = "Dual periscope camera flagship with Hasselblad tuning, Snapdragon 8 Gen 3, and ceramic build.";
      price = 109999;
      originalPrice = 119999;
      discountPercent = 8;
      category = "smartphones";
      imageUrl = "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80";
      specs = [
        { key = "Display"; value = "6.82\" LTPO AMOLED, 1-120Hz" },
        { key = "Processor"; value = "Snapdragon 8 Gen 3" },
        { key = "RAM"; value = "16GB" },
        { key = "Storage"; value = "512GB" },
        { key = "Camera"; value = "50MP Hasselblad + 50MP + 50MP + 50MP" },
        { key = "Battery"; value = "5000mAh, 100W SuperVOOC" },
        { key = "OS"; value = "ColorOS 14 (Android 14)" },
      ];
      badge = ?("Limited");
    });
    ps.add({
      id = 7;
      name = "Samsung Galaxy A55 5G";
      description = "Mid-range 5G smartphone with stunning AMOLED display, IP67 rating, and 50MP triple camera.";
      price = 37999;
      originalPrice = 42999;
      discountPercent = 12;
      category = "smartphones";
      imageUrl = "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=80";
      specs = [
        { key = "Display"; value = "6.6\" FHD+ Super AMOLED, 120Hz" },
        { key = "Processor"; value = "Exynos 1480" },
        { key = "RAM"; value = "8GB" },
        { key = "Storage"; value = "128GB (expandable)" },
        { key = "Camera"; value = "50MP + 12MP + 5MP" },
        { key = "Battery"; value = "5000mAh, 25W Fast Charging" },
        { key = "OS"; value = "Android 14 with One UI 6.1" },
      ];
      badge = null;
    });
    ps.add({
      id = 8;
      name = "Xiaomi Redmi Note 13 Pro+";
      description = "200MP camera beast with Dimensity 7200 Ultra, IP68 rating, and curved AMOLED display.";
      price = 29999;
      originalPrice = 33999;
      discountPercent = 12;
      category = "smartphones";
      imageUrl = "https://images.unsplash.com/photo-1607936854279-55e8a4c64888?w=600&q=80";
      specs = [
        { key = "Display"; value = "6.67\" FHD+ Curved AMOLED, 120Hz" },
        { key = "Processor"; value = "MediaTek Dimensity 7200 Ultra" },
        { key = "RAM"; value = "8GB" },
        { key = "Storage"; value = "256GB" },
        { key = "Camera"; value = "200MP + 8MP + 2MP" },
        { key = "Battery"; value = "5000mAh, 120W HyperCharge" },
        { key = "OS"; value = "MIUI 14 (Android 13)" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 9;
      name = "OnePlus Nord CE 4";
      description = "Slim 5G smartphone with 100W SUPERVOOC, Sony IMX890 sensor, and Snapdragon 7 Gen 3.";
      price = 24999;
      originalPrice = 26999;
      discountPercent = 7;
      category = "smartphones";
      imageUrl = "https://images.unsplash.com/photo-1592890288564-76628a30a657?w=600&q=80";
      specs = [
        { key = "Display"; value = "6.67\" FHD+ AMOLED, 120Hz" },
        { key = "Processor"; value = "Snapdragon 7 Gen 3" },
        { key = "RAM"; value = "8GB" },
        { key = "Storage"; value = "128GB" },
        { key = "Camera"; value = "50MP Sony IMX890 + 8MP" },
        { key = "Battery"; value = "5500mAh, 100W SUPERVOOC" },
        { key = "OS"; value = "OxygenOS 14.1 (Android 14)" },
      ];
      badge = ?("New");
    });
    ps.add({
      id = 10;
      name = "iQOO 12";
      description = "Gaming flagship with Snapdragon 8 Gen 3, 144Hz AMOLED, Monster Touch buttons, and 120W flash charge.";
      price = 52999;
      originalPrice = 59999;
      discountPercent = 12;
      category = "smartphones";
      imageUrl = "https://images.unsplash.com/photo-1533228100845-08145b01de14?w=600&q=80";
      specs = [
        { key = "Display"; value = "6.78\" AMOLED, 144Hz, 3000 nits" },
        { key = "Processor"; value = "Snapdragon 8 Gen 3" },
        { key = "RAM"; value = "12GB" },
        { key = "Storage"; value = "256GB" },
        { key = "Camera"; value = "50MP OIS + 50MP + 64MP Periscope" },
        { key = "Battery"; value = "5000mAh, 120W FlashCharge" },
        { key = "OS"; value = "OriginOS 4 (Android 14)" },
      ];
      badge = ?("Hot Deal");
    });

    // === LAPTOPS (9 products) ===
    ps.add({
      id = 11;
      name = "Dell XPS 15 (2024)";
      description = "Premium laptop with InfinityEdge OLED display, Intel Core Ultra 9, NVIDIA RTX 4070, and premium aluminum build.";
      price = 199999;
      originalPrice = 219999;
      discountPercent = 9;
      category = "laptops";
      imageUrl = "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80";
      specs = [
        { key = "Display"; value = "15.6\" 3.5K OLED Touch, 120Hz" },
        { key = "Processor"; value = "Intel Core Ultra 9 185H" },
        { key = "RAM"; value = "32GB DDR5" },
        { key = "Storage"; value = "1TB PCIe NVMe SSD" },
        { key = "Graphics"; value = "NVIDIA GeForce RTX 4070 8GB" },
        { key = "Battery"; value = "86Whr, up to 13 hours" },
        { key = "OS"; value = "Windows 11 Home" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 12;
      name = "HP Spectre x360 14";
      description = "2-in-1 convertible laptop with OLED display, Intel Core Ultra 7, and pen support for creators.";
      price = 159999;
      originalPrice = 174999;
      discountPercent = 9;
      category = "laptops";
      imageUrl = "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80";
      specs = [
        { key = "Display"; value = "14\" 2.8K OLED Touch 120Hz" },
        { key = "Processor"; value = "Intel Core Ultra 7 165H" },
        { key = "RAM"; value = "16GB LPDDR5x" },
        { key = "Storage"; value = "1TB PCIe SSD" },
        { key = "Graphics"; value = "Intel Arc Graphics" },
        { key = "Battery"; value = "68Whr, up to 17 hours" },
        { key = "OS"; value = "Windows 11 Home" },
      ];
      badge = ?("New");
    });
    ps.add({
      id = 13;
      name = "Lenovo ThinkPad X1 Carbon Gen 12";
      description = "Ultra-light business laptop at just 1.12kg with MIL-SPEC durability and Intel vPro.";
      price = 149999;
      originalPrice = 164999;
      discountPercent = 9;
      category = "laptops";
      imageUrl = "https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?w=600&q=80";
      specs = [
        { key = "Display"; value = "14\" 2.8K IPS Anti-glare, 60Hz" },
        { key = "Processor"; value = "Intel Core Ultra 7 165U" },
        { key = "RAM"; value = "32GB LPDDR5x" },
        { key = "Storage"; value = "1TB PCIe SSD" },
        { key = "Graphics"; value = "Intel Graphics" },
        { key = "Weight"; value = "1.12 kg" },
        { key = "Battery"; value = "57Whr, up to 15 hours" },
      ];
      badge = null;
    });
    ps.add({
      id = 14;
      name = "ASUS ROG Strix G16 (2024)";
      description = "Gaming powerhouse with ROG Nebula Display, RTX 4080, and MUX Switch for max gaming performance.";
      price = 189999;
      originalPrice = 209999;
      discountPercent = 10;
      category = "laptops";
      imageUrl = "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=80";
      specs = [
        { key = "Display"; value = "16\" QHD+ 240Hz ROG Nebula" },
        { key = "Processor"; value = "Intel Core i9-14900HX" },
        { key = "RAM"; value = "32GB DDR5" },
        { key = "Storage"; value = "1TB PCIe Gen4 SSD" },
        { key = "Graphics"; value = "NVIDIA GeForce RTX 4080 12GB" },
        { key = "Battery"; value = "90Whr" },
        { key = "OS"; value = "Windows 11 Home" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 15;
      name = "Acer Swift 14 AI";
      description = "AI-powered ultrabook with Intel Core Ultra, NPU for on-device AI tasks, and Copilot+ PC features.";
      price = 89999;
      originalPrice = 99999;
      discountPercent = 10;
      category = "laptops";
      imageUrl = "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&q=80";
      specs = [
        { key = "Display"; value = "14\" 2.8K OLED, 120Hz" },
        { key = "Processor"; value = "Intel Core Ultra 5 125H" },
        { key = "RAM"; value = "16GB LPDDR5x" },
        { key = "Storage"; value = "512GB PCIe SSD" },
        { key = "Graphics"; value = "Intel Arc Graphics" },
        { key = "Battery"; value = "65Whr, up to 12 hours" },
        { key = "OS"; value = "Windows 11 Home" },
      ];
      badge = ?("New");
    });
    ps.add({
      id = 16;
      name = "HP Victus 15 Gaming";
      description = "Entry-level gaming laptop with RTX 4060, IPS 144Hz display, and great thermal design for sustained performance.";
      price = 79999;
      originalPrice = 89999;
      discountPercent = 11;
      category = "laptops";
      imageUrl = "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80";
      specs = [
        { key = "Display"; value = "15.6\" FHD IPS 144Hz" },
        { key = "Processor"; value = "Intel Core i7-13700H" },
        { key = "RAM"; value = "16GB DDR5" },
        { key = "Storage"; value = "512GB PCIe SSD" },
        { key = "Graphics"; value = "NVIDIA GeForce RTX 4060 8GB" },
        { key = "Battery"; value = "70.9Whr" },
        { key = "OS"; value = "Windows 11 Home" },
      ];
      badge = null;
    });
    ps.add({
      id = 17;
      name = "Lenovo IdeaPad Slim 5 Gen 9";
      description = "Slim everyday laptop with AMD Ryzen 7, OLED display, and long battery life for students and professionals.";
      price = 69999;
      originalPrice = 79999;
      discountPercent = 13;
      category = "laptops";
      imageUrl = "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600&q=80";
      specs = [
        { key = "Display"; value = "14\" 2.8K OLED, 90Hz" },
        { key = "Processor"; value = "AMD Ryzen 7 8845H" },
        { key = "RAM"; value = "16GB LPDDR5x" },
        { key = "Storage"; value = "512GB SSD" },
        { key = "Graphics"; value = "AMD Radeon 780M" },
        { key = "Battery"; value = "75Whr, up to 12 hours" },
        { key = "OS"; value = "Windows 11 Home" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 18;
      name = "Dell Inspiron 15 3530";
      description = "Reliable everyday laptop for home and office with Intel Core i5, ample storage, and slim design.";
      price = 52999;
      originalPrice = 59999;
      discountPercent = 12;
      category = "laptops";
      imageUrl = "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80";
      specs = [
        { key = "Display"; value = "15.6\" FHD IPS Anti-glare" },
        { key = "Processor"; value = "Intel Core i5-1335U" },
        { key = "RAM"; value = "8GB DDR4" },
        { key = "Storage"; value = "512GB SSD" },
        { key = "Graphics"; value = "Intel Iris Xe" },
        { key = "Battery"; value = "54Whr" },
        { key = "OS"; value = "Windows 11 Home" },
      ];
      badge = null;
    });
    ps.add({
      id = 19;
      name = "ASUS ZenBook 14 OLED";
      description = "Ultraslim OLED laptop with AMD Ryzen 7, OLED NanoEdge display, and ErgoSense keyboard.";
      price = 84999;
      originalPrice = 94999;
      discountPercent = 11;
      category = "laptops";
      imageUrl = "https://images.unsplash.com/photo-1527443224154-c4a573d5f000?w=600&q=80";
      specs = [
        { key = "Display"; value = "14\" 2.8K OLED, 90Hz, 0.2ms" },
        { key = "Processor"; value = "AMD Ryzen 7 8845H" },
        { key = "RAM"; value = "16GB LPDDR5x" },
        { key = "Storage"; value = "512GB PCIe SSD" },
        { key = "Graphics"; value = "AMD Radeon 780M" },
        { key = "Weight"; value = "1.2 kg" },
        { key = "Battery"; value = "75Whr, up to 13 hours" },
      ];
      badge = ?("Hot Deal");
    });

    // === EARBUDS & HEADPHONES (9 products) ===
    ps.add({
      id = 20;
      name = "Sony WH-1000XM5";
      description = "Industry-leading noise cancelling headphones with 30-hour battery, multipoint connection, and premium sound.";
      price = 26990;
      originalPrice = 29990;
      discountPercent = 10;
      category = "earbuds";
      imageUrl = "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80";
      specs = [
        { key = "Type"; value = "Over-ear, Wireless" },
        { key = "Driver"; value = "30mm Carbon Fiber Driver" },
        { key = "ANC"; value = "Dual Noise Sensor Technology" },
        { key = "Battery"; value = "30 hours (ANC on)" },
        { key = "Charging"; value = "USB-C, 3 min = 3 hours" },
        { key = "Connectivity"; value = "Bluetooth 5.2, Multipoint" },
        { key = "Weight"; value = "250g" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 21;
      name = "Apple AirPods Pro (2nd Gen)";
      description = "Premium TWS with Adaptive Transparency, Personalized Spatial Audio, H2 chip, and MagSafe charging case.";
      price = 24900;
      originalPrice = 26900;
      discountPercent = 7;
      category = "earbuds";
      imageUrl = "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80";
      specs = [
        { key = "Type"; value = "In-ear TWS" },
        { key = "Chip"; value = "Apple H2" },
        { key = "ANC"; value = "Active Noise Cancellation" },
        { key = "Battery"; value = "6h (30h with case)" },
        { key = "Charging"; value = "MagSafe / Lightning / USB-C" },
        { key = "Water Resistance"; value = "IPX4" },
        { key = "Connectivity"; value = "Bluetooth 5.3" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 22;
      name = "Samsung Galaxy Buds3 Pro";
      description = "Premium earbuds with ANC, 360 Audio, Blade design, and intelligent 3-mic system for crystal clear calls.";
      price = 17999;
      originalPrice = 19999;
      discountPercent = 10;
      category = "earbuds";
      imageUrl = "https://images.unsplash.com/photo-1631176093617-7a931b8b8789?w=600&q=80";
      specs = [
        { key = "Type"; value = "In-ear TWS" },
        { key = "Driver"; value = "Dual Driver (10.5mm + Planar)" },
        { key = "ANC"; value = "Intelligent ANC" },
        { key = "Battery"; value = "6h (30h with case)" },
        { key = "Charging"; value = "USB-C, Wireless" },
        { key = "Water Resistance"; value = "IPX7" },
        { key = "Connectivity"; value = "Bluetooth 5.4" },
      ];
      badge = ?("New");
    });
    ps.add({
      id = 23;
      name = "JBL Tour Pro 2";
      description = "Smart earbuds with smart charging case that has touchscreen display for notifications and music controls.";
      price = 19999;
      originalPrice = 24999;
      discountPercent = 20;
      category = "earbuds";
      imageUrl = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80";
      specs = [
        { key = "Type"; value = "In-ear TWS" },
        { key = "Driver"; value = "9.9mm" },
        { key = "ANC"; value = "True Adaptive ANC" },
        { key = "Battery"; value = "10h (40h with smart case)" },
        { key = "Charging"; value = "USB-C, Wireless" },
        { key = "Special Feature"; value = "Smart Charging Case with screen" },
        { key = "Connectivity"; value = "Bluetooth 5.3" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 24;
      name = "boAt Rockerz 550";
      description = "Bluetooth over-ear headphones with 20-hour battery, padded ear cushions, and foldable design.";
      price = 1499;
      originalPrice = 2999;
      discountPercent = 50;
      category = "earbuds";
      imageUrl = "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80";
      specs = [
        { key = "Type"; value = "Over-ear, Wireless" },
        { key = "Driver"; value = "40mm" },
        { key = "Battery"; value = "20 hours" },
        { key = "Charging"; value = "Micro-USB" },
        { key = "Connectivity"; value = "Bluetooth 5.0" },
        { key = "Weight"; value = "180g" },
        { key = "Color"; value = "Midnight Black" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 25;
      name = "Sennheiser Momentum 4 Wireless";
      description = "Audiophile-grade wireless headphones with 60-hour battery, ANC, and Sennheiser sound signature.";
      price = 24990;
      originalPrice = 27990;
      discountPercent = 11;
      category = "earbuds";
      imageUrl = "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=80";
      specs = [
        { key = "Type"; value = "Over-ear, Wireless" },
        { key = "Driver"; value = "42mm" },
        { key = "ANC"; value = "Adaptive ANC" },
        { key = "Battery"; value = "60 hours" },
        { key = "Charging"; value = "USB-C" },
        { key = "Connectivity"; value = "Bluetooth 5.2" },
        { key = "Weight"; value = "293g" },
      ];
      badge = null;
    });
    ps.add({
      id = 26;
      name = "realme Buds Air 6 Pro";
      description = "Premium TWS earbuds with ANC, LDAC Hi-Res Audio, and 10mm dynamic driver for rich sound.";
      price = 3999;
      originalPrice = 4999;
      discountPercent = 20;
      category = "earbuds";
      imageUrl = "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80";
      specs = [
        { key = "Type"; value = "In-ear TWS" },
        { key = "Driver"; value = "10mm LCP Dynamic" },
        { key = "ANC"; value = "Up to 50dB ANC" },
        { key = "Battery"; value = "7h (38h with case)" },
        { key = "Charging"; value = "USB-C, 10min = 2.5h" },
        { key = "Connectivity"; value = "Bluetooth 5.3, LDAC" },
        { key = "Water Resistance"; value = "IP55" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 27;
      name = "JBL Tune 770NC";
      description = "Comfortable wireless headphones with Adaptive ANC, JBL Pure Bass Sound, and 70-hour battery life.";
      price = 7999;
      originalPrice = 9999;
      discountPercent = 20;
      category = "earbuds";
      imageUrl = "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80";
      specs = [
        { key = "Type"; value = "Over-ear, Wireless" },
        { key = "Driver"; value = "40mm" },
        { key = "ANC"; value = "Adaptive Noise Cancellation" },
        { key = "Battery"; value = "70 hours (ANC off)" },
        { key = "Charging"; value = "USB-C" },
        { key = "Connectivity"; value = "Bluetooth 5.3" },
        { key = "Weight"; value = "215g" },
      ];
      badge = null;
    });
    ps.add({
      id = 28;
      name = "boAt Airdopes 141";
      description = "Budget TWS earbuds with 42-hour total playtime, BEAST mode for gaming, and IPX4 water resistance.";
      price = 999;
      originalPrice = 1499;
      discountPercent = 33;
      category = "earbuds";
      imageUrl = "https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=600&q=80";
      specs = [
        { key = "Type"; value = "In-ear TWS" },
        { key = "Driver"; value = "8mm" },
        { key = "Battery"; value = "6h (42h with case)" },
        { key = "Gaming Mode"; value = "BEAST Mode (60ms latency)" },
        { key = "Water Resistance"; value = "IPX4" },
        { key = "Connectivity"; value = "Bluetooth 5.1" },
        { key = "Charging"; value = "USB-C" },
      ];
      badge = ?("Hot Deal");
    });

    // === SMART WATCHES (7 products) ===
    ps.add({
      id = 29;
      name = "Apple Watch Series 9";
      description = "The most capable Apple Watch with Double Tap gesture, S9 chip, bright Always-On display, and carbon neutral option.";
      price = 41900;
      originalPrice = 44900;
      discountPercent = 7;
      category = "smartwatches";
      imageUrl = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80";
      specs = [
        { key = "Display"; value = "1.9\" Retina LTPO OLED, 2000 nits" },
        { key = "Chip"; value = "Apple S9 SiP" },
        { key = "Health"; value = "ECG, SpO2, Temperature, Crash Detection" },
        { key = "Battery"; value = "18 hours (36h Low Power)" },
        { key = "Water Resistance"; value = "WR50 (50m)" },
        { key = "Connectivity"; value = "GPS + Cellular" },
        { key = "OS"; value = "watchOS 10" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 30;
      name = "Samsung Galaxy Watch 6 Classic";
      description = "Premium smartwatch with rotating bezel, BioActive sensor for advanced health tracking, and Wear OS 4.";
      price = 34999;
      originalPrice = 38999;
      discountPercent = 10;
      category = "smartwatches";
      imageUrl = "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80";
      specs = [
        { key = "Display"; value = "1.47\" Super AMOLED, 480x480" },
        { key = "Processor"; value = "Exynos W930" },
        { key = "Health"; value = "BioActive Sensor, Body Composition" },
        { key = "Battery"; value = "300mAh, 40h" },
        { key = "Water Resistance"; value = "5ATM + IP68" },
        { key = "Connectivity"; value = "Bluetooth 5.3, Wi-Fi, LTE" },
        { key = "OS"; value = "Wear OS 4 with One UI Watch 6" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 31;
      name = "Noise ColorFit Ultra 3";
      description = "Feature-packed smartwatch with 1.96\" AMOLED display, AI voice assistant, and 100+ sports modes at an affordable price.";
      price = 3499;
      originalPrice = 5999;
      discountPercent = 42;
      category = "smartwatches";
      imageUrl = "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80";
      specs = [
        { key = "Display"; value = "1.96\" AMOLED, 410x502" },
        { key = "Health"; value = "SpO2, Heart Rate, Stress, Sleep" },
        { key = "Battery"; value = "7 days typical" },
        { key = "Water Resistance"; value = "IP68" },
        { key = "Sports Modes"; value = "100+" },
        { key = "Connectivity"; value = "Bluetooth 5.3" },
        { key = "Strap"; value = "Silicone, 22mm" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 32;
      name = "boAt Xtend Pro";
      description = "Smartwatch with 1.78\" AMOLED display, ECG on demand, SpO2, and up to 7 days battery life.";
      price = 2999;
      originalPrice = 4999;
      discountPercent = 40;
      category = "smartwatches";
      imageUrl = "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=600&q=80";
      specs = [
        { key = "Display"; value = "1.78\" AMOLED Curved" },
        { key = "Health"; value = "ECG, SpO2, Heart Rate, Sleep" },
        { key = "Battery"; value = "7 days" },
        { key = "Water Resistance"; value = "IP68" },
        { key = "Sports Modes"; value = "70+" },
        { key = "Connectivity"; value = "Bluetooth 5.0" },
        { key = "Strap"; value = "Fluoro Elastomer, 22mm" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 33;
      name = "Amazfit GTR 4";
      description = "Fitness smartwatch with Dual-Band GPS, health monitoring suite, and up to 14-day battery life.";
      price = 13999;
      originalPrice = 17999;
      discountPercent = 22;
      category = "smartwatches";
      imageUrl = "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80";
      specs = [
        { key = "Display"; value = "1.43\" AMOLED, 466x466" },
        { key = "Health"; value = "Bio-Tracker PPG, ECG, SpO2" },
        { key = "Battery"; value = "14 days typical" },
        { key = "GPS"; value = "Dual-Band 5-System" },
        { key = "Water Resistance"; value = "5ATM" },
        { key = "Sports Modes"; value = "150+" },
        { key = "Connectivity"; value = "Bluetooth 5.0, Wi-Fi" },
      ];
      badge = null;
    });
    ps.add({
      id = 34;
      name = "Garmin Venu 3";
      description = "Advanced wellness smartwatch with sleep coaching, wheelchair mode, AMOLED display, and Garmin Pay.";
      price = 44999;
      originalPrice = 49999;
      discountPercent = 10;
      category = "smartwatches";
      imageUrl = "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=600&q=80";
      specs = [
        { key = "Display"; value = "1.4\" AMOLED, 454x454" },
        { key = "Health"; value = "Sleep Coach, HRV, Body Battery" },
        { key = "Battery"; value = "14 days smartwatch, 26h GPS" },
        { key = "Water Resistance"; value = "5ATM" },
        { key = "GPS"; value = "Multi-band GPS" },
        { key = "Payments"; value = "Garmin Pay (NFC)" },
        { key = "Connectivity"; value = "Bluetooth 5.0, Wi-Fi, ANT+" },
      ];
      badge = ?("New");
    });
    ps.add({
      id = 35;
      name = "OnePlus Watch 2";
      description = "Smartwatch with Wear OS 4, dual OS architecture, AMOLED display, and 100-hour battery life with smart switching.";
      price = 24999;
      originalPrice = 26999;
      discountPercent = 7;
      category = "smartwatches";
      imageUrl = "https://images.unsplash.com/photo-1434494817513-cc112a976e36?w=600&q=80";
      specs = [
        { key = "Display"; value = "1.43\" AMOLED Sapphire, 466x466" },
        { key = "Processor"; value = "Snapdragon W5 Gen 1 + BES2700" },
        { key = "Battery"; value = "500mAh, 100h Smart mode" },
        { key = "Water Resistance"; value = "5ATM + IP68" },
        { key = "Sports Modes"; value = "100+" },
        { key = "Connectivity"; value = "Bluetooth 5.3, Wi-Fi, NFC" },
        { key = "OS"; value = "Wear OS 4" },
      ];
      badge = ?("New");
    });

    // === HOME APPLIANCES (8 products) ===
    ps.add({
      id = 36;
      name = "Samsung 55\" 4K QLED Smart TV";
      description = "Premium QLED TV with Quantum Dot technology, 100% Color Volume, Object Tracking Sound+, and Gaming Hub.";
      price = 74990;
      originalPrice = 89990;
      discountPercent = 17;
      category = "appliances";
      imageUrl = "https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=600&q=80";
      specs = [
        { key = "Display"; value = "55\" 4K QLED, 120Hz" },
        { key = "HDR"; value = "Quantum HDR, HDR10+" },
        { key = "Audio"; value = "40W, Object Tracking Sound+" },
        { key = "Smart"; value = "Tizen OS, SmartThings" },
        { key = "Gaming"; value = "Gaming Hub, 4K@120Hz" },
        { key = "Connectivity"; value = "4x HDMI 2.1, 2x USB, Wi-Fi" },
        { key = "Warranty"; value = "1 Year" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 37;
      name = "LG 1.5 Ton 5 Star Inverter AC";
      description = "Energy-efficient split AC with DUAL Inverter Compressor, 4-in-1 convertible mode, and self-cleaning filter.";
      price = 44990;
      originalPrice = 52990;
      discountPercent = 15;
      category = "appliances";
      imageUrl = "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80";
      specs = [
        { key = "Capacity"; value = "1.5 Ton" },
        { key = "Star Rating"; value = "5 Star (ISEER: 5.20)" },
        { key = "Compressor"; value = "DUAL Inverter" },
        { key = "Cooling"; value = "HD Filter, Auto Clean" },
        { key = "Modes"; value = "4-in-1 Convertible" },
        { key = "Wi-Fi"; value = "Yes, ThinQ App" },
        { key = "Warranty"; value = "1Y comprehensive, 10Y compressor" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 38;
      name = "Samsung 253L Double Door Refrigerator";
      description = "Frost-free double door fridge with Digital Inverter Technology, All-Around Cooling, and Deodorizer.";
      price = 29990;
      originalPrice = 34990;
      discountPercent = 14;
      category = "appliances";
      imageUrl = "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=600&q=80";
      specs = [
        { key = "Capacity"; value = "253 Litres" },
        { key = "Type"; value = "Double Door, Frost Free" },
        { key = "Star Rating"; value = "3 Star" },
        { key = "Compressor"; value = "Digital Inverter" },
        { key = "Cooling"; value = "All-Around Cooling, Deodorizer" },
        { key = "Color"; value = "Midnight Black" },
        { key = "Warranty"; value = "1Y comprehensive, 10Y compressor" },
      ];
      badge = null;
    });
    ps.add({
      id = 39;
      name = "IFB 7 Kg Front Load Washing Machine";
      description = "Front load washing machine with 3D Wash System, Aqua Energie treatment, and 1400 RPM spin speed.";
      price = 34990;
      originalPrice = 39990;
      discountPercent = 13;
      category = "appliances";
      imageUrl = "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&q=80";
      specs = [
        { key = "Capacity"; value = "7 Kg" },
        { key = "Type"; value = "Front Load, Fully Automatic" },
        { key = "Spin Speed"; value = "1400 RPM" },
        { key = "Programs"; value = "11 Wash Programs" },
        { key = "Energy Rating"; value = "5 Star" },
        { key = "Special"; value = "Aqua Energie, 3D Wash" },
        { key = "Warranty"; value = "2Y comprehensive, 10Y motor" },
      ];
      badge = null;
    });
    ps.add({
      id = 40;
      name = "Dyson V15 Detect Absolute";
      description = "Intelligent cordless vacuum with laser dust detection, HEPA filtration, LCD display, and 60-min battery.";
      price = 62900;
      originalPrice = 68900;
      discountPercent = 9;
      category = "appliances";
      imageUrl = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80";
      specs = [
        { key = "Suction"; value = "240 AW max" },
        { key = "Battery"; value = "60 min max run time" },
        { key = "Filtration"; value = "Whole Machine HEPA" },
        { key = "Laser"; value = "Green Laser Illumination" },
        { key = "Display"; value = "LCD Screen" },
        { key = "Bin Capacity"; value = "0.77 L" },
        { key = "Weight"; value = "3.1 kg" },
      ];
      badge = ?("New");
    });
    ps.add({
      id = 41;
      name = "Philips 3000i Air Purifier";
      description = "Smart air purifier with HEPA NanoProtect filter, removes 99.97% particles, and air quality indicator.";
      price = 18999;
      originalPrice = 22999;
      discountPercent = 17;
      category = "appliances";
      imageUrl = "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80";
      specs = [
        { key = "Coverage"; value = "Up to 79 m²" },
        { key = "CADR"; value = "333 m³/h" },
        { key = "Filter"; value = "NanoProtect HEPA Series 2" },
        { key = "Efficiency"; value = "99.97% particles 0.003μm" },
        { key = "Modes"; value = "Auto, Sleep, Turbo" },
        { key = "Connectivity"; value = "Wi-Fi, Air+ App" },
        { key = "Noise"; value = "33-65 dB" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 42;
      name = "Sony 65\" BRAVIA XR OLED TV";
      description = "Flagship OLED TV with Cognitive Processor XR, Acoustic Surface Audio+, and PlayStation 5 features built-in.";
      price = 249990;
      originalPrice = 279990;
      discountPercent = 11;
      category = "appliances";
      imageUrl = "https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=600&q=80";
      specs = [
        { key = "Display"; value = "65\" 4K OLED XR Triluminos Pro" },
        { key = "Processor"; value = "Cognitive Processor XR" },
        { key = "HDR"; value = "XR OLED Contrast, Dolby Vision" },
        { key = "Audio"; value = "Acoustic Surface Audio+" },
        { key = "Gaming"; value = "HDMI 2.1, 4K@120Hz, VRR" },
        { key = "OS"; value = "Google TV" },
        { key = "Connectivity"; value = "4x HDMI, 2x USB, Wi-Fi 6" },
      ];
      badge = ?("Limited");
    });
    ps.add({
      id = 43;
      name = "Havells 1200mm Ceiling Fan with Remote";
      description = "BLDC motor ceiling fan with remote, LED light, 5 speed settings, and 70% energy saving vs regular fans.";
      price = 5999;
      originalPrice = 7499;
      discountPercent = 20;
      category = "appliances";
      imageUrl = "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80";
      specs = [
        { key = "Motor"; value = "BLDC (Brushless DC)" },
        { key = "Sweep"; value = "1200mm" },
        { key = "Speeds"; value = "5 Speed Settings" },
        { key = "Power"; value = "28W (70% saving)" },
        { key = "Light"; value = "14W LED" },
        { key = "Control"; value = "Remote + IoT Ready" },
        { key = "Warranty"; value = "2 Years" },
      ];
      badge = null;
    });

    // === ACCESSORIES (8 products) ===
    ps.add({
      id = 44;
      name = "Anker 7-in-1 USB-C Hub";
      description = "Compact USB-C hub with 4K HDMI, 100W Power Delivery, 3x USB-A, SD card reader, and Ethernet port.";
      price = 3999;
      originalPrice = 4999;
      discountPercent = 20;
      category = "accessories";
      imageUrl = "https://images.unsplash.com/photo-1625895197185-efcec01cffe0?w=600&q=80";
      specs = [
        { key = "Ports"; value = "7-in-1: HDMI, USB-A x3, USB-C PD, SD, microSD" },
        { key = "HDMI"; value = "4K@30Hz" },
        { key = "Power Delivery"; value = "100W USB-C PD" },
        { key = "USB Speed"; value = "USB 3.0 (5Gbps)" },
        { key = "Ethernet"; value = "Gigabit Ethernet" },
        { key = "Compatibility"; value = "Windows, Mac, iPad Pro" },
        { key = "Cable Length"; value = "22cm" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 45;
      name = "Anker 20000mAh Power Bank";
      description = "High-capacity power bank with 22.5W fast charging, dual USB-A + USB-C output, and LED indicator.";
      price = 2999;
      originalPrice = 3999;
      discountPercent = 25;
      category = "accessories";
      imageUrl = "https://images.unsplash.com/photo-1609592424750-4f2e07ebfbfc?w=600&q=80";
      specs = [
        { key = "Capacity"; value = "20000mAh" },
        { key = "Input"; value = "USB-C 20W" },
        { key = "Output"; value = "USB-C 22.5W + 2x USB-A 18W" },
        { key = "Simultaneous"; value = "3 devices at once" },
        { key = "Display"; value = "LED indicator" },
        { key = "Weight"; value = "375g" },
        { key = "Compatibility"; value = "Universal" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 46;
      name = "Belkin 15W MagSafe Wireless Charger";
      description = "Official MagSafe wireless charger for iPhone with 15W fast charge, USB-C cable, and slim design.";
      price = 2499;
      originalPrice = 2999;
      discountPercent = 17;
      category = "accessories";
      imageUrl = "https://images.unsplash.com/photo-1619697462682-0480f2e46b23?w=600&q=80";
      specs = [
        { key = "Standard"; value = "MagSafe, Qi" },
        { key = "Power"; value = "15W for iPhone MagSafe" },
        { key = "Compatibility"; value = "iPhone 12/13/14/15 series" },
        { key = "Cable"; value = "USB-C, 1.2m" },
        { key = "Adapter"; value = "Not included" },
        { key = "Material"; value = "Recyclable Plastic" },
        { key = "Certification"; value = "MFi Certified" },
      ];
      badge = null;
    });
    ps.add({
      id = 47;
      name = "Spigen Tough Armor Case for Samsung S24";
      description = "Dual-layer military-grade protection case with kickstand, air cushion technology, and precise cutouts.";
      price = 1299;
      originalPrice = 1699;
      discountPercent = 24;
      category = "accessories";
      imageUrl = "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=80";
      specs = [
        { key = "Material"; value = "TPU + PC Dual Layer" },
        { key = "Protection"; value = "Military Grade (MIL-STD-810G)" },
        { key = "Feature"; value = "Built-in Kickstand" },
        { key = "Technology"; value = "Air Cushion Technology" },
        { key = "Compatibility"; value = "Samsung Galaxy S24" },
        { key = "Wireless Charging"; value = "Compatible" },
        { key = "Color"; value = "Metal Slate" },
      ];
      badge = null;
    });
    ps.add({
      id = 48;
      name = "Logitech MX Keys S Keyboard";
      description = "Premium wireless keyboard with backlit smart illumination, perfect stroke keys, and multi-device support for up to 3 devices.";
      price = 9495;
      originalPrice = 10495;
      discountPercent = 10;
      category = "accessories";
      imageUrl = "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80";
      specs = [
        { key = "Type"; value = "Wireless, Low Profile Mechanical Feel" },
        { key = "Backlight"; value = "Smart Illumination, per-key" },
        { key = "Battery"; value = "10 days (backlit), 5 months (off)" },
        { key = "Multi-device"; value = "Up to 3 via Bolt + Bluetooth" },
        { key = "OS"; value = "Windows, Mac, Linux, iPadOS" },
        { key = "Charging"; value = "USB-C" },
        { key = "Weight"; value = "810g" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 49;
      name = "Logitech MX Master 3S Mouse";
      description = "Ultra-precise 8000 DPI mouse with MagSpeed scroll wheel, quiet clicks, and USB-C charging.";
      price = 9995;
      originalPrice = 10995;
      discountPercent = 9;
      category = "accessories";
      imageUrl = "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80";
      specs = [
        { key = "DPI"; value = "200-8000 DPI" },
        { key = "Sensor"; value = "Darkfield High Precision" },
        { key = "Scroll"; value = "MagSpeed Electromagnetic" },
        { key = "Battery"; value = "70 days, USB-C Charging" },
        { key = "Multi-device"; value = "Up to 3 via Bolt + Bluetooth" },
        { key = "Buttons"; value = "7 programmable" },
        { key = "Weight"; value = "141g" },
      ];
      badge = ?("New");
    });
    ps.add({
      id = 50;
      name = "Tempered Glass Screen Protector (Pack of 2)";
      description = "9H hardness tempered glass screen protector with oleophobic coating, easy installation, and case-friendly edges.";
      price = 499;
      originalPrice = 799;
      discountPercent = 38;
      category = "accessories";
      imageUrl = "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=600&q=80";
      specs = [
        { key = "Material"; value = "9H Tempered Glass" },
        { key = "Thickness"; value = "0.33mm" },
        { key = "Coating"; value = "Oleophobic Anti-fingerprint" },
        { key = "Pack"; value = "2 pieces" },
        { key = "Touch Response"; value = "99.9% Transparency" },
        { key = "Compatibility"; value = "iPhone 15 / 14 / 13 series" },
        { key = "Edges"; value = "Case Friendly" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 51;
      name = "Realme 65W GaN Charger";
      description = "Compact GaN charger with USB-C 65W and USB-A 18W for fast charging laptops, phones, and tablets simultaneously.";
      price = 1299;
      originalPrice = 1699;
      discountPercent = 24;
      category = "accessories";
      imageUrl = "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&q=80";
      specs = [
        { key = "Technology"; value = "GaN (Gallium Nitride)" },
        { key = "USB-C Output"; value = "65W PD" },
        { key = "USB-A Output"; value = "18W QC" },
        { key = "Total Power"; value = "65W" },
        { key = "Safety"; value = "Over-voltage, Over-current Protection" },
        { key = "Input"; value = "100-240V (universal)" },
        { key = "Weight"; value = "100g" },
      ];
      badge = null;
    });

    // === GAMING GADGETS (7 products) ===
    ps.add({
      id = 52;
      name = "Sony PlayStation 5 Slim";
      description = "Next-gen gaming console with ultra-high speed SSD, ray tracing, 4K gaming, and DualSense haptic controller.";
      price = 49990;
      originalPrice = 54990;
      discountPercent = 9;
      category = "gaming";
      imageUrl = "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&q=80";
      specs = [
        { key = "CPU"; value = "AMD Zen 2, 8 cores @ 3.5 GHz" },
        { key = "GPU"; value = "AMD RDNA 2, 10.3 TFLOPS" },
        { key = "RAM"; value = "16GB GDDR6" },
        { key = "Storage"; value = "1TB NVMe SSD" },
        { key = "Resolution"; value = "Up to 8K, 4K@120fps" },
        { key = "Drive"; value = "Ultra HD Blu-ray" },
        { key = "Controller"; value = "DualSense with Haptic Feedback" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 53;
      name = "HyperX Cloud Alpha Gaming Headset";
      description = "Premium gaming headset with DTS Headphone:X Spatial Audio, dual chamber drivers, and detachable noise-cancelling mic.";
      price = 9999;
      originalPrice = 12999;
      discountPercent = 23;
      category = "gaming";
      imageUrl = "https://images.unsplash.com/photo-1599669454699-248893623440?w=600&q=80";
      specs = [
        { key = "Driver"; value = "50mm Dual Chamber" },
        { key = "Frequency"; value = "13Hz – 27kHz" },
        { key = "Microphone"; value = "Detachable, Noise-Cancelling" },
        { key = "Connectivity"; value = "3.5mm, Compatible USB Adapter" },
        { key = "Audio"; value = "DTS Headphone:X Spatial Audio" },
        { key = "Compatibility"; value = "PC, PS4/5, Xbox, Switch, Mobile" },
        { key = "Cable"; value = "1.3m braided" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 54;
      name = "Razer DeathAdder V3 HyperSpeed";
      description = "Wireless gaming mouse with HyperSpeed technology, Focus X optical sensor, and 235-hour battery life.";
      price = 5499;
      originalPrice = 6999;
      discountPercent = 21;
      category = "gaming";
      imageUrl = "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&q=80";
      specs = [
        { key = "Sensor"; value = "Razer Focus X Optical 18K DPI" },
        { key = "Switches"; value = "Razer Optical Mouse Switches Gen-2" },
        { key = "Battery"; value = "235 hours" },
        { key = "Connectivity"; value = "Razer HyperSpeed Wireless" },
        { key = "Weight"; value = "75g" },
        { key = "Buttons"; value = "5 programmable" },
        { key = "Polling Rate"; value = "1000Hz" },
      ];
      badge = ?("New");
    });
    ps.add({
      id = 55;
      name = "Cosmic Byte CB-GK-27 Mechanical Keyboard";
      description = "Mechanical gaming keyboard with RGB per-key backlighting, Blue switches, anti-ghosting, and aluminium frame.";
      price = 3499;
      originalPrice = 4499;
      discountPercent = 22;
      category = "gaming";
      imageUrl = "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&q=80";
      specs = [
        { key = "Switch"; value = "Blue Mechanical Switch" },
        { key = "Backlight"; value = "Per-key RGB" },
        { key = "Anti-ghosting"; value = "26-key rollover" },
        { key = "Build"; value = "Aluminium Frame" },
        { key = "Connectivity"; value = "USB Wired" },
        { key = "Media Keys"; value = "Yes, dedicated" },
        { key = "Compatibility"; value = "Windows, Mac, Linux" },
      ];
      badge = null;
    });
    ps.add({
      id = 56;
      name = "Xbox Wireless Controller";
      description = "Official Xbox wireless controller compatible with Xbox Series X/S, Xbox One, Windows PC, and mobile via Bluetooth.";
      price = 5990;
      originalPrice = 6990;
      discountPercent = 14;
      category = "gaming";
      imageUrl = "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=600&q=80";
      specs = [
        { key = "Connectivity"; value = "Xbox Wireless + Bluetooth 5.2" },
        { key = "Battery"; value = "40 hours (2x AA)" },
        { key = "Triggers"; value = "Textured Grip + Trigger Rumble" },
        { key = "Share Button"; value = "Yes" },
        { key = "USB-C"; value = "Yes, wired play" },
        { key = "Compatibility"; value = "Xbox Series, Xbox One, PC, Mobile" },
        { key = "Color"; value = "Carbon Black" },
      ];
      badge = ?("Best Seller");
    });
    ps.add({
      id = 57;
      name = "Green Soul Monster Ultimate Gaming Chair";
      description = "Ergonomic gaming chair with lumbar support, adjustable armrests, recline up to 180°, and premium PU leather.";
      price = 19999;
      originalPrice = 24999;
      discountPercent = 20;
      category = "gaming";
      imageUrl = "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80";
      specs = [
        { key = "Material"; value = "Premium PU Leather" },
        { key = "Recline"; value = "90° - 180°" },
        { key = "Armrests"; value = "4D Adjustable" },
        { key = "Lumbar"; value = "Adjustable Lumbar Support" },
        { key = "Max Weight"; value = "150 kg" },
        { key = "Height"; value = "Adjustable Gas Lift" },
        { key = "Warranty"; value = "2 Years" },
      ];
      badge = ?("Hot Deal");
    });
    ps.add({
      id = 58;
      name = "Logitech G435 Wireless Gaming Headset";
      description = "Lightweight wireless gaming headset at only 165g with dual wireless (BT + 2.4GHz), and 18-hour battery.";
      price = 7495;
      originalPrice = 8995;
      discountPercent = 17;
      category = "gaming";
      imageUrl = "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=600&q=80";
      specs = [
        { key = "Drivers"; value = "40mm custom" },
        { key = "Frequency"; value = "20Hz – 20kHz" },
        { key = "Connectivity"; value = "LIGHTSPEED 2.4GHz + Bluetooth 5.1" },
        { key = "Battery"; value = "18 hours" },
        { key = "Microphone"; value = "Beamforming, no boom arm" },
        { key = "Weight"; value = "165g" },
        { key = "Compatibility"; value = "PC, PlayStation, Mobile" },
      ];
      badge = ?("New");
    });

    ps;
  };
};
