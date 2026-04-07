export interface TravelerGuideItem {
  id: string;
  categoryAr: string;
  categoryEn: string;
  contentAr: string;
  contentEn: string;
}

export const TRAVELER_GUIDE: TravelerGuideItem[] = [
  {
    id: 'gifts',
    categoryAr: 'الهدايا والأمتعة الشخصية',
    categoryEn: 'Gifts and Personal Effects',
    contentAr: 'تعفى الهدايا التي لا تزيد قيمتها عن 3000 درهم إماراتي من الرسوم الجمركية، بشرط أن تكون ذات طابع شخصي وبكميات غير تجارية.',
    contentEn: 'Gifts with a value not exceeding AED 3,000 are exempt from customs duties, provided they are for personal use and in non-commercial quantities.'
  },
  {
    id: 'tobacco',
    categoryAr: 'التبغ والسجائر',
    categoryEn: 'Tobacco and Cigarettes',
    contentAr: 'يسمح بـ 200 سيجارة، أو 50 سيجاراً، أو 500 جرام من التبغ (المفروم أو المكبوس) أو المعسل. ما زاد عن ذلك تفرض عليه الرسوم الجمركية.',
    contentEn: 'Allowed: 200 cigarettes, or 50 cigars, or 500 grams of tobacco (minced or pressed) or molasses. Anything exceeding this is subject to customs duties.'
  },
  {
    id: 'cash',
    categoryAr: 'الإفصاح عن المبالغ النقدية',
    categoryEn: 'Cash Declaration',
    contentAr: 'يجب الإفصاح عن المبالغ النقدية والشيكات والمعادن الثمينة التي تفوق قيمتها 60,000 درهم إماراتي أو ما يعادلها من العملات الأجنبية.',
    contentEn: 'Cash, checks, and precious metals exceeding AED 60,000 or equivalent in foreign currencies must be declared.'
  },
  {
    id: 'restricted',
    categoryAr: 'المواد المقيدة',
    categoryEn: 'Restricted Materials',
    contentAr: 'تشمل المواد التي تحتاج موافقات مسبقة: الأدوية، الحيوانات الأليفة، الشتلات الزراعية، الأجهزة اللاسلكية، الطائرات بدون طيار (الدرون)، والأجهزة الإلكترونية.',
    contentEn: 'Restricted items requiring prior approval include: medicines, pets, agricultural seedlings, wireless devices, drones, and electronic devices.'
  },
  {
    id: 'prohibited',
    categoryAr: 'المواد الممنوعة',
    categoryEn: 'Prohibited Materials',
    contentAr: 'يمنع دخول: المواد المخلة بالآداب، أدوات القمار، المخدرات بكافة أنواعها، النسوار وورق التنبول، البضائع المقلدة، والنقود المزيفة.',
    contentEn: 'Prohibited items: Indecent materials, gambling tools, all types of narcotics, betel leaves/nuts, counterfeit goods, and forged currency.'
  },
  {
    id: 'medicines',
    categoryAr: 'الأدوية',
    categoryEn: 'Medicines',
    contentAr: 'يسمح بدخول الأدوية للاستعمال الشخصي لمدة لا تزيد عن 3 أشهر، بشرط وجود وصفة طبية معتمدة من جهة رسمية.',
    contentEn: 'Medicines for personal use are allowed for a period not exceeding 3 months, provided there is a certified medical prescription from an official body.'
  },
  {
    id: 'pets',
    categoryAr: 'الحيوانات الأليفة',
    categoryEn: 'Pets',
    contentAr: 'يتطلب دخول الحيوانات الأليفة الحصول على تصريح استيراد مسبق من وزارة التغير المناخي والبيئة، وشهادة صحية بيطرية.',
    contentEn: 'Entry of pets requires a prior import permit from the Ministry of Climate Change and Environment, and a veterinary health certificate.'
  },
  {
    id: 'agriculture',
    categoryAr: 'المواد الزراعية',
    categoryEn: 'Agricultural Materials',
    contentAr: 'يخضع دخول النباتات والشتلات والتربة والسماد العضوي للرقابة الصحية الزراعية وتتطلب تصاريح مسبقة.',
    contentEn: 'Entry of plants, seedlings, soil, and organic fertilizers is subject to agricultural health control and requires prior permits.'
  },
  {
    id: 'wireless',
    categoryAr: 'الأجهزة اللاسلكية',
    categoryEn: 'Wireless Devices',
    contentAr: 'تتطلب الأجهزة اللاسلكية وأجهزة الاتصال المتطورة موافقة مسبقة من هيئة تنظيم الاتصالات.',
    contentEn: 'Wireless devices and advanced communication equipment require prior approval from the Telecommunications Regulatory Authority.'
  }
];
