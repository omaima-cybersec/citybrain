
export type AnalysisResult = {
 city: string;
 service: string;
 demand: string;
 opportunity: string;
 confidence: string;
 recommendation: string;
 reasons: string[];
};

type RegionProfile = {
 populationDensity: number;
 familyPresence: number;
 commercialActivity: number;
 tourism: number;
 healthNeed: number;
 educationNeed: number;
 growth: number;
 competition: number;
};

type ServiceWeights = {
 populationDensity: number;
 familyPresence: number;
 commercialActivity: number;
 tourism: number;
 healthNeed: number;
 educationNeed: number;
 growth: number;
 competition: number;
};

const regions: Record<string, RegionProfile> = {
 "السيب": {
   populationDensity: 9,
   familyPresence: 8,
   commercialActivity: 8,
   tourism: 4,
   healthNeed: 8,
   educationNeed: 7,
   growth: 9,
   competition: 7,
 },
 "بوشر": {
   populationDensity: 8,
   familyPresence: 7,
   commercialActivity: 9,
   tourism: 5,
   healthNeed: 7,
   educationNeed: 7,
   growth: 8,
   competition: 7,
 },
 "العامرات": {
   populationDensity: 8,
   familyPresence: 9,
   commercialActivity: 6,
   tourism: 2,
   healthNeed: 7,
   educationNeed: 8,
   growth: 9,
   competition: 4,
 },
 "مسقط": {
   populationDensity: 7,
   familyPresence: 6,
   commercialActivity: 9,
   tourism: 6,
   healthNeed: 7,
   educationNeed: 6,
   growth: 7,
   competition: 8,
 },
 "مطرح": {
   populationDensity: 7,
   familyPresence: 6,
   commercialActivity: 8,
   tourism: 7,
   healthNeed: 6,
   educationNeed: 5,
   growth: 6,
   competition: 7,
 },
 "صحار": {
   populationDensity: 7,
   familyPresence: 7,
   commercialActivity: 9,
   tourism: 4,
   healthNeed: 7,
   educationNeed: 6,
   growth: 8,
   competition: 6,
 },
 "بركاء": {
   populationDensity: 7,
   familyPresence: 8,
   commercialActivity: 6,
   tourism: 3,
   healthNeed: 6,
   educationNeed: 7,
   growth: 8,
   competition: 4,
 },
 "الرستاق": {
   populationDensity: 6,
   familyPresence: 7,
   commercialActivity: 5,
   tourism: 4,
   healthNeed: 6,
   educationNeed: 6,
   growth: 6,
   competition: 4,
 },
 "نزوى": {
   populationDensity: 6,
   familyPresence: 7,
   commercialActivity: 7,
   tourism: 8,
   healthNeed: 6,
   educationNeed: 8,
   growth: 6,
   competition: 5,
 },
 "سمائل": {
   populationDensity: 6,
   familyPresence: 7,
   commercialActivity: 5,
   tourism: 3,
   healthNeed: 5,
   educationNeed: 6,
   growth: 6,
   competition: 4,
 },
 "صور": {
   populationDensity: 6,
   familyPresence: 7,
   commercialActivity: 6,
   tourism: 7,
   healthNeed: 6,
   educationNeed: 6,
   growth: 6,
   competition: 5,
 },
 "صلالة": {
   populationDensity: 8,
   familyPresence: 8,
   commercialActivity: 8,
   tourism: 10,
   healthNeed: 7,
   educationNeed: 7,
   growth: 7,
   competition: 6,
 },
 "البريمي": {
   populationDensity: 6,
   familyPresence: 7,
   commercialActivity: 6,
   tourism: 3,
   healthNeed: 5,
   educationNeed: 5,
   growth: 5,
   competition: 4,
 },
 "عبري": {
   populationDensity: 5,
   familyPresence: 6,
   commercialActivity: 5,
   tourism: 2,
   healthNeed: 5,
   educationNeed: 5,
   growth: 5,
   competition: 3,
 },
 "إبراء": {
   populationDensity: 5,
   familyPresence: 6,
   commercialActivity: 5,
   tourism: 3,
   healthNeed: 5,
   educationNeed: 6,
   growth: 5,
   competition: 3,
 },
 "بدية": {
   populationDensity: 4,
   familyPresence: 5,
   commercialActivity: 4,
   tourism: 6,
   healthNeed: 4,
   educationNeed: 4,
   growth: 4,
   competition: 2,
 },
 "الدقم": {
   populationDensity: 4,
   familyPresence: 4,
   commercialActivity: 7,
   tourism: 3,
   healthNeed: 6,
   educationNeed: 4,
   growth: 9,
   competition: 2,
 },
 "خصب": {
   populationDensity: 4,
   familyPresence: 5,
   commercialActivity: 4,
   tourism: 7,
   healthNeed: 4,
   educationNeed: 4,
   growth: 4,
   competition: 2,
 },
};

const serviceWeights: Record<string, ServiceWeights> = {
 "مستشفى": {
   populationDensity: 0.2,
   familyPresence: 0.1,
   commercialActivity: 0.05,
   tourism: 0.0,
   healthNeed: 0.35,
   educationNeed: 0.0,
   growth: 0.2,
   competition: -0.15,
 },
 "مركز صحي": {
   populationDensity: 0.2,
   familyPresence: 0.1,
   commercialActivity: 0.0,
   tourism: 0.0,
   healthNeed: 0.35,
   educationNeed: 0.0,
   growth: 0.2,
   competition: -0.15,
 },
 "مدرسة": {
   populationDensity: 0.15,
   familyPresence: 0.3,
   commercialActivity: 0.0,
   tourism: 0.0,
   healthNeed: 0.0,
   educationNeed: 0.35,
   growth: 0.2,
   competition: -0.15,
 },
 "حضانة أطفال": {
   populationDensity: 0.15,
   familyPresence: 0.35,
   commercialActivity: 0.05,
   tourism: 0.0,
   healthNeed: 0.0,
   educationNeed: 0.25,
   growth: 0.2,
   competition: -0.15,
 },
 "صيدلية": {
   populationDensity: 0.25,
   familyPresence: 0.1,
   commercialActivity: 0.05,
   tourism: 0.0,
   healthNeed: 0.35,
   educationNeed: 0.0,
   growth: 0.15,
   competition: -0.2,
 },
 "سوبرماركت": {
   populationDensity: 0.3,
   familyPresence: 0.15,
   commercialActivity: 0.15,
   tourism: 0.05,
   healthNeed: 0.0,
   educationNeed: 0.0,
   growth: 0.2,
   competition: -0.15,
 },
 "مطعم": {
   populationDensity: 0.2,
   familyPresence: 0.1,
   commercialActivity: 0.25,
   tourism: 0.15,
   healthNeed: 0.0,
   educationNeed: 0.0,
   growth: 0.15,
   competition: -0.15,
 },
 "مقهى": {
   populationDensity: 0.15,
   familyPresence: 0.05,
   commercialActivity: 0.3,
   tourism: 0.2,
   healthNeed: 0.0,
   educationNeed: 0.05,
   growth: 0.15,
   competition: -0.2,
 },
 "مغسلة ملابس": {
   populationDensity: 0.2,
   familyPresence: 0.2,
   commercialActivity: 0.1,
   tourism: 0.0,
   healthNeed: 0.0,
   educationNeed: 0.0,
   growth: 0.15,
   competition: -0.1,
 },
 "محطة وقود": {
   populationDensity: 0.1,
   familyPresence: 0.0,
   commercialActivity: 0.25,
   tourism: 0.05,
   healthNeed: 0.0,
   educationNeed: 0.0,
   growth: 0.25,
   competition: -0.1,
 },
 "نادي رياضي": {
   populationDensity: 0.15,
   familyPresence: 0.1,
   commercialActivity: 0.15,
   tourism: 0.05,
   healthNeed: 0.15,
   educationNeed: 0.0,
   growth: 0.2,
   competition: -0.15,
 },
};

export function runSmartAnalysis(city: string, service: string): AnalysisResult {
 const region = regions[city];
 const weights = serviceWeights[service];

 if (!region || !weights) {
   return {
     city,
     service,
     demand: "متوسط",
     opportunity: "فرصة محتملة",
     confidence: "70%",
     recommendation: `${service} في ${city} يحتاج إلى دراسة إضافية لعدم توفر مؤشرات كافية.`,
     reasons: ["بيانات غير مكتملة"],
   };
 }

 const score =
   region.populationDensity * weights.populationDensity +
   region.familyPresence * weights.familyPresence +
   region.commercialActivity * weights.commercialActivity +
   region.tourism * weights.tourism +
   region.healthNeed * weights.healthNeed +
   region.educationNeed * weights.educationNeed +
   region.growth * weights.growth +
   region.competition * weights.competition;

 let demand = "متوسط";
 let opportunity = "فرصة محتملة";
 let confidence = "76%";

 if (score >= 5.8) {
   demand = "مرتفع جدًا";
   opportunity = "فرصة استثمار عالية";
   confidence = "89%";
 } else if (score >= 4.7) {
   demand = "مرتفع";
   opportunity = "فرصة قوية";
   confidence = "84%";
 } else if (score >= 3.8) {
   demand = "متوسط إلى مرتفع";
   opportunity = "فرصة جيدة";
   confidence = "79%";
 }

 const reasons: string[] = [];

 if (region.populationDensity >= 8) reasons.push("الكثافة السكانية مرتفعة");
 if (region.familyPresence >= 8) reasons.push("وجود عائلات وسكان دائمين");
 if (region.commercialActivity >= 8) reasons.push("نشاط تجاري واضح");
 if (region.tourism >= 8) reasons.push("حركة سياحية داعمة");

 if (
   region.healthNeed >= 8 &&
   (service === "صيدلية" || service === "مستشفى" || service === "مركز صحي")
 ) {
   reasons.push("احتياج صحي ملحوظ");
 }

 if (
   region.educationNeed >= 8 &&
   (service === "مدرسة" || service === "حضانة أطفال")
 ) {
   reasons.push("طلب تعليمي متوقع");
 }

 if (region.growth >= 8) reasons.push("نمو عمراني مستمر");
 if (region.competition <= 4) reasons.push("المنافسة الحالية ليست عالية");

 const recommendation = `${service} في ${city} يبدو خيارًا مناسبًا${
   reasons.length ? " لأن " + reasons.slice(0, 3).join("، ") : ""
 }.`;

 return {
   city,
   service,
   demand,
   opportunity,
   confidence,
   recommendation,
   reasons,
 };
}

