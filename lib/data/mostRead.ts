/**
 * Static list for the homepage "Most Read" (الأكثر قراءة) column.
 *
 * Hand-picked for now: WordPress does not record view counts, so this order
 * is not based on real reads. To change the list, edit or reorder the entries.
 * `id` and `categorySlug` build the article link: /{categorySlug}/{id}
 */
export interface MostReadStory {
  id: number;
  categorySlug: string;
  title: string;
  image: string;
}

export const MOST_READ: MostReadStory[] = [
  {
    id: 3582,
    categorySlug: "news",
    title: "فرحة عودة سلطان القلوب تتجاوز الحدود بـ81 ألف مشاهدة",
    image: "/cms-media/wp-content/uploads/2026/12/image-2026-12-24T162335.137.jpg",
  },
  {
    id: 3579,
    categorySlug: "news",
    title: "«نوّرت قلوبنا قبل الشارقة».. رسائل محبة عربية تحتفي بعودة حاكم الشارقة",
    image: "/cms-media/wp-content/uploads/2026/12/image-2026-12-24T152051.215.jpg",
  },
  {
    id: 3576,
    categorySlug: "news",
    title: "متحف الشارقة للفنون يعود بـ28 عملاً من روائع الفن العربي",
    image: "/cms-media/wp-content/uploads/2026/12/KMR010.webp",
  },
  {
    id: 3569,
    categorySlug: "news",
    title: "حاكما أم القيوين ورأس الخيمة يهنئان سلطان القاسمي بعودته سالماً",
    image: "/cms-media/wp-content/uploads/2026/12/8xd09xc81ka15ippn-scaled.jpg",
  },
  {
    id: 3566,
    categorySlug: "news",
    title: "«للحكاية فصول جديدة».. مهرجان الشارقة للآداب ينطلق في يناير",
    image: "/cms-media/wp-content/uploads/2026/12/c4fe9cf2-c6df-4ea9-afc8-911ff12fb712.jpg",
  },
  {
    id: 3557,
    categorySlug: "news",
    title: "الشارقة.. فرح ودعاء يتصدران منصات التواصل بعودة سلطان القلوب",
    image: "/cms-media/wp-content/uploads/2026/08/4806701.jpg",
  },
  {
    id: 3563,
    categorySlug: "news",
    title: "«فنجان آخر من القهوة».. حكايات إنسانية تكشف عوالم علي عبيد الهاملي",
    image: "/cms-media/wp-content/uploads/2026/12/9.webp",
  },
  {
    id: 3554,
    categorySlug: "news",
    title: "«منصة للتوزيع» تعزز حضور الكتاب الإماراتي في معرض الرياض",
    image: "/cms-media/wp-content/uploads/2026/12/kmr07.webp",
  },
];
