export interface ServiceItem {
  id: string;
  categoryAr: string;
  categoryEn: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
}

export const SERVICES_GUIDE: ServiceItem[] = [
  {
    id: '1',
    categoryAr: 'تسجيل وترخيص',
    categoryEn: 'Registration and Licensing',
    titleAr: 'طلب تسجيل الأعمال',
    titleEn: 'Business Registration Request',
    descriptionAr: 'تتيح هذه الخدمة للمتعاملين إمكانية التسجيل لدى جمارك دبي لتمكينهم من ممارسة الأعمال قانونياً ورسمياً.',
    descriptionEn: 'This service allows clients to register with Dubai Customs to enable them to practice business legally and officially.'
  },
  {
    id: '2',
    categoryAr: 'حقوق الملكية',
    categoryEn: 'Property Rights',
    titleAr: 'طلب تقييد وكالة تجارية',
    titleEn: 'Commercial Agency Restriction Request',
    descriptionAr: 'تتيح هذه الخدمة لمالكي العلامات التجارية بتقييد حقوق الملكية الفكرية في جمارك دبي.',
    descriptionEn: 'This service allows trademark owners to restrict intellectual property rights in Dubai Customs.'
  },
  {
    id: '3',
    categoryAr: 'تخليص جمركي',
    categoryEn: 'Customs Clearance',
    titleAr: 'تقديم بيان جمركي',
    titleEn: 'Customs Declaration Submission',
    descriptionAr: 'تقوم هذه الخدمة بالسماح للمتعاملين بعمل بيان جمركي وتحصيل التخليص اللازم لنقل البضائع.',
    descriptionEn: 'This service allows clients to create a customs declaration and obtain the necessary clearance for moving goods.'
  },
  {
    id: '4',
    categoryAr: 'مالية واسترداد',
    categoryEn: 'Financial and Refund',
    titleAr: 'تقديم مطالبة استرداد',
    titleEn: 'Refund Claim Submission',
    descriptionAr: 'تقوم هذه الخدمة بالسماح للمتعاملين بتقديم مطالبة لاسترداد الأموال المودعة أو الإفراج عن الضمان المدفوع.',
    descriptionEn: 'This service allows clients to submit a claim to refund deposited funds or release the paid guarantee.'
  },
  {
    id: '5',
    categoryAr: 'شهادات وتقارير',
    categoryEn: 'Certificates and Reports',
    titleAr: 'طلب شهادة براءة ذمة',
    titleEn: 'Clearance Certificate Request',
    descriptionAr: 'تقوم هذه الخدمة بالسماح للمتعاملين بالحصول على شهادة براءة ذمة من جمارك دبي.',
    descriptionEn: 'This service allows clients to obtain a clearance certificate from Dubai Customs.'
  },
  {
    id: '6',
    categoryAr: 'مالية واسترداد',
    categoryEn: 'Financial and Refund',
    titleAr: 'دفع الفواتير والغرامات',
    titleEn: 'Pay Invoices and Fines',
    descriptionAr: 'تتيح هذه الخدمة للمتعاملين دفع الفواتير الجمركية أو الغرامات عن المخالفات الجمركية عبر القنوات الإلكترونية والذكية.',
    descriptionEn: 'This service allows clients to pay customs invoices or fines for customs violations through electronic and smart channels.'
  }
];
