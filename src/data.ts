export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'seafood' | 'pizza' | 'juices' | 'desserts';
}

export const DATA: MenuItem[] = [
  // Seafood
  {
    id: 1,
    name: 'سيباس مشوي',
    description: 'سيباس طازج مشوي بخلطة الليمون والأعشاب البرية.',
    price: '٤٥٠ ج.م',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    category: 'seafood'
  },
  {
    id: 2,
    name: 'جمبري ملكي',
    description: 'جامبو جمبري مشوي على اللهب مع صوص الزبدة والثوم.',
    price: '٥٨٠ ج.م',
    image: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=800&q=80',
    category: 'seafood'
  },
  {
    id: 3,
    name: 'طبق فواكه البحر',
    description: 'تشكيلة فاخرة من الكالاماري، الجمبري، وبلح البحر.',
    price: '٦٥٠ ج.م',
    image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&w=800&q=80',
    category: 'seafood'
  },
  {
    id: 4,
    name: 'لوبستر تيرميدور',
    description: 'لحم اللوبستر بصوص الكريمة الغني والجبن الفرنسي.',
    price: '٩٥٠ ج.م',
    image: 'https://images.unsplash.com/photo-1553163147-622ab57ad1be?auto=format&fit=crop&w=800&q=80',
    category: 'seafood'
  },
  {
    id: 5,
    name: 'سالمون بصوص الترياكي',
    description: 'قطعة سالمون مشوية مع صوص الترياكي المكرمل.',
    price: '٥٢٠ ج.م',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
    category: 'seafood'
  },
  // Pizza
  {
    id: 6,
    name: 'مارجريتا إيطالية',
    description: 'صلصة طماطم أصلية، موتزاريللا طازجة، وريحان.',
    price: '١٨٠ ج.م',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?auto=format&fit=crop&w=800&q=80',
    category: 'pizza'
  },
  {
    id: 7,
    name: 'ببروني عشاق اللحم',
    description: 'شرائح ببروني بقري مدخن مع جبن الموتزاريللا.',
    price: '٢٤٠ ج.م',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    category: 'pizza'
  },
  {
    id: 8,
    name: 'بيتزا سي فود',
    description: 'جمبري وكالاماري مع صوص الثوم والريحان.',
    price: '٣٢٠ ج.م',
    image: 'https://images.unsplash.com/photo-1511119255263-00e129116641?auto=format&fit=crop&w=800&q=80',
    category: 'pizza'
  },
  {
    id: 9,
    name: 'دجاج باربيكيو',
    description: 'قطع دجاج مشوية، بصل أحمر وصوص الباربيكيو المدخن.',
    price: '٢٦٠ ج.م',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    category: 'pizza'
  },
  {
    id: 10,
    name: 'أربع أجبان فاخرة',
    description: 'موتزاريللا، بارميزان، ريكوتا، وجبن أزرق.',
    price: '٢٢٠ ج.م',
    image: 'https://images.unsplash.com/photo-1548369929-da651842886f?auto=format&fit=crop&w=800&q=80',
    category: 'pizza'
  },
  // Juices
  {
    id: 11,
    name: 'مانجو كينج',
    description: 'عصير مانجو فريش طبيعي ١٠٠٪ بدون إضافات.',
    price: '٨٥ ج.م',
    image: 'https://images.unsplash.com/photo-1523472721958-978152f4d69b?auto=format&fit=crop&w=800&q=80',
    category: 'juices'
  },
  {
    id: 12,
    name: 'ليمون بالنعناع',
    description: 'الانتعاش الحقيقي في كوب، ليمون طازج مع نعناع بري.',
    price: '٦٠ ج.م',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    category: 'juices'
  },
  {
    id: 13,
    name: 'سموذي بطيخ',
    description: 'قطع بطيخ باردة مثلجة لنكهة صيفية بامتياز.',
    price: '٧٥ ج.م',
    image: 'https://images.unsplash.com/photo-1521404063673-34e85785f81e?auto=format&fit=crop&w=800&q=80',
    category: 'juices'
  },
  {
    id: 14,
    name: 'أفوكادو بالعسل',
    description: 'أفوكادو كريمي مع عسل سدر طبيعي ومكسرات.',
    price: '١١٠ ج.م',
    image: 'https://images.unsplash.com/photo-1555505012-1c44b306bb53?auto=format&fit=crop&w=800&q=80',
    category: 'juices'
  },
  {
    id: 15,
    name: 'برتقال فريش',
    description: 'برتقال معصور طازج مليء بفيتامين سي.',
    price: '٦٥ ج.م',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80',
    category: 'juices'
  },
  // Desserts
  {
    id: 16,
    name: 'مولتن كيك الشوكولاتة',
    description: 'كيك شوكولاتة ساخن محشو بقلب منصهر من الشوكولاتة البلجيكية، يُقدم مع آيس كريم.',
    price: '١٣٥ ج.م',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80',
    category: 'desserts'
  },
  {
    id: 17,
    name: 'تشيز كيك بارد',
    description: 'تشيز كيك غني على الطريقة النيويوركية مع صوص الفراولة أو التوت البري.',
    price: '١١٥ ج.م',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    category: 'desserts'
  },
  {
    id: 18,
    name: 'كنافة بالكريمة',
    description: 'كنافة شرقية مقرمشة محشوة بكريمة القشطة الغنية ومسقية بالقطر.',
    price: '٩٥ ج.م',
    image: 'https://images.unsplash.com/photo-1541783245831-57d69a495d48?auto=format&fit=crop&w=800&q=80',
    category: 'desserts'
  },
  {
    id: 19,
    name: 'تيراميسو إيطالي',
    description: 'الحلوى الإيطالية الكلاسيكية بطبقات من البسكويت المغموس بالقهوة وكريمة الماسكاربوني.',
    price: '١٢٥ ج.م',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    category: 'desserts'
  },
  {
    id: 20,
    name: 'سلطة فواكه استوائية',
    description: 'تشكيلة طازجة من الفواكه الموسمية مع لمسة من العسل والنعناع.',
    price: '٨٠ ج.م',
    image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&w=800&q=80',
    category: 'desserts'
  }
];
