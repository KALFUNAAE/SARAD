export interface LawArticle {
  id: string;
  titleAr: string;
  titleEn: string;
  contentAr: string;
  contentEn: string;
}

export const GCC_LAW_ARTICLES: LawArticle[] = [
  {
    id: '142',
    titleAr: 'تعريف التهريب',
    titleEn: 'Definition of Smuggling',
    contentAr: 'التهريب هو إدخال أو محاولة إدخال البضائع إلى البلاد أو إخراجها أو محاولة إخراجها منها بصورة مخالفة للتشريعات المعمول بها دون أداء الضرائب "الرسوم" الجمركية كلياً أو جزئياً أو خلافاً لأحكام المنع أو التقييد.',
    contentEn: 'Smuggling is the entry or attempt to enter goods into the country, or taking them out or attempting to take them out, in a manner contrary to the applicable legislation without payment of customs duties in whole or in part, or in violation of the provisions of prohibition or restriction.'
  },
  {
    id: '143',
    titleAr: 'حالات في حكم التهريب',
    titleEn: 'Cases Considered as Smuggling',
    contentAr: 'يدخل في حكم التهريب بصورة خاصة: عدم التوجه بالبضائع عند الإدخال إلى أول دائرة جمركية، تجاوز البضائع في الإدخال أو الإخراج الدائرة الجمركية دون التصريح عنها، اكتشاف بضائع غير مصرح عنها في مخابئ بقصد إخفائها.',
    contentEn: 'Cases considered as smuggling specifically include: not heading to the first customs office upon entry, bypassing the customs office during entry or exit without declaration, and discovering undeclared goods in secret compartments intended for concealment.'
  },
  {
    id: '103',
    titleAr: 'الإعفاءات الشخصية',
    titleEn: 'Personal Exemptions',
    contentAr: 'تعفى من الضرائب "الرسوم" الجمركية الأمتعة الشخصية والهدايا التي بحوزة المسافرين، على ألا تكون ذات صفة تجارية، وأن تكون وفقاً للشروط والضوابط التي تحددها اللائحة التنفيذية.',
    contentEn: 'Personal effects and gifts in the possession of travelers are exempt from customs duties, provided they are not of a commercial nature and comply with the conditions and controls specified in the executive regulations.'
  },
  {
    id: '9',
    titleAr: 'خضوع البضائع للضريبة',
    titleEn: 'Goods Subject to Tax',
    contentAr: 'تخضع البضائع التي تدخل إلى الدولة للضرائب "الرسوم" الجمركية بموجب التعرفة الجمركية الموحدة، وللرسوم المقررة إلا ما استثني بموجب أحكام هذا النظام.',
    contentEn: 'Goods entering the country are subject to customs duties under the Unified Customs Tariff and prescribed fees, except as exempted under the provisions of this system.'
  },
  {
    id: '108',
    titleAr: 'المخلص الجمركي',
    titleEn: 'Customs Broker',
    contentAr: 'يعد مخلصاً جمركياً كل شخص طبيعي أو اعتباري يزاول إعداد البيانات الجمركية وتوقيعها وتقديمها للدائرة الجمركية وإتمام الإجراءات الجمركية الخاصة بتخليص البضائع لحساب الغير.',
    contentEn: 'A customs broker is any natural or legal person who practices preparing, signing, and submitting customs declarations to the customs office and completing customs clearance procedures for goods on behalf of others.'
  },
  {
    id: '141',
    titleAr: 'المخالفات الجمركية',
    titleEn: 'Customs Violations',
    contentAr: 'تعد مخالفة جمركية كل فعل يرتكب خلافاً لأحكام هذا النظام "القانون" ولائحته التنفيذية والقرارات الصادرة بموجبه، ولا يشكل جريمة تهريب.',
    contentEn: 'A customs violation is any act committed in violation of the provisions of this system "law", its executive regulations, and the decisions issued thereunder, which does not constitute a smuggling crime.'
  },
  {
    id: '145',
    titleAr: 'عقوبة التهريب',
    titleEn: 'Smuggling Penalties',
    contentAr: 'يعاقب على التهريب أو محاولة التهريب وما في حكمهما بغرامة جمركية لا تقل عن مثلي الضريبة الجمركية المستحقة ولا تزيد عن ثلاثة أمثال قيمة البضاعة، وبالحبس مدة لا تقل عن شهر ولا تزيد عن سنة أو بإحدى هاتين العقوبتين.',
    contentEn: 'Smuggling or attempted smuggling and equivalent acts shall be punished by a customs fine of not less than double the due customs tax and not more than three times the value of the goods, and by imprisonment for a period of not less than one month and not more than one year, or by one of these two penalties.'
  },
  {
    id: '56',
    titleAr: 'الإدخال المؤقت',
    titleEn: 'Temporary Admission',
    contentAr: 'يسمح بإدخال البضائع مؤقتاً دون استيفاء الضرائب "الرسوم" الجمركية عنها بقصد إعادة تصديرها خلال المدة المحددة في اللائحة التنفيذية، وذلك بضمان مالي أو بنكي.',
    contentEn: 'Goods are allowed to be entered temporarily without payment of customs duties for the purpose of re-exportation within the period specified in the executive regulations, subject to a financial or bank guarantee.'
  },
  {
    id: '131',
    titleAr: 'المسؤولية عن المخالفات',
    titleEn: 'Responsibility for Violations',
    contentAr: 'تترتب المسؤولية المدنية في المخالفات الجمركية عند ارتكاب الفعل المكون للمخالفة، ويكون أصحاب البضائع والمخلصون الجمركيون والناقلون مسؤولين عن أعمال تابعيهم.',
    contentEn: 'Civil liability in customs violations arises upon the commission of the act constituting the violation. Owners of goods, customs brokers, and carriers shall be responsible for the acts of their subordinates.'
  },
  {
    id: '121',
    titleAr: 'التخليص الجمركي',
    titleEn: 'Customs Clearance',
    contentAr: 'يتم تخليص البضائع بعد إتمام الإجراءات الجمركية وسداد الضرائب "الرسوم" الجمركية والرسوم الأخرى المقررة، أو تقديم ضمانات مقبولة.',
    contentEn: 'Goods are cleared after completing customs procedures and paying customs duties and other prescribed fees, or providing acceptable guarantees.'
  },
  {
    id: '150',
    titleAr: 'المصادرة',
    titleEn: 'Confiscation',
    contentAr: 'تصادر البضائع موضوع التهريب أو محاولة التهريب، كما يجوز مصادرة وسائط النقل والأدوات التي استخدمت في التهريب إلا إذا كانت وسائط نقل عامة.',
    contentEn: 'Goods that are the subject of smuggling or attempted smuggling shall be confiscated. Means of transport and tools used in smuggling may also be confiscated, unless they are public transport means.'
  },
  {
    id: '102',
    titleAr: 'الإعفاءات الدبلوماسية',
    titleEn: 'Diplomatic Exemptions',
    contentAr: 'تعفى من الضرائب "الرسوم" الجمركية الواردات الخاصة بالسفارات والقنصليات والمنظمات الدولية وأعضاء السلكين الدبلوماسي والقنصلي المعتمدين لدى الدولة، بشرط المعاملة بالمثل.',
    contentEn: 'Imports for embassies, consulates, international organizations, and members of the diplomatic and consular corps accredited to the state are exempt from customs duties, provided there is reciprocity.'
  },
  {
    id: '15',
    titleAr: 'القيمة للأغراض الجمركية',
    titleEn: 'Value for Customs Purposes',
    contentAr: 'القيمة للأغراض الجمركية هي القيمة التعاقدية الفعلية المدفوعة أو المستحقة الدفع للبضائع عند بيعها للتصدير إلى دول المجلس، مضافاً إليها التكاليف والمصاريف الفعلية حتى ميناء أو محل الإدخال.',
    contentEn: 'The value for customs purposes is the actual transaction value paid or payable for the goods when sold for export to the GCC countries, plus the actual costs and expenses up to the port or place of entry.'
  },
  {
    id: '19',
    titleAr: 'منشأ البضاعة',
    titleEn: 'Origin of Goods',
    contentAr: 'تخضع البضاعة المستوردة لإثبات المنشأ وفقاً لقواعد المنشأ المعمول بها في إطار الاتفاقيات الاقتصادية الدولية أو الإقليمية أو قواعد المنشأ الموحدة لدول المجلس.',
    contentEn: 'Imported goods are subject to proof of origin in accordance with the rules of origin applicable within the framework of international or regional economic agreements or the unified rules of origin for the GCC countries.'
  },
  {
    id: '25',
    titleAr: 'البضائع الممنوعة والمقيدة',
    titleEn: 'Prohibited and Restricted Goods',
    contentAr: 'تحظر الدائرة الجمركية دخول البضائع الممنوعة أو إخراجها، كما تمنع دخول البضائع المقيدة أو إخراجها إلا بموافقة الجهات المختصة في الدولة.',
    contentEn: 'The customs office prohibits the entry or exit of prohibited goods, and also prevents the entry or exit of restricted goods except with the approval of the competent authorities in the state.'
  },
  {
    id: '30',
    titleAr: 'البيان الجمركي',
    titleEn: 'Customs Declaration',
    contentAr: 'يجب تقديم بيان جمركي عن أي بضاعة عند إدخالها إلى الدائرة الجمركية أو إخراجها منها، ويتضمن كافة التفاصيل المميزة للبضاعة وكمياتها وقيمتها وفقاً للنماذج المعتمدة.',
    contentEn: 'A customs declaration must be submitted for any goods upon entry into or exit from the customs office, including all distinguishing details of the goods, their quantities, and their value according to the approved forms.'
  },
  {
    id: '50',
    titleAr: 'العبور (الترانزيت)',
    titleEn: 'Transit',
    contentAr: 'يجوز نقل البضائع الأجنبية وفق وضع العبور عبر أراضي دول المجلس من دائرة جمركية إلى دائرة جمركية أخرى أو إلى دولة مجاورة وفقاً للضوابط والإجراءات المحددة.',
    contentEn: 'Foreign goods may be transported under transit status across the territories of the GCC countries from one customs office to another or to a neighboring country in accordance with the specified controls and procedures.'
  },
  {
    id: '60',
    titleAr: 'المناطق والأسواق الحرة',
    titleEn: 'Free Zones and Markets',
    contentAr: 'تنشأ المناطق والأسواق الحرة بقرار من الجهة المختصة في الدولة، وتعتبر البضائع الداخلة إليها خارج المنطقة الجمركية ولا تخضع للضرائب "الرسوم" الجمركية إلا عند إخراجها للاستهلاك المحلي.',
    contentEn: 'Free zones and markets are established by a decision of the competent authority in the state. Goods entering them are considered outside the customs territory and are not subject to customs duties except when taken out for local consumption.'
  },
  {
    id: '125',
    titleAr: 'الغرامات عن المخالفات الجمركية',
    titleEn: 'Fines for Customs Violations',
    contentAr: 'تفرض غرامة جمركية عن المخالفات الجمركية المنصوص عليها في هذا النظام "القانون" ولائحته التنفيذية، وتتراوح الغرامة حسب نوع المخالفة وجسامتها.',
    contentEn: 'A customs fine shall be imposed for customs violations provided for in this system "law" and its executive regulations. The fine varies according to the type and gravity of the violation.'
  },
  {
    id: '135',
    titleAr: 'التسوية الصلحية',
    titleEn: 'Compromise Settlement',
    contentAr: 'يجوز للمدير العام أو من يفوضه إجراء تسوية صلحية في قضايا التهريب وما في حكمه والمخالفات الجمركية، سواء قبل صدور الحكم أو بعده، وذلك وفقاً للشروط المحددة.',
    contentEn: 'The Director General or his authorized representative may conduct a compromise settlement in smuggling cases and equivalent acts and customs violations, whether before or after the issuance of a judgment, in accordance with the specified conditions.'
  },
  {
    id: '140',
    titleAr: 'حق الاعتراض',
    titleEn: 'Right to Appeal',
    contentAr: 'للمكلف بالضريبة أو من يمثله حق الاعتراض على القرارات الصادرة عن الدائرة الجمركية بشأن استيفاء الضرائب "الرسوم" الجمركية أو الغرامات، وذلك أمام اللجان المختصة.',
    contentEn: 'The taxpayer or his representative has the right to appeal against decisions issued by the customs office regarding the collection of customs duties or fines, before the competent committees.'
  },
  {
    id: '155',
    titleAr: 'التصرف في البضائع المصادرة',
    titleEn: 'Disposal of Confiscated Goods',
    contentAr: 'تتصرف الدائرة الجمركية في البضائع المصادرة ووسائط النقل التي أصبحت ملكاً للدولة نتيجة حكم نهائي أو تسوية صلحية، وذلك بالبيع أو التخصيص للجهات الحكومية.',
    contentEn: 'The customs office shall dispose of confiscated goods and means of transport that have become state property as a result of a final judgment or compromise settlement, by sale or allocation to government entities.'
  }
];
