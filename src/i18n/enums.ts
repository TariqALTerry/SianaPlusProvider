import type * as T from '@/api/types.gen'

/**
 * Labels and tones for every backend enum the provider platform shows — provider wording (§9 of the brief).
 * `enums.test.ts` asserts each generated `XValues` array is fully covered, so a new backend
 * value fails the test suite instead of reaching the screen raw. Unknown values at runtime
 * still render (raw, neutral) — see `enumLabel`.
 */

export type Tone = 'neutral' | 'info' | 'waiting' | 'active' | 'attention' | 'success' | 'danger' | 'muted'

export interface EnumEntry {
  ar: string
  en: string
  tone?: Tone
}

type EnumMap<V extends string> = Record<V, EnumEntry>

const e = (ar: string, en: string, tone?: Tone): EnumEntry => ({ ar, en, tone })

export const ServiceItemStatus: EnumMap<T.ServiceItemStatus> = {
  Created: e('في السلة', 'In cart', 'neutral'),
  PendingAssignment: e('بانتظار الإسناد', 'Pending assignment', 'waiting'),
  AssignedToProvider: e('بانتظار اختيار فني', 'Needs a technician', 'waiting'),
  AssignedToExecutor: e('بانتظار قبول الفني', 'Awaiting technician', 'info'),
  Accepted: e('قبلها الفني', 'Accepted', 'info'),
  Scheduled: e('مجدولة', 'Scheduled', 'info'),
  EnRoute: e('الفني في الطريق', 'En route', 'active'),
  Arrived: e('الفني وصل', 'Arrived', 'active'),
  Assessment: e('فحص وتشخيص', 'Assessment', 'active'),
  WaitingCustomerApproval: e('بانتظار موافقة العميل على العرض', 'Awaiting quote approval', 'attention'),
  InProgress: e('قيد التنفيذ', 'In progress', 'active'),
  WaitingCustomerConfirmation: e('بانتظار تأكيد العميل', 'Awaiting customer confirmation', 'attention'),
  Completed: e('مكتملة', 'Completed', 'success'),
  Cancelled: e('ملغاة', 'Cancelled', 'muted'),
  Rejected: e('اعتذر الفني — اختر غيره', 'Technician declined — pick another', 'danger'),
  Paused: e('موقوفة', 'Paused', 'attention'),
  Disputed: e('عليها شكوى', 'Has a complaint', 'danger'),
  Refunded: e('مستردة', 'Refunded', 'muted'),
  PartiallyRefunded: e('مستردة جزئيًا', 'Partially refunded', 'success'),
}

/** Lifecycle order — used for charts and sorting. */
export const SERVICE_ITEM_LIFECYCLE: readonly T.ServiceItemStatus[] = [
  'Created', 'PendingAssignment', 'AssignedToProvider', 'AssignedToExecutor', 'Accepted', 'Scheduled',
  'EnRoute', 'Arrived', 'Assessment', 'WaitingCustomerApproval', 'InProgress', 'WaitingCustomerConfirmation',
  'Completed', 'Cancelled', 'Rejected', 'Paused', 'Disputed', 'Refunded', 'PartiallyRefunded',
]

export const ParentOrderStatus: EnumMap<T.ParentOrderStatus> = {
  Draft: e('سلة', 'Cart', 'neutral'),
  PendingPayment: e('بانتظار الدفع', 'Pending payment', 'waiting'),
  InProgress: e('قيد التنفيذ', 'In progress', 'active'),
  Completed: e('مكتمل', 'Completed', 'success'),
  Cancelled: e('ملغى', 'Cancelled', 'muted'),
}

export const PaymentStatus: EnumMap<T.PaymentStatus> = {
  Pending: e('معلّق', 'Pending', 'waiting'),
  Authorized: e('مصرّح', 'Authorized', 'info'),
  Paid: e('مدفوع', 'Paid', 'success'),
  Failed: e('فشل', 'Failed', 'danger'),
  Refunded: e('مسترد', 'Refunded', 'muted'),
  PartiallyRefunded: e('مسترد جزئيًا', 'Partially refunded', 'attention'),
}

export const PaymentMethod: EnumMap<T.PaymentMethod> = {
  Cash: e('نقدًا', 'Cash', 'neutral'),
  Card: e('بطاقة', 'Card', 'neutral'),
  Wallet: e('محفظة', 'Wallet', 'neutral'),
  BankTransfer: e('تحويل بنكي', 'Bank transfer', 'neutral'),
  ApplePay: e('Apple Pay', 'Apple Pay', 'neutral'),
}

export const OrderSource: EnumMap<T.OrderSource> = {
  CustomerApp: e('تطبيق العميل', 'Customer app', 'neutral'),
  SmartRequest: e('الطلب الذكي', 'Smart request', 'info'),
  Admin: e('الإدارة', 'Admin', 'active'),
  Store: e('المتجر', 'Store', 'neutral'),
  ProviderCounter: e('الكاونتر', 'Counter', 'info'),
}

export const ProviderVerificationStatus: EnumMap<T.ProviderVerificationStatus> = {
  Draft: e('مسودة', 'Draft', 'neutral'),
  Submitted: e('مُرسل', 'Submitted', 'waiting'),
  UnderReview: e('قيد المراجعة', 'Under review', 'info'),
  Approved: e('معتمد', 'Approved', 'success'),
  Trial: e('تجريبي', 'Trial', 'active'),
  Rejected: e('مرفوض', 'Rejected', 'danger'),
  Suspended: e('موقوف', 'Suspended', 'attention'),
}

export const ProviderBusinessModel: EnumMap<T.ProviderBusinessModel> = {
  ExecutionPartner: e('تنفيذ الطلبات', 'Execution partner', 'neutral'),
  MarketplacePartner: e('المناقصات', 'Marketplace partner', 'neutral'),
  Both: e('التنفيذ والمناقصات', 'Both', 'neutral'),
  CounterOnly: e('الكاونتر فقط', 'Counter only', 'info'),
}

export const ProviderType: EnumMap<T.ProviderType> = {
  IndependentTechnician: e('فني مستقل', 'Independent technician', 'neutral'),
  Company: e('شركة صيانة', 'Maintenance company', 'neutral'),
}

export const ProviderDocumentType: EnumMap<T.ProviderDocumentType> = {
  CommercialRegistration: e('سجل تجاري', 'Commercial registration'),
  NationalId: e('هوية وطنية', 'National ID'),
  ProfessionalLicense: e('رخصة مهنية', 'Professional license'),
  Insurance: e('تأمين', 'Insurance'),
  TaxCertificate: e('شهادة ضريبية', 'Tax certificate'),
  Other: e('أخرى', 'Other'),
}

export const ProviderDocumentStatus: EnumMap<T.ProviderDocumentStatus> = {
  Pending: e('بانتظار المراجعة', 'Pending review', 'waiting'),
  Approved: e('معتمدة', 'Approved', 'success'),
  Rejected: e('مرفوضة', 'Rejected', 'danger'),
  Expired: e('منتهية', 'Expired', 'muted'),
}

export const ProviderMemberRole: EnumMap<T.ProviderMemberRole> = {
  Owner: e('مالك', 'Owner', 'active'),
  Supervisor: e('مشرف', 'Supervisor', 'info'),
  Executor: e('فني', 'Technician', 'neutral'),
  FrontDesk: e('موظف استقبال', 'Front desk', 'info'),
}

export const ExecutorAvailability: EnumMap<T.ExecutorAvailability> = {
  Available: e('متاح', 'Available', 'success'),
  Busy: e('مشغول', 'Busy', 'waiting'),
  Offline: e('غير متصل', 'Offline', 'muted'),
  OnLeave: e('في إجازة', 'On leave', 'muted'),
}

export const ExecutionMode: EnumMap<T.ExecutionMode> = {
  Appliance: e('صيانة أجهزة', 'Appliance repair'),
  DirectRepair: e('إصلاح مباشر', 'Direct repair'),
  ScheduledService: e('خدمة مجدولة', 'Scheduled service'),
  ProjectService: e('مشروع', 'Project'),
  Delivery: e('نقل من نقطة لنقطة', 'Point-to-point transport'),
  Workshop: e('ورشة (استلام وإصلاح وإرجاع)', 'Workshop (collect, repair, return)'),
}

export const PricingType: EnumMap<T.PricingType> = {
  Fixed: e('سعر ثابت', 'Fixed price'),
  InspectionThenQuote: e('معاينة ثم عرض', 'Inspection then quote'),
  QuoteRequired: e('بعرض سعر', 'Quote required'),
}

export const ProviderPriceSource: EnumMap<T.ProviderPriceSource> = {
  Page: e('من الصفحة', 'From the page'),
  Assistant: e('من المساعد', 'From the assistant', 'info'),
  App: e('من التطبيق', 'From the app'),
  Import: e('من ملف', 'From a file'),
}

export const AssignmentType: EnumMap<T.AssignmentType> = {
  ProviderAssignment: e('إسناد مزود', 'Provider assignment', 'info'),
  ExecutorAssignment: e('إسناد فني', 'Technician assignment', 'active'),
}

export const AssignmentStatus: EnumMap<T.AssignmentStatus> = {
  Pending: e('معلّق', 'Pending', 'waiting'),
  Accepted: e('مقبول', 'Accepted', 'success'),
  Rejected: e('مرفوض', 'Rejected', 'danger'),
  Reassigned: e('أعيد إسناده', 'Reassigned', 'muted'),
  Cancelled: e('ملغى', 'Cancelled', 'muted'),
  TimedOut: e('انتهت المهلة', 'Timed out', 'danger'),
}

export const CustomerPaymentStage: EnumMap<T.CustomerPaymentStage> = {
  NothingDue: e('لا يوجد مبلغ مستحق', 'Nothing due', 'muted'),
  AwaitingQuote: e('بانتظار عرض السعر', 'Awaiting quote', 'waiting'),
  AwaitingApproval: e('بانتظار موافقة العميل', 'Awaiting approval', 'waiting'),
  PaymentRequired: e('مطلوب الدفع', 'Payment required', 'danger'),
  PayOnCompletion: e('الدفع عند الانتهاء', 'Pay on completion', 'waiting'),
  Paid: e('مدفوع', 'Paid', 'success'),
  PartiallyRefunded: e('مسترد جزئيًا', 'Partially refunded', 'muted'),
  Refunded: e('مسترد', 'Refunded', 'muted'),
}

export const FinancialRecordKind: EnumMap<T.FinancialRecordKind> = {
  Service: e('خدمة', 'Service', 'neutral'),
  Store: e('متجر', 'Store', 'neutral'),
  Subscription: e('اشتراك', 'Subscription', 'neutral'),
}

export const ActorType: EnumMap<T.ActorType> = {
  System: e('النظام', 'System', 'neutral'),
  Customer: e('العميل', 'Customer', 'info'),
  Admin: e('الإدارة', 'Admin', 'active'),
  Provider: e('المزود', 'Provider', 'success'),
  Executor: e('الفني', 'Technician', 'attention'),
}

export const CancellationInitiator: EnumMap<T.CancellationInitiator> = {
  Customer: e('العميل', 'Customer'),
  Admin: e('الإدارة', 'Admin'),
  Provider: e('المزود', 'Provider'),
  Executor: e('الفني', 'Technician'),
  System: e('النظام', 'System'),
}

export const QuotationStatus: EnumMap<T.QuotationStatus> = {
  Draft: e('مسودة', 'Draft', 'neutral'),
  Sent: e('مرسل', 'Sent', 'waiting'),
  Approved: e('موافق عليه', 'Approved', 'success'),
  Rejected: e('مرفوض', 'Rejected', 'danger'),
  Expired: e('منتهي', 'Expired', 'muted'),
  Cancelled: e('ملغى', 'Cancelled', 'muted'),
  PendingReview: e('بانتظار موافقة الشركة', 'Waiting for the company', 'attention'),
}

/** How an approved quote combines with the service price (SERVICE-JOURNEY-RULES). */
export const QuotationEffect: EnumMap<T.QuotationEffect> = {
  Replaces: e('يحل محل السعر', 'Replaces the price', 'neutral'),
  CreditsInspectionFee: e('تُخصم منه رسوم المعاينة', 'Credits the inspection fee', 'info'),
  AddsTo: e('يُضاف إلى السعر', 'Adds to the price', 'neutral'),
}

/** Where one job ended up for the technician, in their report. */
export const TechnicianJobOutcome: EnumMap<T.TechnicianJobOutcome> = {
  Completed: e('مكتملة', 'Completed', 'success'),
  InProgress: e('قيد التنفيذ', 'In progress', 'active'),
  WaitingResponse: e('بانتظار رد الفني', 'Waiting for the technician', 'waiting'),
  Cancelled: e('ملغاة', 'Cancelled', 'muted'),
  Rejected: e('اعتذر الفني', 'Technician declined', 'danger'),
  TimedOut: e('لم يرد في المهلة', 'Did not answer in time', 'danger'),
  Reassigned: e('أُسندت لغيره', 'Reassigned', 'muted'),
}

export const PriceItemType: EnumMap<T.PriceItemType> = {
  Labor: e('أجور', 'Labor', 'info'),
  Part: e('قطع', 'Part', 'neutral'),
  AddOn: e('إضافات', 'Add-on', 'active'),
  Inspection: e('معاينة', 'Inspection', 'waiting'),
  Discount: e('خصم', 'Discount', 'success'),
}

export const EvidenceStage: EnumMap<T.EvidenceStage> = {
  CustomerRequest: e('صور العميل', 'Customer photos'),
  Before: e('قبل', 'Before'),
  During: e('أثناء', 'During'),
  After: e('بعد', 'After'),
  Custody: e('الاستلام', 'Custody'),
  Handover: e('التسليم', 'Handover'),
}

export const EvidenceType: EnumMap<T.EvidenceType> = {
  Image: e('صورة', 'Image'),
  Video: e('فيديو', 'Video'),
  Document: e('مستند', 'Document'),
}

export const DynamicFieldType: EnumMap<T.DynamicFieldType> = {
  Text: e('نص', 'Text'),
  Number: e('رقم', 'Number'),
  Select: e('اختيار', 'Select'),
  MultiSelect: e('اختيار متعدد', 'Multi-select'),
  Boolean: e('نعم/لا', 'Yes/No'),
  Date: e('تاريخ', 'Date'),
  Image: e('صورة', 'Image'),
}

export const PeakWindowKind: EnumMap<T.PeakWindowKind> = {
  Normal: e('عادي', 'Normal', 'neutral'),
  Peak: e('ذروة', 'Peak', 'attention'),
  Quiet: e('هادئ', 'Quiet', 'info'),
}

export const PriceModifierKind: EnumMap<T.PriceModifierKind> = {
  Amount: e('مبلغ', 'Amount'),
  Percent: e('نسبة', 'Percent'),
}

export const RefundStatus: EnumMap<T.RefundStatus> = {
  Requested: e('مطلوب', 'Requested', 'waiting'),
  Approved: e('معتمد', 'Approved', 'info'),
  Rejected: e('مرفوض', 'Rejected', 'danger'),
  Processed: e('منفَّذ', 'Processed', 'success'),
}

export const SettlementStatus: EnumMap<T.SettlementStatus> = {
  Pending: e('معلّقة', 'Pending', 'waiting'),
  Approved: e('معتمدة', 'Approved', 'info'),
  Paid: e('مصروفة', 'Paid', 'success'),
  OnHold: e('موقوفة', 'On hold', 'attention'),
}

export const SettlementPartyType: EnumMap<T.SettlementPartyType> = {
  Provider: e('المنشأة', 'Organization'),
  Executor: e('فني', 'Technician'),
}

export const DisputeStatus: EnumMap<T.DisputeStatus> = {
  Open: e('مفتوحة', 'Open', 'danger'),
  UnderReview: e('قيد المراجعة', 'Under review', 'info'),
  Resolved: e('تم الحل', 'Resolved', 'success'),
  Rejected: e('مغلقة', 'Closed', 'muted'),
  Escalated: e('مصعّدة', 'Escalated', 'attention'),
}

export const DisputeResolutionType: EnumMap<T.DisputeResolutionType> = {
  None: e('—', '—'),
  FullRefund: e('استرداد كامل', 'Full refund'),
  PartialRefund: e('استرداد جزئي', 'Partial refund'),
  Rework: e('إعادة تنفيذ', 'Rework'),
  NoAction: e('بدون إجراء', 'No action'),
}

export const WarrantyStatus: EnumMap<T.WarrantyStatus> = {
  Active: e('سارٍ', 'Active', 'success'),
  Expired: e('منتهٍ', 'Expired', 'muted'),
  Claimed: e('مطالبة', 'Claimed', 'attention'),
  Void: e('ملغى', 'Void', 'danger'),
}

export const MarketplaceRequestStatus: EnumMap<T.MarketplaceRequestStatus> = {
  Open: e('مفتوحة', 'Open', 'waiting'),
  Awarded: e('تمت الترسية', 'Awarded', 'success'),
  Closed: e('مغلقة', 'Closed', 'muted'),
  Cancelled: e('ملغاة', 'Cancelled', 'muted'),
}

export const MarketplaceOfferStatus: EnumMap<T.MarketplaceOfferStatus> = {
  Submitted: e('مقدَّم', 'Submitted', 'info'),
  Accepted: e('مقبول', 'Accepted', 'success'),
  Rejected: e('مرفوض', 'Rejected', 'danger'),
  Withdrawn: e('مسحوب', 'Withdrawn', 'muted'),
}

export const StoreOrderStatus: EnumMap<T.StoreOrderStatus> = {
  Draft: e('سلة', 'Cart', 'neutral'),
  PendingPayment: e('بانتظار الدفع', 'Pending payment', 'waiting'),
  Paid: e('مدفوع', 'Paid', 'info'),
  Processing: e('قيد التجهيز', 'Processing', 'active'),
  Shipped: e('تم الشحن', 'Shipped', 'active'),
  Delivered: e('تم التسليم', 'Delivered', 'success'),
  Cancelled: e('ملغى', 'Cancelled', 'muted'),
}

export const UserStatus: EnumMap<T.UserStatus> = {
  PendingApproval: e('بانتظار الموافقة', 'Pending approval', 'waiting'),
  Active: e('نشط', 'Active', 'success'),
  Suspended: e('معلّق', 'Suspended', 'danger'),
}

/** Provider withdrawals (PROVIDER-PLATFORM-PHASE2-PROMPT §1.3). */
export const ProviderWithdrawalStatus: EnumMap<T.ProviderWithdrawalStatus> = {
  Requested: e('بانتظار المراجعة', 'Awaiting review', 'waiting'),
  Approved: e('معتمد، الدفع قريبًا', 'Approved, payment soon', 'info'),
  Paid: e('تم الدفع', 'Paid', 'success'),
  OnHold: e('معلّق من المنصة', 'On hold by the platform', 'attention'),
  Cancelled: e('ملغي', 'Cancelled', 'muted'),
  Rejected: e('مرفوض', 'Rejected', 'danger'),
}

export const WalletItemsBucket: EnumMap<T.WalletItemsBucket> = {
  Available: e('المتاح', 'Available', 'success'),
  OnHold: e('المعلّق', 'On hold', 'waiting'),
}

/** Who wrote a service-conversation message (§2). */
export const ConversationSide: EnumMap<T.ConversationSide> = {
  Customer: e('العميل', 'Customer', 'info'),
  Provider: e('المنشأة', 'Provider', 'success'),
  Executor: e('الفني', 'Technician', 'attention'),
}

export const ExecutorTimeOffReason: EnumMap<T.ExecutorTimeOffReason> = {
  Leave: e('إجازة', 'Leave', 'info'),
  Sick: e('مرضية', 'Sick leave', 'attention'),
  Training: e('تدريب', 'Training', 'active'),
  Other: e('أخرى', 'Other', 'muted'),
}

export const DayOfWeek: EnumMap<T.DayOfWeek> = {
  Sunday: e('الأحد', 'Sunday'),
  Monday: e('الاثنين', 'Monday'),
  Tuesday: e('الثلاثاء', 'Tuesday'),
  Wednesday: e('الأربعاء', 'Wednesday'),
  Thursday: e('الخميس', 'Thursday'),
  Friday: e('الجمعة', 'Friday'),
  Saturday: e('السبت', 'Saturday'),
}

export const PushApp: EnumMap<T.PushApp> = {
  Customer: e('تطبيق العميل', 'Customer app'),
  Executor: e('تطبيق الفني', 'Technician app'),
  Provider: e('منصة المزود', 'Provider platform'),
  Dashboard: e('لوحة التحكم', 'Admin dashboard'),
}

export const PushPlatform: EnumMap<T.PushPlatform> = {
  Android: e('أندرويد', 'Android'),
  Ios: e('آيفون', 'iPhone'),
  Web: e('متصفح', 'Browser'),
}

export const Role: EnumMap<T.Role> = {
  SuperAdmin: e('مدير عام', 'Super admin', 'active'),
  PlatformAdmin: e('مشرف منصة', 'Platform admin', 'info'),
  Customer: e('عميل', 'Customer', 'neutral'),
  ProviderOwner: e('مالك منشأة', 'Provider owner', 'success'),
  ProviderSupervisor: e('مشرف منشأة', 'Provider supervisor', 'success'),
  ProviderFrontDesk: e('موظف استقبال', 'Front desk', 'info'),
  Executor: e('فني', 'Technician', 'attention'),
  Supplier: e('مورّد قطع', 'Parts supplier', 'neutral'),
  // Legacy roles from the pre–Siana Plus template; still in the enum, never issued to new users.
  TenantAdmin: e('مسؤول مستأجر (قديم)', 'Tenant admin (legacy)', 'muted'),
  Manager: e('مدير (قديم)', 'Manager (legacy)', 'muted'),
  Member: e('عضو (قديم)', 'Member (legacy)', 'muted'),
}

export const ActiveFilter: EnumMap<T.ActiveFilter> = {
  Active: e('نشط', 'Active', 'success'),
  Inactive: e('غير نشط', 'Inactive', 'muted'),
  All: e('الكل', 'All'),
}

export const NotificationType: EnumMap<T.NotificationType> = {
  Info: e('معلومة', 'Info', 'info'),
  Success: e('نجاح', 'Success', 'success'),
  Warning: e('تنبيه', 'Warning', 'waiting'),
  Alert: e('إنذار', 'Alert', 'danger'),
}

export const CoverageShape: EnumMap<T.CoverageShape> = {
  CityDistrict: e('مدينة/حي', 'City / district'),
  Circle: e('دائرة', 'Circle'),
  Polygon: e('مضلّع', 'Polygon'),
}

export const ExecutionStep: EnumMap<T.ExecutionStep> = {
  Inspection: e('المعاينة', 'Inspection'),
  Diagnosis: e('التشخيص', 'Diagnosis'),
  Quotation: e('عرض السعر', 'Quotation'),
  CustomerApproval: e('موافقة العميل', 'Customer approval'),
  Repair: e('الإصلاح', 'Repair'),
  Testing: e('الاختبار', 'Testing'),
  Documentation: e('التوثيق', 'Documentation'),
  Completion: e('الإنهاء', 'Completion'),
  Assessment: e('التقييم', 'Assessment'),
  IdentifyIssue: e('تحديد المشكلة', 'Identify issue'),
  Execution: e('التنفيذ', 'Execution'),
  ScopeReview: e('مراجعة النطاق', 'Scope review'),
  PreService: e('ما قبل الخدمة', 'Pre-service'),
  CustomerConfirmation: e('تأكيد العميل', 'Customer confirmation'),
  Survey: e('المسح', 'Survey'),
  Measurements: e('القياسات', 'Measurements'),
  Scheduling: e('الجدولة', 'Scheduling'),
  Progress: e('سير العمل', 'Progress'),
  Handover: e('التسليم', 'Handover'),
  Pickup: e('الاستلام', 'Pickup'),
  CustodyDocumentation: e('توثيق الاستلام', 'Custody documentation'),
  Transport: e('النقل', 'Transport'),
  Delivery: e('التوصيل', 'Delivery'),
  Verification: e('التحقق', 'Verification'),
  DeviceIntake: e('استلام الجهاز', 'Device intake'),
  Return: e('الإرجاع', 'Return'),
}

/** Where a device physically is (service tracking — custody). */
export const DeviceCustodyStage: EnumMap<T.DeviceCustodyStage> = {
  AtCustomer: e('عند العميل', 'With the customer', 'neutral'),
  PickedUp: e('استُلم — في الطريق للورشة', 'Collected — on its way to the workshop', 'active'),
  AtWorkshop: e('في الورشة', 'At the workshop', 'info'),
  ReadyForReturn: e('جاهز للإرجاع', 'Ready for return', 'attention'),
  OutForReturn: e('في طريق الإرجاع', 'On its way back', 'active'),
  Returned: e('رجع للعميل', 'Back with the customer', 'success'),
  InTransit: e('في الطريق إلى فرع آخر', 'On the way to another branch', 'active'),
  Abandoned: e('متروك', 'Abandoned', 'danger'),
}

/** What the customer was told about the work, without asking. */
export const ProgressUpdateKind: EnumMap<T.ProgressUpdateKind> = {
  InspectionStarted: e('بدأ الفحص', 'Inspection started', 'info'),
  DiagnosisDone: e('انتهى التشخيص', 'Diagnosis done', 'info'),
  WaitingForParts: e('بانتظار قطعة غيار', 'Waiting for a spare part', 'waiting'),
  PartsArrived: e('وصلت القطعة', 'The part arrived', 'info'),
  RepairInProgress: e('الإصلاح جارٍ', 'Repair in progress', 'active'),
  Testing: e('اختبار الجهاز بعد الإصلاح', 'Testing after the repair', 'active'),
  ReadyForReturn: e('جاهز', 'Ready', 'success'),
  Delayed: e('تأخير', 'Delayed', 'attention'),
  Other: e('تحديث', 'Update', 'neutral'),
}

export const ServiceItemLegType: EnumMap<T.ServiceItemLegType> = {
  Pickup: e('استلام من العميل', 'Pickup from the customer'),
  Return: e('إرجاع للعميل', 'Return to the customer'),
}

export const ServiceItemLegStatus: EnumMap<T.ServiceItemLegStatus> = {
  Planned: e('مخططة', 'Planned', 'info'),
  Done: e('تمت', 'Done', 'success'),
  Cancelled: e('ملغاة', 'Cancelled', 'muted'),
}


// ── Support tickets ("الدعم الفني") ──────────────────────────────────────────

export const SupportTicketKind: EnumMap<T.SupportTicketKind> = {
  CustomerReport: e('بلاغ عميل', 'Customer report', 'info'),
  TechnicianComplaint: e('شكوى فني', 'Technician complaint', 'attention'),
  DashboardTicket: e('تذكرة دعم', 'Support ticket', 'active'),
}

export const SupportChannel: EnumMap<T.SupportChannel> = {
  CustomerApp: e('تطبيق العميل', 'Customer app'),
  ExecutorApp: e('تطبيق الفني', 'Technician app'),
  ProviderPlatform: e('منصة المزود', 'Provider platform'),
  AdminDashboard: e('لوحة التحكم', 'Admin dashboard'),
}

/** The platform offers only `SUPPORT_CATEGORIES` (features/support); the rest belong to the apps. */
export const SupportTicketCategory: EnumMap<T.SupportTicketCategory> = {
  AppTechnical: e('مشكلة تقنية في التطبيق', 'App technical issue'),
  ServiceProblem: e('مشكلة في الخدمة', 'Service problem'),
  Communication: e('مشكلة في التواصل', 'Communication'),
  Payment: e('المدفوعات والمحفظة', 'Payments and wallet'),
  Account: e('الحساب', 'Account'),
  Bug: e('خلل في المنصة', 'Platform bug'),
  Access: e('صلاحيات أو دخول', 'Permissions or sign-in'),
  Data: e('بيانات غير صحيحة', 'Incorrect data'),
  FeatureRequest: e('طلب ميزة', 'Feature request'),
  Other: e('أخرى', 'Other'),
}

export const SupportTicketPriority: EnumMap<T.SupportTicketPriority> = {
  Low: e('منخفضة', 'Low', 'muted'),
  Normal: e('عادية', 'Normal', 'neutral'),
  High: e('عالية', 'High', 'attention'),
  Urgent: e('عاجلة', 'Urgent', 'danger'),
}

export const SupportTicketStatus: EnumMap<T.SupportTicketStatus> = {
  New: e('جديدة', 'New', 'info'),
  UnderReview: e('قيد المراجعة', 'Under review', 'info'),
  Open: e('مفتوحة', 'Open', 'info'),
  InProgress: e('قيد المعالجة', 'In progress', 'active'),
  WaitingForReply: e('بانتظار ردك', 'Waiting for your reply', 'attention'),
  Resolved: e('تم الحل', 'Resolved', 'success'),
  Closed: e('مغلقة', 'Closed', 'muted'),
}

export const SupportMessageSide: EnumMap<T.SupportMessageSide> = {
  Requester: e('أنت', 'You'),
  Staff: e('فريق الدعم', 'Support team'),
}

export const SupportTicketEventType: EnumMap<T.SupportTicketEventType> = {
  Created: e('أُنشئت التذكرة', 'Ticket opened', 'info'),
  StatusChanged: e('تغيّرت الحالة', 'Status changed', 'active'),
  Assigned: e('تغيّر المسؤول', 'Assignee changed', 'neutral'),
  PriorityChanged: e('تغيّرت الأولوية', 'Priority changed', 'attention'),
  RequesterReplied: e('رددت', 'You replied', 'info'),
  StaffReplied: e('ردّ الدعم', 'Support replied', 'success'),
  InternalNote: e('ملاحظة داخلية', 'Internal note', 'waiting'),
}

/** Smart-store product pictures (SMART-STORE-PROVIDER-PLATFORM-PROMPT §4.4). */
export const StoreProductImageStatus: EnumMap<T.StoreProductImageStatus> = {
  Pending: e('قيد التجهيز', 'Processing', 'active'),
  Ready: e('جاهزة', 'Ready', 'success'),
  Failed: e('فشلت', 'Failed', 'danger'),
}

/** Product option axes (§3.3). */
export const StoreOptionKind: EnumMap<T.StoreOptionKind> = {
  Color: e('لون', 'Colour'),
  Size: e('مقاس', 'Size'),
  Other: e('أخرى', 'Other'),
}

/** «صحة بيتك» report of a subscription health-check visit (HOME-SUBSCRIPTIONS PHASE2 §2). */
export const HomeInspectionStatus: EnumMap<T.HomeInspectionStatus> = {
  Draft: e('الفني يعبّئ الفحص', 'Technician filling it in', 'active'),
  Submitted: e('أُرسل التقرير', 'Report sent', 'success'),
}

/** One check's finding. */
export const HomeInspectionResult: EnumMap<T.HomeInspectionResult> = {
  Good: e('سليم', 'Good', 'success'),
  NeedsAttention: e('يحتاج اهتمامًا', 'Needs attention', 'waiting'),
  Urgent: e('عاجل', 'Urgent', 'danger'),
  NotApplicable: e('لا ينطبق', 'Not applicable', 'muted'),
}

/** A stretch of a service's journey (the admin's "where time is lost"; labelled for completeness). */
export const JourneyStage: EnumMap<T.JourneyStage> = {
  ToProvider: e('حتى تُسند لمنشأة', 'Until a company is assigned'),
  ToTechnician: e('حتى يُسند لفني', 'Until a technician is assigned'),
  TechnicianAccepts: e('قبول الفني', 'Technician accepts'),
  Travel: e('الطريق إلى العميل', 'Travel'),
  BeforeWork: e('قبل بدء العمل', 'Before work starts'),
  Work: e('العمل', 'Work'),
  CustomerConfirmation: e('تأكيد العميل', 'Customer confirmation'),
  Total: e('الرحلة كاملة', 'Whole journey'),
}

/** Where a technician stands on the period's quality signals (مؤشرات الجودة). */
export const QualityGrade: EnumMap<T.QualityGrade> = {
  InsufficientData: e('بيانات غير كافية', 'Not enough data', 'muted'),
  Good: e('جيد', 'Good', 'success'),
  Watch: e('يحتاج متابعة', 'Watch', 'attention'),
  Risk: e('خطر', 'At risk', 'danger'),
}

/** An event that counts against a technician's quality score. */
export const QualitySignalKind: EnumMap<T.QualitySignalKind> = {
  FastCompletion: e('إنهاء سريع غير معتاد', 'Unusually fast finish', 'attention'),
  QuotationRejected: e('رفض العميل العرض', 'Quote rejected', 'waiting'),
  AssignmentDeclined: e('اعتذر عن مهمة', 'Declined a job', 'attention'),
  AssignmentTimedOut: e('لم يرد في المهلة', 'Didn’t answer in time', 'attention'),
  Dispute: e('شكوى من العميل', 'Dispute', 'danger'),
  LowRating: e('تقييم منخفض', 'Low rating', 'danger'),
  WarrantyClaim: e('مطالبة ضمان', 'Warranty claim', 'danger'),
}

// ── Branches and the counter (PROVIDER-BRANCHES-PROVIDER-PLATFORM-PROMPT) ─────────────────────────────

/** How a service reaches the provider: at the customer, collected to a branch, or handed in at the counter. */
export const FulfillmentChannel: EnumMap<T.FulfillmentChannel> = {
  OnSite: e('عند العميل', 'At the customer', 'neutral'),
  PickupDelivery: e('استلام وتسليم عبر فرع', 'Pickup and delivery', 'info'),
  WalkIn: e('كاونتر (عميل المحل)', 'Counter (walk-in)', 'active'),
}

export const HoldReason: EnumMap<T.HoldReason> = {
  WaitingParts: e('بانتظار قطعة', 'Waiting for a part', 'waiting'),
  WaitingCustomer: e('بانتظار العميل', 'Waiting for the customer', 'waiting'),
  ExternalWorkshop: e('ورشة خارجية', 'External workshop', 'info'),
  Other: e('أخرى', 'Other', 'neutral'),
}

export const RepairOutcome: EnumMap<T.RepairOutcome> = {
  Repaired: e('أُصلح', 'Repaired', 'success'),
  NotRepairable: e('تعذّر الإصلاح', 'Not repairable', 'danger'),
  QuoteRejected: e('رُفض العرض', 'Quote rejected', 'attention'),
  CustomerWithdrew: e('انسحب العميل', 'Customer withdrew', 'muted'),
}

export const IntakeAccessory: EnumMap<T.IntakeAccessory> = {
  Charger: e('شاحن', 'Charger'),
  Case: e('جراب', 'Case'),
  SimCard: e('شريحة', 'SIM card'),
  MemoryCard: e('بطاقة ذاكرة', 'Memory card'),
  Box: e('علبة', 'Box'),
  Cable: e('كيبل', 'Cable'),
  Other: e('أخرى', 'Other'),
}

export const IntakeCondition: EnumMap<T.IntakeCondition> = {
  None: e('سليم', 'No marks', 'success'),
  Scratches: e('خدوش', 'Scratches', 'attention'),
  CrackedScreen: e('شاشة مكسورة', 'Cracked screen', 'danger'),
  LiquidDamage: e('تعرض لسائل', 'Liquid damage', 'danger'),
  NotPoweringOn: e('لا يعمل', 'Not powering on', 'danger'),
  Dents: e('صدمات', 'Dents', 'attention'),
  MissingParts: e('قطع ناقصة', 'Missing parts', 'attention'),
}

export const PowersOnState: EnumMap<T.PowersOnState> = {
  Yes: e('يعمل', 'Powers on', 'success'),
  No: e('لا يعمل', 'Does not power on', 'danger'),
  NotTested: e('لم يُختبر', 'Not tested', 'muted'),
}

export const IntakeEstimateType: EnumMap<T.IntakeEstimateType> = {
  Fixed: e('مبلغ', 'Fixed amount'),
  Range: e('من–إلى', 'Range'),
  AfterInspection: e('بعد الفحص', 'After inspection'),
}

export const IntakeKind: EnumMap<T.IntakeKind> = {
  Counter: e('كاونتر', 'Counter', 'active'),
  PlatformArrival: e('جهاز منصة وصل الفرع', 'Platform device at the branch', 'info'),
}

export const CustomerApprovalDecision: EnumMap<T.CustomerApprovalDecision> = {
  Approved: e('موافق', 'Approved', 'success'),
  Rejected: e('رافض', 'Rejected', 'danger'),
}

export const CustomerApprovalMethod: EnumMap<T.CustomerApprovalMethod> = {
  InApp: e('من التطبيق', 'In the app'),
  Call: e('اتصال', 'Phone call'),
  InPerson: e('حضوريًا', 'In person'),
  WhatsAppLink: e('رابط واتساب', 'WhatsApp link'),
}

export const CallOutcome: EnumMap<T.CallOutcome> = {
  Answered: e('ردّ', 'Answered', 'success'),
  NoAnswer: e('لم يرد', 'No answer', 'attention'),
  Busy: e('مشغول', 'Busy', 'waiting'),
  Off: e('مغلق', 'Phone off', 'muted'),
}

export const CounterPaymentKind: EnumMap<T.CounterPaymentKind> = {
  Deposit: e('عربون', 'Deposit'),
  InspectionFee: e('رسوم فحص', 'Inspection fee'),
  Payment: e('دفعة', 'Payment'),
}

export const CounterTab: EnumMap<T.CounterTab> = {
  Received: e('مستلم', 'Received'),
  InProgress: e('قيد العمل', 'In progress'),
  AwaitingCustomer: e('بانتظار اتصال العميل', 'Call the customer'),
  Ready: e('جاهز', 'Ready'),
  Delivered: e('سُلّم اليوم', 'Delivered today'),
  All: e('الكل', 'All'),
}

export const HandoverProof: EnumMap<T.HandoverProof> = {
  Code: e('كود الاستلام', 'Pickup code'),
  Signature: e('توقيع', 'Signature'),
}

// ── Counter subscription (phase 3) ─────────────────────────────────────────

export const SubscriptionBillingCycle: EnumMap<T.SubscriptionBillingCycle> = {
  Monthly: e('شهري', 'Monthly'),
  Yearly: e('سنوي', 'Yearly'),
}

export const ProviderSubscriptionStatus: EnumMap<T.ProviderSubscriptionStatus> = {
  Trial: e('تجربة مجانية', 'Free trial', 'info'),
  Active: e('نشط', 'Active', 'success'),
  PastDue: e('متأخر الدفع', 'Past due', 'danger'),
  Expired: e('منتهٍ', 'Expired', 'muted'),
  Cancelled: e('ملغى', 'Cancelled', 'muted'),
  PendingPayment: e('بانتظار الدفع', 'Pending payment', 'waiting'),
}

export const SubscriptionInvoiceStatus: EnumMap<T.SubscriptionInvoiceStatus> = {
  Pending: e('غير مدفوعة', 'Unpaid', 'waiting'),
  Paid: e('مدفوعة', 'Paid', 'success'),
  Cancelled: e('ملغاة', 'Cancelled', 'muted'),
}

export const SubscriptionPaymentMethod: EnumMap<T.SubscriptionPaymentMethod> = {
  BankTransfer: e('تحويل بنكي', 'Bank transfer'),
  WalletDeduction: e('من رصيد المحفظة', 'From the wallet balance'),
  Gateway: e('بطاقة (قريبًا)', 'Card (soon)'),
}

export const WalletItemKind: EnumMap<T.WalletItemKind> = {
  Service: e('خدمة', 'Service'),
  CounterSubscription: e('اشتراك الكاونتر', 'Counter subscription', 'danger'),
  Penalty: e('غرامة تأخر عن موعد', 'Late-visit penalty', 'danger'),
  CancellationFeeShare: e('حصة من رسوم إلغاء', 'Cancellation fee share', 'success'),
}

export const WalletDeductionKind: EnumMap<T.WalletDeductionKind> = {
  CounterSubscription: e('اشتراك الكاونتر', 'Counter subscription', 'danger'),
  Penalty: e('غرامة تأخر عن موعد', 'Late-visit penalty', 'danger'),
  CancellationFeeShare: e('حصة من رسوم إلغاء', 'Cancellation fee share', 'success'),
}

// ── Phases 4–6: WhatsApp (grey queued, blue sent, green delivered/read, red failed, orange not sent), branch operations, inventory ─

export const WhatsAppMessageStatus: EnumMap<T.WhatsAppMessageStatus> = {
  Queued: e('في الانتظار', 'Queued', 'neutral'),
  Sent: e('أُرسلت', 'Sent', 'info'),
  Delivered: e('وصلت', 'Delivered', 'success'),
  Read: e('قُرئت', 'Read', 'success'),
  Failed: e('فشلت', 'Failed', 'danger'),
  Skipped: e('لم تُرسل', 'Not sent', 'attention'),
}

export const WhatsAppSenderKind: EnumMap<T.WhatsAppSenderKind> = {
  Platform: e('رقم صيانة بلس', 'Siana Plus number'),
  Provider: e('رقمك الخاص', 'Your own number'),
}

export const WhatsAppTemplateKind: EnumMap<T.WhatsAppTemplateKind> = {
  IntakeReceived: e('سند الاستلام', 'Intake receipt'),
  QuoteReady: e('عرض السعر', 'Quote ready'),
  QuoteReminder: e('تذكير بالعرض', 'Quote reminder'),
  ReadyForPickup: e('جاهز للاستلام', 'Ready for pickup'),
  NotRepairable: e('تعذّر الإصلاح', 'Not repairable'),
  PickupReminder: e('تذكير بالاستلام', 'Pickup reminder'),
  Completed: e('تم التسليم', 'Delivered'),
  Otp: e('رمز التحقق', 'Verification code'),
  Test: e('رسالة اختبار', 'Test message'),
}

export const WhatsAppSkipReason: EnumMap<T.WhatsAppSkipReason> = {
  QuotaExceeded: e('انتهت الحصة', 'Quota used up'),
  NoPhone: e('لا جوال', 'No phone'),
  SenderNotConfigured: e('لا رقم مرسل', 'No sender number'),
  GlobalDisabled: e('أوقفته المنصة', 'Turned off by the platform'),
  Outdated: e('لم تعد صحيحة', 'No longer valid'),
}

export const TrackingStage: EnumMap<T.TrackingStage> = {
  Received: e('استُلم', 'Received'),
  Diagnosing: e('قيد الفحص', 'Diagnosing'),
  AwaitingApproval: e('بانتظار موافقتك', 'Awaiting your approval'),
  InRepair: e('قيد الإصلاح', 'In repair'),
  Ready: e('جاهز للاستلام', 'Ready for pickup'),
  Delivered: e('سُلّم', 'Delivered'),
  NotRepairable: e('تعذّر الإصلاح', 'Not repairable'),
  Cancelled: e('ملغى', 'Cancelled'),
}

export const ReworkRootCause: EnumMap<T.ReworkRootCause> = {
  SameFault: e('نفس العطل', 'Same fault'),
  NewFault: e('عطل جديد', 'New fault'),
  DefectivePart: e('قطعة معيبة', 'Defective part'),
  TechnicianError: e('خطأ فني', 'Technician error'),
  CustomerMisuse: e('سوء استخدام من العميل', 'Customer misuse'),
}

export const BranchTransferStatus: EnumMap<T.BranchTransferStatus> = {
  Requested: e('مطلوب', 'Requested', 'waiting'),
  InTransit: e('في الطريق', 'In transit', 'active'),
  Received: e('وصل', 'Received', 'success'),
  Cancelled: e('ملغى', 'Cancelled', 'muted'),
}

export const AgingBucket: EnumMap<T.AgingBucket> = {
  Days0To2: e('0–2 يوم', '0–2 days', 'success'),
  Days3To7: e('3–7 أيام', '3–7 days', 'attention'),
  Over7Days: e('أكثر من 7', 'Over 7 days', 'danger'),
}

export const BranchBoardStage: EnumMap<T.BranchBoardStage> = {
  Received: e('مستلم', 'Received'),
  Diagnosing: e('قيد الفحص', 'Diagnosing'),
  AwaitingCustomer: e('بانتظار العميل', 'Awaiting the customer'),
  InRepair: e('قيد الإصلاح', 'In repair'),
  OnHold: e('معلّق', 'On hold'),
  Ready: e('جاهز', 'Ready'),
  InTransit: e('في الطريق لفرع آخر', 'To another branch'),
}

export const CashCloseStatus: EnumMap<T.CashCloseStatus> = {
  Closed: e('مغلق', 'Closed', 'success'),
  Reopened: e('أُعيد فتحه', 'Reopened', 'attention'),
}

export const StockMovementKind: EnumMap<T.StockMovementKind> = {
  Receive: e('استلام', 'Received'),
  Issue: e('صرف على خدمة', 'Issued to a service'),
  Return: e('إرجاع من خدمة', 'Returned from a service'),
  Adjust: e('تعديل جرد', 'Stock adjustment'),
  TransferOut: e('تحويل صادر', 'Transfer out'),
  TransferIn: e('تحويل وارد', 'Transfer in'),
  ReturnToSupplier: e('مرتجع للمورد', 'Returned to supplier'),
}

export const SupplierReturnStatus: EnumMap<T.SupplierReturnStatus> = {
  Draft: e('مسودة', 'Draft', 'neutral'),
  Sent: e('أُرسل للمورد', 'Sent to supplier', 'info'),
  Credited: e('تم التعويض', 'Credited', 'success'),
  Rejected: e('مرفوض', 'Rejected', 'danger'),
}

export const WarrantyLineKind: EnumMap<T.WarrantyLineKind> = {
  Part: e('قطعة', 'Part'),
  Labor: e('عمل', 'Labour'),
}

export const StockReservationStatus: EnumMap<T.StockReservationStatus> = {
  Active: e('محجوز', 'Reserved', 'waiting'),
  Consumed: e('صُرف', 'Consumed', 'success'),
  Released: e('فُك الحجز', 'Released', 'muted'),
}

export const ServiceCallSide: EnumMap<T.ServiceCallSide> = {
  Customer: e('العميل', 'Customer', 'neutral'),
  Executor: e('الفني', 'Technician', 'info'),
}

export const ServiceCallOutcome: EnumMap<T.ServiceCallOutcome> = {
  Ringing: e('رنّت', 'Ringing', 'waiting'),
  Answered: e('تم الرد', 'Answered', 'success'),
  Missed: e('لم يرد', 'Missed', 'attention'),
  Declined: e('رُفضت', 'Declined', 'danger'),
  Cancelled: e('أُلغيت', 'Cancelled', 'muted'),
  Failed: e('فشلت', 'Failed', 'danger'),
}

/** The staff assistants (AI-STAFF-ASSISTANT-PROVIDER-PLATFORM-PROMPT), in provider wording. */
export const StaffAssistantAudience: EnumMap<T.StaffAssistantAudience> = {
  Admin: e('لوحة المنصة', 'Platform dashboard', 'info'),
  Provider: e('منصة المزود', 'Provider platform', 'active'),
  Technician: e('الفني', 'Technician', 'waiting'),
}

export const StaffAssistantConversationStatus: EnumMap<T.StaffAssistantConversationStatus> = {
  Active: e('نشطة', 'Active', 'success'),
  Closed: e('مغلقة', 'Closed', 'muted'),
}

export const StaffAssistantMessageRole: EnumMap<T.StaffAssistantMessageRole> = {
  User: e('أنت', 'You', 'neutral'),
  Assistant: e('المساعد', 'Assistant', 'info'),
}

export const StaffToolKind: EnumMap<T.StaffToolKind> = {
  Read: e('قراءة', 'Read', 'neutral'),
  Write: e('تعديل', 'Change', 'attention'),
  Money: e('مالي', 'Money', 'danger'),
}

export const StaffAssistantActionStatus: EnumMap<T.StaffAssistantActionStatus> = {
  Proposed: e('بانتظار تأكيدك', 'Waiting for you', 'waiting'),
  Confirmed: e('قيد التنفيذ', 'Running', 'active'),
  Executed: e('تم التنفيذ', 'Done', 'success'),
  Failed: e('تعذّر التنفيذ', 'Failed', 'danger'),
  Rejected: e('أُلغي', 'Cancelled', 'muted'),
  Expired: e('انتهت المهلة', 'Expired', 'muted'),
}

// Marketing and company accounts: labels the provider platform may meet in shared views.
export const CorporateAccountStatus: EnumMap<T.CorporateAccountStatus> = {
  Active: e('نشط', 'Active', 'success'),
  Suspended: e('موقوف', 'Suspended', 'danger'),
}

export const CorporateBillingMode: EnumMap<T.CorporateBillingMode> = {
  MonthlyInvoice: e('فاتورة شهرية (آجل)', 'Monthly invoice', 'info'),
  PayPerOrder: e('دفع لكل طلب', 'Pay per order', 'muted'),
}

export const CorporateMemberRole: EnumMap<T.CorporateMemberRole> = {
  Manager: e('مدير', 'Manager', 'active'),
  Requester: e('طالب خدمة', 'Requester', 'muted'),
}

export const CorporateApprovalStatus: EnumMap<T.CorporateApprovalStatus> = {
  Pending: e('بانتظار المدير', 'Waiting for the manager', 'waiting'),
  Approved: e('موافق عليه', 'Approved', 'success'),
  Rejected: e('مرفوض', 'Rejected', 'danger'),
}

export const CorporateInvoiceStatus: EnumMap<T.CorporateInvoiceStatus> = {
  Draft: e('مسودة', 'Draft', 'muted'),
  Issued: e('صادرة', 'Issued', 'attention'),
  Paid: e('مدفوعة', 'Paid', 'success'),
  Void: e('ملغاة', 'Void', 'muted'),
}

export const CouponDiscountType: EnumMap<T.CouponDiscountType> = {
  Percent: e('نسبة', 'Percent', 'info'),
  Fixed: e('مبلغ ثابت', 'Fixed amount', 'info'),
}

export const CouponRedemptionStatus: EnumMap<T.CouponRedemptionStatus> = {
  Applied: e('مستخدم', 'Applied', 'success'),
  Released: e('أُعيد (أُلغي الطلب)', 'Released (order cancelled)', 'muted'),
}

export const CustomerCreditKind: EnumMap<T.CustomerCreditKind> = {
  ReferralReward: e('مكافأة دعوة صديق', 'Referral reward', 'success'),
  ReferralWelcome: e('رصيد ترحيبي', 'Welcome credit', 'success'),
  LoyaltyRedemption: e('استبدال نقاط', 'Points redeemed', 'info'),
  AdminGrant: e('إضافة من الإدارة', 'Added by staff', 'success'),
  AdminDeduction: e('خصم من الإدارة', 'Taken by staff', 'danger'),
  OrderUse: e('دفع في طلب', 'Spent on an order', 'muted'),
  OrderReturn: e('أُعيد من خدمة ملغاة', 'Returned from a cancelled service', 'info'),
  EmergencyLate: e('رد رسوم الطوارئ للتأخير', 'Emergency fee back (late)', 'success'),
  JourneyReward: e('هدية من رحلة عميل', 'Journey gift', 'success'),
}

export const LoyaltyEntryKind: EnumMap<T.LoyaltyEntryKind> = {
  Earned: e('مكتسبة', 'Earned', 'success'),
  Redeemed: e('مستبدلة', 'Redeemed', 'info'),
  Reversed: e('مسحوبة (استرداد)', 'Reversed (refund)', 'danger'),
}

export const LoyaltyTier: EnumMap<T.LoyaltyTier> = {
  Bronze: e('برونزي', 'Bronze', 'muted'),
  Silver: e('فضي', 'Silver', 'info'),
  Gold: e('ذهبي', 'Gold', 'attention'),
}

export const MaintenanceReminderStatus: EnumMap<T.MaintenanceReminderStatus> = {
  Scheduled: e('مجدول', 'Scheduled', 'info'),
  Sent: e('أُرسل', 'Sent', 'active'),
  Booked: e('حجز العميل', 'Booked', 'success'),
  Dismissed: e('أجّله العميل', 'Dismissed', 'muted'),
  Cancelled: e('ملغى', 'Cancelled', 'muted'),
}

export const ReferralStatus: EnumMap<T.ReferralStatus> = {
  Pending: e('بانتظار أول طلب', 'Waiting for first order', 'waiting'),
  Rewarded: e('مُكافأة', 'Rewarded', 'success'),
}

export const PayoutBatchStatus: EnumMap<T.PayoutBatchStatus> = {
  Open: e('بانتظار البنك', 'Waiting for the bank', 'waiting'),
  Paid: e('مدفوعة', 'Paid', 'success'),
  Cancelled: e('ملغاة', 'Cancelled', 'muted'),
}

export const JourneyTrigger: EnumMap<T.JourneyTrigger> = {
  Inactive: e('غاب عن الطلب', 'Stopped ordering', 'attention'),
  AbandonedCart: e('ترك السلة', 'Left the cart', 'waiting'),
  AfterFirstService: e('بعد أول خدمة', 'After the first service', 'info'),
  LowRating: e('تقييم منخفض', 'Low rating', 'danger'),
  SignedUpNoOrder: e('سجّل ولم يطلب', 'Signed up, no order', 'info'),
  NpsDetractor: e('غير راضٍ', 'Detractor', 'danger'),
  ChurnRisk: e('معرّض للمغادرة', 'At risk of leaving', 'attention'),
}

export const JourneyStepKind: EnumMap<T.JourneyStepKind> = {
  Wait: e('انتظار', 'Wait', 'muted'),
  Notify: e('رسالة', 'Message', 'info'),
  GiveCredit: e('رصيد هدية', 'Gift credit', 'success'),
  AlertTeam: e('تنبيه الفريق', 'Alert the team', 'attention'),
}

export const JourneyLink: EnumMap<T.JourneyLink> = {
  Home: e('الرئيسية', 'Home', 'neutral'),
  Cart: e('السلة', 'Cart', 'neutral'),
  Offers: e('العروض', 'Offers', 'neutral'),
  Wallet: e('الرصيد', 'Credit', 'neutral'),
  Orders: e('الطلبات', 'Orders', 'neutral'),
}

export const JourneyEnrollmentStatus: EnumMap<T.JourneyEnrollmentStatus> = {
  Active: e('في الرحلة', 'In the journey', 'info'),
  Completed: e('أكملها', 'Completed', 'muted'),
  Ordered: e('طلب وخرج', 'Ordered', 'success'),
  Control: e('مجموعة ضابطة', 'Control group', 'neutral'),
  Stopped: e('أُوقفت', 'Stopped', 'muted'),
}

export const ChurnBand: EnumMap<T.ChurnBand> = {
  Low: e('منخفض', 'Low', 'success'),
  Medium: e('متوسط', 'Medium', 'attention'),
  High: e('مرتفع', 'High', 'danger'),
}

export const AreaPriceCellStatus: EnumMap<T.AreaPriceCellStatus> = {
  Close: e('قريب من السوق', 'Close to market', 'success'),
  Gap: e('فرق 8–15٪', '8–15% gap', 'attention'),
  FarGap: e('فرق 15٪ فأكثر', '15%+ gap', 'danger'),
  NoSuggestion: e('بيانات قليلة', 'Too little data', 'neutral'),
  NoData: e('لا مزودين', 'No providers', 'neutral'),
}

export const PriceConfidence: EnumMap<T.PriceConfidence> = {
  None: e('بلا اقتراح', 'No suggestion', 'neutral'),
  Low: e('عينة قليلة', 'Small sample', 'danger'),
  Medium: e('متوسطة', 'Medium', 'attention'),
  High: e('عالية', 'High', 'success'),
}

export const PriceTrailLineKind: EnumMap<T.PriceTrailLineKind> = {
  Amount: e('مبلغ', 'Amount'),
  Add: e('إضافة', 'Added'),
  Subtract: e('خصم', 'Taken off'),
}

export const PriceParty: EnumMap<T.PriceParty> = {
  Customer: e('العميل', 'Customer', 'info'),
  Provider: e('أنت', 'You', 'attention'),
  Platform: e('المنصة', 'Platform', 'active'),
}

/** The papers on the join page «انضم لصيانة بلس» (PROVIDER-JOIN-PROVIDER-PLATFORM-PROMPT §4, step 6). */
export const ProviderJoinDocumentType: EnumMap<T.ProviderJoinDocumentType> = {
  CommercialRegistration: e('السجل التجاري', 'Commercial registration'),
  MunicipalPermit: e('التصريح البلدي', 'Municipal permit'),
  IdentityDocument: e('الهوية أو الإقامة', 'ID or iqama'),
  FreelanceCertificate: e('وثيقة العمل الحر', 'Freelance certificate'),
}

export const ProviderJoinResidency: EnumMap<T.ProviderJoinResidency> = {
  Saudi: e('سعودي', 'Saudi'),
  Resident: e('مقيم', 'Resident'),
}

export const enumMaps = {
  ServiceItemStatus, ParentOrderStatus, PaymentStatus, PaymentMethod, OrderSource,
  ProviderVerificationStatus, ProviderBusinessModel, ProviderType, ProviderDocumentType,
  ProviderDocumentStatus, ProviderMemberRole, ExecutorAvailability, ExecutionMode, PricingType,
  AssignmentType, AssignmentStatus, CustomerPaymentStage, FinancialRecordKind, ActorType, CancellationInitiator, QuotationStatus, QuotationEffect, TechnicianJobOutcome, PriceItemType,
  EvidenceStage, EvidenceType, DynamicFieldType, PriceModifierKind, RefundStatus, SettlementStatus, SettlementPartyType,
  DisputeStatus, DisputeResolutionType, WarrantyStatus, MarketplaceRequestStatus, MarketplaceOfferStatus,
  StoreOrderStatus, UserStatus, Role, ActiveFilter, NotificationType, ExecutionStep, CoverageShape,
  ProviderWithdrawalStatus, WalletItemsBucket, ConversationSide, ExecutorTimeOffReason, DayOfWeek, PushApp, PushPlatform,
  DeviceCustodyStage, ProgressUpdateKind, ServiceItemLegType, ServiceItemLegStatus,
  SupportTicketKind, SupportChannel, SupportTicketCategory, SupportTicketPriority, SupportTicketStatus, SupportMessageSide,
  SupportTicketEventType, StoreProductImageStatus, StoreOptionKind, HomeInspectionStatus, HomeInspectionResult,
  JourneyStage, QualityGrade, QualitySignalKind,
  FulfillmentChannel, HoldReason, RepairOutcome, IntakeAccessory, IntakeCondition, PowersOnState, IntakeEstimateType, IntakeKind,
  CustomerApprovalDecision, CustomerApprovalMethod, CallOutcome, CounterPaymentKind, CounterTab, HandoverProof,
  SubscriptionBillingCycle, ProviderSubscriptionStatus, SubscriptionInvoiceStatus, SubscriptionPaymentMethod, WalletItemKind, WalletDeductionKind,
  WhatsAppMessageStatus, WhatsAppSenderKind, WhatsAppTemplateKind, WhatsAppSkipReason, TrackingStage,
  ReworkRootCause, BranchTransferStatus, AgingBucket, BranchBoardStage, CashCloseStatus,
  StockMovementKind, SupplierReturnStatus, WarrantyLineKind, StockReservationStatus,
  ServiceCallSide, ServiceCallOutcome, ProviderJoinDocumentType, ProviderJoinResidency,
  StaffAssistantAudience, StaffAssistantConversationStatus, StaffAssistantMessageRole, StaffToolKind, StaffAssistantActionStatus,
  CorporateAccountStatus, CorporateBillingMode, CorporateMemberRole, CorporateApprovalStatus, CorporateInvoiceStatus, CouponDiscountType, CouponRedemptionStatus, CustomerCreditKind, LoyaltyEntryKind, LoyaltyTier, MaintenanceReminderStatus, ReferralStatus,
  PayoutBatchStatus,
  JourneyTrigger, JourneyStepKind, JourneyLink, JourneyEnrollmentStatus, ChurnBand,
  ProviderPriceSource,
  AreaPriceCellStatus, PriceConfidence, PriceTrailLineKind, PriceParty, PeakWindowKind,
} as const

export type EnumName = keyof typeof enumMaps

/** Label in the given language; unknown values come back raw (never crash). */
export function enumLabel(name: EnumName, value: string | null | undefined, lang: string): string {
  if (value === null || value === undefined || value === '') return '—'
  const entry = (enumMaps[name] as Record<string, EnumEntry>)[value]
  if (!entry) return value
  return lang === 'en' ? entry.en : entry.ar
}

export function enumTone(name: EnumName, value: string | null | undefined): Tone {
  if (!value) return 'neutral'
  return (enumMaps[name] as Record<string, EnumEntry>)[value]?.tone ?? 'neutral'
}

/** States a service item can reach after it completed: the customer disputed it, or it was refunded. */
const AFTER_COMPLETION: readonly string[] = ['Disputed', 'PartiallyRefunded', 'Refunded']

/**
 * A service item's status as the platform reads it: an item that completed (`completedAt`) and then went to a dispute
 * or a refund still counts as completed, so it reads "مكتملة · عليها شكوى" with the later state's tone (tester item
 * 60: the "منتهية" tab showed no completed item while the home page counted one). Anything else is its own label.
 */
export function itemStatusLabel(status: string | null | undefined, completedAt: string | null | undefined, lang: string): { label: string; tone: Tone } {
  const label = enumLabel('ServiceItemStatus', status, lang)
  const tone = enumTone('ServiceItemStatus', status)
  if (!status || !completedAt || !AFTER_COMPLETION.includes(status)) return { label, tone }
  return { label: `${enumLabel('ServiceItemStatus', 'Completed', lang)} · ${label}`, tone }
}

/** Values of an enum in declaration order, for select options. */
export function enumOptions<N extends EnumName>(name: N): Array<keyof (typeof enumMaps)[N] & string> {
  return Object.keys(enumMaps[name]) as Array<keyof (typeof enumMaps)[N] & string>
}
