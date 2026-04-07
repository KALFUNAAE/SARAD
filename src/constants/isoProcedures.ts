export interface ISOProcedure {
  id: string;
  titleAr: string;
  titleEn: string;
  stepsAr: string[];
  stepsEn: string[];
}

export const ISO_PROCEDURES: ISOProcedure[] = [
  {
    id: 'BP.ITV.EN.02',
    titleAr: 'إجراء التفتيش (حقائب اليدوية والمسجلة)',
    titleEn: 'Inspection Procedure (Hand and Checked Baggage)',
    stepsAr: [
      'وضع الحقائب على جهاز التفتيش بالأشعة السينية',
      'تفتيش يدوي في حال وجود اشتباه أو مواد مقيدة',
      'المعاينة الحسية للمبالغ النقدية والإفصاح عنها',
      'تحويل المواد الممنوعة لجهة الاختصاص',
      'السماح بخروج البضائع بعد التأكد من سالمتها'
    ],
    stepsEn: [
      'Place baggage on the X-ray inspection device',
      'Manual inspection in case of suspicion or restricted materials',
      'Physical inspection and disclosure of cash amounts',
      'Transfer prohibited materials to the competent authority',
      'Allow goods to exit after ensuring their safety'
    ]
  },
  {
    id: 'BP.ITV.EN.07',
    titleAr: 'تقديم الدعم للتفتيش والتحقيق',
    titleEn: 'Providing Support for Inspection and Investigation',
    stepsAr: [
      'التعامل مع االشتباه االنتقائي (المستهدف)',
      'تحرير محاضر الضبط الجمركي والجنائي',
      'إجراءات التحقيق في القضايا الجمركية والجنائية',
      'تحليل المعلومات من خالل القضايا المنجزة',
      'إرسال تقارير اإلحصائيات لإلدارة المعنية'
    ],
    stepsEn: [
      'Handling selective suspicion (targeting)',
      'Issuing customs and criminal seizure reports',
      'Investigation procedures in customs and criminal cases',
      'Analyzing information through completed cases',
      'Sending statistics reports to the relevant department'
    ]
  },
  {
    id: 'PR.DTC.BP.03',
    titleAr: 'تخليص البيان الجمركي (استيراد/تصدير)',
    titleEn: 'Customs Declaration Clearance (Import/Export)',
    stepsAr: [
      'استالم رقم مسودة البيان وتقييم الطلب',
      'تحصيل رسوم التأمين على المستندات الناقصة',
      'المعاينة الحسية لغرض مطابقة البضائع',
      'حجز البضائع لحين اكتمال الوثائق أو تعديلها',
      'تسجيل وتخليص البيان الجمركي نهائياً'
    ],
    stepsEn: [
      'Receive declaration draft number and evaluate the request',
      'Collect insurance fees for missing documents',
      'Physical inspection for the purpose of matching goods',
      'Seize goods until documents are completed or modified',
      'Register and clear the customs declaration finally'
    ]
  },
  {
    id: 'EN.ITV.BP.04',
    titleAr: 'إجراءات حجز البضائع',
    titleEn: 'Goods Seizure Procedures',
    stepsAr: [
      'إدخال بيانات المسافر والبضائع في نظام DIMS',
      'تحديد نوع الحجز (بضاعة تجارية، مواد مقيدة، مواد ممنوعة)',
      'تحويل الشحنة لجهة الاختصاص للبت فيها',
      'إصدار رصيد حجز للمسافر',
      'تخزين المواد في المستودع المخصص (المعادن الثمينة أو المحجوزات العامة)'
    ],
    stepsEn: [
      'Enter passenger and goods data into DIMS system',
      'Determine seizure type (commercial, restricted, prohibited)',
      'Transfer shipment to competent authority for decision',
      'Issue a seizure receipt to the passenger',
      'Store materials in designated warehouse (precious metals or general)'
    ]
  },
  {
    id: 'EN.ITV.BP.05',
    titleAr: 'الإفراج عن البضائع',
    titleEn: 'Release of Goods',
    stepsAr: [
      'التأكد من موافقة جهة الاختصاص على الإفراج',
      'إصدار بيان جمركي مبسط من نظام مرسال 2',
      'إغلاق رصيد الحجز في نظام DIMS',
      'تسليم الشحنة للعميل أو السماح بخروجها',
      'توثيق عملية الإفراج في السجالت الرسمية'
    ],
    stepsEn: [
      'Ensure competent authority approval for release',
      'Issue a simplified customs declaration from Mirsal 2',
      'Close the seizure balance in DIMS system',
      'Deliver shipment to client or allow exit',
      'Document the release process in official records'
    ]
  },
  {
    id: 'EN.ITV.BP.03',
    titleAr: 'تسهيل إتالف البضائع',
    titleEn: 'Facilitating Goods Destruction',
    stepsAr: [
      'جرد المواد وفرزها وتصنيفها في نظام DIMS',
      'التنسيق مع بلدية دبي لتحديد موعد الإتالف',
      'إبالغ المركز الجمركي بالموعد المحدد',
      'مرافقة الشحنة إلى مقر مكب الإتالف أو مصنع التدوير',
      'توثيق عملية الإتالف بالصور والتقارير وإغالق الرصيد'
    ],
    stepsEn: [
      'Inventory, sort, and classify materials in DIMS system',
      'Coordinate with Dubai Municipality to set destruction date',
      'Inform the customs center of the scheduled date',
      'Accompany the shipment to the landfill or recycling plant',
      'Document destruction with photos and reports and close balance'
    ]
  },
  {
    id: 'BF.AFTCR.BF.03',
    titleAr: 'إجراءات عقد المزاد العلني',
    titleEn: 'Public Auction Procedures',
    stepsAr: [
      'جرد الشحنات التجارية المتروكة في المستودعات',
      'تقسيم طرود المزاد لمجموعات مصنفة',
      'تحديد القيمة التقديرية للبضائع',
      'تنفيذ المزاد والقيام بالمناداة والمزايدة',
      'تسليم الطرود المباعة للتجار بعد استيفاء الرسوم'
    ],
    stepsEn: [
      'Inventory of abandoned commercial shipments in warehouses',
      'Divide auction parcels into classified groups',
      'Determine the estimated value of the goods',
      'Execute the auction and conduct calling and bidding',
      'Deliver sold parcels to traders after collecting fees'
    ]
  }
];
