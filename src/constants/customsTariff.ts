export interface TariffChapter {
  id: string;
  titleAr: string;
  titleEn: string;
  section: string;
}

export const CUSTOMS_TARIFF: TariffChapter[] = [
  { id: '1', section: '1', titleAr: 'حيوانات حية', titleEn: 'Live animals' },
  { id: '2', section: '1', titleAr: 'لحوم وأحشاء وأطراف صالحة للأكل', titleEn: 'Meat and edible meat offal' },
  { id: '3', section: '1', titleAr: 'أسماك وقشريات ورخويات وغيرها من اللافقاريات المائية', titleEn: 'Fish and crustaceans, molluscs and other aquatic invertebrates' },
  { id: '4', section: '1', titleAr: 'ألبان ومنتجات صناعة الألبان؛ بيض طيور؛ عسل طبيعي', titleEn: 'Dairy produce; birds\' eggs; natural honey' },
  { id: '5', section: '1', titleAr: 'منتجات أخر من أصل حيواني، غير مذكورة ولا داخلة في مكان آخر', titleEn: 'Other animal products, not elsewhere specified or included' },
  { id: '6', section: '2', titleAr: 'أشجار ونباتات أخر حية؛ بصيصات وبصالت وجذور وما شابهها؛ أزهار مقطوفة وأغصان مورقة للزينة', titleEn: 'Live trees and other plants; bulbs, roots and the like; cut flowers and ornamental foliage' },
  { id: '7', section: '2', titleAr: 'خضر ونباتات وجذور ودرنات غذائية، صالحة للأكل', titleEn: 'Edible vegetables and certain roots and tubers' },
  { id: '8', section: '2', titleAr: 'فواكه وأثمار صالحة للأكل؛ قشور حمضيات وقشور بطيخ أو شمام', titleEn: 'Edible fruit and nuts; peel of citrus fruit or melons' },
  { id: '9', section: '2', titleAr: 'بن وشاي ومته وبهارات وتوابل', titleEn: 'Coffee, tea, mate and spices' },
  { id: '10', section: '2', titleAr: 'حبوب', titleEn: 'Cereals' },
  { id: '11', section: '2', titleAr: 'منتجات مطاحن؛ شعير ناشط (مالت)؛ نشاء حبوب أو جذور أو درنات؛ إينولين؛ دابوق القمح (جلوتين)', titleEn: 'Products of the milling industry; malt; starches; inulin; wheat gluten' },
  { id: '12', section: '2', titleAr: 'حبوب وبذور وأثمار زيتية؛ حبوب وبذور وأثمار منوعة؛ نباتات للصناعة أو للطب؛ قش وعلف', titleEn: 'Oil seeds and oleaginous fruits; miscellaneous grains, seeds and fruit; industrial or medicinal plants; straw and fodder' },
  { id: '13', section: '2', titleAr: 'صمغ اللك؛ صموغ وراتنجات وغيرها من عصارات وخلاصات نباتية', titleEn: 'Lac; gums, resins and other vegetable saps and extracts' },
  { id: '14', section: '2', titleAr: 'مواد ضفر نباتية؛ منتجات أخر من أصل نباتي غير مذكور ولا داخلة في مكان آخر', titleEn: 'Vegetable plaiting materials; vegetable products not elsewhere specified or included' },
  { id: '15', section: '3', titleAr: 'شحوم ودهون وزيوت حيوانية أو نباتية ومنتجات تفككها؛ دهون غذائية محضرة؛ شموع من أصل حيواني أو نباتي', titleEn: 'Animal or vegetable fats and oils and their cleavage products; prepared edible fats; animal or vegetable waxes' },
  { id: '16', section: '4', titleAr: 'محضرات لحوم وأسماك أو قشريات أو رخويات أو لافقاريات مائية أخر', titleEn: 'Preparations of meat, of fish or of crustaceans, molluscs or other aquatic invertebrates' },
  { id: '17', section: '4', titleAr: 'سكر ومصنوعات سكرية', titleEn: 'Sugars and sugar confectionery' },
  { id: '18', section: '4', titleAr: 'كاكاو ومحضراته', titleEn: 'Cocoa and cocoa preparations' },
  { id: '19', section: '4', titleAr: 'محضرات أساسها الحبوب أو الدقيق أو النشا أو الحليب؛ فطائر', titleEn: 'Preparations of cereals, flour, starch or milk; pastrycooks\' products' },
  { id: '20', section: '4', titleAr: 'محضرات خضر، فواكه وأثمار أو محضرات من أجزاء أخرى من النباتات', titleEn: 'Preparations of vegetables, fruit, nuts or other parts of plants' },
  { id: '21', section: '4', titleAr: 'محضرات غذائية منوعة', titleEn: 'Miscellaneous edible preparations' },
  { id: '22', section: '4', titleAr: 'مشروبات، سوائل كحولية وخل', titleEn: 'Beverages, spirits and vinegar' },
  { id: '23', section: '4', titleAr: 'بقايا ونفايات صناعات الأغذية؛ أغذية محضرة للحيوانات', titleEn: 'Residues and waste from the food industries; prepared animal fodder' },
  { id: '24', section: '4', titleAr: 'تبغ وأبدال تبغ مصنعة', titleEn: 'Tobacco and manufactured tobacco substitutes' },
  { id: '25', section: '5', titleAr: 'ملح؛ كبريت؛ أتربة وأحجار؛ جص؛ كلس وأسمنت', titleEn: 'Salt; sulphur; earths and stone; plastering materials, lime and cement' },
  { id: '26', section: '5', titleAr: 'خامات معادن، خبث ورماد', titleEn: 'Ores, slag and ash' },
  { id: '27', section: '5', titleAr: 'وقود معدني، زيوت معدنية ومنتجات تقطيرها؛ مواد قارية؛ شموع معدنية', titleEn: 'Mineral fuels, mineral oils and products of their distillation; bituminous substances; mineral waxes' },
];
