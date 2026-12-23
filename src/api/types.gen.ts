// AUTO-GENERATED from Siana.Core/DTOs and Siana.Core/Enums. Regenerate with
// `npm run gen:types` — do not edit by hand.
/* eslint-disable */

export const DayOfWeekValues = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const
export type DayOfWeek = (typeof DayOfWeekValues)[number]
export const AiProviderValues = ['AimlApi', 'Anthropic'] as const
export type AiProvider = (typeof AiProviderValues)[number]
export const AiReviewRatingValues = ['Good', 'Bad'] as const
export type AiReviewRating = (typeof AiReviewRatingValues)[number]
export const AiReviewTagValues = ['None', 'WrongService', 'TooManyQuestions', 'Hallucination', 'WrongPrice', 'Tone', 'Slow', 'ToolProblem', 'Handoff', 'GoodExample', 'Other'] as const
export type AiReviewTag = (typeof AiReviewTagValues)[number]
export const AppExperienceValues = ['Customer', 'Executor', 'Supplier'] as const
export type AppExperience = (typeof AppExperienceValues)[number]
export const AssistantConversationStatusValues = ['Active', 'HandedOff', 'Closed'] as const
export type AssistantConversationStatus = (typeof AssistantConversationStatusValues)[number]
export const AssistantMessageRoleValues = ['Customer', 'Assistant'] as const
export type AssistantMessageRole = (typeof AssistantMessageRoleValues)[number]
export const AssistantCardTypeValues = ['Service', 'Unavailable', 'Addresses', 'Slots', 'Summary', 'Safety', 'Handoff', 'Warranty'] as const
export type AssistantCardType = (typeof AssistantCardTypeValues)[number]
export const AssistantStageValues = ['Started', 'ServiceFound', 'TimeOffered', 'AddedToCart', 'SummaryShown'] as const
export type AssistantStage = (typeof AssistantStageValues)[number]
export const AssistantOutcomeValues = ['Ordered', 'LeftInCart', 'HandedOff', 'AreaNotCovered', 'NoServiceMatched', 'LeftAfterPrice', 'LeftAtTime', 'Failed', 'InProgress'] as const
export type AssistantOutcome = (typeof AssistantOutcomeValues)[number]
export const AvailabilityAlertStatusValues = ['Waiting', 'Notified', 'Cancelled'] as const
export type AvailabilityAlertStatus = (typeof AvailabilityAlertStatusValues)[number]
export const AvailabilityAlertSourceValues = ['App', 'Assistant'] as const
export type AvailabilityAlertSource = (typeof AvailabilityAlertSourceValues)[number]
export const ReworkRootCauseValues = ['SameFault', 'NewFault', 'DefectivePart', 'TechnicianError', 'CustomerMisuse'] as const
export type ReworkRootCause = (typeof ReworkRootCauseValues)[number]
export const BranchTransferStatusValues = ['Requested', 'InTransit', 'Received', 'Cancelled'] as const
export type BranchTransferStatus = (typeof BranchTransferStatusValues)[number]
export const AgingBucketValues = ['Days0To2', 'Days3To7', 'Over7Days'] as const
export type AgingBucket = (typeof AgingBucketValues)[number]
export const BranchBoardStageValues = ['Received', 'Diagnosing', 'AwaitingCustomer', 'InRepair', 'OnHold', 'Ready', 'InTransit'] as const
export type BranchBoardStage = (typeof BranchBoardStageValues)[number]
export const CashCloseStatusValues = ['Closed', 'Reopened'] as const
export type CashCloseStatus = (typeof CashCloseStatusValues)[number]
export const ExecutionModeValues = ['Appliance', 'DirectRepair', 'ScheduledService', 'ProjectService', 'Delivery', 'Workshop'] as const
export type ExecutionMode = (typeof ExecutionModeValues)[number]
export const PricingTypeValues = ['Fixed', 'InspectionThenQuote', 'QuoteRequired'] as const
export type PricingType = (typeof PricingTypeValues)[number]
export const DynamicFieldTypeValues = ['Text', 'Number', 'Select', 'MultiSelect', 'Boolean', 'Date', 'Image'] as const
export type DynamicFieldType = (typeof DynamicFieldTypeValues)[number]
export const PriceModifierKindValues = ['Amount', 'Percent'] as const
export type PriceModifierKind = (typeof PriceModifierKindValues)[number]
export const PriceItemTypeValues = ['Labor', 'Part', 'AddOn', 'Inspection', 'Discount'] as const
export type PriceItemType = (typeof PriceItemTypeValues)[number]
export const HomeBannerActionTypeValues = ['Category', 'Service', 'Store', 'StoreProduct', 'Assistant', 'Url'] as const
export type HomeBannerActionType = (typeof HomeBannerActionTypeValues)[number]
export const ServiceImageJobStatusValues = ['Pending', 'Generated', 'Approved', 'Rejected', 'Failed'] as const
export type ServiceImageJobStatus = (typeof ServiceImageJobStatusValues)[number]
export const PeakWindowKindValues = ['Normal', 'Peak', 'Quiet'] as const
export type PeakWindowKind = (typeof PeakWindowKindValues)[number]
export const AreaPriceCellStatusValues = ['Close', 'Gap', 'FarGap', 'NoSuggestion', 'NoData'] as const
export type AreaPriceCellStatus = (typeof AreaPriceCellStatusValues)[number]
export const PriceConfidenceValues = ['None', 'Low', 'Medium', 'High'] as const
export type PriceConfidence = (typeof PriceConfidenceValues)[number]
export const PriceTrailLineKindValues = ['Amount', 'Add', 'Subtract'] as const
export type PriceTrailLineKind = (typeof PriceTrailLineKindValues)[number]
export const PricePartyValues = ['Customer', 'Provider', 'Platform'] as const
export type PriceParty = (typeof PricePartyValues)[number]
export const ActiveFilterValues = ['Active', 'Inactive', 'All'] as const
export type ActiveFilter = (typeof ActiveFilterValues)[number]
export const AuditActionValues = ['Create', 'Update', 'Delete', 'Login', 'Logout', 'PasswordChange', 'StatusChange', 'Assign', 'Approve', 'Reject', 'Refund', 'Settle', 'Cancel'] as const
export type AuditAction = (typeof AuditActionValues)[number]
export const NotificationTypeValues = ['Info', 'Success', 'Warning', 'Alert'] as const
export type NotificationType = (typeof NotificationTypeValues)[number]
export const FileCategoryValues = ['Avatar', 'Attachment', 'Document', 'Import', 'Export', 'Evidence', 'ProviderDocument', 'CatalogMedia', 'ProductImage', 'CommunityMedia', 'AssistantMedia', 'SupportAttachment', 'CounterPrivate', 'JoinPrivate'] as const
export type FileCategory = (typeof FileCategoryValues)[number]
export const ActorTypeValues = ['System', 'Customer', 'Admin', 'Provider', 'Executor'] as const
export type ActorType = (typeof ActorTypeValues)[number]
export const CommunityMemberTypeValues = ['Technician', 'Supplier'] as const
export type CommunityMemberType = (typeof CommunityMemberTypeValues)[number]
export const CommunityMemberStatusValues = ['Active', 'Suspended'] as const
export type CommunityMemberStatus = (typeof CommunityMemberStatusValues)[number]
export const PartConditionValues = ['New', 'Used', 'Refurbished', 'ForParts'] as const
export type PartCondition = (typeof PartConditionValues)[number]
export const PartPriceTypeValues = ['Fixed', 'Negotiable', 'OnContact'] as const
export type PartPriceType = (typeof PartPriceTypeValues)[number]
export const PartListingStatusValues = ['Active', 'Paused', 'SoldOut', 'Removed'] as const
export type PartListingStatus = (typeof PartListingStatusValues)[number]
export const PartRequestStatusValues = ['Open', 'OfferChosen', 'Closed'] as const
export type PartRequestStatus = (typeof PartRequestStatusValues)[number]
export const PartRequestCloseReasonValues = ['Found', 'NoLongerNeeded'] as const
export type PartRequestCloseReason = (typeof PartRequestCloseReasonValues)[number]
export const PartOfferStatusValues = ['Submitted', 'Chosen', 'Withdrawn', 'NotChosen'] as const
export type PartOfferStatus = (typeof PartOfferStatusValues)[number]
export const CommunityPostTypeValues = ['Question', 'Experience', 'Tutorial', 'PartDiscussion', 'PartRequest'] as const
export type CommunityPostType = (typeof CommunityPostTypeValues)[number]
export const CommunityMediaTypeValues = ['Image', 'Video'] as const
export type CommunityMediaType = (typeof CommunityMediaTypeValues)[number]
export const CommunityTargetTypeValues = ['Listing', 'PartRequest', 'Offer', 'Post', 'Comment', 'Member', 'Message'] as const
export type CommunityTargetType = (typeof CommunityTargetTypeValues)[number]
export const ConversationContextValues = ['Listing', 'PartRequest', 'Direct'] as const
export type ConversationContext = (typeof ConversationContextValues)[number]
export const CommunityReportReasonValues = ['Spam', 'Fake', 'Inappropriate', 'Fraud', 'Other'] as const
export type CommunityReportReason = (typeof CommunityReportReasonValues)[number]
export const CommunityReportStatusValues = ['Open', 'Dismissed', 'ActionTaken'] as const
export type CommunityReportStatus = (typeof CommunityReportStatusValues)[number]
export const CommunityReportActionValues = ['Dismiss', 'HideContent', 'SuspendMember'] as const
export type CommunityReportAction = (typeof CommunityReportActionValues)[number]
export const CommunitySavedTypeValues = ['Listing', 'PartRequest', 'Post'] as const
export type CommunitySavedType = (typeof CommunitySavedTypeValues)[number]
export const CommunityListingSortValues = ['Newest', 'PriceLowToHigh', 'PriceHighToLow'] as const
export type CommunityListingSort = (typeof CommunityListingSortValues)[number]
export const CommunityPostFilterValues = ['Unanswered', 'Popular', 'Videos'] as const
export type CommunityPostFilter = (typeof CommunityPostFilterValues)[number]
export const CorporateAccountStatusValues = ['Active', 'Suspended'] as const
export type CorporateAccountStatus = (typeof CorporateAccountStatusValues)[number]
export const CorporateBillingModeValues = ['MonthlyInvoice', 'PayPerOrder'] as const
export type CorporateBillingMode = (typeof CorporateBillingModeValues)[number]
export const CorporateMemberRoleValues = ['Manager', 'Requester'] as const
export type CorporateMemberRole = (typeof CorporateMemberRoleValues)[number]
export const CorporateApprovalStatusValues = ['Pending', 'Approved', 'Rejected'] as const
export type CorporateApprovalStatus = (typeof CorporateApprovalStatusValues)[number]
export const CorporateInvoiceStatusValues = ['Draft', 'Issued', 'Paid', 'Void'] as const
export type CorporateInvoiceStatus = (typeof CorporateInvoiceStatusValues)[number]
export const IntakeAccessoryValues = ['Charger', 'Case', 'SimCard', 'MemoryCard', 'Box', 'Cable', 'Other'] as const
export type IntakeAccessory = (typeof IntakeAccessoryValues)[number]
export const IntakeConditionValues = ['None', 'Scratches', 'CrackedScreen', 'LiquidDamage', 'NotPoweringOn', 'Dents', 'MissingParts'] as const
export type IntakeCondition = (typeof IntakeConditionValues)[number]
export const PowersOnStateValues = ['Yes', 'No', 'NotTested'] as const
export type PowersOnState = (typeof PowersOnStateValues)[number]
export const IntakeEstimateTypeValues = ['Fixed', 'Range', 'AfterInspection'] as const
export type IntakeEstimateType = (typeof IntakeEstimateTypeValues)[number]
export const IntakeKindValues = ['Counter', 'PlatformArrival'] as const
export type IntakeKind = (typeof IntakeKindValues)[number]
export const CustomerApprovalDecisionValues = ['Approved', 'Rejected'] as const
export type CustomerApprovalDecision = (typeof CustomerApprovalDecisionValues)[number]
export const CustomerApprovalMethodValues = ['InApp', 'Call', 'InPerson', 'WhatsAppLink'] as const
export type CustomerApprovalMethod = (typeof CustomerApprovalMethodValues)[number]
export const CallOutcomeValues = ['Answered', 'NoAnswer', 'Busy', 'Off'] as const
export type CallOutcome = (typeof CallOutcomeValues)[number]
export const CounterPaymentKindValues = ['Deposit', 'InspectionFee', 'Payment'] as const
export type CounterPaymentKind = (typeof CounterPaymentKindValues)[number]
export const CounterTabValues = ['Received', 'InProgress', 'AwaitingCustomer', 'Ready', 'Delivered', 'All'] as const
export type CounterTab = (typeof CounterTabValues)[number]
export const HandoverProofValues = ['Code', 'Signature'] as const
export type HandoverProof = (typeof HandoverProofValues)[number]
export const SubscriptionBillingCycleValues = ['Monthly', 'Yearly'] as const
export type SubscriptionBillingCycle = (typeof SubscriptionBillingCycleValues)[number]
export const ProviderSubscriptionStatusValues = ['Trial', 'Active', 'PastDue', 'Expired', 'Cancelled', 'PendingPayment'] as const
export type ProviderSubscriptionStatus = (typeof ProviderSubscriptionStatusValues)[number]
export const SubscriptionInvoiceStatusValues = ['Pending', 'Paid', 'Cancelled'] as const
export type SubscriptionInvoiceStatus = (typeof SubscriptionInvoiceStatusValues)[number]
export const SubscriptionPaymentMethodValues = ['BankTransfer', 'WalletDeduction', 'Gateway'] as const
export type SubscriptionPaymentMethod = (typeof SubscriptionPaymentMethodValues)[number]
export const WalletDeductionKindValues = ['CounterSubscription', 'Penalty', 'CancellationFeeShare'] as const
export type WalletDeductionKind = (typeof WalletDeductionKindValues)[number]
export const WalletItemKindValues = ['Service', 'CounterSubscription', 'Penalty', 'CancellationFeeShare'] as const
export type WalletItemKind = (typeof WalletItemKindValues)[number]
export const QuotationStatusValues = ['Draft', 'Sent', 'Approved', 'Rejected', 'Expired', 'Cancelled', 'PendingReview'] as const
export type QuotationStatus = (typeof QuotationStatusValues)[number]
export const TechnicianJobOutcomeValues = ['Completed', 'InProgress', 'WaitingResponse', 'Cancelled', 'Rejected', 'TimedOut', 'Reassigned'] as const
export type TechnicianJobOutcome = (typeof TechnicianJobOutcomeValues)[number]
export const EvidenceStageValues = ['CustomerRequest', 'Before', 'During', 'After', 'Custody', 'Handover'] as const
export type EvidenceStage = (typeof EvidenceStageValues)[number]
export const EvidenceTypeValues = ['Image', 'Video', 'Document'] as const
export type EvidenceType = (typeof EvidenceTypeValues)[number]
export const ExecutionStepValues = ['Inspection', 'Diagnosis', 'Quotation', 'CustomerApproval', 'Repair', 'Testing', 'Documentation', 'Completion', 'Assessment', 'IdentifyIssue', 'Execution', 'ScopeReview', 'PreService', 'CustomerConfirmation', 'Survey', 'Measurements', 'Scheduling', 'Progress', 'Handover', 'Pickup', 'CustodyDocumentation', 'Transport', 'Delivery', 'Verification', 'DeviceIntake', 'Return'] as const
export type ExecutionStep = (typeof ExecutionStepValues)[number]
export const DeviceCustodyStageValues = ['AtCustomer', 'PickedUp', 'AtWorkshop', 'ReadyForReturn', 'OutForReturn', 'Returned', 'InTransit', 'Abandoned'] as const
export type DeviceCustodyStage = (typeof DeviceCustodyStageValues)[number]
export const ProgressUpdateKindValues = ['InspectionStarted', 'DiagnosisDone', 'WaitingForParts', 'PartsArrived', 'RepairInProgress', 'Testing', 'ReadyForReturn', 'Delayed', 'Other'] as const
export type ProgressUpdateKind = (typeof ProgressUpdateKindValues)[number]
export const ServiceItemLegTypeValues = ['Pickup', 'Return'] as const
export type ServiceItemLegType = (typeof ServiceItemLegTypeValues)[number]
export const ServiceItemLegStatusValues = ['Planned', 'Done', 'Cancelled'] as const
export type ServiceItemLegStatus = (typeof ServiceItemLegStatusValues)[number]
export const QuotationEffectValues = ['Replaces', 'CreditsInspectionFee', 'AddsTo'] as const
export type QuotationEffect = (typeof QuotationEffectValues)[number]
export const JobJourneyKindValues = ['Visit', 'Workshop', 'Delivery', 'Counter'] as const
export type JobJourneyKind = (typeof JobJourneyKindValues)[number]
export const JobJourneyStepValues = ['Accept', 'OnTheWay', 'Arrived', 'Assessment', 'CustomerApproval', 'Execution', 'Finish', 'CustomerConfirmation', 'DevicePickup', 'AtWorkshop', 'Repair', 'DeviceReturn', 'AtPickup', 'PickedUp', 'DropOff', 'ReadyAtBranch'] as const
export type JobJourneyStep = (typeof JobJourneyStepValues)[number]
export const JobJourneyStepStateValues = ['Done', 'Current', 'Waiting', 'Pending'] as const
export type JobJourneyStepState = (typeof JobJourneyStepStateValues)[number]
export const PaymentMethodValues = ['Cash', 'Card', 'Wallet', 'BankTransfer', 'ApplePay'] as const
export type PaymentMethod = (typeof PaymentMethodValues)[number]
export const PaymentStatusValues = ['Pending', 'Authorized', 'Paid', 'Failed', 'Refunded', 'PartiallyRefunded'] as const
export type PaymentStatus = (typeof PaymentStatusValues)[number]
export const CustomerPaymentStageValues = ['NothingDue', 'AwaitingQuote', 'AwaitingApproval', 'PaymentRequired', 'PayOnCompletion', 'Paid', 'PartiallyRefunded', 'Refunded'] as const
export type CustomerPaymentStage = (typeof CustomerPaymentStageValues)[number]
export const FinancialRecordKindValues = ['Service', 'Store', 'Subscription'] as const
export type FinancialRecordKind = (typeof FinancialRecordKindValues)[number]
export const RefundStatusValues = ['Requested', 'Approved', 'Rejected', 'Processed'] as const
export type RefundStatus = (typeof RefundStatusValues)[number]
export const SettlementPartyTypeValues = ['Provider', 'Executor'] as const
export type SettlementPartyType = (typeof SettlementPartyTypeValues)[number]
export const PayoutBatchStatusValues = ['Open', 'Paid', 'Cancelled'] as const
export type PayoutBatchStatus = (typeof PayoutBatchStatusValues)[number]
export const SettlementStatusValues = ['Pending', 'Approved', 'Paid', 'OnHold'] as const
export type SettlementStatus = (typeof SettlementStatusValues)[number]
export const WarrantyStatusValues = ['Active', 'Expired', 'Claimed', 'Void'] as const
export type WarrantyStatus = (typeof WarrantyStatusValues)[number]
export const StockMovementKindValues = ['Receive', 'Issue', 'Return', 'Adjust', 'TransferOut', 'TransferIn', 'ReturnToSupplier'] as const
export type StockMovementKind = (typeof StockMovementKindValues)[number]
export const StockReservationStatusValues = ['Active', 'Consumed', 'Released'] as const
export type StockReservationStatus = (typeof StockReservationStatusValues)[number]
export const WarrantyLineKindValues = ['Part', 'Labor'] as const
export type WarrantyLineKind = (typeof WarrantyLineKindValues)[number]
export const SupplierReturnStatusValues = ['Draft', 'Sent', 'Credited', 'Rejected'] as const
export type SupplierReturnStatus = (typeof SupplierReturnStatusValues)[number]
export const JourneyTriggerValues = ['Inactive', 'AbandonedCart', 'AfterFirstService', 'LowRating', 'SignedUpNoOrder', 'NpsDetractor', 'ChurnRisk'] as const
export type JourneyTrigger = (typeof JourneyTriggerValues)[number]
export const JourneyStepKindValues = ['Wait', 'Notify', 'GiveCredit', 'AlertTeam'] as const
export type JourneyStepKind = (typeof JourneyStepKindValues)[number]
export const JourneyLinkValues = ['Home', 'Cart', 'Offers', 'Wallet', 'Orders'] as const
export type JourneyLink = (typeof JourneyLinkValues)[number]
export const JourneyEnrollmentStatusValues = ['Active', 'Completed', 'Ordered', 'Control', 'Stopped'] as const
export type JourneyEnrollmentStatus = (typeof JourneyEnrollmentStatusValues)[number]
export const ChurnBandValues = ['Low', 'Medium', 'High'] as const
export type ChurnBand = (typeof ChurnBandValues)[number]
export const CouponDiscountTypeValues = ['Percent', 'Fixed'] as const
export type CouponDiscountType = (typeof CouponDiscountTypeValues)[number]
export const CouponRedemptionStatusValues = ['Applied', 'Released'] as const
export type CouponRedemptionStatus = (typeof CouponRedemptionStatusValues)[number]
export const CustomerCreditKindValues = ['ReferralReward', 'ReferralWelcome', 'LoyaltyRedemption', 'AdminGrant', 'AdminDeduction', 'OrderUse', 'OrderReturn', 'EmergencyLate', 'JourneyReward'] as const
export type CustomerCreditKind = (typeof CustomerCreditKindValues)[number]
export const LoyaltyEntryKindValues = ['Earned', 'Redeemed', 'Reversed'] as const
export type LoyaltyEntryKind = (typeof LoyaltyEntryKindValues)[number]
export const ReferralStatusValues = ['Pending', 'Rewarded'] as const
export type ReferralStatus = (typeof ReferralStatusValues)[number]
export const MaintenanceReminderStatusValues = ['Scheduled', 'Sent', 'Booked', 'Dismissed', 'Cancelled'] as const
export type MaintenanceReminderStatus = (typeof MaintenanceReminderStatusValues)[number]
export const LoyaltyTierValues = ['Bronze', 'Silver', 'Gold'] as const
export type LoyaltyTier = (typeof LoyaltyTierValues)[number]
export const MarketplaceRequestStatusValues = ['Open', 'Awarded', 'Closed', 'Cancelled'] as const
export type MarketplaceRequestStatus = (typeof MarketplaceRequestStatusValues)[number]
export const MarketplaceOfferStatusValues = ['Submitted', 'Accepted', 'Rejected', 'Withdrawn'] as const
export type MarketplaceOfferStatus = (typeof MarketplaceOfferStatusValues)[number]
export const ParentOrderStatusValues = ['Draft', 'PendingPayment', 'InProgress', 'Completed', 'Cancelled'] as const
export type ParentOrderStatus = (typeof ParentOrderStatusValues)[number]
export const ServiceItemStatusValues = ['Created', 'PendingAssignment', 'AssignedToProvider', 'AssignedToExecutor', 'Accepted', 'Scheduled', 'EnRoute', 'Arrived', 'Assessment', 'WaitingCustomerApproval', 'InProgress', 'WaitingCustomerConfirmation', 'Completed', 'Cancelled', 'Rejected', 'Paused', 'Disputed', 'Refunded', 'PartiallyRefunded'] as const
export type ServiceItemStatus = (typeof ServiceItemStatusValues)[number]
export const CancellationInitiatorValues = ['Customer', 'Admin', 'Provider', 'Executor', 'System'] as const
export type CancellationInitiator = (typeof CancellationInitiatorValues)[number]
export const AssignmentTypeValues = ['ProviderAssignment', 'ExecutorAssignment'] as const
export type AssignmentType = (typeof AssignmentTypeValues)[number]
export const AssignmentStatusValues = ['Pending', 'Accepted', 'Rejected', 'Reassigned', 'Cancelled', 'TimedOut'] as const
export type AssignmentStatus = (typeof AssignmentStatusValues)[number]
export const OrderSourceValues = ['CustomerApp', 'SmartRequest', 'Admin', 'Store', 'ProviderCounter'] as const
export type OrderSource = (typeof OrderSourceValues)[number]
export const FulfillmentChannelValues = ['OnSite', 'PickupDelivery', 'WalkIn'] as const
export type FulfillmentChannel = (typeof FulfillmentChannelValues)[number]
export const HoldReasonValues = ['WaitingParts', 'WaitingCustomer', 'ExternalWorkshop', 'Other'] as const
export type HoldReason = (typeof HoldReasonValues)[number]
export const RepairOutcomeValues = ['Repaired', 'NotRepairable', 'QuoteRejected', 'CustomerWithdrew'] as const
export type RepairOutcome = (typeof RepairOutcomeValues)[number]
export const OtpPurposeValues = ['CustomerLogin', 'ProviderLogin', 'ProviderRegistration', 'AppLogin', 'ChangePhone', 'CounterApproval'] as const
export type OtpPurpose = (typeof OtpPurposeValues)[number]
export const CustomerChargeKindValues = ['CancellationFee'] as const
export type CustomerChargeKind = (typeof CustomerChargeKindValues)[number]
export const CustomerChargeStatusValues = ['Due', 'Paid', 'Waived'] as const
export type CustomerChargeStatus = (typeof CustomerChargeStatusValues)[number]
export const ProviderPenaltyKindValues = ['LateForVisit'] as const
export type ProviderPenaltyKind = (typeof ProviderPenaltyKindValues)[number]
export const ProviderPenaltyStatusValues = ['Pending', 'Applied', 'Dismissed'] as const
export type ProviderPenaltyStatus = (typeof ProviderPenaltyStatusValues)[number]
export const CancellationFeeStageValues = ['AfterAccepted', 'AfterEnRoute', 'AfterArrived'] as const
export type CancellationFeeStage = (typeof CancellationFeeStageValues)[number]
export const LowScoreActionValues = ['None', 'Alert', 'Suspend'] as const
export type LowScoreAction = (typeof LowScoreActionValues)[number]
export const ProviderTypeValues = ['IndependentTechnician', 'Company'] as const
export type ProviderType = (typeof ProviderTypeValues)[number]
export const ProviderVerificationStatusValues = ['Draft', 'Submitted', 'UnderReview', 'Approved', 'Trial', 'Rejected', 'Suspended'] as const
export type ProviderVerificationStatus = (typeof ProviderVerificationStatusValues)[number]
export const ProviderBusinessModelValues = ['ExecutionPartner', 'MarketplacePartner', 'Both', 'CounterOnly'] as const
export type ProviderBusinessModel = (typeof ProviderBusinessModelValues)[number]
export const ProviderMemberRoleValues = ['Owner', 'Supervisor', 'Executor', 'FrontDesk'] as const
export type ProviderMemberRole = (typeof ProviderMemberRoleValues)[number]
export const ProviderDocumentTypeValues = ['CommercialRegistration', 'NationalId', 'ProfessionalLicense', 'Insurance', 'TaxCertificate', 'Other'] as const
export type ProviderDocumentType = (typeof ProviderDocumentTypeValues)[number]
export const ProviderDocumentStatusValues = ['Pending', 'Approved', 'Rejected', 'Expired'] as const
export type ProviderDocumentStatus = (typeof ProviderDocumentStatusValues)[number]
export const CoverageShapeValues = ['CityDistrict', 'Circle', 'Polygon'] as const
export type CoverageShape = (typeof CoverageShapeValues)[number]
export const ExecutorAvailabilityValues = ['Available', 'Busy', 'Offline', 'OnLeave'] as const
export type ExecutorAvailability = (typeof ExecutorAvailabilityValues)[number]
export const ProviderWithdrawalStateValues = ['Open', 'Cancelled', 'Rejected'] as const
export type ProviderWithdrawalState = (typeof ProviderWithdrawalStateValues)[number]
export const ProviderWithdrawalStatusValues = ['Requested', 'Approved', 'Paid', 'OnHold', 'Cancelled', 'Rejected'] as const
export type ProviderWithdrawalStatus = (typeof ProviderWithdrawalStatusValues)[number]
export const ConversationSideValues = ['Customer', 'Provider', 'Executor'] as const
export type ConversationSide = (typeof ConversationSideValues)[number]
export const ExecutorTimeOffReasonValues = ['Leave', 'Sick', 'Training', 'Other'] as const
export type ExecutorTimeOffReason = (typeof ExecutorTimeOffReasonValues)[number]
export const ProviderJoinStatusValues = ['New', 'Contacted', 'DocumentsMissing', 'DocumentsComplete', 'Trained', 'TrialOrderDone', 'Ready', 'Rejected', 'Waitlisted'] as const
export type ProviderJoinStatus = (typeof ProviderJoinStatusValues)[number]
export const ProviderJoinDocumentTypeValues = ['CommercialRegistration', 'MunicipalPermit', 'IdentityDocument', 'FreelanceCertificate'] as const
export type ProviderJoinDocumentType = (typeof ProviderJoinDocumentTypeValues)[number]
export const ProviderJoinEventKindValues = ['Registered', 'Completed', 'StatusChanged', 'NoteAdded', 'DocumentUploaded', 'DocumentRemoved', 'ResumedOnNewDevice'] as const
export type ProviderJoinEventKind = (typeof ProviderJoinEventKindValues)[number]
export const ProviderJoinOpenStateValues = ['Start', 'Resume', 'ConfirmPhone'] as const
export type ProviderJoinOpenState = (typeof ProviderJoinOpenStateValues)[number]
export const ProviderJoinResidencyValues = ['Saudi', 'Resident'] as const
export type ProviderJoinResidency = (typeof ProviderJoinResidencyValues)[number]
export const ProviderPriceSourceValues = ['Page', 'Assistant', 'App', 'Import'] as const
export type ProviderPriceSource = (typeof ProviderPriceSourceValues)[number]
export const PushPlatformValues = ['Android', 'Ios', 'Web'] as const
export type PushPlatform = (typeof PushPlatformValues)[number]
export const PushAppValues = ['Customer', 'Executor', 'Provider', 'Dashboard'] as const
export type PushApp = (typeof PushAppValues)[number]
export const NotificationPushStatusValues = ['Skipped', 'Pending', 'Sent', 'NoDevice', 'Failed'] as const
export type NotificationPushStatus = (typeof NotificationPushStatusValues)[number]
export const DisputeStatusValues = ['Open', 'UnderReview', 'Resolved', 'Rejected', 'Escalated'] as const
export type DisputeStatus = (typeof DisputeStatusValues)[number]
export const DisputeResolutionTypeValues = ['None', 'FullRefund', 'PartialRefund', 'Rework', 'NoAction'] as const
export type DisputeResolutionType = (typeof DisputeResolutionTypeValues)[number]
export const RoleValues = ['SuperAdmin', 'TenantAdmin', 'Manager', 'Member', 'PlatformAdmin', 'Customer', 'ProviderOwner', 'ProviderSupervisor', 'Executor', 'Supplier', 'ProviderFrontDesk'] as const
export type Role = (typeof RoleValues)[number]
export const ServiceCallSideValues = ['Customer', 'Executor'] as const
export type ServiceCallSide = (typeof ServiceCallSideValues)[number]
export const ServiceCallOutcomeValues = ['Ringing', 'Answered', 'Missed', 'Declined', 'Cancelled', 'Failed'] as const
export type ServiceCallOutcome = (typeof ServiceCallOutcomeValues)[number]
export const StaffAssistantAudienceValues = ['Admin', 'Provider', 'Technician'] as const
export type StaffAssistantAudience = (typeof StaffAssistantAudienceValues)[number]
export const StaffAssistantConversationStatusValues = ['Active', 'Closed'] as const
export type StaffAssistantConversationStatus = (typeof StaffAssistantConversationStatusValues)[number]
export const StaffAssistantMessageRoleValues = ['User', 'Assistant'] as const
export type StaffAssistantMessageRole = (typeof StaffAssistantMessageRoleValues)[number]
export const StaffToolKindValues = ['Read', 'Write', 'Money'] as const
export type StaffToolKind = (typeof StaffToolKindValues)[number]
export const StaffAssistantActionStatusValues = ['Proposed', 'Confirmed', 'Executed', 'Failed', 'Rejected', 'Expired'] as const
export type StaffAssistantActionStatus = (typeof StaffAssistantActionStatusValues)[number]
export const StoreOrderStatusValues = ['Draft', 'PendingPayment', 'Paid', 'Processing', 'Shipped', 'Delivered', 'Cancelled'] as const
export type StoreOrderStatus = (typeof StoreOrderStatusValues)[number]
export const StoreProductImageStatusValues = ['Pending', 'Ready', 'Failed'] as const
export type StoreProductImageStatus = (typeof StoreProductImageStatusValues)[number]
export const StoreOptionKindValues = ['Color', 'Size', 'Other'] as const
export type StoreOptionKind = (typeof StoreOptionKindValues)[number]
export const StoreProductSortValues = ['Recommended', 'BestSelling', 'PriceLowToHigh', 'PriceHighToLow', 'Newest'] as const
export type StoreProductSort = (typeof StoreProductSortValues)[number]
export const HomeSubscriptionStatusValues = ['PendingActivation', 'Active', 'Expired', 'Cancelled'] as const
export type HomeSubscriptionStatus = (typeof HomeSubscriptionStatusValues)[number]
export const SubscriptionEntitlementKindValues = ['Preventive', 'Repair'] as const
export type SubscriptionEntitlementKind = (typeof SubscriptionEntitlementKindValues)[number]
export const HomeInspectionStatusValues = ['Draft', 'Submitted'] as const
export type HomeInspectionStatus = (typeof HomeInspectionStatusValues)[number]
export const HomeInspectionResultValues = ['Good', 'NeedsAttention', 'Urgent', 'NotApplicable'] as const
export type HomeInspectionResult = (typeof HomeInspectionResultValues)[number]
export const SupportTicketKindValues = ['CustomerReport', 'TechnicianComplaint', 'DashboardTicket'] as const
export type SupportTicketKind = (typeof SupportTicketKindValues)[number]
export const SupportChannelValues = ['CustomerApp', 'ExecutorApp', 'ProviderPlatform', 'AdminDashboard'] as const
export type SupportChannel = (typeof SupportChannelValues)[number]
export const SupportTicketCategoryValues = ['AppTechnical', 'ServiceProblem', 'Communication', 'Payment', 'Account', 'Bug', 'Access', 'Data', 'FeatureRequest', 'Other'] as const
export type SupportTicketCategory = (typeof SupportTicketCategoryValues)[number]
export const SupportTicketPriorityValues = ['Low', 'Normal', 'High', 'Urgent'] as const
export type SupportTicketPriority = (typeof SupportTicketPriorityValues)[number]
export const SupportTicketStatusValues = ['New', 'UnderReview', 'Open', 'InProgress', 'WaitingForReply', 'Resolved', 'Closed'] as const
export type SupportTicketStatus = (typeof SupportTicketStatusValues)[number]
export const SupportMessageSideValues = ['Requester', 'Staff'] as const
export type SupportMessageSide = (typeof SupportMessageSideValues)[number]
export const SupportTicketEventTypeValues = ['Created', 'StatusChanged', 'Assigned', 'PriorityChanged', 'RequesterReplied', 'StaffReplied', 'InternalNote'] as const
export type SupportTicketEventType = (typeof SupportTicketEventTypeValues)[number]
export const JourneyStageValues = ['ToProvider', 'ToTechnician', 'TechnicianAccepts', 'Travel', 'BeforeWork', 'Work', 'CustomerConfirmation', 'Total'] as const
export type JourneyStage = (typeof JourneyStageValues)[number]
export const QualityGradeValues = ['InsufficientData', 'Good', 'Watch', 'Risk'] as const
export type QualityGrade = (typeof QualityGradeValues)[number]
export const QualitySignalKindValues = ['FastCompletion', 'QuotationRejected', 'AssignmentDeclined', 'AssignmentTimedOut', 'Dispute', 'LowRating', 'WarrantyClaim'] as const
export type QualitySignalKind = (typeof QualitySignalKindValues)[number]
export const UserStatusValues = ['PendingApproval', 'Active', 'Suspended'] as const
export type UserStatus = (typeof UserStatusValues)[number]
export const WhatsAppMessageStatusValues = ['Queued', 'Sent', 'Delivered', 'Read', 'Failed', 'Skipped'] as const
export type WhatsAppMessageStatus = (typeof WhatsAppMessageStatusValues)[number]
export const WhatsAppSenderKindValues = ['Platform', 'Provider'] as const
export type WhatsAppSenderKind = (typeof WhatsAppSenderKindValues)[number]
export const WhatsAppTemplateKindValues = ['IntakeReceived', 'QuoteReady', 'QuoteReminder', 'ReadyForPickup', 'NotRepairable', 'PickupReminder', 'Completed', 'Otp', 'Test'] as const
export type WhatsAppTemplateKind = (typeof WhatsAppTemplateKindValues)[number]
export const WhatsAppSkipReasonValues = ['QuotaExceeded', 'NoPhone', 'SenderNotConfigured', 'GlobalDisabled', 'Outdated'] as const
export type WhatsAppSkipReason = (typeof WhatsAppSkipReasonValues)[number]
export const TrackingStageValues = ['Received', 'Diagnosing', 'AwaitingApproval', 'InRepair', 'Ready', 'Delivered', 'NotRepairable', 'Cancelled'] as const
export type TrackingStage = (typeof TrackingStageValues)[number]
export const PlatformSettingKindValues = ['Bool', 'Int', 'Decimal', 'IntList'] as const
export type PlatformSettingKind = (typeof PlatformSettingKindValues)[number]
export const WalletItemsBucketValues = ['Available', 'OnHold'] as const
export type WalletItemsBucket = (typeof WalletItemsBucketValues)[number]

// ── Ai/AiDtos.cs
export interface AiSettingsResponse {
  staffAssistants: StaffAssistantSettingsDto
  staffPromptVersion: string
  provider: AiProvider
  model: string
  hasApiKey: boolean
  apiKeyMasked: string | null
  baseUrl: string | null
  effectiveBaseUrl: string
  thinking: boolean
  maxTokens: number
  enabled: boolean
  inputPricePerMTok: number
  outputPricePerMTok: number
  cacheReadPricePerMTok: number
  cacheWritePricePerMTok: number
  imageModel: string
  imagePricePerImage: number
  promptVersion: string
  fromConfiguration: boolean
  apiKeyUnreadable: boolean
  mode: string
  updatedAt: string | null
  updatedBy: string | null
}
export interface UpdateAiSettingsRequest {
  staffAssistants?: StaffAssistantSettingsDto | null
  provider: AiProvider
  model: string
  apiKey?: string | null
  clearApiKey: boolean
  baseUrl?: string | null
  thinking: boolean
  maxTokens: number
  enabled: boolean
  inputPricePerMTok: number
  outputPricePerMTok: number
  cacheReadPricePerMTok: number
  cacheWritePricePerMTok: number
  imageModel?: string | null
  imagePricePerImage?: number | null
}
export interface TestAiSettingsRequest {
  provider?: AiProvider | null
  model?: string | null
  apiKey?: string | null
  baseUrl?: string | null
}
export interface AiConnectionTestResponse {
  ok: boolean
  model: string
  latencyMs: number
  reply: string | null
  error: string | null
}
export interface AiModelOption {
  provider: AiProvider
  model: string
  label: string
  recommended: boolean
  inputPricePerMTok: number
  outputPricePerMTok: number
  cacheReadPricePerMTok: number
  cacheWritePricePerMTok: number
  note: string | null
}
export interface AiUsageRequest {
  from?: string | null
  to?: string | null
}
export interface AiUsageTotals {
  calls: number
  failedCalls: number
  conversations: number
  customers: number
  inputTokens: number
  outputTokens: number
  cacheReadTokens: number
  cacheWriteTokens: number
  costUsd: number
  averageLatencyMs: number
}
export interface AiUsageOverviewResponse {
  from: string
  to: string
  totals: AiUsageTotals
  orders: number
  costPerOrderUsd: number
  days: AiUsageDay[]
  models: AiUsageByModel[]
}
export interface AiUsageDay {
  date: string
  calls: number
  conversations: number
  tokens: number
  costUsd: number
}
export interface AiUsageByModel {
  provider: AiProvider
  model: string
  calls: number
  tokens: number
  costUsd: number
  averageLatencyMs: number
}
export interface AiUserUsageListRequest extends PaginatedRequest {
  from?: string | null
  to?: string | null
  search?: string | null
}
export interface AiUserUsageResponse {
  userId: string
  name: string | null
  phone: string | null
  conversations: number
  customerMessages: number
  calls: number
  tokens: number
  costUsd: number
  orders: number
  lastUsedAt: string | null
}
export interface AiUserUsageDetailResponse {
  summary: AiUserUsageResponse
  days: AiUsageDay[]
  conversations: AdminAssistantConversationResponse[]
}
export interface AiCallListRequest extends PaginatedRequest {
  from?: string | null
  to?: string | null
  model?: string | null
  promptVersion?: string | null
  feature?: string | null
  failed?: boolean | null
  tool?: string | null
  toolErrors?: boolean | null
}
export interface AiCallResponse {
  id: string
  feature: string
  conversationId: string | null
  serviceItemId: string | null
  userId: string
  customerName: string | null
  provider: AiProvider
  model: string
  promptVersion: string
  round: number
  inputTokens: number
  outputTokens: number
  cacheReadTokens: number
  cacheWriteTokens: number
  costUsd: number
  latencyMs: number
  stopReason: string
  error: string | null
  tools: AiToolCallResponse[]
  createdAt: string
}
export interface AiToolCallResponse {
  id: string
  toolName: string
  inputJson: string
  resultJson: string
  isError: boolean
  durationMs: number
}
export interface AiTraceResponse {
  conversation: AdminAssistantConversationResponse
  steps: AiTraceStep[]
  review: AiReviewResponse | null
}
export interface AiTraceStep {
  sequence: number
  kind: string
  text: string | null
  cardType: AssistantCardType | null
  quickReplies: string[]
  requestPhoto: boolean
  photos: number
  blocksJson: string | null
  call: AiCallResponse | null
  createdAt: string
}
export interface AiToolStatsResponse {
  from: string
  to: string
  tools: AiToolStat[]
}
export interface AiToolStat {
  toolName: string
  calls: number
  errors: number
  errorRate: number
  averageDurationMs: number
  maxDurationMs: number
}
export interface AiVersionComparisonResponse {
  from: string
  to: string
  versions: AiVersionStat[]
}
export interface AiVersionStat {
  model: string | null
  promptVersion: string | null
  firstSeen: string
  lastSeen: string
  conversations: number
  ordered: number
  conversionRate: number
  averageCustomerMessages: number
  averageCostUsd: number
  failures: number
  reviewedGood: number
  reviewedBad: number
}
export interface SaveAiReviewRequest {
  rating: AiReviewRating
  tags: AiReviewTag
  note?: string | null
  expectedBehavior?: string | null
}
export interface AiReviewResponse {
  conversationId: string
  rating: AiReviewRating
  tags: AiReviewTag
  tagList: AiReviewTag[]
  note: string | null
  expectedBehavior: string | null
  reviewedBy: string | null
  reviewedAt: string
}
export interface AiReviewListRequest extends PaginatedRequest {
  rating?: AiReviewRating | null
  tag?: AiReviewTag | null
  from?: string | null
  to?: string | null
}
export interface AiReviewListItem {
  review: AiReviewResponse
  title: string | null
  model: string | null
  promptVersion: string | null
  outcome: AssistantOutcome
}
export interface AiExportRequest {
  from?: string | null
  to?: string | null
  rating?: AiReviewRating | null
  limit: number
}
export interface AiExportResponse {
  generatedAt: string
  promptVersion: string
  conversations: AiExportConversation[]
}
export interface AiExportConversation {
  id: string
  model: string | null
  promptVersion: string | null
  outcome: AssistantOutcome
  review: AiReviewResponse | null
  turns: AiExportTurn[]
  tools: AiToolCallResponse[]
}
export interface AiExportTurn {
  role: AssistantMessageRole
  text: string
  card: AssistantCardType | null
  quickReplies: string[]
  photos: number
}
export interface StaffAssistantSettingsDto {
  staffAssistantEnabled: boolean
  providerAssistantEnabled: boolean
  technicianAssistantEnabled: boolean
  staffAssistantModel: string | null
  providerAssistantModel: string | null
  technicianAssistantModel: string | null
  assistantDailyMessageLimit: number
  providerDailyMessageLimit: number
  technicianDailyMessageLimit: number
  assistantMonthlyBudgetUsd: number
}

// ── Assignments/AssignmentDtos.cs
export interface AssignProviderRequest {
  providerOrganizationId: string
  reason?: string | null
  autoAssignExecutor: boolean
}
export interface AssignExecutorRequest {
  executorId: string
  reason?: string | null
}
export interface UnassignRequest {
  reason?: string | null
}
export interface ProviderCandidateResponse {
  providerOrganizationId: string
  displayName: string
  type: ProviderType
  verificationStatus: ProviderVerificationStatus
  businessModel: ProviderBusinessModel
  hasAllCapabilities: boolean
  coversAddress: boolean
  capacity: number
  activeItems: number
  availableExecutors: number
  averageRating: number
  completedItemsCount: number
  delegatesExecutorAssignment: boolean
  isDemo: boolean
  declinedThisItem: boolean
  declineNote: string | null
  distanceKm: number | null
  matchedAreaName: string | null
  receivesPlatformDevices: boolean
  isEligible: boolean
  score: number
  hasCapacity: boolean
}
export interface ExecutorCandidateResponse {
  executorId: string
  userId: string
  fullName: string
  phoneNumber: string | null
  specialization: string | null
  availability: ExecutorAvailability
  hasAllCapabilities: boolean
  maxConcurrentJobs: number
  activeJobs: number
  averageRating: number
  completedItemsCount: number
  distanceKm: number | null
  canRepair: boolean
  canDeliver: boolean
  isOffDuty: boolean
  offDutyReason: string | null
  locationUnreliable: boolean
  declinedThisItem: boolean
  declineReason: string | null
  declineNote: string | null
  isEligible: boolean
  score: number
  hasCapacity: boolean
}
export interface AssignmentResponse {
  id: string
  type: AssignmentType
  status: AssignmentStatus
  providerOrganizationId: string
  providerName: string
  executorId: string | null
  executorName: string | null
  assignedByType: ActorType
  reason: string | null
  respondedAt: string | null
  responseNote: string | null
  createdAt: string
  responseDueAt: string | null
}

// ── Assistant/AssistantDtos.cs
export interface StartAssistantConversationRequest {
  addressId?: string | null
  context?: AssistantPageContext | null
}
export interface AssistantPageContext {
  page: string
  canonicalServiceId: string | null
  cartItemId: string | null
  categoryId: string | null
  subcategoryId: string | null
  orderId: string | null
  serviceItemId: string | null
  draft: AssistantFormDraft | null
  from: string | null
  searchQuery: string | null
}
export interface AssistantFormDraft {
  issueId: string | null
  description: string | null
  fieldValues: Record<string, unknown> | null
  missingRequired: string[] | null
  deviceCount: number | null
}
export interface SendAssistantMessageRequest {
  text: string
  mediaIds: string[]
}
export interface AssistantConversationListRequest extends PaginatedRequest {
}
export interface AssistantConversationResponse {
  id: string
  status: AssistantConversationStatus
  title: string | null
  addressId: string | null
  contextPage: string | null
  contextServiceId: string | null
  contextCategoryId: string | null
  contextSubcategoryId: string | null
  contextOrderId: string | null
  contextServiceItemId: string | null
  canSend: boolean
  messages: AssistantMessageResponse[]
  createdAt: string
  lastMessageAt: string
}
export interface AssistantConversationSummaryResponse {
  id: string
  status: AssistantConversationStatus
  title: string | null
  lastMessagePreview: string | null
  cartItemsAdded: number
  createdAt: string
  lastMessageAt: string
}
export interface AssistantMessageResponse {
  id: string
  role: AssistantMessageRole
  text: string
  quickReplies: string[]
  card: AssistantCardResponse | null
  requestPhoto: boolean
  media: AssistantMediaResponse[]
  createdAt: string
}
export interface AssistantMediaResponse {
  id: string
  url: string
  contentType: string
  sizeBytes: number
}
export interface AssistantTurnResponse {
  conversationId: string
  status: AssistantConversationStatus
  canSend: boolean
  customerMessage: AssistantMessageResponse
  reply: AssistantMessageResponse
}
export interface AssistantCardResponse {
  type: AssistantCardType
  service: AssistantServiceCard | null
  unavailable: AssistantUnavailableCard | null
  addresses: AssistantAddressOption[] | null
  slots: AssistantSlotOption[] | null
  summary: AssistantSummaryCard | null
  warranty: AssistantWarrantyCard | null
}
export interface AssistantWarrantyCard {
  warrantyId: string
  warrantyNumber: string
  orderId: string
  serviceItemId: string
  serviceNameAr: string
  serviceNameEn: string
  serviceDate: string
  endsAt: string
}
export interface AssistantServiceCard {
  serviceId: string
  nameAr: string
  nameEn: string
  imageUrl: string | null
  pricingType: PricingType
  basePrice: number | null
  priceUnitAr: string | null
  priceUnitEn: string | null
  currency: string
  estimatedDurationMinutes: number | null
  warrantyDays: number | null
  isAvailable: boolean
  address: AssistantAddressOption | null
  prefill: AssistantServicePrefill | null
}
export interface AssistantServicePrefill {
  description: string | null
  issueId: string | null
  fieldValues: Record<string, unknown>
  mediaIds: string[]
}
export interface AssistantUnavailableCard {
  serviceId: string
  nameAr: string
  nameEn: string
  address: AssistantAddressOption | null
  availableAt: AssistantAddressOption[]
}
export interface AssistantAddressOption {
  id: string
  label: string
  city: string
  district: string | null
  isDefault: boolean
}
export interface AssistantSlotOption {
  label: string
  start: string
  end: string
}
export interface AssistantSummaryCard {
  items: AssistantSummaryLine[]
  currency: string
  total: number
  hasPriceOnQuoteItems: boolean
  address: AssistantAddressOption | null
  slot: AssistantSlotOption | null
  paymentMethods: PaymentMethod[]
  coveredTotal: number
  customerPays: number
  subscriptionNameAr: string | null
  subscriptionNameEn: string | null
  checkout: AssistantCheckoutPayload
}
export interface AssistantSummaryLine {
  cartItemId: string
  serviceNameAr: string
  serviceNameEn: string
  baseAmount: number
  priceOnQuote: boolean
  deviceCount: number
  coveredAmount: number
  coveredOnQuote: boolean
}
export interface AssistantCheckoutPayload {
  addressId: string | null
  preferredStart: string | null
  preferredEnd: string | null
  customerNotes: string | null
}
export interface AdminAssistantConversationListRequest extends PaginatedRequest {
  status?: AssistantConversationStatus | null
  outcome?: AssistantOutcome | null
  userId?: string | null
  from?: string | null
  to?: string | null
  search?: string | null
}
export interface AdminAssistantConversationResponse {
  id: string
  userId: string
  customerName: string | null
  customerPhone: string | null
  status: AssistantConversationStatus
  title: string | null
  handoffReason: string | null
  outcome: AssistantOutcome
  furthestStage: AssistantStage
  failures: number
  model: string | null
  promptVersion: string | null
  costUsd: number
  customerMessagesCount: number
  cartItemsAdded: number
  modelCalls: number
  inputTokens: number
  outputTokens: number
  cacheReadTokens: number
  cacheWriteTokens: number
  createdAt: string
  lastMessageAt: string
  orderId: string | null
  orderNumber: string | null
  messages: AssistantMessageResponse[] | null
}
export interface AssistantFunnelRequest {
  from?: string | null
  to?: string | null
}
export interface AssistantFunnelResponse {
  from: string
  to: string
  conversations: number
  ordered: number
  conversionRate: number
  averageCustomerMessages: number
  stages: AssistantFunnelStage[]
  outcomes: AssistantFunnelOutcome[]
  inputTokens: number
  outputTokens: number
  cacheReadTokens: number
  cacheWriteTokens: number
}
export interface AssistantFunnelStage {
  stage: AssistantStage | null
  reached: number
}
export interface AssistantFunnelOutcome {
  outcome: AssistantOutcome
  count: number
}

// ── Auth/AppAuthDtos.cs
export interface AppVerifyOtpRequest {
  phoneNumber: string
  code: string
  deviceId?: string | null
  preferredCulture?: string | null
}
export interface AppSwitchRequest {
  experience: AppExperience
  deviceId?: string | null
}
export interface UpdateLanguageRequest {
  preferredCulture: string
}
export interface AppAuthResponse extends AuthResponse {
  experience: AppExperience
  availableExperiences: AppExperience[]
  hasProviderManagementAccount: boolean
}
export interface AppExperiencesResponse {
  current: AppExperience
  availableExperiences: AppExperience[]
  hasProviderManagementAccount: boolean
}

// ── Auth/AuthRequests.cs
export interface LoginRequest {
  username: string
  password: string
  deviceId?: string | null
}
export interface RequestOtpRequest {
  phoneNumber: string
}
export interface VerifyOtpRequest {
  phoneNumber: string
  code: string
  deviceId?: string | null
}
export interface RefreshTokenRequest {
  accessToken: string
  refreshToken: string
  deviceId?: string | null
}
export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

// ── Auth/AuthResponses.cs
export interface AuthResponse {
  accessToken: string
  refreshToken: string
  accessTokenExpiresAt: string
  isNewUser: boolean
  user: CurrentUserResponse
}
export interface CurrentUserResponse {
  id: string
  username: string
  fullName: string
  email: string | null
  phoneNumber: string | null
  role: Role
  status: UserStatus
  tenantId: string | null
  tenantName: string | null
  lastLoginAt: string | null
  preferredCulture: string | null
  isProfileComplete: boolean
  permissions: string[]
  staffRoleNameAr: string | null
  staffRoleNameEn: string | null
}
export interface OtpRequestResponse {
  phoneNumber: string
  codeLength: number
  expiresAt: string
  resendAvailableAt: string
}

// ── Calls/CallDtos.cs
export interface CallTokenResponse {
  enabled: boolean
  appId: number
  userId: string
  userName: string
  token: string
  expiresAt: string
}
export interface StartCallResponse {
  callId: string
  calleeUserId: string
  calleeName: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
}
export interface EndCallRequest {
  outcome: ServiceCallOutcome
  durationSeconds: number
}
export interface ServiceCallResponse {
  id: string
  callerSide: ServiceCallSide
  callerName: string
  calleeName: string
  outcome: ServiceCallOutcome
  startedAt: string
  answeredAt: string | null
  endedAt: string | null
  durationSeconds: number
}

// ── Catalog/AreaPriceBookDtos.cs
export interface AreaPriceMatrixRequest {
  categoryId?: string | null
  search?: string | null
  days: number
}
export interface AreaPriceMatrixResponse {
  days: number
  cities: string[]
  rows: AreaPriceMatrixRow[]
  cellsWithPrice: number
  totalCells: number
  farFromMarket: number
  suggestionsReady: number
  providerPricesThisMonth: number
}
export interface AreaPriceMatrixRow {
  serviceId: string
  code: string
  nameAr: string
  nameEn: string
  categoryId: string
  categoryNameAr: string
  catalogPrice: number | null
  cells: AreaPriceMatrixCell[]
}
export interface AreaPriceMatrixCell {
  city: string
  areaPrice: number | null
  effectivePrice: number | null
  suggested: number | null
  gapPercent: number | null
  providerCount: number
  status: AreaPriceCellStatus
}
export interface AreaPriceStudioResponse {
  serviceId: string
  code: string
  nameAr: string
  nameEn: string
  pricingType: PricingType
  catalogPrice: number | null
  priceUnitAr: string | null
  days: number
  areas: AreaPriceStudioRow[]
  lastChangedAt: string | null
  lastChangedByName: string | null
}
export interface AreaPriceStudioRow {
  city: string
  district: string | null
  areaPrice: number | null
  effectivePrice: number | null
  note: string | null
  updatedAt: string | null
  study: AreaPriceStudy
}
export interface AreaPriceStudy {
  providerCount: number
  outlierCount: number
  providerMin: number | null
  providerP25: number | null
  providerMedian: number | null
  providerP75: number | null
  providerMax: number | null
  orderCount: number
  orderMedian: number | null
  suggested: number | null
  confidence: PriceConfidence
  reasonAr: string | null
}
export interface SetAreaPricesRequest {
  items: SetAreaPriceItem[]
}
export interface SetAreaPriceItem {
  serviceId: string
  city: string
  district: string | null
  price: number | null
  note: string | null
}
export interface ApplyAreaSuggestionsRequest {
  areas: AreaRef[]
  days: number
}
export interface AreaRef {
  city: string
  district: string | null
}
export interface AreaPriceChangeResult {
  changed: number
  skipped: number
}
export interface AreaPriceChangeResponse {
  id: string
  city: string
  district: string | null
  oldPrice: number | null
  newPrice: number | null
  fromSuggestion: boolean
  changedByName: string | null
  changedAt: string
}
export interface PriceTrailResponse {
  serviceItemId: string
  itemNumber: string | null
  currency: string
  priceLines: PriceTrailLine[]
  customerLines: PriceTrailLine[]
  providerLines: PriceTrailLine[]
  servicePrice: number
  customerPays: number
  providerGross: number
  commissionRate: number
  commission: number
  providerNet: number
  platformFunded: number
}
export interface PriceTrailLine {
  key: string
  labelAr: string
  labelEn: string
  detailAr: string | null
  amount: number
  kind: PriceTrailLineKind
  paidBy: PriceParty
}

// ── Catalog/AreaPricingDtos.cs
export interface AreaPriceRuleResponse {
  id: string
  city: string
  district: string | null
  categoryId: string | null
  categoryNameAr: string | null
  categoryNameEn: string | null
  percent: number
  note: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string | null
}
export interface AreaPriceRulesResponse {
  enabled: boolean
  rules: AreaPriceRuleResponse[]
}
export interface SaveAreaPriceRuleRequest {
  city: string
  district?: string | null
  categoryId?: string | null
  percent: number
  note?: string | null
  isActive: boolean
}

// ── Catalog/CatalogAdminDtos.cs
export interface SetActiveRequest {
  isActive: boolean
}
export interface ReorderRequest {
  ids: string[]
}
export interface CategoryListRequest extends PaginatedRequest {
  status?: ActiveFilter
  search?: string | null
}
export interface CreateCategoryRequest {
  code: string
  nameAr: string
  nameEn: string
  descriptionAr?: string | null
  descriptionEn?: string | null
  sortOrder: number
}
export interface UpdateCategoryRequest {
  nameAr: string
  nameEn: string
  descriptionAr?: string | null
  descriptionEn?: string | null
  sortOrder: number
}
export interface SubcategoryListRequest extends PaginatedRequest {
  status?: ActiveFilter
  search?: string | null
}
export interface CreateSubcategoryRequest {
  code: string
  nameAr: string
  nameEn: string
  sortOrder: number
}
export interface UpdateSubcategoryRequest {
  nameAr: string
  nameEn: string
  sortOrder: number
}
export interface ServiceListRequest extends PaginatedRequest {
  categoryId?: string | null
  subcategoryId?: string | null
  executionMode?: ExecutionMode | null
  pricingType?: PricingType | null
  status?: ActiveFilter
  search?: string | null
}
export interface CreateServiceRequest {
  subcategoryId: string
  code: string
  nameAr: string
  nameEn: string
  descriptionAr?: string | null
  descriptionEn?: string | null
  keywords?: string | null
  executionMode: ExecutionMode
  pricingType: PricingType
  basePrice?: number | null
  declineFee?: number | null
  allowsEmergency: boolean
  requiresDevice: boolean
  supportsMultiDevice: boolean
  requiresBeforeEvidence: boolean
  requiresAfterEvidence: boolean
  requiresCustomerConfirmation: boolean
  warrantyDays?: number | null
  estimatedDurationMinutes?: number | null
  commissionRate?: number | null
  sortOrder: number
  isInternal: boolean
}
export interface UpdateServiceRequest {
  subcategoryId: string
  nameAr: string
  nameEn: string
  descriptionAr?: string | null
  descriptionEn?: string | null
  keywords?: string | null
  executionMode: ExecutionMode
  pricingType: PricingType
  basePrice?: number | null
  declineFee?: number | null
  allowsEmergency: boolean
  requiresDevice: boolean
  supportsMultiDevice: boolean
  requiresBeforeEvidence: boolean
  requiresAfterEvidence: boolean
  requiresCustomerConfirmation: boolean
  warrantyDays?: number | null
  estimatedDurationMinutes?: number | null
  commissionRate?: number | null
  sortOrder: number
  isInternal: boolean
}
export interface SetServiceCustomerInfoRequest {
  estimatedMinPrice?: number | null
  estimatedMaxPrice?: number | null
  includesAr?: string[] | null
  includesEn?: string[] | null
  excludesAr?: string[] | null
  excludesEn?: string[] | null
}
export interface SetSubcategoryCustomerInfoRequest {
  descriptionAr?: string | null
  descriptionEn?: string | null
}
export interface SetServiceUnitPricingRequest {
  quantityFieldKey?: string | null
  unitAr?: string | null
  unitEn?: string | null
}
export interface SetDynamicFieldPriceModifiersRequest {
  modifiers: PriceModifierDto[]
}
export interface GenerateServiceImageRequest {
  notes?: string | null
}
export interface ServiceImageJobsRequest extends PaginatedRequest {
  status?: ServiceImageJobStatus | null
  canonicalServiceId?: string | null
  subcategoryId?: string | null
  targetType?: string | null
}
export interface ServiceImageJobResponse {
  id: string
  targetType: string
  canonicalServiceId: string | null
  subcategoryId: string | null
  serviceCode: string
  serviceNameAr: string
  serviceNameEn: string
  currentImageUrl: string | null
  status: ServiceImageJobStatus
  prompt: string
  provider: string
  resultUrl: string | null
  error: string | null
  costUsd: number
  requestedByName: string | null
  reviewedByName: string | null
  createdAt: string
  generatedAt: string | null
  reviewedAt: string | null
}
export interface SetServiceCapabilitiesRequest {
  capabilityIds: string[]
}
export interface CreateServiceIssueRequest {
  code: string
  nameAr: string
  nameEn: string
  keywords?: string | null
  sortOrder: number
}
export interface UpdateServiceIssueRequest {
  nameAr: string
  nameEn: string
  keywords?: string | null
  sortOrder: number
}
export interface CreateDynamicFieldRequest {
  key: string
  labelAr: string
  labelEn: string
  helpAr?: string | null
  helpEn?: string | null
  fieldType: DynamicFieldType
  isRequired: boolean
  optionsJson?: string | null
  sortOrder: number
}
export interface UpdateDynamicFieldRequest {
  labelAr: string
  labelEn: string
  helpAr?: string | null
  helpEn?: string | null
  fieldType: DynamicFieldType
  isRequired: boolean
  optionsJson?: string | null
  sortOrder: number
  isActive: boolean
}
export interface CapabilityListRequest extends PaginatedRequest {
  status?: ActiveFilter
  search?: string | null
}
export interface CreateCapabilityRequest {
  code: string
  nameAr: string
  nameEn: string
}
export interface UpdateCapabilityRequest {
  nameAr: string
  nameEn: string
}
export interface PriceItemListRequest extends PaginatedRequest {
  serviceId?: string | null
  subcategoryId?: string | null
  globalOnly?: boolean | null
  itemType?: PriceItemType | null
  status?: ActiveFilter
  search?: string | null
}
export interface CreatePriceItemRequest {
  canonicalServiceId?: string | null
  subcategoryId?: string | null
  code: string
  nameAr: string
  nameEn: string
  itemType: PriceItemType
  unitPrice: number
  maxUnitPrice?: number | null
}
export interface UpdatePriceItemRequest {
  nameAr: string
  nameEn: string
  itemType: PriceItemType
  unitPrice: number
  maxUnitPrice?: number | null
}
export interface CategoryAdminResponse {
  id: string
  code: string
  nameAr: string
  nameEn: string
  descriptionAr: string | null
  descriptionEn: string | null
  iconUrl: string | null
  sortOrder: number
  isActive: boolean
  subcategoryCount: number
  createdAt: string
}
export interface SubcategoryAdminResponse {
  id: string
  categoryId: string
  code: string
  nameAr: string
  nameEn: string
  iconUrl: string | null
  descriptionAr: string | null
  descriptionEn: string | null
  imageUrl: string | null
  sortOrder: number
  isActive: boolean
  serviceCount: number
  createdAt: string
}
export interface ServiceAdminListItemResponse {
  id: string
  code: string
  nameAr: string
  nameEn: string
  subcategoryId: string
  subcategoryNameAr: string
  subcategoryNameEn: string
  categoryId: string
  categoryNameAr: string
  categoryNameEn: string
  imageUrl: string | null
  executionMode: ExecutionMode
  pricingType: PricingType
  basePrice: number | null
  requiresDevice: boolean
  supportsMultiDevice: boolean
  sortOrder: number
  isActive: boolean
  isInternal: boolean
  createdAt: string
  updatedAt: string | null
}
export interface ServiceAdminDetailResponse extends ServiceAdminListItemResponse {
  declineFee: number | null
  effectiveDeclineFee: number | null
  allowsEmergency: boolean
  descriptionAr: string | null
  descriptionEn: string | null
  keywords: string | null
  requiresBeforeEvidence: boolean
  requiresAfterEvidence: boolean
  requiresCustomerConfirmation: boolean
  warrantyDays: number | null
  estimatedDurationMinutes: number | null
  commissionRate: number | null
  estimatedMinPrice: number | null
  estimatedMaxPrice: number | null
  priceQuantityFieldKey: string | null
  priceUnitAr: string | null
  priceUnitEn: string | null
  includesAr: string[]
  includesEn: string[]
  excludesAr: string[]
  excludesEn: string[]
  issues: ServiceIssueResponse[]
  dynamicFields: DynamicFieldAdminResponse[]
  requiredCapabilities: LookupResponse[]
  priceItems: PriceItemResponse[]
}
export interface ServiceIssueResponse {
  id: string
  canonicalServiceId: string
  code: string
  nameAr: string
  nameEn: string
  keywords: string | null
  sortOrder: number
  isActive: boolean
}
export interface DynamicFieldAdminResponse {
  id: string
  canonicalServiceId: string
  key: string
  labelAr: string
  labelEn: string
  helpAr: string | null
  helpEn: string | null
  fieldType: DynamicFieldType
  isRequired: boolean
  optionsJson: string | null
  options: string[]
  priceModifiers: PriceModifierDto[]
  sortOrder: number
  isActive: boolean
}
export interface CapabilityResponse {
  id: string
  code: string
  nameAr: string
  nameEn: string
  isActive: boolean
  createdAt: string
}
export interface PriceItemResponse {
  id: string
  canonicalServiceId: string | null
  subcategoryId: string | null
  code: string
  nameAr: string
  nameEn: string
  itemType: PriceItemType
  unitPrice: number
  maxUnitPrice: number | null
  isActive: boolean
  createdAt: string
}
export interface CreateSymptomRequest {
  code: string
  nameAr: string
  nameEn: string
  canonicalServiceId: string
  serviceIssueId?: string | null
  sortOrder: number
}
export interface UpdateSymptomRequest {
  nameAr: string
  nameEn: string
  canonicalServiceId: string
  serviceIssueId?: string | null
  sortOrder: number
}
export interface SymptomResponse {
  id: string
  subcategoryId: string
  code: string
  nameAr: string
  nameEn: string
  canonicalServiceId: string
  serviceCode: string
  serviceNameAr: string
  serviceNameEn: string
  serviceIssueId: string | null
  issueNameAr: string | null
  issueNameEn: string | null
  sortOrder: number
  isActive: boolean
}

// ── Catalog/CatalogDtos.cs
export interface ServiceSearchRequest {
  q: string
}
export interface CategoryResponse {
  id: string
  code: string
  nameAr: string
  nameEn: string
  descriptionAr: string | null
  descriptionEn: string | null
  iconUrl: string | null
  sortOrder: number
  subcategories: SubcategoryResponse[]
}
export interface SubcategoryResponse {
  id: string
  categoryId: string
  code: string
  nameAr: string
  nameEn: string
  iconUrl: string | null
  descriptionAr: string | null
  descriptionEn: string | null
  imageUrl: string | null
  sortOrder: number
  serviceCount: number
}
export interface ServiceCardResponse {
  id: string
  code: string
  subcategoryId: string
  nameAr: string
  nameEn: string
  descriptionAr: string | null
  descriptionEn: string | null
  imageUrl: string | null
  executionMode: ExecutionMode
  pricingType: PricingType
  basePrice: number | null
  catalogBasePrice: number | null
  priceAreaName: string | null
  priceStartsFrom: boolean
  priceFrom: number | null
  declineFee: number | null
  priceQuantityFieldKey: string | null
  priceUnitAr: string | null
  priceUnitEn: string | null
  requiresDevice: boolean
  supportsMultiDevice: boolean
  allowsEmergency: boolean
  estimatedDurationMinutes: number | null
  warrantyDays: number | null
  sortOrder: number
  estimatedMinPrice: number | null
  estimatedMaxPrice: number | null
}
export interface CatalogAreaQuery {
  city?: string | null
  district?: string | null
}
export interface DynamicFieldResponse {
  id: string
  key: string
  labelAr: string
  labelEn: string
  helpAr: string | null
  helpEn: string | null
  fieldType: DynamicFieldType
  isRequired: boolean
  options: string[]
  priceModifiers: PriceModifierDto[]
  sortOrder: number
}
export interface PriceModifierDto {
  option: string
  kind: PriceModifierKind
  value: number
}
export interface ServiceDetailResponse extends ServiceCardResponse {
  categoryId: string
  categoryNameAr: string
  categoryNameEn: string
  subcategoryNameAr: string
  subcategoryNameEn: string
  requiresCustomerConfirmation: boolean
  issues: LookupResponse[]
  dynamicFields: DynamicFieldResponse[]
  includesAr: string[]
  includesEn: string[]
  excludesAr: string[]
  excludesEn: string[]
}
export interface CatalogTreeResponse {
  categories: CatalogTreeCategoryResponse[]
}
export interface CatalogTreeCategoryResponse {
  id: string
  code: string
  nameAr: string
  nameEn: string
  descriptionAr: string | null
  descriptionEn: string | null
  iconUrl: string | null
  sortOrder: number
  subcategories: CatalogTreeSubcategoryResponse[]
}
export interface CatalogTreeSubcategoryResponse {
  id: string
  code: string
  nameAr: string
  nameEn: string
  iconUrl: string | null
  descriptionAr: string | null
  descriptionEn: string | null
  imageUrl: string | null
  sortOrder: number
  services: ServiceCardResponse[]
}
export interface PublicCapabilityResponse {
  id: string
  code: string
  nameAr: string
  nameEn: string
  categoryCodes: string[]
  servicesCount: number
}

// ── Catalog/DiscoveryDtos.cs
export interface PopularServicesRequest {
  count: number
  latitude?: number | null
  longitude?: number | null
  city?: string | null
  district?: string | null
}
export interface PopularServiceResponse extends ServiceCardResponse {
  rank: number
  ordersCount: number
  averageRating: number | null
  ratingsCount: number
  isAvailable: boolean | null
}
export interface ServiceUnderstandRequest {
  q: string
  latitude?: number | null
  longitude?: number | null
}
export interface ServiceUnderstandResponse {
  analyzer: string
  problems: ProblemMatch[]
  alternatives: ServiceCardResponse[]
}
export interface ProblemMatch {
  text: string
  matches: SmartRequestMatch[]
}
export interface HomeBannerResponse {
  id: string
  titleAr: string
  titleEn: string
  subtitleAr: string | null
  subtitleEn: string | null
  imageUrl: string | null
  actionLabelAr: string
  actionLabelEn: string
  actionType: HomeBannerActionType
  actionTargetId: string | null
  actionUrl: string | null
  sortOrder: number
  startsAt: string | null
  endsAt: string | null
}
export interface HomeBannerAdminResponse extends HomeBannerResponse {
  isActive: boolean
  isLive: boolean
  actionTargetNameAr: string | null
  createdAt: string
  updatedAt: string | null
}
export interface SaveHomeBannerRequest {
  titleAr: string
  titleEn: string
  subtitleAr?: string | null
  subtitleEn?: string | null
  actionLabelAr: string
  actionLabelEn: string
  actionType: HomeBannerActionType
  actionTargetId?: string | null
  actionUrl?: string | null
  sortOrder: number
  startsAt?: string | null
  endsAt?: string | null
  isActive: boolean
}
export interface SyncFavoriteServicesRequest {
  serviceIds: string[]
}

// ── Catalog/PeakScheduleDtos.cs
export interface PeakScheduleCellDto {
  dayOfWeek: DayOfWeek
  startHour: number
  kind: PeakWindowKind
  isInherited: boolean
}
export interface PeakScheduleResponse {
  city: string | null
  slotStartHours: number[]
  cells: PeakScheduleCellDto[]
  cities: string[]
  peakEnabled: boolean
  peakPercent: number
  peakLoadPercent: number
  offPeakEnabled: boolean
  offPeakPercent: number
  offPeakLoadPercent: number
}
export interface SavePeakScheduleRequest {
  city?: string | null
  cells: PeakScheduleCellDto[]
}

// ── Catalog/PriceInsightDtos.cs
export interface PriceInsightListRequest extends PaginatedRequest {
  days?: number
  categoryId?: string | null
  pricingType?: PricingType | null
  hasSuggestion?: boolean | null
  search?: string | null
  includeInactive?: boolean
}
export interface ApplyPriceSuggestionRequest {
  days: number
  applyRange: boolean
  applyPrice: boolean
}
export interface PriceInsightResponse {
  serviceId: string
  code: string
  nameAr: string
  nameEn: string
  categoryId: string
  categoryNameAr: string
  subcategoryNameAr: string
  isActive: boolean
  pricingType: PricingType
  basePrice: number | null
  priceUnitAr: string | null
  estimatedMinPrice: number | null
  estimatedMaxPrice: number | null
  days: number
  completedCount: number
  amountMedian: number | null
  amountP25: number | null
  amountP75: number | null
  quotedCount: number
  quotedMedian: number | null
  quotedP25: number | null
  quotedP75: number | null
  quotedSharePercent: number | null
  quotationsAnswered: number
  quotationsRejected: number
  rejectionRatePercent: number | null
  declineFeeChargedCount: number
  placedCount: number
  cancelledBeforeArrivalCount: number
  cancellationRatePercent: number | null
  minSamples: number
  suggestedBasePrice: number | null
  suggestedMinPrice: number | null
  suggestedMaxPrice: number | null
  hasSuggestion: boolean
  reasonAr: string
  notesAr: string[]
}
export interface PriceInsightDetailResponse extends PriceInsightResponse {
  distribution: PriceBucketResponse[]
  recent: PriceSampleResponse[]
}
export interface PriceBucketResponse {
  from: number
  to: number
  count: number
}
export interface PriceSampleResponse {
  serviceItemId: string
  itemNumber: string | null
  completedAt: string
  amount: number
  finalAmount: number
  quotedAmount: number | null
  pricedQuantity: number | null
}

// ── Catalog/SmartRequestDtos.cs
export interface SmartRequestAnalyzeRequest {
  text: string
}
export interface SmartRequestHistoryRequest extends PaginatedRequest {
}
export interface SmartRequestMatch {
  canonicalServiceId: string
  serviceCode: string
  serviceNameAr: string
  serviceNameEn: string
  categoryId: string
  categoryNameAr: string
  categoryNameEn: string
  subcategoryId: string
  subcategoryNameAr: string
  subcategoryNameEn: string
  serviceIssueId: string | null
  issueNameAr: string | null
  issueNameEn: string | null
  matchedText: string
  confidence: number
  requiresDevice: boolean
  supportsMultiDevice: boolean
  basePrice: number | null
  pricingType: PricingType
  executionMode: ExecutionMode
  dynamicFields: DynamicFieldResponse[]
}
export interface SmartRequestAnalyzeResponse {
  smartRequestId: string
  text: string
  analyzer: string
  matches: SmartRequestMatch[]
  suggestions: ServiceCardResponse[]
}
export interface SmartRequestHistoryResponse {
  id: string
  inputText: string
  matchCount: number
  analyzer: string
  matches: SmartRequestMatch[]
  parentOrderId: string | null
  createdAt: string
}

// ── Common/ApiResponse.cs
export interface ApiResponse<T> {
  success: boolean
  message: string
  errorCode: string | null
  data: T | null
  totalCount: number | null
}

// ── Common/ErrorResponse.cs
export interface ErrorResponse {
  errorCode: string
  message: string
  details: unknown | null
}

// ── Common/LookupResponse.cs
export interface LookupResponse {
  id: string
  code: string | null
  nameAr: string
  nameEn: string
}
export interface PersonLookupResponse {
  id: string
  fullName: string
  phoneNumber: string | null
}

// ── Common/PaginatedRequest.cs
export interface PaginatedRequest {
  page?: number
  pageSize?: number
}

// ── Common/PaginatedResponse.cs
export interface PaginatedResponse<T> {
  items: T[]
  totalCount: number
  page: number
  pageSize: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

// ── Common/PlatformSettingDtos.cs
export interface PlatformSettingResponse {
  key: string
  group: string
  kind: PlatformSettingKind
  value: string
  defaultValue: string
  min: number | null
  max: number | null
  isOverridden: boolean
  updatedAt: string | null
  updatedByName: string | null
}
export interface UpdatePlatformSettingsRequest {
  changes: PlatformSettingChange[]
}
export interface PlatformSettingChange {
  key: string
  value: string | null
}

// ── Common/PolicyDtos.cs
export interface PolicyResponse {
  textAr: string
  textEn: string
  updatedAt: string | null
}
export interface AdminPolicyResponse extends PolicyResponse {
  updatedByUserId: string | null
  updatedByName: string | null
}
export interface UpdatePolicyRequest {
  textAr?: string | null
  textEn?: string | null
}

// ── Common/SiteDtos.cs
export interface SiteOverviewResponse {
  enabled: boolean
  baseUrl: string
  sitemapUrl: string
  hasAppStoreUrl: boolean
  hasPlayStoreUrl: boolean
  hasWhatsApp: boolean
  pagesCount: number
  servicesCount: number
  cities: SiteCityResponse[]
  servicesWithoutDescription: SiteServiceGapResponse[]
}
export interface SiteCityResponse {
  slug: string
  nameAr: string
  nameEn: string
  covered: boolean
  servicesCount: number
  url: string
}
export interface SiteServiceGapResponse {
  id: string
  code: string
  nameAr: string
}

// ── Common/SystemPolicyDtos.cs
export interface SystemPoliciesResponse {
  assignment: AssignmentPolicyValues
  delays: DelayPolicyValues
  scheduling: SchedulingPolicyValues
  pricing: PricingPolicyValues
  cancellation: CancellationPolicyValues
  finance: FinancePolicyValues
  quality: QualityPolicyValues
  tracking: TrackingPolicyValues
  homeSubscriptions: HomeSubscriptionPolicyValues
  store: StorePolicyValues
  counter: CounterPolicyValues
  marketing: MarketingPolicyValues
  emergency: EmergencyPolicyValues
  languages: LanguagePolicyValues
  accounts: AccountPolicyValues
  providerJoin: ProviderJoinPolicyValues
  notifications: NotificationPolicyValues
}
export interface AssignmentPolicyValues {
  autoAssignEnabled: boolean
  includeDemoProviders: boolean
  maxDistanceKm: number
  newcomerRating: number
  providerDistanceWeightPercent: number
  providerRatingWeightPercent: number
  providerLoadWeightPercent: number
  providerExperienceWeightPercent: number
  executorDistanceWeightPercent: number
  executorRatingWeightPercent: number
  executorLoadWeightPercent: number
  executorLocationMaxAgeMinutes: number
  maxPlausibleExecutorDistanceKm: number
  maxCrewMembers: number
}
export interface DelayPolicyValues {
  executorResponseHours: number
  providerResponseHours: number
  delegatedNoExecutorHours: number
  deadlineCheckMinutes: number
  notStartedAlertHours: number
  notStartedStaleHours: number
  updateReminderHours: number
  updateEscalationHours: number
  updateReminderEveryHours: number
  lateCustomerNoticeEnabled: boolean
  lateCustomerNoticeMinutes: number
  lateAutoWithdrawEnabled: boolean
  lateAutoWithdrawMinutes: number
  latePenaltyAmount: number
  attentionUnassignedMinutes: number
  attentionProviderMinutes: number
  attentionExecutorMinutes: number
  attentionCustomerApprovalMinutes: number
}
export interface SchedulingPolicyValues {
  slotStartHours: number[]
  slotLengthHours: number
  leadTimeHours: number
  requireCoverage: boolean
  enforceSlots: boolean
  reservedSlotPercent: number
}
export interface PricingPolicyValues {
  quotationAnswerHours: number
  maxPricedQuantity: number
  defaultSupervisorMaxDiscountPercent: number
  peakEnabled: boolean
  peakPercent: number
  peakLoadPercent: number
  insightMinSamples: number
  autoEstimateRange: boolean
  autoEstimatePeriodDays: number
  offPeakEnabled: boolean
  offPeakPercent: number
  offPeakLoadPercent: number
  areaEnabled: boolean
  offPeakPlatformShare: number
  areaDiscountPlatformShare: number
  peakPlatformShare: number
  manualScheduleCells: number
}
export interface CancellationPolicyValues {
  refundWindowDays: number
  feeEnabled: boolean
  feeFromStage: number
  feeAmount: number
  feeFreeHours: number
  feeProviderSharePercent: number
  cancellationTextWritten: boolean
}
export interface FinancePolicyValues {
  offeredPaymentMethods: string[]
  gatewayAvailable: boolean
  defaultCommissionPercent: number
  walletHoldDays: number
  minWithdrawalAmount: number
  currency: string
  vatPercent: number
}
export interface QualityPolicyValues {
  autoConfirmHours: number
  defaultWarrantyDays: number
  fastCompletionPercent: number
  fastCompletionMinMinutes: number
  lowScoreAction: number
  lowScoreThreshold: number
  lowScoreMinJobs: number
}
export interface TrackingPolicyValues {
  arrivalConfirmKm: number
  arrivalRefuseKm: number
  liveLocationMaxAgeMinutes: number
  handoverCodeAttempts: number
  messagesGraceDays: number
}
export interface HomeSubscriptionPolicyValues {
  expiryNoticeDays: number
  visitReminderIntervalDays: number
  autoRenewLeadDays: number
  renewalGraceDays: number
}
export interface StorePolicyValues {
  fallbackDeliveryFee: number
  maxProductImages: number
  newForDays: number
}
export interface MarketingPolicyValues {
  referralReferrerReward: number
  referralRefereeReward: number
  referralMinOrderAmount: number
  loyaltyPointsPerSar: number
  loyaltyPointValue: number
  loyaltyMinRedeemPoints: number
  loyaltySilverPoints: number
  loyaltyGoldPoints: number
  maxCreditPercent: number
  maintenanceRemindersEnabled: boolean
  journeysEnabled: boolean
  journeyWeeklyMessageCap: number
  npsEnabled: boolean
  npsCooldownDays: number
}
export interface EmergencyPolicyValues {
  enabled: boolean
  fee: number
  radiusKm: number
  maxEtaMinutes: number
  acceptMinutes: number
  prepMinutes: number
  refundFeeWhenLate: boolean
  lateGraceMinutes: number
  escalateMinutes: number
  freeKm: number
  perKmFee: number
  nightPercent: number
  nightStartHour: number
  nightEndHour: number
  maxFee: number
}
export interface CounterPolicyValues {
  minIntakePhotos: number
  defaultFreeStorageDays: number
  minFreeStorageDays: number
  maxFreeStorageDays: number
  maxStorageFeePerDay: number
  maxChargeableStorageDays: number
  defaultAbandonAfterDays: number
  minAbandonAfterDays: number
  maxAbandonAfterDays: number
  minRemindersBeforeAbandon: number
  subscriptionInvoiceLeadDays: number
  subscriptionGraceDays: number
  quoteReminderHours: number
  maxPickupReminders: number
  pickupReminderLocalHour: number
  whatsAppMaxAttempts: number
}
export interface AccountPolicyValues {
  otpExpiryMinutes: number
  otpMaxAttempts: number
  otpResendCooldownSeconds: number
  fixedOtpCodeActive: boolean
}
export interface ProviderJoinPolicyValues {
  inviteRequired: boolean
}
export interface NotificationPolicyValues {
  pushMaxAgeHours: number
  pushMaxAttempts: number
  staleTokenDays: number
}
export interface LanguagePolicyValues {
  appLanguages: string[]
  translationEnabled: boolean
  translationDailyLimit: number
}

// ── Common/TranslationDtos.cs
export interface TranslateRequest {
  texts: string[]
  target?: string | null
}
export interface TranslateResponse {
  target: string
  translations: string[]
  limited: boolean
}

// ── Community/CommunityAdminDtos.cs
export interface AdminCommunityMemberListRequest extends PaginatedRequest {
  search?: string | null
  type?: CommunityMemberType | null
  status?: CommunityMemberStatus | null
  verified?: boolean | null
}
export interface SetCommunityMemberStatusRequest {
  status: CommunityMemberStatus
  reason?: string | null
}
export interface SetCommunityMemberVerifiedRequest {
  isVerified: boolean
}
export interface SaveSupplierRequest {
  fullName: string
  phone: string
  businessName: string
  city: string
  bio?: string | null
  specialtyIds: string[]
  isVerified: boolean
}
export interface SaveCommunitySpecialtyRequest {
  code: string
  nameAr: string
  nameEn: string
  sortOrder: number
}
export interface AdminCommunityContentListRequest extends PaginatedRequest {
  search?: string | null
  memberId?: string | null
  hidden?: boolean | null
}
export interface SetCommunityVisibilityRequest {
  isHidden: boolean
  reason?: string | null
}
export interface AdminCommunityReportListRequest extends PaginatedRequest {
  status?: CommunityReportStatus | null
  targetType?: CommunityTargetType | null
}
export interface ResolveCommunityReportRequest {
  action: CommunityReportAction
  note?: string | null
}
export interface CommunityOverviewResponse {
  membersCount: number
  techniciansCount: number
  suppliersCount: number
  suspendedCount: number
  activeListings: number
  openRequests: number
  offersLast7Days: number
  postsLast7Days: number
  openReports: number
}
export interface AdminCommunityMemberResponse {
  id: string
  userId: string
  type: CommunityMemberType
  displayName: string
  businessName: string | null
  phone: string | null
  city: string | null
  avatarUrl: string | null
  isVerified: boolean
  status: CommunityMemberStatus
  suspensionReason: string | null
  accountActive: boolean
  organizationName: string | null
  specialties: CommunitySpecialtyResponse[]
  listingsCount: number
  requestsCount: number
  postsCount: number
  openReportsAgainst: number
  joinedAt: string
}
export interface AdminCommunityReportResponse {
  id: string
  targetType: CommunityTargetType
  targetId: string
  targetPreview: string | null
  targetHidden: boolean
  targetMember: CommunityMemberSummaryResponse | null
  reporter: CommunityMemberSummaryResponse
  reason: CommunityReportReason
  details: string | null
  status: CommunityReportStatus
  action: CommunityReportAction | null
  reviewNote: string | null
  reviewedAt: string | null
  otherOpenReports: number
  createdAt: string
}

// ── Community/CommunityDtos.cs
export interface UpdateCommunityProfileRequest {
  displayName: string
  bio?: string | null
  city?: string | null
  businessName?: string | null
  specialtyIds: string[]
}
export interface ListingListRequest extends PaginatedRequest {
  search?: string | null
  specialtyId?: string | null
  condition?: PartCondition | null
  priceType?: PartPriceType | null
  city?: string | null
  sellerId?: string | null
  includeUnavailable?: boolean
  sort?: CommunityListingSort
}
export interface MyListingsRequest extends PaginatedRequest {
  status?: PartListingStatus | null
}
export interface SaveListingRequest {
  specialtyId: string
  title: string
  partNumber?: string | null
  compatibleModels?: string | null
  description?: string | null
  condition: PartCondition
  quantity: number
  priceType: PartPriceType
  price?: number | null
  city: string
  district?: string | null
  deliveryAvailable: boolean
  mediaIds: string[]
}
export interface SetListingStatusRequest {
  status: PartListingStatus
}
export interface PartRequestListRequest extends PaginatedRequest {
  search?: string | null
  specialtyId?: string | null
  city?: string | null
  status?: PartRequestStatus | null
}
export interface MyPartRequestsRequest extends PaginatedRequest {
  status?: PartRequestStatus | null
}
export interface SavePartRequestRequest {
  specialtyId: string
  title: string
  partNumber?: string | null
  deviceModel?: string | null
  description?: string | null
  quantity: number
  city: string
  mediaIds: string[]
}
export interface ClosePartRequestRequest {
  reason: PartRequestCloseReason
}
export interface SavePartOfferRequest {
  listingId?: string | null
  partName?: string | null
  condition: PartCondition
  quantity: number
  priceType: PartPriceType
  price?: number | null
  availableInDays: number
  note?: string | null
  mediaIds: string[]
}
export interface MyOffersRequest extends PaginatedRequest {
  status?: PartOfferStatus | null
}
export interface PostListRequest extends PaginatedRequest {
  search?: string | null
  type?: CommunityPostType | null
  specialtyId?: string | null
  authorId?: string | null
  filter?: CommunityPostFilter | null
}
export interface SavePostRequest {
  type: CommunityPostType
  specialtyId?: string | null
  title?: string | null
  body: string
  linkedListingId?: string | null
  linkedRequestId?: string | null
  mediaIds: string[]
}
export interface CommentListRequest extends PaginatedRequest {
  parentCommentId?: string | null
}
export interface CreateCommentRequest {
  body: string
  parentCommentId?: string | null
  mediaIds: string[]
}
export interface AcceptAnswerRequest {
  commentId?: string | null
}
export interface SaveItemRequest {
  itemType: CommunitySavedType
  itemId: string
}
export interface OpenConversationRequest {
  context: ConversationContext
  listingId?: string | null
  requestId?: string | null
  offerId?: string | null
  memberId?: string | null
}
export interface MessageListRequest {
  before?: string | null
  take?: number
}
export interface SendMessageRequest {
  body?: string | null
  mediaId?: string | null
}
export interface CreateCommunityReportRequest {
  targetType: CommunityTargetType
  targetId: string
  reason: CommunityReportReason
  details?: string | null
}
export interface CommunitySearchRequest {
  q: string
}
export interface CommunitySpecialtyResponse {
  id: string
  code: string
  nameAr: string
  nameEn: string
  sortOrder: number
  isActive: boolean
}
export interface CommunityMediaResponse {
  id: string
  type: CommunityMediaType
  url: string
  contentType: string
  sizeBytes: number
}
export interface CommunityMemberSummaryResponse {
  id: string
  type: CommunityMemberType
  displayName: string
  businessName: string | null
  avatarUrl: string | null
  city: string | null
  isVerified: boolean
}
export interface CommunityProfileResponse extends CommunityMemberSummaryResponse {
  bio: string | null
  status: CommunityMemberStatus
  suspensionReason: string | null
  specialties: CommunitySpecialtyResponse[]
  listingsCount: number
  postsCount: number
  unreadMessages: number
  joinedAt: string
}
export interface CommunityMemberProfileResponse extends CommunityMemberSummaryResponse {
  bio: string | null
  specialties: CommunitySpecialtyResponse[]
  listingsCount: number
  postsCount: number
  joinedAt: string
  isSuspended: boolean
  isBlockedByMe: boolean
  canMessage: boolean
}
export interface ListingSummaryResponse {
  id: string
  title: string
  specialty: LookupResponse
  condition: PartCondition
  quantity: number
  priceType: PartPriceType
  price: number | null
  currency: string
  city: string
  status: PartListingStatus
  isAvailable: boolean
  coverUrl: string | null
  hasVideo: boolean
  seller: CommunityMemberSummaryResponse
  isSaved: boolean
  isMine: boolean
  isHidden: boolean
  hiddenReason: string | null
  createdAt: string
}
export interface ListingDetailResponse extends ListingSummaryResponse {
  partNumber: string | null
  compatibleModels: string | null
  description: string | null
  district: string | null
  deliveryAvailable: boolean
  media: CommunityMediaResponse[]
  viewsCount: number
  savesCount: number
  updatedAt: string | null
}
export interface PartRequestSummaryResponse {
  id: string
  title: string
  specialty: LookupResponse
  quantity: number
  city: string
  status: PartRequestStatus
  offersCount: number
  coverUrl: string | null
  requester: CommunityMemberSummaryResponse
  isMine: boolean
  isSaved: boolean
  myOfferStatus: PartOfferStatus | null
  isHidden: boolean
  hiddenReason: string | null
  createdAt: string
}
export interface PartRequestDetailResponse extends PartRequestSummaryResponse {
  partNumber: string | null
  deviceModel: string | null
  description: string | null
  media: CommunityMediaResponse[]
  chosenOfferId: string | null
  closeReason: PartRequestCloseReason | null
  closedAt: string | null
  offers: PartOfferResponse[]
}
export interface PartOfferResponse {
  id: string
  requestId: string
  requestTitle: string
  seller: CommunityMemberSummaryResponse
  listingId: string | null
  partName: string | null
  condition: PartCondition
  quantity: number
  priceType: PartPriceType
  price: number | null
  currency: string
  availableInDays: number
  note: string | null
  status: PartOfferStatus
  media: CommunityMediaResponse[]
  isMine: boolean
  conversationId: string | null
  createdAt: string
  updatedAt: string | null
}
export interface CommunityPostResponse {
  id: string
  type: CommunityPostType
  specialty: LookupResponse | null
  title: string | null
  body: string
  author: CommunityMemberSummaryResponse
  media: CommunityMediaResponse[]
  linkedListing: ListingSummaryResponse | null
  linkedRequest: PartRequestSummaryResponse | null
  acceptedCommentId: string | null
  likesCount: number
  commentsCount: number
  hasVideo: boolean
  isLiked: boolean
  isSaved: boolean
  isMine: boolean
  isHidden: boolean
  hiddenReason: string | null
  createdAt: string
  updatedAt: string | null
}
export interface CommunityCommentResponse {
  id: string
  postId: string
  parentCommentId: string | null
  author: CommunityMemberSummaryResponse
  body: string
  media: CommunityMediaResponse[]
  repliesCount: number
  isAccepted: boolean
  isMine: boolean
  isHidden: boolean
  createdAt: string
}
export interface CommunityConversationResponse {
  id: string
  context: ConversationContext
  listing: ListingSummaryResponse | null
  request: PartRequestSummaryResponse | null
  offerId: string | null
  otherMember: CommunityMemberSummaryResponse
  lastMessagePreview: string | null
  lastMessageAt: string
  unreadCount: number
  isBlocked: boolean
}
export interface CommunityMessageResponse {
  id: string
  conversationId: string
  senderId: string
  isMine: boolean
  body: string | null
  media: CommunityMediaResponse | null
  isHidden: boolean
  createdAt: string
}
export interface CommunityHomeResponse {
  openRequestsCount: number
  newListingsCount: number
  unreadMessages: number
  requestsNeedingParts: PartRequestSummaryResponse[]
  suggestedListings: ListingSummaryResponse[]
  trendingPosts: CommunityPostResponse[]
}
export interface CommunitySearchResponse {
  listings: ListingSummaryResponse[]
  requests: PartRequestSummaryResponse[]
  posts: CommunityPostResponse[]
  members: CommunityMemberSummaryResponse[]
}
export interface CommunityReportResponse {
  id: string
  targetType: CommunityTargetType
  targetId: string
  reason: CommunityReportReason
  status: CommunityReportStatus
  createdAt: string
}

// ── Corporate/CorporateDtos.cs
export interface CorporateAccountListRequest extends PaginatedRequest {
  search?: string | null
  status?: CorporateAccountStatus | null
}
export interface SaveCorporateAccountRequest {
  nameAr: string
  nameEn: string
  commercialRegistration?: string | null
  vatNumber?: string | null
  billingEmail?: string | null
  contactName?: string | null
  contactPhone?: string | null
  billingMode: CorporateBillingMode
  paymentTermsDays: number
  creditLimit?: number | null
  approvalThreshold?: number | null
  discountPercent: number
  slaResponseHours?: number | null
  contractStartsOn?: string | null
  contractEndsOn?: string | null
  notes?: string | null
}
export interface SetCorporateStatusRequest {
  status: CorporateAccountStatus
}
export interface CorporateAccountResponse {
  id: string
  nameAr: string
  nameEn: string
  commercialRegistration: string | null
  vatNumber: string | null
  billingEmail: string | null
  contactName: string | null
  contactPhone: string | null
  status: CorporateAccountStatus
  billingMode: CorporateBillingMode
  paymentTermsDays: number
  creditLimit: number | null
  approvalThreshold: number | null
  discountPercent: number
  slaResponseHours: number | null
  contractStartsOn: string | null
  contractEndsOn: string | null
  notes: string | null
  contractActive: boolean
  sitesCount: number
  membersCount: number
  outstanding: number
  createdAt: string
}
export interface CorporateSiteResponse {
  id: string
  name: string
  city: string
  district: string | null
  addressLine: string | null
  latitude: number | null
  longitude: number | null
  contactName: string | null
  contactPhone: string | null
  isActive: boolean
  ordersCount: number
}
export interface SaveCorporateSiteRequest {
  name: string
  city: string
  district?: string | null
  addressLine?: string | null
  latitude?: number | null
  longitude?: number | null
  contactName?: string | null
  contactPhone?: string | null
  isActive: boolean
}
export interface CorporateMemberResponse {
  id: string
  customerId: string
  userId: string
  fullName: string | null
  phone: string | null
  role: CorporateMemberRole
  isActive: boolean
  ordersCount: number
  createdAt: string
}
export interface AddCorporateMemberRequest {
  phone: string
  role: CorporateMemberRole
}
export interface UpdateCorporateMemberRequest {
  role: CorporateMemberRole
  isActive: boolean
}
export interface CorporateStatsResponse {
  ordersCount: number
  completedServices: number
  spend: number
  discountGiven: number
  slaMet: number
  slaBreached: number
  pendingApprovals: number
}
export interface CorporateAccountDetailResponse extends CorporateAccountResponse {
  sites: CorporateSiteResponse[]
  members: CorporateMemberResponse[]
  stats: CorporateStatsResponse
}
export interface CorporateOrderListRequest extends PaginatedRequest {
  siteId?: string | null
}
export interface CorporateOrderResponse {
  orderId: string
  orderNumber: string | null
  status: ParentOrderStatus
  paymentStatus: PaymentStatus
  siteId: string | null
  siteName: string | null
  requestedBy: string | null
  itemsCount: number
  firstServiceNameAr: string | null
  firstServiceNameEn: string | null
  total: number
  discountTotal: number
  checkedOutAt: string | null
  arrivedAt: string | null
  slaDueAt: string | null
  slaMet: boolean | null
}
export interface CorporateApprovalResponse {
  id: string
  parentOrderId: string
  orderNumber: string | null
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  quotationId: string
  quotationNumber: string | null
  siteName: string | null
  requestedBy: string | null
  amount: number
  status: CorporateApprovalStatus
  note: string | null
  decidedBy: string | null
  decidedAt: string | null
  createdAt: string
}
export interface DecideCorporateApprovalRequest {
  note?: string | null
}
export interface CorporateInvoiceListRequest extends PaginatedRequest {
  accountId?: string | null
  status?: CorporateInvoiceStatus | null
}
export interface CorporateInvoiceLineResponse {
  serviceItemId: string
  parentOrderId: string
  orderNumber: string | null
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  siteName: string | null
  requestedBy: string | null
  completedAt: string | null
  amount: number
  discount: number
  total: number
}
export interface CorporateInvoiceResponse {
  id: string
  accountId: string
  accountNameAr: string
  accountNameEn: string
  number: string
  periodFrom: string
  periodTo: string
  subtotal: number
  discountTotal: number
  total: number
  currency: string
  status: CorporateInvoiceStatus
  issuedAt: string | null
  dueOn: string | null
  isOverdue: boolean
  paidAt: string | null
  paymentReference: string | null
  linesCount: number
  createdAt: string
}
export interface CorporateInvoiceDetailResponse extends CorporateInvoiceResponse {
  lines: CorporateInvoiceLineResponse[]
}
export interface GenerateCorporateInvoiceRequest {
  from: string
  to: string
}
export interface MarkCorporateInvoicePaidRequest {
  reference: string
}
export interface CorporateMembershipResponse {
  isMember: boolean
  accountId: string | null
  nameAr: string | null
  nameEn: string | null
  role: CorporateMemberRole | null
  status: CorporateAccountStatus | null
  billingMode: CorporateBillingMode | null
  discountPercent: number
  slaResponseHours: number | null
  approvalThreshold: number | null
  contractActive: boolean
  sites: CorporateSiteResponse[]
  pendingApprovals: number
  outstanding: number
}

// ── Counter/BranchOperationsDtos.cs
export interface BranchBoardResponse {
  branchId: string
  branchName: string
  generatedAt: string
  receivedToday: number
  readyToday: number
  deliveredToday: number
  stages: BranchBoardStageCount[]
  overdue: BranchBoardItem[]
  awaitingCustomer: BranchBoardItem[]
  readyNotCollected: BranchBoardItem[]
  onHoldByReason: BranchHoldCount[]
  onHold: BranchBoardItem[]
  abandonCandidates: BranchBoardItem[]
  transfersOutgoing: number
  transfersIncoming: number
}
export interface BranchBoardStageCount {
  stage: BranchBoardStage
  count: number
  days0To2: number
  days3To7: number
  over7Days: number
}
export interface BranchHoldCount {
  reason: HoldReason | null
  count: number
}
export interface BranchBoardItem {
  serviceItemId: string
  itemNumber: string | null
  code: string | null
  fulfillmentChannel: FulfillmentChannel
  deviceName: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  stage: BranchBoardStage
  stageSince: string | null
  daysInStage: number
  aging: AgingBucket
  customerName: string | null
  executorName: string | null
  promisedReadyAt: string | null
  isOverdue: boolean
  holdReason: HoldReason | null
  holdNote: string | null
  hoursWaiting: number | null
  daysWaiting: number | null
  storageFee: number | null
  canAbandon: boolean
}
export interface ProviderPauseItemRequest {
  holdReason?: HoldReason | null
  note?: string | null
  externalWorkshopName?: string | null
  externalCost?: number | null
}
export interface ItemHoldResponse {
  serviceItemId: string
  status: ServiceItemStatus
  statusBeforeHold: ServiceItemStatus | null
  holdReason: HoldReason | null
  holdNote: string | null
  externalWorkshopName: string | null
  externalCost: number | null
}
export interface CounterAbandonRequest {
  reason?: string | null
}
export interface CounterStorageWaiverRequest {
  reason: string
}
export interface CounterStorageResponse {
  readySince: string | null
  daysWaiting: number
  freeDays: number
  feePerDay: number | null
  chargeableDays: number
  amount: number
  waived: boolean
  waiverReason: string | null
  charged: number
  abandonAfterDays: number
  remindersSent: number
  canAbandon: boolean
  abandonedAt: string | null
  abandonReason: string | null
}
export interface CreateBranchTransferRequest {
  serviceItemId: string
  toBranchId: string
  courierExecutorId?: string | null
  reason?: string | null
}
export interface BranchTransferScanRequest {
  code?: string | null
  note?: string | null
}
export interface CancelBranchTransferRequest {
  reason: string
}
export interface BranchTransferListRequest extends PaginatedRequest {
  branchId?: string | null
  status?: BranchTransferStatus | null
  openOnly?: boolean
}
export interface BranchTransferResponse {
  id: string
  status: BranchTransferStatus
  serviceItemId: string
  itemNumber: string | null
  intakeNumber: string | null
  fulfillmentChannel: FulfillmentChannel
  serviceNameAr: string
  serviceNameEn: string
  devices: TransferDeviceResponse[]
  fromBranch: TransferBranchResponse
  toBranch: TransferBranchResponse
  courierExecutorId: string | null
  courierName: string | null
  reason: string | null
  stageBeforeTransit: DeviceCustodyStage
  requestedByName: string | null
  createdAt: string
  sentAt: string | null
  receivedAt: string | null
  receivedByName: string | null
  cancelledAt: string | null
  cancelReason: string | null
  availableActions: string[]
}
export interface TransferDeviceResponse {
  deviceId: string
  name: string
  brand: string | null
  model: string | null
  tagCode: string | null
  stage: DeviceCustodyStage
}
export interface TransferBranchResponse {
  id: string
  name: string
  code: string
  phone: string | null
  city: string | null
  district: string | null
  addressLine: string | null
  latitude: number | null
  longitude: number | null
}
export interface CounterWarrantyLookupRequest {
  phone?: string | null
  imei?: string | null
  code?: string | null
}
export interface CounterWarrantyLookupResponse {
  warranties: CounterWarrantyLookupItem[]
  history: CounterRepairHistoryItem[]
}
export interface CounterWarrantyLookupItem {
  warrantyId: string
  warrantyNumber: string
  status: WarrantyStatus
  startsAt: string
  endsAt: string
  daysRemaining: number
  inWarranty: boolean
  alreadyClaimed: boolean
  claimServiceItemId: string | null
  serviceItemId: string
  itemNumber: string | null
  intakeNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  canonicalServiceId: string
  deviceName: string | null
  brand: string | null
  model: string | null
  imei: string | null
  serialNumber: string | null
  branchName: string | null
  executorId: string | null
  executorName: string | null
  customerName: string
  customerPhone: string | null
  completedAt: string | null
  lines: CounterWarrantyLineItem[]
}
export interface CounterWarrantyLineItem {
  id: string
  description: string
  kind: WarrantyLineKind
  quantity: number
  warrantyDays: number
  startsAt: string
  endsAt: string
  daysRemaining: number
  claimable: boolean
  claimedAt: string | null
  claimServiceItemId: string | null
  partItemId: string | null
  sku: string | null
  supplierName: string | null
  batchRef: string | null
}
export interface CounterRepairHistoryItem {
  serviceItemId: string
  itemNumber: string | null
  intakeNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  deviceName: string | null
  imei: string | null
  status: ServiceItemStatus
  repairOutcome: RepairOutcome | null
  isRework: boolean
  reworkRootCause: ReworkRootCause | null
  executorName: string | null
  branchName: string | null
  finalAmount: number
  receivedAt: string
  handedOverAt: string | null
}
export interface CounterWarrantyClaimRequest {
  branchId: string
  description: string
  executorId?: string | null
  goodwill: boolean
  goodwillReason?: string | null
  goodwillAmount?: number | null
  accessories: IntakeAccessory[]
  accessoriesNote?: string | null
  conditions: IntakeCondition[]
  conditionNotes?: string | null
  powersOn?: PowersOnState | null
  lockCode?: string | null
  promisedReadyAt?: string | null
  lineIds: string[]
}
export interface CashCloseQuery {
  branchId: string
  date?: string | null
}
export interface CashClosePreviewResponse {
  branchId: string
  branchName: string
  businessDate: string
  expected: CashExpectedResponse
  payments: CashClosePaymentRow[]
  close: CashCloseResponse | null
  changedSinceClose: boolean
  canClose: boolean
  canReopen: boolean
}
export interface CashExpectedResponse {
  cash: number
  card: number
  bankTransfer: number
  total: number
  paymentsCount: number
}
export interface CashClosePaymentRow {
  paymentId: string
  paymentNumber: string
  method: PaymentMethod
  kind: CounterPaymentKind | null
  amount: number
  paidAt: string | null
  reference: string | null
  collectedByName: string | null
  serviceItemId: string | null
  itemNumber: string | null
  intakeNumber: string | null
}
export interface CloseCashRequest {
  branchId: string
  date?: string | null
  countedCash: number
  note?: string | null
}
export interface ReopenCashCloseRequest {
  reason: string
}
export interface CashCloseHistoryRequest extends PaginatedRequest {
  branchId?: string | null
  from?: string | null
  to?: string | null
}
export interface CashCloseResponse {
  id: string
  branchId: string
  branchName: string
  businessDate: string
  status: CashCloseStatus
  expected: CashExpectedResponse
  countedCash: number
  difference: number
  note: string | null
  closedByName: string | null
  closedAt: string
  reopenedAt: string | null
  reopenedByName: string | null
  reopenReason: string | null
  reopenCount: number
}
export interface CounterReportRequest {
  from?: string | null
  to?: string | null
  branchId?: string | null
  providerOrganizationId?: string | null
}
export interface CounterReportResponse {
  from: string
  to: string
  intakes: number
  reworkIntakes: number
  platformArrivals: number
  delivered: number
  averageTurnaroundHours: number | null
  firstTimeFixRate: number | null
  repaired: number
  reworkedAfterRepair: number
  quotationsDecided: number
  quotationsApproved: number
  quoteApprovalRate: number | null
  averageQuoteResponseHours: number | null
  revenue: CounterRevenueSplit
  discountsTotal: number
  discountsByUser: CounterDiscountByUser[]
  paymentsByMethod: CounterRevenueByMethod[]
  revenueByChannel: CounterRevenueByChannel[]
  storageFeesCharged: number
  storageFeesWaived: number
  abandoned: number
  reworkByTechnician: CounterTechnicianRework[]
  rootCauses: CounterRootCauseCount[]
  reworkInternalCost: number
  organizations: CounterOrganizationRow[]
  parts: CounterPartsReport | null
}
export interface CounterPartsReport {
  partsRevenue: number
  partsCost: number
  partsMargin: number
  partsMarginPercent: number | null
  topParts: CounterTopPart[]
  defectsByPart: CounterDefectRate[]
  defectsBySupplier: CounterDefectRate[]
  stockValueByBranch: CounterStockValue[]
  stockValueTotal: number
  lowStock: StockRowResponse[]
}
export interface CounterTopPart {
  partItemId: string
  sku: string
  nameAr: string
  nameEn: string
  quantity: number
  cost: number
  services: number
}
export interface CounterDefectRate {
  id: string | null
  name: string
  defective: number
  issued: number
  rate: number | null
}
export interface CounterStockValue {
  branchId: string
  branchName: string
  value: number
  parts: number
}
export interface CounterRevenueSplit {
  parts: number
  labor: number
  fees: number
  storageFees: number
  total: number
}
export interface CounterDiscountByUser {
  userId: string
  fullName: string
  count: number
  amount: number
}
export interface CounterRevenueByMethod {
  method: PaymentMethod
  count: number
  amount: number
}
export interface CounterRevenueByChannel {
  channel: FulfillmentChannel
  services: number
  revenue: number
}
export interface CounterTechnicianRework {
  executorId: string
  fullName: string
  repaired: number
  reworked: number
  reworkRate: number | null
}
export interface CounterRootCauseCount {
  rootCause: ReworkRootCause
  count: number
}
export interface CounterOrganizationRow {
  providerOrganizationId: string
  providerName: string
  intakes: number
  delivered: number
  revenue: number
  abandoned: number
}

// ── Counter/CounterDtos.cs
export interface CounterCustomerLookupResponse {
  phone: string
  found: boolean
  fullName: string | null
  devices: CounterCustomerDeviceResponse[]
  warranties: CounterCustomerWarrantyResponse[]
}
export interface CounterCustomerDeviceResponse {
  serviceItemId: string
  intakeNumber: string
  deviceName: string
  brand: string | null
  model: string | null
  imei: string | null
  serialNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  branchName: string
  receivedAt: string
}
export interface CounterCustomerWarrantyResponse {
  warrantyId: string
  warrantyNumber: string
  serviceItemId: string
  serviceNameAr: string
  serviceNameEn: string
  deviceName: string | null
  endsAt: string
}
export interface CreateCounterIntakeRequest {
  branchId: string
  customerPhone: string
  customerName?: string | null
  canonicalServiceId: string
  serviceIssueId?: string | null
  device: CounterDeviceRequest
  accessories: IntakeAccessory[]
  accessoriesNote?: string | null
  conditions: IntakeCondition[]
  conditionNotes?: string | null
  powersOn?: PowersOnState | null
  lockCode?: string | null
  estimateType?: IntakeEstimateType | null
  estimateMin?: number | null
  estimateMax?: number | null
  inspectionFee: number
  inspectionFeePaidNow: boolean
  deposit: number
  paymentMethod?: PaymentMethod | null
  paymentReference?: string | null
  promisedReadyAt?: string | null
  customerNotes?: string | null
}
export interface CounterDeviceRequest {
  name?: string | null
  brand?: string | null
  model?: string | null
  serialNumber?: string | null
  imei?: string | null
  issueDescription?: string | null
}
export interface PlatformDeviceIntakeRequest {
  accessories: IntakeAccessory[]
  accessoriesNote?: string | null
  conditions: IntakeCondition[]
  conditionNotes?: string | null
}
export interface CounterIntakeResponse {
  id: string
  deviceId: string
  kind: IntakeKind
  intakeNumber: string
  barcodeValue: string
  branchId: string
  branchName: string
  accessories: IntakeAccessory[]
  accessoriesNote: string | null
  conditions: IntakeCondition[]
  conditionNotes: string | null
  powersOn: PowersOnState | null
  hasLockCode: boolean
  estimateType: IntakeEstimateType | null
  estimateMin: number | null
  estimateMax: number | null
  inspectionFee: number
  deposit: number
  promisedReadyAt: string | null
  signatureUrl: string | null
  termsVersion: number | null
  receivedByName: string | null
  receivedAt: string
  photosCount: number
  isComplete: boolean
  discountAmount: number
  discountReason: string | null
  handedOverAt: string | null
  handoverProof: HandoverProof | null
  debtAmount: number
}
export interface CounterItemListRequest extends PaginatedRequest {
  branchId?: string | null
  tab?: CounterTab | null
  search?: string | null
}
export interface CounterItemSummaryResponse {
  serviceItemId: string
  intakeNumber: string | null
  itemNumber: string | null
  branchId: string
  branchName: string | null
  customerName: string
  customerPhone: string | null
  deviceName: string | null
  brand: string | null
  model: string | null
  imei: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  custodyStage: DeviceCustodyStage | null
  repairOutcome: RepairOutcome | null
  executorName: string | null
  promisedReadyAt: string | null
  receivedAt: string
  handedOverAt: string | null
  awaitingCustomer: boolean
  isReady: boolean
  isComplete: boolean
  isLate: boolean
  amountDue: number
  paid: number
  balance: number
}
export interface CounterTabCountsResponse {
  received: number
  inProgress: number
  awaitingCustomer: number
  ready: number
  delivered: number
  incomplete: number
}
export interface CounterItemDetailResponse {
  serviceItemId: string
  orderId: string
  itemNumber: string | null
  orderNumber: string | null
  status: ServiceItemStatus
  fulfillmentChannel: FulfillmentChannel
  repairOutcome: RepairOutcome | null
  canonicalServiceId: string
  serviceNameAr: string
  serviceNameEn: string
  customerDescription: string | null
  branchId: string | null
  branchName: string | null
  currentBranchId: string | null
  customer: CounterPartyResponse
  executor: CounterPartyResponse | null
  intake: CounterIntakeResponse | null
  devices: DeviceResponse[]
  photos: EvidenceResponse[]
  quotations: QuotationResponse[]
  pendingQuotation: QuotationResponse | null
  approvals: CustomerApprovalResponse[]
  money: CounterMoneyResponse
  payments: CounterPaymentResponse[]
  warranty: CounterWarrantyResponse | null
  timeline: TimelineEventResponse[]
  awaitingCustomer: boolean
  isReady: boolean
  availableActions: string[]
  publicReceiptUrl: string | null
  publicTrackingUrl: string | null
  whatsAppAutoSend: boolean
  whatsAppShareUrl: string | null
  whatsAppReadyUrl: string | null
  holdReason: HoldReason | null
  holdNote: string | null
  externalWorkshopName: string | null
  externalCost: number | null
  storage: CounterStorageResponse
  reworkOfServiceItemId: string | null
  reworkOfItemNumber: string | null
  reworkRootCause: ReworkRootCause | null
  internalCost: number | null
  openTransfer: BranchTransferResponse | null
  createdAt: string
}
export interface CounterPartyResponse {
  id: string
  fullName: string
  phone: string | null
}
export interface CounterMoneyResponse {
  amount: number
  discount: number
  amountDue: number
  storageFee: number
  paid: number
  balance: number
  debt: number
  maxDiscountPercent: number
}
export interface CounterPaymentResponse {
  id: string
  paymentNumber: string
  kind: CounterPaymentKind | null
  method: PaymentMethod
  amount: number
  reference: string | null
  collectedByName: string | null
  branchName: string | null
  paidAt: string | null
}
export interface CounterWarrantyResponse {
  id: string
  warrantyNumber: string
  startsAt: string
  endsAt: string
  status: WarrantyStatus
}
export interface CustomerApprovalResponse {
  id: string
  quotationId: string
  decision: CustomerApprovalDecision | null
  method: CustomerApprovalMethod
  callOutcome: CallOutcome | null
  recordedByName: string | null
  note: string | null
  at: string
}
export interface CounterCallLogRequest {
  outcome: CallOutcome
  note?: string | null
}
export interface CounterDecisionRequest {
  decision: CustomerApprovalDecision
  method: CustomerApprovalMethod
  callOutcome?: CallOutcome | null
  note?: string | null
}
export interface CounterPaymentRequest {
  method: PaymentMethod
  amount: number
  reference?: string | null
}
export interface CounterDiscountRequest {
  percent?: number | null
  amount?: number | null
  reason: string
}
export interface CounterHandoverRequest {
  code?: string | null
  allowDebt: boolean
  note?: string | null
}
export interface CounterShareLogRequest {
  document: string
  channel: string
}
export interface CreateFrontDeskRequest {
  fullName: string
  phone: string
  email?: string | null
  branchIds: string[]
}
export interface SetFrontDeskBranchesRequest {
  branchIds: string[]
}

// ── Counter/CounterSubscriptionDtos.cs
export interface CounterPlanResponse {
  id: string
  nameAr: string
  nameEn: string
  descriptionAr: string | null
  descriptionEn: string | null
  monthlyPrice: number
  yearlyPrice: number
  currency: string
  includedBranches: number
  extraBranchMonthlyPrice: number
  whatsAppMonthlyQuota: number
  trialDays: number
  graceDays: number
  sortOrder: number
}
export interface CounterPlanAdminResponse extends CounterPlanResponse {
  isActive: boolean
  liveSubscriptions: number
  createdAt: string
  updatedAt: string | null
}
export interface SaveCounterPlanRequest {
  nameAr: string
  nameEn: string
  descriptionAr?: string | null
  descriptionEn?: string | null
  monthlyPrice: number
  yearlyPrice: number
  includedBranches: number
  extraBranchMonthlyPrice: number
  whatsAppMonthlyQuota: number
  trialDays: number
  graceDays: number
  isActive: boolean
  sortOrder: number
}
export interface ProviderSubscriptionResponse {
  id: string
  plan: CounterPlanResponse
  billingCycle: SubscriptionBillingCycle
  status: ProviderSubscriptionStatus
  isLive: boolean
  startsAt: string
  trialEndsAt: string | null
  currentPeriodEndsAt: string
  graceEndsAt: string | null
  extraBranches: number
  allowedBranches: number
  cancelAtPeriodEnd: boolean
  autoPayFromWallet: boolean
  nextPlan: CounterPlanResponse | null
  nextBillingCycle: SubscriptionBillingCycle | null
  nextExtraBranches: number | null
  cancelledAt: string | null
  createdAt: string
}
export interface ProviderSubscriptionOverviewResponse {
  businessModel: ProviderBusinessModel
  pendingBusinessModel: ProviderBusinessModel | null
  counterModuleEnabled: boolean
  counterAvailable: boolean
  counterBlockedReason: string | null
  counterBranchesUsed: number
  counterBranchesAllowed: number | null
  whatsAppQuotaUsed: number
  whatsAppQuotaAllowed: number
  whatsAppQuotaUnlimited: boolean
  trialAvailable: boolean
  canSubscribe: boolean
  walletAvailableAmount: number | null
  subscription: ProviderSubscriptionResponse | null
  pendingInvoice: CounterInvoiceResponse | null
}
export interface StartCounterSubscriptionRequest {
  planId: string
  billingCycle: SubscriptionBillingCycle
  extraBranches: number
  startTrial: boolean
  autoPayFromWallet: boolean
}
export interface ChangeCounterSubscriptionRequest {
  planId: string
  billingCycle: SubscriptionBillingCycle
  extraBranches: number
}
export interface SetCounterAutoPayRequest {
  enabled: boolean
}
export interface CounterInvoiceResponse {
  id: string
  invoiceNumber: string
  subscriptionId: string
  planId: string
  planNameAr: string
  planNameEn: string
  billingCycle: SubscriptionBillingCycle
  extraBranches: number
  periodStart: string
  periodEnd: string
  amount: number
  currency: string
  status: SubscriptionInvoiceStatus
  paymentMethod: SubscriptionPaymentMethod | null
  paidAt: string | null
  reference: string | null
  receiptUrl: string | null
  proofSubmittedAt: string | null
  awaitingConfirmation: boolean
  notes: string | null
  cancellationReason: string | null
  createdAt: string
}
export interface CounterInvoiceAdminResponse extends CounterInvoiceResponse {
  providerOrganizationId: string
  organizationName: string
  recordedBy: string | null
}
export interface CounterInvoiceListRequest extends PaginatedRequest {
  status?: SubscriptionInvoiceStatus | null
}
export interface PayCounterInvoiceRequest {
  method: SubscriptionPaymentMethod
}
export interface SubmitTransferProofRequest {
  reference?: string | null
}
export interface AdminProviderSubscriptionResponse extends ProviderSubscriptionResponse {
  providerOrganizationId: string
  organizationName: string
  businessModel: ProviderBusinessModel
  isCurrent: boolean
  counterModuleEnabled: boolean
  counterBranchesUsed: number
  pendingInvoices: number
  pendingAmount: number
  awaitingConfirmation: boolean
}
export interface AdminProviderSubscriptionDetailResponse extends AdminProviderSubscriptionResponse {
  invoices: CounterInvoiceAdminResponse[]
  history: ProviderSubscriptionResponse[]
}
export interface AdminProviderSubscriptionListRequest extends PaginatedRequest {
  status?: ProviderSubscriptionStatus | null
  expiringWithinDays?: number | null
  providerOrganizationId?: string | null
  search?: string | null
  awaitingConfirmation?: boolean | null
  currentOnly?: boolean
}
export interface AdminCounterInvoiceListRequest extends PaginatedRequest {
  status?: SubscriptionInvoiceStatus | null
  awaitingConfirmation?: boolean | null
  providerOrganizationId?: string | null
}
export interface ConfirmCounterInvoiceRequest {
  reference?: string | null
  notes?: string | null
}
export interface CancelCounterInvoiceRequest {
  reason: string
}
export interface ExtendCounterSubscriptionRequest {
  days: number
  reason: string
}
export interface SetCounterSubscriptionStatusRequest {
  status: ProviderSubscriptionStatus
  reason: string
}
export interface GrantCounterSubscriptionRequest {
  providerOrganizationId: string
  planId: string
  billingCycle: SubscriptionBillingCycle
  extraBranches: number
  days: number
  reason: string
}

// ── Counter/CounterTrackingDtos.cs
export interface PublicTrackingResponse {
  shopName: string
  shopLogoUrl: string | null
  branch: PublicTrackingBranchResponse
  intakeNumber: string
  serviceNameAr: string
  serviceNameEn: string
  device: PublicTrackingDeviceResponse
  stage: TrackingStage
  repairOutcome: RepairOutcome | null
  customerFirstName: string | null
  customerPhoneMasked: string | null
  receivedAt: string
  promisedReadyAt: string | null
  isLate: boolean
  readyAt: string | null
  handedOverAt: string | null
  lastUpdateAt: string
  pendingQuotation: PublicTrackingQuotationResponse | null
  money: PublicTrackingMoneyResponse
  documents: PublicTrackingDocumentsResponse
  warranty: PublicTrackingWarrantyResponse | null
  lastDecision: CustomerApprovalDecision | null
  lastDecisionAt: string | null
}
export interface PublicTrackingBranchResponse {
  name: string
  phone: string | null
  whatsAppNumber: string | null
  city: string | null
  district: string | null
  addressLine: string | null
  latitude: number | null
  longitude: number | null
  mapUrl: string | null
  openingHours: PublicTrackingHoursResponse[]
  closedToday: boolean
}
export interface PublicTrackingHoursResponse {
  dayOfWeek: DayOfWeek
  opens: string | null
  closes: string | null
  isClosed: boolean
}
export interface PublicTrackingDeviceResponse {
  name: string
  brand: string | null
  model: string | null
  imeiMasked: string | null
  serialNumberMasked: string | null
  issue: string | null
}
export interface PublicTrackingQuotationResponse {
  id: string
  quotationNumber: string
  lines: PublicTrackingQuotationLineResponse[]
  subtotal: number
  discountAmount: number
  total: number
  amountIfApproved: number
  alreadyPaid: number
  remainingIfApproved: number
  amountIfRejected: number
  notes: string | null
  sentAt: string | null
  canAnswerOnline: boolean
}
export interface PublicTrackingQuotationLineResponse {
  description: string
  quantity: number
  unitPrice: number
  total: number
}
export interface PublicTrackingMoneyResponse {
  amount: number
  discount: number
  amountDue: number
  paid: number
  balance: number
  inspectionFee: number
  deposit: number
}
export interface PublicTrackingDocumentsResponse {
  receiptUrl: string
  invoiceUrl: string | null
  warrantyUrl: string | null
}
export interface PublicTrackingWarrantyResponse {
  warrantyNumber: string
  startsAt: string
  endsAt: string
  isActive: boolean
}
export interface PublicTrackingOtpResponse {
  channel: string
  phoneMasked: string | null
  codeLength: number
  expiresAt: string
  resendAvailableAt: string
}
export interface PublicTrackingDecisionRequest {
  otp: string
  decision: CustomerApprovalDecision
  reason?: string | null
}

// ── Counter/WhatsAppDtos.cs
export interface WhatsAppMessageResponse {
  id: string
  serviceItemId: string | null
  kind: WhatsAppTemplateKind
  template: string
  language: string
  toPhone: string
  sender: WhatsAppSenderKind
  status: WhatsAppMessageStatus
  skipReason: WhatsAppSkipReason | null
  error: string | null
  attempts: number
  nextAttemptAt: string | null
  createdAt: string
  sentAt: string | null
  deliveredAt: string | null
  readAt: string | null
  failedAt: string | null
  canResend: boolean
}
export interface WhatsAppAvailabilityResponse {
  globalEnabled: boolean
  branchAutoSend: boolean
  senderAvailable: boolean
  activeSender: WhatsAppSenderKind | null
  quotaUsed: number
  quotaAllowed: number
  quotaUnlimited: boolean
  autoSendActive: boolean
}
export interface CounterItemWhatsAppResponse {
  availability: WhatsAppAvailabilityResponse
  messages: WhatsAppMessageResponse[]
}
export interface ResendWhatsAppRequest {
  messageId?: string | null
  kind?: WhatsAppTemplateKind | null
}
export interface ProviderWhatsAppResponse {
  globalEnabled: boolean
  platformSenderConfigured: boolean
  platformDisplayPhone: string | null
  linked: boolean
  enabled: boolean
  disabledByAdmin: boolean
  adminNote: string | null
  verified: boolean
  verifiedAt: string | null
  phoneNumberId: string | null
  wabaId: string | null
  displayPhoneNumber: string | null
  accessTokenMasked: string | null
  hasAppSecret: boolean
  language: string
  webhookUrl: string | null
  webhookVerifyToken: string | null
  lastTestAt: string | null
  lastTestSucceeded: boolean | null
  lastTestError: string | null
  activeSender: WhatsAppSenderKind | null
  quotaUsed: number
  quotaAllowed: number
  quotaUnlimited: boolean
  branches: WhatsAppBranchResponse[]
}
export interface WhatsAppBranchResponse {
  branchId: string
  name: string
  counterEnabled: boolean
  autoSendWhatsApp: boolean
}
export interface SaveProviderWhatsAppRequest {
  phoneNumberId?: string | null
  wabaId?: string | null
  accessToken?: string | null
  appSecret?: string | null
  clearAppSecret: boolean
  language?: string | null
  enabled: boolean
}
export interface TestProviderWhatsAppRequest {
  toPhone?: string | null
}
export interface WhatsAppTemplateInfoResponse {
  kind: WhatsAppTemplateKind
  name: string
  language: string
  header: string | null
  bodyAr: string
  parameters: string[]
  buttonUrl: string | null
}
export interface WhatsAppAdminSettingsResponse {
  autoSendEnabled: boolean
  platformConfigured: boolean
  platformDisplayPhone: string | null
  platformPhoneNumberId: string | null
  apiVersion: string
  webhookConfigured: boolean
  webhookUrl: string | null
  trackingSiteBaseUrl: string | null
  templates: WhatsAppTemplateInfoResponse[]
  queuedCount: number
  sentThisMonth: number
  failedThisMonth: number
  skippedThisMonth: number
  updatedAt: string | null
  updatedByName: string | null
}
export interface UpdateWhatsAppSettingsRequest {
  autoSendEnabled: boolean
}
export interface AdminWhatsAppMessageListRequest extends PaginatedRequest {
  organizationId?: string | null
  serviceItemId?: string | null
  status?: WhatsAppMessageStatus | null
  kind?: WhatsAppTemplateKind | null
  sender?: WhatsAppSenderKind | null
  from?: string | null
  to?: string | null
}
export interface AdminWhatsAppMessageResponse extends WhatsAppMessageResponse {
  providerOrganizationId: string
  organizationName: string | null
  branchName: string | null
  itemNumber: string | null
  intakeNumber: string | null
}
export interface AdminProviderWhatsAppResponse {
  organizationId: string
  linked: boolean
  enabled: boolean
  verified: boolean
  verifiedAt: string | null
  disabledByAdmin: boolean
  adminNote: string | null
  displayPhoneNumber: string | null
  phoneNumberId: string | null
  wabaId: string | null
  activeSender: WhatsAppSenderKind | null
  quotaUsed: number
  quotaAllowed: number
  quotaUnlimited: boolean
}
export interface SetProviderWhatsAppLinkRequest {
  disabled: boolean
  note?: string | null
}

// ── Customers/AvailabilityAlertDtos.cs
export interface CreateAvailabilityAlertRequest {
  canonicalServiceId: string
  addressId?: string | null
}
export interface AvailabilityAlertListRequest extends PaginatedRequest {
  status?: AvailabilityAlertStatus | null
}
export interface AvailabilityAlertResponse {
  id: string
  canonicalServiceId: string
  serviceNameAr: string
  serviceNameEn: string
  addressId: string
  addressLabel: string | null
  city: string
  district: string | null
  status: AvailabilityAlertStatus
  source: AvailabilityAlertSource
  createdAt: string
  notifiedAt: string | null
}
export interface AvailabilityDemandRequest {
  city?: string | null
  from?: string | null
}
export interface AvailabilityDemandResponse {
  waitingAlerts: number
  customers: number
  notifiedAlerts: number
  rows: AvailabilityDemandRow[]
  districts: AvailabilityDemandDistrict[]
}
export interface AvailabilityDemandRow {
  city: string
  district: string | null
  canonicalServiceId: string
  serviceNameAr: string
  serviceNameEn: string
  waiting: number
  oldestAt: string
  newestAt: string
  latitude: number | null
  longitude: number | null
}
export interface AvailabilityDemandDistrict {
  city: string
  district: string | null
  waiting: number
  services: number
  latitude: number | null
  longitude: number | null
}

// ── Customers/CustomerAccountDtos.cs
export interface CustomerVerifyOtpRequest extends VerifyOtpRequest {
  preferredCulture?: string | null
}
export interface UpdateCustomerProfileRequest {
  fullName?: string | null
  email?: string | null
  preferredCulture?: string | null
}
export interface SaveAddressRequest {
  label: string
  city: string
  district?: string | null
  street?: string | null
  buildingNumber?: string | null
  apartmentNumber?: string | null
  notes?: string | null
  latitude?: number | null
  longitude?: number | null
  isDefault: boolean
}
export interface CustomerProfileResponse {
  id: string
  userId: string
  fullName: string
  phoneNumber: string | null
  email: string | null
  preferredCulture: string
  defaultAddressId: string | null
  completedOrdersCount: number
  avatarUrl: string | null
  canChangePhone: boolean
  createdAt: string
}
export interface ConfirmPhoneChangeRequest {
  phoneNumber: string
  code: string
}
export interface CustomerAddressResponse {
  id: string
  label: string
  city: string
  district: string | null
  street: string | null
  buildingNumber: string | null
  apartmentNumber: string | null
  notes: string | null
  latitude: number | null
  longitude: number | null
  isDefault: boolean
  corporateSiteId: string | null
  createdAt: string
}

// ── Customers/CustomerCartDtos.cs
export interface AddCartItemRequest {
  canonicalServiceId: string
  serviceIssueId?: string | null
  customerDescription?: string | null
  dynamicFields?: Record<string, unknown> | null
  devices?: DeviceRequest[] | null
  smartRequestId?: string | null
  assistantMediaIds?: string[] | null
}
export interface BulkAddCartItemsRequest {
  items: AddCartItemRequest[]
}
export interface UpdateCartItemRequest {
  serviceIssueId?: string | null
  customerDescription?: string | null
  dynamicFields?: Record<string, unknown> | null
  devices?: DeviceRequest[] | null
}
export interface CartMediaRequest {
  caption?: string | null
}
export interface CartResponse {
  orderId: string
  status: ParentOrderStatus
  source: OrderSource
  currency: string
  subtotal: number
  discountTotal: number
  total: number
  items: CartItemResponse[]
}
export interface CartItemResponse {
  id: string
  sequence: number
  canonicalServiceId: string
  serviceCode: string | null
  serviceNameAr: string
  serviceNameEn: string
  categoryId: string
  subcategoryId: string
  serviceIssueId: string | null
  issueNameAr: string | null
  issueNameEn: string | null
  executionMode: ExecutionMode
  pricingType: PricingType
  baseAmount: number
  unitPrice: number | null
  pricedQuantity: number | null
  catalogPrice: number | null
  priceAdjustments: PriceAdjustmentResponse[]
  priceUnitAr: string | null
  priceUnitEn: string | null
  priceOnQuote: boolean
  estimatedMinPrice: number | null
  estimatedMaxPrice: number | null
  estimatedPriceUnitAr: string | null
  estimatedPriceUnitEn: string | null
  estimatedQuantity: number | null
  customerDescription: string | null
  dynamicFields: Record<string, unknown>
  dynamicFieldLabels: Record<string, string>
  devices: DeviceResponse[]
  mediaCount: number
}

// ── Customers/CustomerCheckoutDtos.cs
export interface CheckoutRequest {
  addressId: string
  paymentMethod?: PaymentMethod | null
  preferredStart?: string | null
  preferredEnd?: string | null
  customerNotes?: string | null
  couponCode?: string | null
  useCredit: boolean
  emergency: boolean
}
export interface RetryPaymentRequest {
  paymentMethod: PaymentMethod
}
export interface CheckoutSummaryResponse {
  orderId: string | null
  currency: string
  subtotal: number
  discountTotal: number
  total: number
  hasPriceOnQuoteItems: boolean
  items: CheckoutSummaryItemResponse[]
  addresses: CustomerAddressResponse[]
  defaultAddressId: string | null
  paymentMethods: PaymentMethod[]
  earliestScheduleDate: string
  creditBalance: number
  maxCreditPercent: number
}
export interface CheckoutSummaryItemResponse {
  id: string
  sequence: number
  serviceNameAr: string
  serviceNameEn: string
  pricingType: PricingType
  baseAmount: number
  unitPrice: number | null
  pricedQuantity: number | null
  catalogPrice: number | null
  priceAdjustments: PriceAdjustmentResponse[]
  priceOnQuote: boolean
  deviceCount: number
}
export interface CartPriceAdjustmentsRequest {
  addressId: string
  preferredStart?: string | null
}
export interface CartPriceAdjustmentsResponse {
  currency: string
  areaPercent: number
  windowPercent: number
  totalAdjustment: number
  items: CartItemPriceAdjustment[]
}
export interface CartItemPriceAdjustment {
  itemId: string
  baseAmount: number
  areaUnitPrice: number | null
  priceAreaName: string | null
  areaPercent: number
  areaAdjustment: number
  peakSurcharge: number
  offPeakDiscount: number
  amount: number
}

// ── Customers/CustomerFinancialRecordDtos.cs
export interface FinancialRecordRequest extends PaginatedRequest {
}
export interface FinancialRecordResponse {
  currency: string
  totalPaid: number
  totalRefunded: number
  totalDiscounts: number
  totalExtraCosts: number
  totalDue: number
  entries: PaginatedResponse<FinancialRecordEntryResponse>
}
export interface FinancialRecordEntryResponse {
  kind: FinancialRecordKind
  id: string
  number: string | null
  titleAr: string
  titleEn: string
  otherServicesCount: number
  date: string
  currency: string
  total: number
  paidAmount: number
  refundedAmount: number
  dueAmount: number
  discountAmount: number
  coveredAmount: number
  extraCosts: number
  extraReasons: string[]
  method: PaymentMethod | null
  stage: CustomerPaymentStage
  payments: FinancialPaymentResponse[]
}
export interface FinancialPaymentResponse {
  number: string | null
  method: PaymentMethod
  status: PaymentStatus
  amount: number
  date: string
  paidAt: string | null
}
export interface PostServiceOfferResponse {
  serviceNameAr: string
  serviceNameEn: string
  plan: SubscriptionPlanResponse
}

// ── Customers/CustomerInvoiceDtos.cs
export interface InvoiceResponse {
  invoiceNumber: string
  orderId: string
  orderNumber: string | null
  issuedAt: string
  currency: string
  isTaxInvoice: boolean
  noticeAr: string
  noticeEn: string
  customerName: string
  address: OrderAddressResponse
  lines: InvoiceLineResponse[]
  subtotal: number
  discountTotal: number
  couponCode: string | null
  couponDiscount: number
  creditUsed: number
  total: number
  paymentMethod: PaymentMethod | null
  paymentStatus: PaymentStatus
  paidAt: string | null
  paidAmount: number
  refundedAmount: number
  amountDue: number
}
export interface InvoiceLineResponse {
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  providerNameAr: string | null
  providerNameEn: string | null
  status: ServiceItemStatus
  pricingType: PricingType
  inspectionFee: number | null
  quotedAmount: number | null
  amount: number
  coveredAmount: number
  promotionAmount: number
  refundedAmount: number
  isBilled: boolean
}

// ── Customers/CustomerOrderDtos.cs
export interface CustomerOrderListRequest extends PaginatedRequest {
  status?: ParentOrderStatus | null
}
export interface QuotationDecisionRequest {
  note?: string | null
  paymentMethod?: PaymentMethod | null
}
export interface RejectQuotationRequest {
  note: string
}
export interface RequestDeviceReturnRequest {
  note?: string | null
}
export interface ConfirmCompletionRequest {
  note?: string | null
}
export interface CancelRequest {
  reason: string
}
export interface RescheduleRequest {
  preferredStart: string
  preferredEnd: string
}
export interface OrderSummaryResponse {
  id: string
  orderNumber: string | null
  status: ParentOrderStatus
  source: OrderSource
  paymentStatus: PaymentStatus
  paymentMethod: PaymentMethod | null
  currency: string
  total: number
  itemCount: number
  createdAt: string
  items: OrderItemBriefResponse[]
}
export interface OrderItemBriefResponse {
  id: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  serviceId: string | null
  serviceCode: string | null
  serviceImageUrl: string | null
  status: ServiceItemStatus
  fulfillmentChannel: FulfillmentChannel
  executionMode: ExecutionMode
  isManagedByShop: boolean
  isEmergency: boolean
}
export interface OrderPaymentSummaryResponse {
  method: PaymentMethod | null
  status: PaymentStatus
  paidAmount: number
  refundedAmount: number
  paidAt: string | null
  stage: CustomerPaymentStage
  dueAmount: number
}
export interface OrderDetailResponse {
  id: string
  orderNumber: string | null
  status: ParentOrderStatus
  source: OrderSource
  address: OrderAddressResponse
  currency: string
  subtotal: number
  discountTotal: number
  couponCode: string | null
  couponDiscount: number
  creditUsed: number
  total: number
  payment: OrderPaymentSummaryResponse
  customerNotes: string | null
  createdAt: string
  checkedOutAt: string | null
  completedAt: string | null
  cancelledAt: string | null
  cancelledBy: CancellationInitiator | null
  cancellationReason: string | null
  canCancel: boolean
  itemsCount: number
  completedItemsCount: number
  items: ServiceItemCustomerView[]
}
export interface ServiceItemCustomerView {
  emergency: EmergencyItemInfo | null
  peakSurcharge: number
  offPeakDiscount: number
  areaPercent: number
  areaAdjustment: number
  id: string
  fulfillmentChannel: FulfillmentChannel
  isManagedByShop: boolean
  branchId: string | null
  branchName: string | null
  branchPhone: string | null
  branchAddress: string | null
  repairOutcome: RepairOutcome | null
  orderId: string
  orderNumber: string | null
  itemNumber: string | null
  sequence: number
  serviceNameAr: string
  serviceNameEn: string
  serviceId: string | null
  serviceCode: string | null
  serviceImageUrl: string | null
  issueNameAr: string | null
  issueNameEn: string | null
  executionMode: ExecutionMode
  pricingType: PricingType
  includedWithProduct: boolean
  canCall: boolean
  status: ServiceItemStatus
  scheduledStart: string | null
  scheduledEnd: string | null
  baseAmount: number
  unitPrice: number | null
  pricedQuantity: number | null
  catalogPrice: number | null
  priceAdjustments: PriceAdjustmentResponse[]
  quotedAmount: number | null
  finalAmount: number
  refundedAmount: number
  coveredAmount: number
  promotionAmount: number
  customerPays: number
  subscriptionId: string | null
  subscriptionVisitIncluded: boolean
  pendingQuotationCoveredAmount: number | null
  pendingQuotationEffect: QuotationEffect | null
  pendingQuotationResultingAmount: number | null
  inspectionFee: number
  declineFee: number
  cancellationFee: number | null
  canRequestDeviceReturn: boolean
  deviceReturnFee: number | null
  homeInspectionId: string | null
  provider: LookupResponse | null
  executor: PersonLookupResponse | null
  devices: DeviceResponse[]
  pendingQuotation: QuotationResponse | null
  customerDescription: string | null
  completionNotes: string | null
  hasReview: boolean
  warrantyId: string | null
  acceptedAt: string | null
  enRouteAt: string | null
  arrivedAt: string | null
  startedAt: string | null
  executorCompletedAt: string | null
  customerConfirmedAt: string | null
  completedAt: string | null
  cancelledAt: string | null
  cancelledBy: CancellationInitiator | null
  cancellationReason: string | null
  canCancel: boolean
  canConfirm: boolean
  canReview: boolean
  canReschedule: boolean
  cancelBlockedReason: string | null
  canRequestRefund: boolean
  hasOpenRefund: boolean
  hasOpenDispute: boolean
  destination: string | null
  pickupPlace: string | null
  goodsPickedUpAt: string | null
  goodsDeliveredAt: string | null
  createdAt: string
}
export interface ServiceItemCustomerDetailResponse {
  item: ServiceItemCustomerView
  timeline: TimelineEventResponse[]
  evidence: EvidenceResponse[]
  quotations: QuotationResponse[]
  schedules: ScheduleResponse[]
  workflow: ExecutionStepResponse[]
  crew: CrewMemberResponse[]
}
export interface ServiceItemTrackingResponse {
  serviceItemId: string
  status: ServiceItemStatus
  isLive: boolean
  executorName: string | null
  latitude: number | null
  longitude: number | null
  locationUpdatedAt: string | null
  destinationLatitude: number | null
  destinationLongitude: number | null
  distanceKm: number | null
  etaMinutes: number | null
  enRouteAt: string | null
  refreshSeconds: number
}
export interface OrderTimelineEventResponse {
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  event: TimelineEventResponse
}

// ── Customers/CustomerScheduleDtos.cs
export interface ScheduleSlotsRequest {
  addressId: string
  from?: string | null
  days: number
}
export interface ScheduleDayResponse {
  date: string
  slots: ScheduleSlotResponse[]
}
export interface ScheduleSlotResponse {
  start: string
  end: string
  isAvailable: boolean
  reason: string | null
  isPeak: boolean
  peakPercent: number
  isOffPeak: boolean
  offPeakPercent: number
}

// ── Customers/CustomerServiceHistoryDtos.cs
export interface CustomerServiceHistoryItem {
  orderId: string
  serviceItemId: string
  itemNumber: string | null
  canonicalServiceId: string
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  date: string
  addressLabel: string | null
  district: string | null
  devices: CustomerServiceHistoryDevice[]
  warranty: CustomerServiceHistoryWarranty | null
}
export interface CustomerServiceHistoryDevice {
  name: string
  brand: string | null
  model: string | null
}
export interface CustomerServiceHistoryWarranty {
  warrantyId: string
  warrantyNumber: string
  status: WarrantyStatus
  endsAt: string
}

// ── Executors/ExecutorAiDtos.cs
export interface SuggestQuotationRequest {
  findings?: string | null
}
export interface QuotationSuggestionResponse {
  source: string
  lines: SuggestedQuotationLine[]
  summary: string | null
  checks: string[]
  estimatedTotal: number
}
export interface SuggestedQuotationLine {
  priceItemId: string
  code: string
  nameAr: string
  nameEn: string
  itemType: PriceItemType
  quantity: number
  unitPrice: number
  maxUnitPrice: number | null
  reason: string | null
}
export interface JobBriefResponse {
  serviceItemId: string
  text: string
  source: string
  createdAt: string
}

// ── Executors/ExecutorEarningsDtos.cs
export interface ExecutorSettlementListRequest extends PaginatedRequest {
  status?: SettlementStatus | null
}
export interface EarningsItemListRequest extends PaginatedRequest {
  settled?: boolean | null
  completedFrom?: string | null
  completedTo?: string | null
}
export interface EarningsSummaryResponse {
  completedItemsThisMonth: number
  deliveredAmountThisMonth: number
  completedItemsAllTime: number
  deliveredAmountAllTime: number
  pendingNetAmount: number
  unsettledItemsCount: number
  unsettledAmount: number
  cashHeldItemsCount: number
  cashHeldAmount: number
  paidNetAmount: number
  lastSettlementAt: string | null
  lastPaidAt: string | null
}
export interface ExecutorSettlementLineResponse {
  id: string
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  grossAmount: number
  commissionAmount: number
  netAmount: number
}
export interface ExecutorSettlementResponse {
  id: string
  settlementNumber: string
  periodStart: string
  periodEnd: string
  grossAmount: number
  commissionAmount: number
  netAmount: number
  status: SettlementStatus
  paidAt: string | null
  paymentReference: string | null
  createdAt: string
  lines: ExecutorSettlementLineResponse[]
}
export interface EarningsItemResponse {
  id: string
  itemNumber: string | null
  orderNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  finalAmount: number
  completedAt: string | null
  settled: boolean
  settlementNumber: string | null
}

// ── Executors/ExecutorEvidenceDtos.cs
export interface UploadEvidenceRequest {
  stage: EvidenceStage
  deviceId?: string | null
  caption?: string | null
}

// ── Executors/ExecutorJobDtos.cs
export interface UpdateAvailabilityRequest {
  availability: ExecutorAvailability
}
export interface UpdateLocationRequest {
  latitude: number
  longitude: number
}
export interface JobListRequest extends PaginatedRequest {
  status?: ServiceItemStatus[] | null
  scheduledFrom?: string | null
  scheduledTo?: string | null
}
export interface AcceptJobRequest {
  note?: string | null
}
export interface RejectJobRequest {
  note: string
}
export interface ArriveRequest {
  latitude?: number | null
  longitude?: number | null
  confirmFarArrival: boolean
}
export interface ConfirmDropOffRequest {
  latitude?: number | null
  longitude?: number | null
  confirmFarDropOff: boolean
}
export interface PauseJobRequest {
  reason: string
  holdReason?: HoldReason | null
  externalWorkshopName?: string | null
  externalCost?: number | null
}
export interface UpdateDiagnosisRequest {
  diagnosisNotes: string
}
export interface CompleteJobRequest {
  completionNotes?: string | null
  collectedCash?: boolean | null
  testResult?: string | null
  reworkRootCause?: ReworkRootCause | null
  internalCost?: number | null
}
export interface RequestConfirmationRequest {
  collectedCash?: boolean | null
  reworkRootCause?: ReworkRootCause | null
  internalCost?: number | null
}
export interface CloseAfterInspectionRequest {
  collectedCash?: boolean | null
  notes?: string | null
  reworkRootCause?: ReworkRootCause | null
  internalCost?: number | null
  notRepairable: boolean
}
export interface ExecutorProfileResponse {
  id: string
  fullName: string
  phone: string | null
  organization: LookupResponse
  availability: ExecutorAvailability
  canRepair: boolean
  canDeliver: boolean
  maxConcurrentJobs: number
  activeJobs: number
  capabilities: LookupResponse[]
  averageRating: number
  ratingsCount: number
  completedItemsCount: number
}
export interface JobSummaryResponse {
  emergency: EmergencyItemInfo | null
  emergencyAcceptBy: string | null
  id: string
  itemNumber: string | null
  orderNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  issueNameAr: string | null
  issueNameEn: string | null
  executionMode: ExecutionMode
  status: ServiceItemStatus
  scheduledStart: string | null
  scheduledEnd: string | null
  city: string | null
  district: string | null
  customerFirstName: string | null
  deviceCount: number
  amount: number
  coveredAmount: number
  customerPays: number
  assignedAt: string | null
  responseDueAt: string | null
  maxQuoteTotal: number | null
  maxDiscountPercent: number
  requiresQuotation: boolean
  hasPendingQuotation: boolean
  destination: string | null
  isStoreDelivery: boolean
  isCrewMember: boolean
  crewSize: number
  goodsPickedUpAt: string | null
  fulfillmentChannel: FulfillmentChannel
  branchName: string | null
  intakeNumber: string | null
  journey: JobJourneyResponse | null
}
export interface JobJourneyResponse {
  kind: JobJourneyKind
  steps: JobJourneyStepResponse[]
  currentStep: JobJourneyStep | null
  stepNumber: number
  stepCount: number
  waitingOnCustomer: boolean
}
export interface JobJourneyStepResponse {
  step: JobJourneyStep
  state: JobJourneyStepState
}
export interface RecordTestResultRequest {
  testResult: string
}
export interface JobCustomerResponse {
  fullName: string
  phone: string | null
  address: OrderAddressResponse
  notes: string | null
}
export interface JobServiceConfigResponse {
  requiresBeforeEvidence: boolean
  requiresAfterEvidence: boolean
  requiresCustomerConfirmation: boolean
  pricingType: PricingType
  basePrice: number | null
  warrantyDays: number | null
  estimatedDurationMinutes: number | null
}
export interface EvidenceGroupResponse {
  stage: EvidenceStage
  items: EvidenceResponse[]
}
export interface JobDetailResponse extends JobSummaryResponse {
  requiresHomeInspection: boolean
  canCall: boolean
  requiresHoldReason: boolean
  holdReason: HoldReason | null
  holdNote: string | null
  externalWorkshopName: string | null
  externalCost: number | null
  isRework: boolean
  reworkOfItemNumber: string | null
  requiresRootCause: boolean
  reworkRootCause: ReworkRootCause | null
  internalCost: number | null
  quotationEffect: QuotationEffect
  inspectionFee: number
  declineFee: number
  paymentMethod: PaymentMethod | null
  requiresCashCollection: boolean
  requiresTestResult: boolean
  testResult: string | null
  cashCollectedAt: string | null
  startedAt: string | null
  crew: CrewMemberResponse[]
  isCrewMember: boolean
  canManageCrew: boolean
  canRateCrew: boolean
  goodsPickedUpAt: string | null
  goodsDeliveredAt: string | null
  destination: string | null
  isStoreDelivery: boolean
  pickupPlace: string | null
  pickupLatitude: number | null
  pickupLongitude: number | null
  pickupStops: StorePickupStopResponse[]
  cancellationReason: string | null
  cancelledBy: CancellationInitiator | null
  cancelledAt: string | null
  customer: JobCustomerResponse
  dynamicFields: Record<string, unknown> | null
  dynamicFieldLabels: Record<string, string>
  customerDescription: string | null
  completionNotes: string | null
  isMarketplace: boolean
  statusBeforeHold: ServiceItemStatus | null
  devices: DeviceResponse[]
  serviceConfig: JobServiceConfigResponse
  workflow: ExecutionStepResponse[]
  timeline: TimelineEventResponse[]
  evidence: EvidenceGroupResponse[]
  quotations: QuotationResponse[]
  currentQuotation: QuotationResponse | null
  customerRequestMedia: EvidenceResponse[]
  availableActions: string[]
}

// ── Executors/ExecutorQuotationDtos.cs
export interface QuotationLineRequest {
  catalogPriceItemId?: string | null
  description?: string | null
  itemType?: PriceItemType | null
  quantity: number
  unitPrice?: number | null
  partItemId?: string | null
  warrantyDays?: number | null
}
export interface SaveQuotationRequest {
  notes?: string | null
  increaseReason?: string | null
  discountAmount: number
  expiresInHours: number
  items: QuotationLineRequest[]
}

// ── Executors/ExecutorScanDtos.cs
export interface ScanResultResponse {
  serviceItemId: string
  code: string
  intakeNumber: string | null
  tagCode: string | null
  deviceName: string | null
  brand: string | null
  model: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  fulfillmentChannel: FulfillmentChannel
  branchName: string | null
  isMine: boolean
  canClaim: boolean
}
export interface LockCodeResponse {
  deviceId: string
  lockCode: string
}

// ── Executors/TrackingDtos.cs
export interface ServiceTrackingResponse {
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  itemStatus: ServiceItemStatus
  executionMode: ExecutionMode
  expectedReadyAt: string | null
  lastUpdateAt: string | null
  handoverCode: string | null
  handoverCodePurpose: string | null
  hasCustody: boolean
  devices: TrackedDevice[]
  updates: ProgressUpdateResponse[]
  legs: LegResponse[]
  allowedUpdateKinds: ProgressUpdateKind[]
}
export interface TrackedDevice {
  deviceId: string
  name: string
  brand: string | null
  model: string | null
  tagCode: string | null
  stage: DeviceCustodyStage
  holderName: string | null
  stageAt: string | null
  nextStages: DeviceCustodyStage[]
  events: CustodyEventResponse[]
}
export interface CustodyEventResponse {
  id: string
  stage: DeviceCustodyStage
  actorName: string
  photoUrl: string | null
  note: string | null
  codeVerified: boolean
  createdAt: string
}
export interface ProgressUpdateResponse {
  id: string
  kind: ProgressUpdateKind
  note: string | null
  photoUrl: string | null
  expectedReadyAt: string | null
  authorSide: ConversationSide
  authorName: string
  createdAt: string
}
export interface LegResponse {
  id: string
  type: ServiceItemLegType
  status: ServiceItemLegStatus
  executorId: string
  executorName: string
  scheduledStart: string | null
  scheduledEnd: string | null
  completedAt: string | null
}
export interface PostProgressUpdateRequest {
  kind: ProgressUpdateKind
  note?: string | null
  expectedReadyAt?: string | null
}
export interface MoveDeviceRequest {
  stage: DeviceCustodyStage
  code?: string | null
  note?: string | null
  latitude?: number | null
  longitude?: number | null
  branchId?: string | null
}
export interface PlanLegRequest {
  type: ServiceItemLegType
  executorId: string
  scheduledStart?: string | null
  scheduledEnd?: string | null
}
export interface MyLegResponse extends LegResponse {
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  customerFirstName: string | null
  city: string | null
  district: string | null
  addressText: string | null
  latitude: number | null
  longitude: number | null
  devicesCount: number
  devices: TrackedDevice[]
}
export interface WorkshopBoardRequest {
  stage?: DeviceCustodyStage | null
  branchId?: string | null
}
export interface WorkshopBoardResponse {
  counts: WorkshopStageCount[]
  devices: WorkshopDevice[]
}
export interface WorkshopStageCount {
  stage: DeviceCustodyStage
  count: number
}
export interface WorkshopDevice {
  deviceId: string
  name: string
  brand: string | null
  model: string | null
  tagCode: string | null
  stage: DeviceCustodyStage
  stageAt: string | null
  holderName: string | null
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  itemStatus: ServiceItemStatus
  technicianName: string | null
  expectedReadyAt: string | null
  lastUpdateAt: string | null
  branchId: string | null
  branchName: string | null
  needsUpdate: boolean
  needsReturnTrip: boolean
  daysInStage: number | null
  aging: AgingBucket | null
  isOverdue: boolean
  holdReason: HoldReason | null
  fulfillmentChannel: FulfillmentChannel | null
}
export interface SetExecutorRolesRequest {
  canRepair: boolean
  canDeliver: boolean
}

// ── Finance/AccountingDtos.cs
export interface AccountingPeriodRequest {
  from?: string | null
  to?: string | null
  format?: string | null
  layout?: string | null
}
export interface AccountingAccountResponse {
  code: string
  name: string
  externalCode: string | null
  externalName: string | null
  updatedAt: string | null
}
export interface SaveAccountingAccountsRequest {
  accounts: AccountingAccountMapItem[]
}
export interface AccountingAccountMapItem {
  code: string
  externalCode: string | null
  externalName: string | null
}
export interface VatSummaryResponse {
  from: string
  to: string
  vatPercent: number
  customerPayments: number
  refunds: number
  netCollected: number
  vatInCollected: number
  commission: number
  vatOnCommission: number
  promotions: number
  subscriptionCoverage: number
  months: VatMonthResponse[]
}
export interface VatMonthResponse {
  month: string
  netCollected: number
  commission: number
  vatOnCommission: number
}
export interface PayoutCandidateResponse {
  settlementId: string
  settlementNumber: string
  providerOrganizationId: string
  providerName: string
  amount: number
  periodStart: string
  periodEnd: string
  bankName: string | null
  iban: string | null
  accountHolderName: string | null
  canPay: boolean
  problem: string | null
}
export interface CreatePayoutBatchRequest {
  settlementIds: string[]
  notes?: string | null
}
export interface MarkPayoutBatchPaidRequest {
  bankReference: string
}
export interface PayoutBatchResponse {
  id: string
  number: string
  status: PayoutBatchStatus
  totalAmount: number
  itemsCount: number
  notes: string | null
  bankReference: string | null
  createdByName: string | null
  createdAt: string
  paidAt: string | null
  cancelledAt: string | null
}
export interface PayoutBatchDetailResponse extends PayoutBatchResponse {
  items: PayoutBatchItemResponse[]
}
export interface PayoutBatchItemResponse {
  settlementId: string
  settlementNumber: string
  settlementStatus: SettlementStatus
  providerOrganizationId: string
  providerName: string
  amount: number
  bankName: string
  iban: string
  accountHolderName: string
}

// ── Finance/PaymentDtos.cs
export interface PaymentListRequest extends PaginatedRequest {
  status?: PaymentStatus | null
  method?: PaymentMethod | null
  orderNumber?: string | null
  from?: string | null
  to?: string | null
}
export interface MarkPaymentPaidRequest {
  reference?: string | null
  note?: string | null
}
export interface PaymentSummaryResponse {
  totalCount: number
  totalAmount: number
  refundedAmount: number
  byStatus: PaymentStatusTotal[]
}
export interface PaymentStatusTotal {
  status: PaymentStatus
  count: number
  amount: number
}
export interface PaymentResponse {
  id: string
  paymentNumber: string
  parentOrderId: string
  orderNumber: string | null
  customerName: string
  method: PaymentMethod
  status: PaymentStatus
  amount: number
  currency: string
  refundedAmount: number
  gatewayReference: string | null
  failureReason: string | null
  paidAt: string | null
  createdAt: string
}

// ── Finance/PolicyChargeDtos.cs
export interface CustomerChargeResponse {
  id: string
  kind: CustomerChargeKind
  status: CustomerChargeStatus
  amount: number
  customerId: string
  customerUserId: string
  customerName: string
  customerPhone: string | null
  parentOrderId: string
  orderNumber: string | null
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  providerOrganizationId: string | null
  providerName: string | null
  providerShareAmount: number
  createdAt: string
  settledAt: string | null
  settledByName: string | null
  note: string | null
}
export interface MyChargeResponse {
  id: string
  kind: CustomerChargeKind
  status: CustomerChargeStatus
  amount: number
  parentOrderId: string
  orderNumber: string | null
  serviceItemId: string
  serviceNameAr: string
  serviceNameEn: string
  createdAt: string
}
export interface MyChargesResponse {
  dueAmount: number
  items: MyChargeResponse[]
}
export interface SettleChargeRequest {
  note?: string | null
}
export interface ProviderPenaltyResponse {
  id: string
  kind: ProviderPenaltyKind
  status: ProviderPenaltyStatus
  providerOrganizationId: string
  providerName: string
  executorId: string | null
  executorName: string | null
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  lateMinutes: number
  suggestedAmount: number
  amount: number | null
  createdAt: string
  decidedAt: string | null
  decidedByName: string | null
  note: string | null
}
export interface ApplyPenaltyRequest {
  amount?: number | null
  note?: string | null
}

// ── Finance/RefundDtos.cs
export interface RefundListRequest extends PaginatedRequest {
  status?: RefundStatus | null
  orderNumber?: string | null
}
export interface CustomerRefundListRequest extends PaginatedRequest {
  status?: RefundStatus | null
}
export interface CreateRefundRequest {
  parentOrderId: string
  serviceItemId?: string | null
  amount: number
  reason: string
}
export interface ApproveRefundRequest {
  notes?: string | null
}
export interface RejectRefundRequest {
  notes: string
}
export interface RequestItemRefundRequest {
  reason: string
}
export interface RefundResponse {
  id: string
  refundNumber: string
  parentOrderId: string
  orderNumber: string | null
  serviceItemId: string | null
  itemNumber: string | null
  serviceNameAr: string | null
  serviceNameEn: string | null
  paymentId: string | null
  paymentNumber: string | null
  paymentMethod: PaymentMethod | null
  amount: number
  reason: string
  status: RefundStatus
  reviewNotes: string | null
  gatewayReference: string | null
  processedAt: string | null
  createdAt: string
}

// ── Finance/SettlementDtos.cs
export interface GenerateSettlementsRequest {
  periodStart: string
  periodEnd: string
  providerOrganizationId?: string | null
  includeExecutorSettlements: boolean
}
export interface SettlementPreviewRequest {
  periodStart: string
  periodEnd: string
  providerOrganizationId?: string | null
}
export interface SettlementListRequest extends PaginatedRequest {
  status?: SettlementStatus | null
  providerOrganizationId?: string | null
  partyType?: SettlementPartyType | null
  periodFrom?: string | null
  periodTo?: string | null
}
export interface ProviderSettlementListRequest extends PaginatedRequest {
  status?: SettlementStatus | null
  partyType?: SettlementPartyType | null
}
export interface HoldSettlementRequest {
  notes: string
}
export interface MarkSettlementPaidRequest {
  paymentReference: string
  notes?: string | null
}
export interface SettlementResponse {
  id: string
  settlementNumber: string
  partyType: SettlementPartyType
  providerOrganizationId: string
  providerName: string
  executorId: string | null
  executorName: string | null
  periodStart: string
  periodEnd: string
  grossAmount: number
  commissionAmount: number
  deductionsAmount: number
  netAmount: number
  status: SettlementStatus
  linesCount: number
  approvedAt: string | null
  paidAt: string | null
  paymentReference: string | null
  notes: string | null
  createdAt: string
}
export interface SettlementLineResponse {
  id: string
  serviceItemId: string
  itemNumber: string | null
  orderNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  executorName: string | null
  completedAt: string | null
  grossAmount: number
  commissionAmount: number
  netAmount: number
}
export interface SettlementDetailResponse extends SettlementResponse {
  lines: SettlementLineResponse[]
}
export interface SettlementPreviewResponse {
  providerOrganizationId: string
  providerName: string
  itemsCount: number
  grossAmount: number
  commissionAmount: number
  netAmount: number
  lines: SettlementLineResponse[]
}
export interface ProviderSettlementSummaryResponse {
  settlementsCount: number
  pendingNetAmount: number
  paidNetAmount: number
  unsettledGrossAmount: number
  unsettledItemsCount: number
  lastSettlementAt: string | null
  lastPaidAt: string | null
}

// ── Finance/WarrantyDtos.cs
export interface WarrantyListRequest extends PaginatedRequest {
  status?: WarrantyStatus | null
  customerId?: string | null
  providerOrganizationId?: string | null
  orderNumber?: string | null
}
export interface CustomerWarrantyListRequest extends PaginatedRequest {
  status?: WarrantyStatus | null
}
export interface ClaimWarrantyRequest {
  description: string
}
export interface VoidWarrantyRequest {
  notes: string
}
export interface ResolveWarrantyClaimRequest {
  createReworkItem: boolean
  notes: string
}
export interface WarrantyResponse {
  id: string
  warrantyNumber: string
  serviceItemId: string
  itemNumber: string | null
  parentOrderId: string
  orderNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  customerId: string
  customerName: string | null
  providerOrganizationId: string | null
  providerName: string | null
  startsAt: string
  endsAt: string
  status: WarrantyStatus
  daysRemaining: number
  termsAr: string | null
  termsEn: string | null
  claimedAt: string | null
  claimDescription: string | null
  claimServiceItemId: string | null
  createdAt: string
}

// ── Inventory/InventoryDtos.cs
export interface PartListRequest extends PaginatedRequest {
  search?: string | null
  category?: string | null
  isActive?: boolean | null
}
export interface SavePartRequest {
  sku: string
  nameAr: string
  nameEn: string
  category?: string | null
  brand?: string | null
  compatibleModels?: string | null
  unit?: string | null
  defaultCost: number
  defaultPrice: number
  defaultWarrantyDays?: number | null
  reorderLevel: number
  barcode?: string | null
  isActive: boolean
}
export interface PartResponse {
  id: string
  sku: string
  nameAr: string
  nameEn: string
  category: string | null
  brand: string | null
  compatibleModels: string | null
  unit: string
  defaultCost: number | null
  defaultPrice: number
  defaultWarrantyDays: number | null
  reorderLevel: number
  barcode: string | null
  isActive: boolean
  totalOnHand: number
  createdAt: string
}
export interface SupplierListRequest extends PaginatedRequest {
  search?: string | null
  isActive?: boolean | null
}
export interface SavePartSupplierRequest {
  name: string
  phone?: string | null
  notes?: string | null
  isActive: boolean
}
export interface SupplierResponse {
  id: string
  name: string
  phone: string | null
  notes: string | null
  isActive: boolean
  createdAt: string
}
export interface StockListRequest extends PaginatedRequest {
  branchId?: string | null
  search?: string | null
  lowOnly?: boolean
}
export interface StockRowResponse {
  stockItemId: string
  branchId: string
  branchName: string
  partItemId: string
  sku: string
  nameAr: string
  nameEn: string
  category: string | null
  brand: string | null
  unit: string
  partIsActive: boolean
  onHand: number
  reserved: number
  available: number
  reorderLevel: number
  isLow: boolean
  averageCost: number | null
  value: number | null
  updatedAt: string
}
export interface ReceiveStockRequest {
  branchId: string
  partItemId: string
  quantity: number
  unitCost?: number | null
  supplierId?: string | null
  batchRef?: string | null
  note?: string | null
}
export interface AdjustBranchStockRequest {
  branchId: string
  partItemId: string
  quantityDelta?: number | null
  countedOnHand?: number | null
  reason: string
  allowNegative: boolean
}
export interface TransferStockRequest {
  fromBranchId: string
  toBranchId: string
  partItemId: string
  quantity: number
  note?: string | null
}
export interface StockChangeResponse {
  movements: StockMovementResponse[]
  stock: StockRowResponse[]
}
export interface StockMovementListRequest extends PaginatedRequest {
  branchId?: string | null
  partItemId?: string | null
  kind?: StockMovementKind | null
  serviceItemId?: string | null
  supplierId?: string | null
  from?: string | null
  to?: string | null
}
export interface StockMovementResponse {
  id: string
  branchId: string
  branchName: string
  partItemId: string
  sku: string
  partNameAr: string
  partNameEn: string
  kind: StockMovementKind
  quantity: number
  unitCost: number | null
  onHandAfter: number
  supplierId: string | null
  supplierName: string | null
  batchRef: string | null
  serviceItemId: string | null
  itemNumber: string | null
  quotationItemId: string | null
  transferGroupId: string | null
  supplierReturnId: string | null
  negativeOverride: boolean
  note: string | null
  byName: string | null
  at: string
}
export interface LowStockRequest {
  branchId?: string | null
}
export interface SupplierReturnListRequest extends PaginatedRequest {
  branchId?: string | null
  supplierId?: string | null
  status?: SupplierReturnStatus | null
}
export interface CreateSupplierReturnRequest {
  branchId: string
  partItemId: string
  supplierId?: string | null
  quantity: number
  batchRef?: string | null
  reason: string
  fromStock: boolean
  note?: string | null
}
export interface UpdateSupplierReturnRequest {
  supplierId?: string | null
  quantity: number
  batchRef?: string | null
  reason: string
  note?: string | null
}
export interface SupplierReturnStatusRequest {
  status: SupplierReturnStatus
  creditAmount?: number | null
  note?: string | null
}
export interface SupplierReturnResponse {
  id: string
  branchId: string
  branchName: string
  supplierId: string | null
  supplierName: string | null
  partItemId: string
  sku: string
  partNameAr: string
  partNameEn: string
  quantity: number
  unitCost: number
  batchRef: string | null
  reason: string
  status: SupplierReturnStatus
  fromStock: boolean
  serviceItemId: string | null
  itemNumber: string | null
  warrantyLineId: string | null
  creditAmount: number | null
  note: string | null
  createdAt: string
  sentAt: string | null
  resolvedAt: string | null
}
export interface InventorySettingsResponse {
  defaultLaborWarrantyDays: number | null
}
export interface UpdateInventorySettingsRequest {
  defaultLaborWarrantyDays?: number | null
}
export interface ExecutorPartSearchRequest {
  search?: string | null
  inStockOnly: boolean
}
export interface ExecutorPartOptionResponse {
  partItemId: string
  sku: string
  nameAr: string
  nameEn: string
  category: string | null
  brand: string | null
  compatibleModels: string | null
  unit: string
  barcode: string | null
  unitPrice: number
  warrantyDays: number | null
  onHand: number
  reserved: number
  available: number
}
export interface ExecutorPartsResponse {
  branchId: string | null
  branchName: string | null
  parts: ExecutorPartOptionResponse[]
}
export interface RecordPartUsedRequest {
  partItemId: string
  quantity: number
  batchRef?: string | null
  note?: string | null
}
export interface ReturnPartRequest {
  partItemId: string
  quantity: number
  note?: string | null
}
export interface JobPartsUsageResponse {
  serviceItemId: string
  branchId: string | null
  branchName: string | null
  lines: JobPartLine[]
}
export interface JobPartLine {
  partItemId: string
  sku: string
  nameAr: string
  nameEn: string
  unit: string
  quoted: number
  reserved: number
  used: number
  lastBatchRef: string | null
  lastUsedAt: string | null
}

// ── Marketing/JourneyDtos.cs
export interface JourneyStepDto {
  kind: JourneyStepKind
  waitHours: number | null
  titleAr: string | null
  titleEn: string | null
  bodyAr: string | null
  bodyEn: string | null
  link: JourneyLink | null
  creditAmount: number | null
  note: string | null
}
export interface SaveJourneyRequest {
  name: string
  description?: string | null
  trigger: JourneyTrigger
  triggerValue: number
  city?: string | null
  controlPercent: number
  reentryDays: number
  attributionDays: number
  exitOnOrder: boolean
  steps: JourneyStepDto[]
}
export interface JourneyStatsResponse {
  entered: number
  inJourney: number
  control: number
  converted: number
  controlConverted: number
  conversionRate: number | null
  controlConversionRate: number | null
  upliftPoints: number | null
  messagesSent: number
  messagesSkipped: number
  creditGiven: number
  revenue: number
}
export interface JourneyResponse {
  id: string
  name: string
  description: string | null
  trigger: JourneyTrigger
  triggerValue: number
  city: string | null
  controlPercent: number
  reentryDays: number
  attributionDays: number
  exitOnOrder: boolean
  isActive: boolean
  createdAt: string
  updatedAt: string | null
  steps: JourneyStepDto[]
  stats: JourneyStatsResponse
}
export interface JourneyTemplateResponse {
  key: string
  nameAr: string
  nameEn: string
  descriptionAr: string
  descriptionEn: string
  journey: SaveJourneyRequest
}
export interface JourneyEnrollmentListRequest extends PaginatedRequest {
  status?: JourneyEnrollmentStatus | null
}
export interface JourneyEnrollmentResponse {
  id: string
  customerId: string
  customerName: string
  customerPhone: string | null
  isControl: boolean
  status: JourneyEnrollmentStatus
  enteredAt: string
  nextStep: number
  nextRunAt: string | null
  endedAt: string | null
  messagesSent: number
  creditGiven: number
  orderedAt: string | null
}
export interface NpsPendingResponse {
  serviceItemId: string
  parentOrderId: string
  serviceNameAr: string
  serviceNameEn: string
  completedAt: string
}
export interface SubmitNpsRequest {
  serviceItemId?: string | null
  score: number
  comment?: string | null
}
export interface NpsPeriodRequest {
  from?: string | null
  to?: string | null
}
export interface NpsSummaryResponse {
  from: string
  to: string
  responses: number
  promoters: number
  passives: number
  detractors: number
  nps: number | null
  weeks: NpsWeekResponse[]
  comments: NpsCommentResponse[]
}
export interface NpsWeekResponse {
  weekStart: string
  responses: number
  nps: number | null
}
export interface NpsCommentResponse {
  customerId: string
  customerName: string
  score: number
  comment: string
  serviceNameAr: string | null
  serviceNameEn: string | null
  createdAt: string
}
export interface ChurnListRequest extends PaginatedRequest {
  band?: ChurnBand | null
}
export interface ChurnOverviewResponse {
  high: number
  medium: number
  low: number
  customers: PaginatedResponse<ChurnCustomerResponse>
}
export interface ChurnCustomerResponse {
  customerId: string
  customerName: string
  customerPhone: string | null
  score: number
  band: ChurnBand
  orders: number
  lastOrderAt: string
  daysSinceLastOrder: number
  usualGapDays: number
  spent: number
  reasons: string[]
}

// ── Marketing/MarketingDtos.cs
export interface PreviewCouponRequest {
  code: string
}
export interface CouponPreviewResponse {
  code: string
  nameAr: string
  nameEn: string
  discountType: CouponDiscountType
  value: number
  eligibleAmount: number
  discount: number
  currency: string
  excludesQuotedServices: boolean
}
export interface PublicCouponResponse {
  code: string
  nameAr: string
  nameEn: string
  descriptionAr: string | null
  descriptionEn: string | null
  discountType: CouponDiscountType
  value: number
  maxDiscount: number | null
  minOrderAmount: number | null
  categoryNameAr: string | null
  categoryNameEn: string | null
  firstOrderOnly: boolean
  endsAt: string | null
}
export interface CustomerCreditEntryResponse {
  id: string
  kind: CustomerCreditKind
  amount: number
  balanceAfter: number
  parentOrderId: string | null
  orderNumber: string | null
  note: string | null
  createdAt: string
}
export interface LoyaltyEntryResponse {
  id: string
  kind: LoyaltyEntryKind
  points: number
  balanceAfter: number
  serviceItemId: string | null
  serviceNameAr: string | null
  serviceNameEn: string | null
  createdAt: string
}
export interface CustomerWalletResponse {
  creditBalance: number
  currency: string
  points: number
  pointsValue: number
  pointValue: number
  pointsPerSar: number
  minRedeemPoints: number
  tier: LoyaltyTier
  pointsLast12Months: number
  nextTier: LoyaltyTier | null
  pointsToNextTier: number | null
  recentCredit: CustomerCreditEntryResponse[]
  recentPoints: LoyaltyEntryResponse[]
}
export interface RedeemPointsRequest {
  points: number
}
export interface CustomerReferralResponse {
  code: string
  shareText: string
  referrerReward: number
  refereeReward: number
  minOrderAmount: number
  currency: string
  invitedCount: number
  rewardedCount: number
  earnedTotal: number
  canEnterCode: boolean
  enteredCode: string | null
  enteredStatus: ReferralStatus | null
}
export interface RedeemReferralRequest {
  code: string
}
export interface MaintenanceReminderResponse {
  id: string
  canonicalServiceId: string
  serviceNameAr: string
  serviceNameEn: string
  addressId: string | null
  addressLabel: string | null
  lastServiceAt: string
  dueAt: string
  status: MaintenanceReminderStatus
  messageAr: string | null
  messageEn: string | null
  couponCode: string | null
  isDue: boolean
}
export interface CouponListRequest extends PaginatedRequest {
  search?: string | null
  state?: string | null
}
export interface SaveCouponRequest {
  code: string
  nameAr: string
  nameEn: string
  descriptionAr?: string | null
  descriptionEn?: string | null
  discountType: CouponDiscountType
  value: number
  maxDiscount?: number | null
  minOrderAmount?: number | null
  categoryId?: string | null
  startsAt?: string | null
  endsAt?: string | null
  usageLimit?: number | null
  perCustomerLimit: number
  firstOrderOnly: boolean
  isPublic: boolean
  isActive: boolean
}
export interface CouponResponse {
  id: string
  code: string
  nameAr: string
  nameEn: string
  descriptionAr: string | null
  descriptionEn: string | null
  discountType: CouponDiscountType
  value: number
  maxDiscount: number | null
  minOrderAmount: number | null
  categoryId: string | null
  categoryNameAr: string | null
  categoryNameEn: string | null
  startsAt: string | null
  endsAt: string | null
  usageLimit: number | null
  perCustomerLimit: number
  firstOrderOnly: boolean
  isPublic: boolean
  isActive: boolean
  state: string
  usedCount: number
  discountGiven: number
  createdAt: string
  updatedAt: string | null
}
export interface CouponRedemptionResponse {
  id: string
  customerId: string
  customerName: string | null
  customerPhone: string | null
  parentOrderId: string
  orderNumber: string | null
  amount: number
  status: CouponRedemptionStatus
  createdAt: string
}
export interface CouponDetailResponse extends CouponResponse {
  ordersTotal: number
  uniqueCustomers: number
  recentRedemptions: CouponRedemptionResponse[]
}
export interface AdjustCustomerCreditRequest {
  amount: number
  reason: string
}
export interface AdminCustomerCreditResponse {
  customerId: string
  creditBalance: number
  points: number
  tier: LoyaltyTier
  referralCode: string | null
  invitedCount: number
  entries: CustomerCreditEntryResponse[]
}
export interface ReferralListRequest extends PaginatedRequest {
  status?: ReferralStatus | null
  search?: string | null
}
export interface ReferralResponse {
  id: string
  code: string
  referrerCustomerId: string
  referrerName: string | null
  referrerPhone: string | null
  refereeCustomerId: string
  refereeName: string | null
  refereePhone: string | null
  status: ReferralStatus
  referrerReward: number
  refereeReward: number
  createdAt: string
  rewardedAt: string | null
}
export interface SaveReminderRuleRequest {
  canonicalServiceId?: string | null
  categoryId?: string | null
  intervalDays: number
  messageAr?: string | null
  messageEn?: string | null
  couponId?: string | null
  isActive: boolean
}
export interface ReminderRuleResponse {
  id: string
  canonicalServiceId: string | null
  categoryId: string | null
  targetNameAr: string
  targetNameEn: string
  intervalDays: number
  messageAr: string | null
  messageEn: string | null
  couponId: string | null
  couponCode: string | null
  isActive: boolean
  scheduledCount: number
  sentCount: number
  bookedCount: number
  createdAt: string
}
export interface MarketingOverviewRequest {
  from?: string | null
  to?: string | null
}
export interface MarketingOverviewResponse {
  from: string
  to: string
  currency: string
  couponUses: number
  couponDiscount: number
  creditOrders: number
  creditSpent: number
  creditIssued: number
  creditOutstanding: number
  pointsEarned: number
  pointsRedeemed: number
  pointsOutstanding: number
  pointsOutstandingValue: number
  referralsJoined: number
  referralsRewarded: number
  referralRewardsPaid: number
  remindersSent: number
  remindersBooked: number
  topCoupons: CouponResponse[]
}

// ── Marketplace/MarketplaceDtos.cs
export interface PublishMarketplaceRequest {
  serviceItemId: string
  publicDescription: string
  closesAt?: string | null
}
export interface MarketplaceRequestListRequest extends PaginatedRequest {
  status?: MarketplaceRequestStatus | null
}
export interface AwardMarketplaceOfferRequest {
  offerId: string
  reason?: string | null
}
export interface ProviderMarketplaceListRequest extends PaginatedRequest {
  search?: string | null
}
export interface SubmitMarketplaceOfferRequest {
  amount: number
  estimatedDurationMinutes?: number | null
  proposedStart?: string | null
  note?: string | null
}
export interface ProviderOfferListRequest extends PaginatedRequest {
  status?: MarketplaceOfferStatus | null
}
export interface MarketplaceOfferResponse {
  id: string
  providerOrganizationId: string
  providerName: string
  providerRating: number
  providerCompletedItemsCount: number
  amount: number
  estimatedDurationMinutes: number | null
  proposedStart: string | null
  note: string | null
  status: MarketplaceOfferStatus
  submittedAt: string
  respondedAt: string | null
}
export interface MarketplaceRequestResponse {
  id: string
  requestNumber: string
  status: MarketplaceRequestStatus
  serviceItemId: string
  itemNumber: string | null
  orderNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  itemStatus: ServiceItemStatus
  city: string | null
  district: string | null
  publicDescription: string
  baseAmount: number
  scheduledStart: string | null
  scheduledEnd: string | null
  publishedAt: string
  closesAt: string | null
  awardedOfferId: string | null
  offersCount: number
  createdAt: string
}
export interface MarketplaceRequestDetailResponse extends MarketplaceRequestResponse {
  customerDescription: string | null
  offers: MarketplaceOfferResponse[]
}
export interface ProviderMarketplaceRequestResponse {
  id: string
  requestNumber: string
  status: MarketplaceRequestStatus
  publicDescription: string
  serviceNameAr: string
  serviceNameEn: string
  category: LookupResponse
  executionMode: ExecutionMode
  city: string | null
  district: string | null
  preferredStart: string | null
  preferredEnd: string | null
  publishedAt: string
  closesAt: string | null
  offersCount: number
  myOffer: MarketplaceOfferResponse | null
}
export interface ProviderOfferResponse {
  id: string
  requestId: string
  requestNumber: string
  requestStatus: MarketplaceRequestStatus
  publicDescription: string
  serviceNameAr: string
  serviceNameEn: string
  itemNumber: string | null
  itemStatus: ServiceItemStatus
  amount: number
  estimatedDurationMinutes: number | null
  proposedStart: string | null
  note: string | null
  status: MarketplaceOfferStatus
  submittedAt: string
  respondedAt: string | null
  executorName: string | null
  completedAt: string | null
  settlementNumber: string | null
}

// ── Messaging/ServiceMessageDtos.cs
export interface ServiceConversationResponse {
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  itemStatus: ServiceItemStatus
  canSend: boolean
  customerName: string | null
  providerName: string | null
  executorName: string | null
  messages: ServiceMessageResponse[]
}
export interface ServiceMessageResponse {
  id: string
  senderSide: ConversationSide
  senderName: string
  isMine: boolean
  text: string | null
  translation: string | null
  translationLanguage: string | null
  imageUrl: string | null
  createdAt: string
}
export interface SendServiceMessageRequest {
  text?: string | null
}
export interface ServiceConversationSummary {
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  itemStatus: ServiceItemStatus
  counterpartName: string | null
  lastMessageText: string | null
  lastMessageSide: ConversationSide
  lastMessageAt: string
  unreadCount: number
}
export interface ServiceInboxRequest extends PaginatedRequest {
  unreadOnly?: boolean | null
}

// ── Notifications/NotificationDtos.cs
export interface CreateNotificationRequest {
  userId: string
  title: string
  body: string
  type: NotificationType
  referenceId?: string | null
  referenceType?: string | null
}
export interface NotificationListRequest extends PaginatedRequest {
  isRead?: boolean | null
  type?: NotificationType | null
}
export interface NotificationResponse {
  id: string
  title: string
  body: string
  type: NotificationType
  isRead: boolean
  readAt: string | null
  referenceId: string | null
  referenceType: string | null
  eventKey: string | null
  createdAt: string
}
export interface UnreadCountResponse {
  count: number
}

// ── Notifications/PushDtos.cs
export interface RegisterPushDeviceRequest {
  token: string
  platform: PushPlatform
  app: PushApp
  deviceId?: string | null
  appVersion?: string | null
}
export interface PushDeviceResponse {
  id: string
  platform: PushPlatform
  app: PushApp
  deviceId: string | null
  appVersion: string | null
  createdAt: string
  lastSeenAt: string
}
export interface UnregisterPushDeviceRequest {
  token: string
}
export interface PushStatusResponse {
  provider: string
  configured: boolean
  projectId: string | null
  problem: string | null
  devices: number
  devicesByApp: PushDeviceCount[]
  last24Hours: PushOutcomeCount[]
}
export interface PushDeviceCount {
  app: PushApp
  platform: PushPlatform
  count: number
}
export interface PushOutcomeCount {
  status: NotificationPushStatus
  count: number
}
export interface SendTestPushRequest {
  userId: string
  title?: string | null
  body?: string | null
}
export interface SendTestPushResponse {
  notificationId: string
  status: NotificationPushStatus
  devices: number
  delivered: number
  errors: string[]
}

// ── Operations/AdminOrderDtos.cs
export interface AdminOrderListRequest extends PaginatedRequest {
  status?: ParentOrderStatus | null
  paymentStatus?: PaymentStatus | null
  source?: OrderSource | null
  search?: string | null
  orderNumber?: string | null
  createdFrom?: string | null
  createdTo?: string | null
  includeDrafts?: boolean
}
export interface AdminServiceItemListRequest extends PaginatedRequest {
  timedOut?: boolean | null
  emergency?: boolean | null
  status?: ServiceItemStatus[] | null
  providerOrganizationId?: string | null
  executorId?: string | null
  categoryId?: string | null
  canonicalServiceId?: string | null
  city?: string | null
  scheduledFrom?: string | null
  scheduledTo?: string | null
  search?: string | null
  fulfillmentChannel?: FulfillmentChannel | null
  branchId?: string | null
}
export interface AdminCancelRequest {
  reason: string
}
export interface PauseRequest {
  reason: string
}
export interface ForceStatusRequest {
  status: ServiceItemStatus
  reason: string
}
export interface ScheduleItemRequest {
  scheduledStart: string
  scheduledEnd: string
  note?: string | null
}
export interface AdminUnassignRequest {
  reason?: string | null
  alsoProvider: boolean
}
export interface LiveOperationsRequest {
  city?: string | null
  providerOrganizationId?: string | null
  status?: ServiceItemStatus | null
}
export interface ReportRangeRequest {
  from?: string | null
  to?: string | null
}
export interface StatusCountResponse {
  status: ServiceItemStatus
  count: number
}
export interface AdminOrderItemBriefResponse {
  id: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  providerName: string | null
  executorName: string | null
  finalAmount: number
}
export interface AdminOrderListItemResponse {
  id: string
  orderNumber: string | null
  status: ParentOrderStatus
  paymentStatus: PaymentStatus
  paymentMethod: PaymentMethod | null
  source: OrderSource
  customer: PersonLookupResponse
  city: string | null
  district: string | null
  currency: string
  subtotal: number
  discountTotal: number
  total: number
  itemCount: number
  createdAt: string
  checkedOutAt: string | null
  paidAt: string | null
  completedAt: string | null
  cancelledAt: string | null
  items: AdminOrderItemBriefResponse[]
}
export interface AdminCustomerResponse {
  id: string
  userId: string
  fullName: string
  phoneNumber: string | null
  email: string | null
  completedOrdersCount: number
}
export interface AdminPaymentResponse {
  id: string
  paymentNumber: string
  method: PaymentMethod
  status: PaymentStatus
  amount: number
  currency: string
  gatewayReference: string | null
  failureReason: string | null
  paidAt: string | null
  createdAt: string
}
export interface AdminRefundResponse {
  id: string
  refundNumber: string
  serviceItemId: string | null
  paymentId: string | null
  amount: number
  reason: string
  status: RefundStatus
  processedAt: string | null
  createdAt: string
}
export interface OrderTimelineRowResponse {
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  event: TimelineEventResponse
}
export interface ServiceItemAdminView {
  emergency: EmergencyItemInfo | null
  id: string
  orderId: string
  orderNumber: string | null
  itemNumber: string | null
  sequence: number
  canonicalServiceId: string
  categoryId: string
  subcategoryId: string
  serviceNameAr: string
  serviceNameEn: string
  issueNameAr: string | null
  issueNameEn: string | null
  executionMode: ExecutionMode
  pricingType: PricingType
  requiresCustomerConfirmation: boolean
  customerDescription: string | null
  dynamicFieldsJson: string | null
  status: ServiceItemStatus
  statusBeforeHold: ServiceItemStatus | null
  customer: PersonLookupResponse
  address: OrderAddressResponse
  provider: LookupResponse | null
  executor: PersonLookupResponse | null
  executorAssignmentDelegated: boolean
  isMarketplace: boolean
  fulfillmentChannel: FulfillmentChannel
  branchId: string | null
  branchName: string | null
  scheduledStart: string | null
  scheduledEnd: string | null
  baseAmount: number
  quotedAmount: number | null
  finalAmount: number
  refundedAmount: number
  coveredAmount: number
  promotionAmount: number
  subscriptionId: string | null
  commissionRate: number | null
  commissionAmount: number
  providerNetAmount: number
  acceptedAt: string | null
  enRouteAt: string | null
  arrivedAt: string | null
  startedAt: string | null
  executorCompletedAt: string | null
  customerConfirmedAt: string | null
  completedAt: string | null
  cancelledAt: string | null
  cancelledBy: CancellationInitiator | null
  cancellationReason: string | null
  completionNotes: string | null
  devices: DeviceResponse[]
  currentAssignment: AssignmentResponse | null
  pendingQuotation: QuotationResponse | null
  hasDispute: boolean
  hasReview: boolean
  warrantyId: string | null
  createdAt: string
  orderCheckedOutAt: string | null
  updatedAt: string | null
}
export interface AdminOrderDetailResponse {
  id: string
  orderNumber: string | null
  status: ParentOrderStatus
  source: OrderSource
  customer: AdminCustomerResponse
  address: OrderAddressResponse
  currency: string
  subtotal: number
  discountTotal: number
  total: number
  paymentStatus: PaymentStatus
  paymentMethod: PaymentMethod | null
  sourceText: string | null
  customerNotes: string | null
  createdAt: string
  checkedOutAt: string | null
  paidAt: string | null
  completedAt: string | null
  cancelledAt: string | null
  cancelledBy: CancellationInitiator | null
  cancellationReason: string | null
  payments: AdminPaymentResponse[]
  refunds: AdminRefundResponse[]
  items: ServiceItemAdminView[]
  timeline: OrderTimelineRowResponse[]
}
export interface ServiceItemAdminDetailResponse {
  item: ServiceItemAdminView
  dynamicFieldLabels: Record<string, string>
  crew: CrewMemberResponse[]
  timeline: TimelineEventResponse[]
  evidence: EvidenceResponse[]
  quotations: QuotationResponse[]
  assignments: AssignmentResponse[]
  schedules: ScheduleResponse[]
  workflow: ExecutionStepResponse[]
}
export interface LiveServiceItemResponse {
  id: string
  itemNumber: string | null
  orderNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  provider: LookupResponse | null
  executor: PersonLookupResponse | null
  executorLatitude: number | null
  executorLongitude: number | null
  executorLocationAt: string | null
  customerCity: string | null
  customerDistrict: string | null
  customerLatitude: number | null
  customerLongitude: number | null
  scheduledStart: string | null
  scheduledEnd: string | null
  lastEventType: string | null
  lastEventAt: string | null
  minutesSinceLastEvent: number | null
}
export interface LiveOperationsResponse {
  generatedAt: string
  totalActive: number
  counts: StatusCountResponse[]
  items: LiveServiceItemResponse[]
}
export interface AttentionItemResponse {
  id: string
  itemNumber: string | null
  orderNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  reason: string
  provider: LookupResponse | null
  executor: PersonLookupResponse | null
  city: string | null
  inStatusSince: string
  minutesInStatus: number
}
export interface PeriodMetricsResponse {
  from: string
  to: string
  newOrders: number
  completedItems: number
  cancelledItems: number
  revenue: number
  refunds: number
}
export interface DashboardSummaryResponse {
  generatedAt: string
  today: PeriodMetricsResponse
  week: PeriodMetricsResponse
  month: PeriodMetricsResponse
  itemsByStatus: StatusCountResponse[]
  activeProviders: number
  activeExecutors: number
  openDisputes: number
  pendingProviderApplications: number
  averageRating: number
}
export interface ServiceReportRowResponse {
  canonicalServiceId: string
  categoryId: string
  serviceNameAr: string
  serviceNameEn: string
  itemCount: number
  completedCount: number
  cancelledCount: number
  revenue: number
  averageRating: number
}
export interface ServicesReportResponse {
  from: string
  to: string
  rows: ServiceReportRowResponse[]
}
export interface ProviderReportRowResponse {
  providerOrganizationId: string
  displayName: string
  itemCount: number
  completedCount: number
  cancelledCount: number
  rejectedCount: number
  grossAmount: number
  commissionAmount: number
  netAmount: number
  averageRating: number
}
export interface ProvidersReportResponse {
  from: string
  to: string
  rows: ProviderReportRowResponse[]
}

// ── Operations/CoverageDtos.cs
export interface CoverageMapRequest {
  canonicalServiceId?: string | null
  providerOrganizationId?: string | null
  includeNonOperational: boolean
}
export interface CoverageCheckRequest {
  latitude?: number | null
  longitude?: number | null
  city?: string | null
  district?: string | null
  canonicalServiceId?: string | null
  isMarketplace: boolean
}
export interface CatalogAvailabilityRequest {
  latitude?: number | null
  longitude?: number | null
  city?: string | null
  district?: string | null
}
export interface CoverageMapResponse {
  generatedAt: string
  providers: CoverageMapProviderResponse[]
}
export interface CoverageMapProviderResponse {
  providerOrganizationId: string
  displayName: string
  type: ProviderType
  verificationStatus: ProviderVerificationStatus
  isOperational: boolean
  businessModel: ProviderBusinessModel
  isDemo: boolean
  averageRating: number
  ratingsCount: number
  completedItemsCount: number
  capacity: number
  activeItems: number
  activeExecutors: number
  availableExecutors: number
  baseLatitude: number | null
  baseLongitude: number | null
  categoryCodes: string[]
  servicesCount: number
  capabilities: LookupResponse[]
  areas: CoverageAreaResponse[]
}
export interface CoverageCheckResponse {
  latitude: number | null
  longitude: number | null
  city: string | null
  district: string | null
  canonicalServiceId: string | null
  serviceNameAr: string | null
  serviceNameEn: string | null
  coveringProvidersCount: number
  eligibleProvidersCount: number
  candidates: ProviderCandidateResponse[]
}
export interface CatalogAvailabilityResponse {
  isCovered: boolean
  providersCount: number
  availableServiceIds: string[]
  availableSubcategoryIds: string[]
  availableCategoryIds: string[]
}
export interface AutoAssignRunResponse {
  scanned: number
  assigned: number
  noEligibleProvider: number
  failed: number
  assignedItems: string[]
}
export interface DemoProvidersResponse {
  created: boolean
  organizationsCount: number
  executorsCount: number
  organizations: DemoProviderResponse[]
}
export interface DemoProviderResponse {
  providerOrganizationId: string
  displayName: string
  tenantCode: string
  zoneName: string
  categoryCode: string
  ownerPhone: string
  executorPhones: string[]
  areasCount: number
  isActive: boolean
}
export interface DemoRetireResponse {
  retiredOrganizations: number
  deactivatedUsers: number
}
export interface DemoCoverageRebuildResponse {
  organizations: number
  areasRemoved: number
  areasCreated: number
  districtsCount: number
}
export interface DemoReactivateResponse {
  reactivatedOrganizations: number
  activatedUsers: number
}

// ── Operations/DemoStoreDtos.cs
export interface DemoStoreProductsResponse {
  created: number
  restored: number
  productsCount: number
  activeCount: number
  products: StoreProductResponse[]
}
export interface DemoStoreRetireResponse {
  deleted: number
  deactivated: number
}

// ── Operations/DemoSubscriptionDtos.cs
export interface DemoSubscriptionPlansResponse {
  created: number
  restored: number
  plansCount: number
  activeCount: number
  plans: DemoSubscriptionPlanResponse[]
}
export interface DemoSubscriptionPlanResponse {
  id: string
  code: string
  nameAr: string
  nameEn: string
  price: number
  isActive: boolean
  subscriptionsCount: number
}
export interface DemoSubscriptionRetireResponse {
  deleted: number
  deactivated: number
}

// ── Operations/ProviderWorkDtos.cs
export interface ProviderWorkListRequest extends PaginatedRequest {
  timedOut?: boolean | null
  status?: ServiceItemStatus[] | null
  completed?: boolean | null
  executorId?: string | null
  scheduledFrom?: string | null
  scheduledTo?: string | null
  search?: string | null
  branchId?: string | null
}
export interface ProviderRejectRequest {
  note: string
}
export interface IncomingWorkItemResponse {
  emergency: EmergencyItemInfo | null
  id: string
  returnedByTimeout: boolean
  fulfillmentChannel: FulfillmentChannel
  branchId: string | null
  branchName: string | null
  itemNumber: string | null
  orderNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  issueNameAr: string | null
  issueNameEn: string | null
  executionMode: ExecutionMode
  status: ServiceItemStatus
  city: string | null
  district: string | null
  scheduledStart: string | null
  scheduledEnd: string | null
  finalAmount: number
  coveredAmount: number
  customerPays: number
  isSubscriptionCovered: boolean
  commissionRate: number | null
  netAmount: number
  settlementAdjustment: number
  isMarketplace: boolean
  executorAssignmentDelegated: boolean
  customerDescription: string | null
  deviceCount: number
  assignedAt: string | null
  createdAt: string
}
export interface ServiceItemProviderView {
  emergency: EmergencyItemInfo | null
  id: string
  orderId: string
  orderNumber: string | null
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  issueNameAr: string | null
  issueNameEn: string | null
  executionMode: ExecutionMode
  fulfillmentChannel: FulfillmentChannel
  branchId: string | null
  branchName: string | null
  currentBranchId: string | null
  currentBranchName: string | null
  canChangeBranch: boolean
  pricingType: PricingType
  requiresCustomerConfirmation: boolean
  status: ServiceItemStatus
  statusBeforeHold: ServiceItemStatus | null
  customer: PersonLookupResponse
  address: OrderAddressResponse
  executor: PersonLookupResponse | null
  executorAssignmentDelegated: boolean
  isMarketplace: boolean
  scheduledStart: string | null
  scheduledEnd: string | null
  baseAmount: number
  quotedAmount: number | null
  finalAmount: number
  coveredAmount: number
  customerPays: number
  isSubscriptionCovered: boolean
  refundedAmount: number
  commissionRate: number | null
  netAmount: number
  settlementAdjustment: number
  customerDescription: string | null
  dynamicFieldsJson: string | null
  completionNotes: string | null
  acceptedAt: string | null
  enRouteAt: string | null
  arrivedAt: string | null
  startedAt: string | null
  executorCompletedAt: string | null
  customerConfirmedAt: string | null
  completedAt: string | null
  cancelledAt: string | null
  cancelledBy: CancellationInitiator | null
  cancellationReason: string | null
  devices: DeviceResponse[]
  currentAssignment: AssignmentResponse | null
  pendingQuotation: QuotationResponse | null
  hasDispute: boolean
  createdAt: string
  updatedAt: string | null
}
export interface ServiceItemProviderDetailResponse {
  item: ServiceItemProviderView
  dynamicFieldLabels: Record<string, string>
  crew: CrewMemberResponse[]
  timeline: TimelineEventResponse[]
  evidence: EvidenceResponse[]
  quotations: QuotationResponse[]
  assignments: AssignmentResponse[]
  schedules: ScheduleResponse[]
  workflow: ExecutionStepResponse[]
}
export interface ScheduledItemResponse {
  id: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  scheduledStart: string | null
  scheduledEnd: string | null
  executor: PersonLookupResponse | null
  city: string | null
  district: string | null
}
export interface ExecutorLoadResponse {
  executorId: string
  userId: string
  fullName: string
  phoneNumber: string | null
  availability: ExecutorAvailability
  isActive: boolean
  maxConcurrentJobs: number
  activeJobs: number
  averageRating: number
}
export interface ProviderWorkBoardResponse {
  generatedAt: string
  capacity: number
  activeItems: number
  incomingCount: number
  itemsByStatus: StatusCountResponse[]
  todaySchedule: ScheduledItemResponse[]
  executors: ExecutorLoadResponse[]
}

// ── Operations/TestCustomerDtos.cs
export interface TestCustomerDataRequest {
  phoneNumber: string
  allowExistingOrders: boolean
}
export interface TestCustomerDataResponse {
  customerId: string
  phoneNumber: string
  customerCreated: boolean
  replaced: boolean
  orders: TestCustomerOrderResponse[]
  storeOrderNumber: string | null
  subscriptions: TestCustomerSubscriptionResponse[]
  addressesCount: number
  favoritesCount: number
}
export interface TestCustomerOrderResponse {
  orderId: string
  orderNumber: string
  orderStatus: ParentOrderStatus
  itemStatus: ServiceItemStatus
  serviceNameAr: string
  providerName: string | null
}
export interface TestCustomerSubscriptionResponse {
  subscriptionId: string
  subscriptionNumber: string
  status: HomeSubscriptionStatus
  planNameAr: string
  addressLabel: string | null
}
export interface TestCustomerRemoveResponse {
  ordersRemoved: number
  storeOrdersRemoved: number
  addressesRemoved: number
  favoritesRemoved: number
  subscriptionsRemoved: number
}

// ── Orders/CrewDtos.cs
export interface CrewMemberResponse {
  executorId: string
  fullName: string
  phone: string | null
  isLead: boolean
  specialization: string | null
  rating: number | null
  ratingNote: string | null
  ratedAt: string | null
}
export interface RateCrewRequest {
  ratings: CrewRatingEntry[]
}
export interface CrewRatingEntry {
  executorId: string
  rating: number
  note: string | null
}
export interface SetCrewRequest {
  executorIds: string[]
}
export interface CrewCandidateResponse {
  executorId: string
  fullName: string
  phone: string | null
  specialization: string | null
  activeJobs: number
  maxConcurrentJobs: number
  isInCrew: boolean
  hasCapacity: boolean
}

// ── Orders/EmergencyDtos.cs
export interface EmergencyItemInfo {
  fee: number
  etaMinutes: number | null
  arriveBy: string | null
  arrivedAt: string | null
  isLate: boolean
  feeReturnedAt: string | null
}
export interface EmergencyInfoResponse {
  enabled: boolean
  fee: number
  feeMayVary: boolean
  currency: string
  acceptMinutes: number
  refundFeeWhenLate: boolean
  lateGraceMinutes: number
  services: ServiceCardResponse[]
}
export interface EmergencyQuoteRequest {
  addressId: string
}
export interface EmergencyQuoteResponse {
  available: boolean
  reason: string | null
  fee: number
  baseFee: number
  distanceFee: number
  nightFee: number
  currency: string
  etaMinutes: number | null
  distanceKm: number | null
  acceptMinutes: number
  refundFeeWhenLate: boolean
  lateGraceMinutes: number
}
export interface EmergencyBoardRequest {
  days: number
}
export interface EmergencyBoardResponse {
  days: number
  ordered: number
  arrived: number
  onTime: number
  averageArrivalMinutes: number | null
  feesCharged: number
  feesReturned: number
  cancelled: number
  open: EmergencyBoardItem[]
}
export interface EmergencyBoardItem {
  serviceItemId: string
  parentOrderId: string
  itemNumber: string | null
  orderNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  city: string | null
  district: string | null
  customer: PersonLookupResponse | null
  providerName: string | null
  executor: PersonLookupResponse | null
  checkedOutAt: string | null
  etaMinutes: number | null
  arriveBy: string | null
  elapsedMinutes: number
  isLate: boolean
  hasTechnician: boolean
  awaitingAccept: boolean
  fee: number
}

// ── Orders/SharedOrderDtos.cs
export interface DeviceRequest {
  name: string
  brand?: string | null
  model?: string | null
  serialNumber?: string | null
  imei?: string | null
  issueDescription?: string | null
}
export interface DeviceResponse {
  id: string
  sequence: number
  name: string
  brand: string | null
  model: string | null
  serialNumber: string | null
  issueDescription: string | null
  diagnosisNotes: string | null
  imei: string | null
  custodyStage: DeviceCustodyStage
  tagCode: string | null
  intakeNumber: string | null
  hasLockCode: boolean
}
export interface TimelineEventResponse {
  id: string
  eventType: string
  fromStatus: ServiceItemStatus | null
  toStatus: ServiceItemStatus | null
  actorType: ActorType
  actorName: string | null
  note: string | null
  metadataJson: string | null
  createdAt: string
}
export interface EvidenceResponse {
  id: string
  deviceId: string | null
  stage: EvidenceStage
  type: EvidenceType
  uploadedByType: ActorType
  url: string
  caption: string | null
  createdAt: string
}
export interface QuotationItemResponse {
  id: string
  catalogPriceItemId: string | null
  itemType: PriceItemType
  description: string
  quantity: number
  unitPrice: number
  total: number
  partItemId: string | null
  warrantyDays: number | null
}
export interface QuotationResponse {
  id: string
  quotationNumber: string
  serviceItemId: string
  status: QuotationStatus
  subtotal: number
  discountAmount: number
  total: number
  notes: string | null
  increaseReason: string | null
  sentAt: string | null
  expiresAt: string | null
  respondedAt: string | null
  customerResponseNote: string | null
  reviewedAt: string | null
  reviewNote: string | null
  createdAt: string
  items: QuotationItemResponse[]
}
export interface ReviewQuotationRequest {
  note?: string | null
}
export interface QuotationReviewResponse {
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  executorName: string | null
  executorLimit: number | null
  quotation: QuotationResponse
}
export interface ScheduleResponse {
  id: string
  scheduledStart: string
  scheduledEnd: string
  isCurrent: boolean
  scheduledByType: ActorType
  note: string | null
  createdAt: string
}
export interface ExecutionStepResponse {
  step: ExecutionStep
  entersStatus: ServiceItemStatus | null
  evidenceStage: EvidenceStage | null
  optional: boolean
  state: string
}
export interface OrderAddressResponse {
  label: string | null
  city: string | null
  district: string | null
  addressLine: string | null
  latitude: number | null
  longitude: number | null
}
export interface PriceAdjustmentResponse {
  fieldKey: string
  labelAr: string
  labelEn: string
  option: string | null
  kind: PriceModifierKind
  value: number
  amount: number
  total: number
}

// ── Providers/AdminUserDtos.cs
export interface AdminUserListRequest extends PaginatedRequest {
  role?: Role | null
  status?: UserStatus | null
  activeFilter?: ActiveFilter | null
  search?: string | null
}
export interface CreatePlatformAdminRequest {
  fullName: string
  username: string
  password: string
  email?: string | null
  phone?: string | null
  staffRoleId: string
}
export interface UpdatePlatformAdminRequest {
  fullName: string
  email?: string | null
  phone?: string | null
  staffRoleId: string
}
export interface SetUserStatusRequest {
  status: UserStatus
}
export interface SetUserActiveRequest {
  isActive: boolean
}
export interface AdminResetPasswordRequest {
  newPassword: string
}
export interface AdminUserResponse {
  id: string
  username: string
  fullName: string
  email: string | null
  phone: string | null
  role: Role
  status: UserStatus
  isActive: boolean
  tenantId: string | null
  tenantCode: string | null
  createdAt: string
  lastLoginAt: string | null
  staffRoleId: string | null
  staffRoleNameAr: string | null
  staffRoleNameEn: string | null
}

// ── Providers/ProviderAdminDtos.cs
export interface ProviderAdminListRequest extends PaginatedRequest {
  verificationStatus?: ProviderVerificationStatus | null
  businessModel?: ProviderBusinessModel | null
  type?: ProviderType | null
  city?: string | null
  search?: string | null
  hasPendingBusinessModel?: boolean | null
}
export interface ApproveProviderRequest {
  notes?: string | null
  commissionRate?: number | null
  businessModel?: ProviderBusinessModel | null
}
export interface StartProviderTrialRequest {
  trialEndsAt: string
  notes?: string | null
}
export interface ProviderReviewNotesRequest {
  notes: string
}
export interface AdminCreateProviderRequest {
  type: ProviderType
  legalName: string
  displayName: string
  ownerPhone: string
  ownerFullName: string
  email?: string | null
  city: string
  address?: string | null
  commercialRegistrationNumber?: string | null
  taxNumber?: string | null
  businessModel: ProviderBusinessModel
  capabilityIds: string[]
  capacity?: number | null
  commissionRate?: number | null
  approveNow: boolean
}
export interface UpdateProviderSettingsRequest {
  commissionRate?: number | null
  maxDiscountPercent?: number | null
  capacity?: number | null
  delegateExecutorAssignmentToPlatform?: boolean | null
  storeModuleEnabled?: boolean | null
  counterModuleEnabled?: boolean | null
  supervisorMaxDiscountPercent?: number | null
  businessModel?: ProviderBusinessModel | null
  baseLatitude?: number | null
  baseLongitude?: number | null
}
export interface ReviewProviderDocumentRequest {
  notes?: string | null
}
export interface ProviderAdminListItemResponse {
  id: string
  tenantCode: string
  type: ProviderType
  legalName: string
  displayName: string
  phone: string
  city: string | null
  verificationStatus: ProviderVerificationStatus
  businessModel: ProviderBusinessModel
  pendingBusinessModel: ProviderBusinessModel | null
  businessModelRequestedAt: string | null
  tenantIsActive: boolean
  capacity: number
  executorsCount: number
  activeItems: number
  averageRating: number
  ratingsCount: number
  completedItemsCount: number
  submittedAt: string | null
  isDemo: boolean
  createdAt: string
}
export interface ProviderTenantResponse {
  id: string
  code: string
  name: string
  isActive: boolean
  subscriptionExpiresAt: string | null
}
export interface ExecutorSummaryResponse {
  id: string
  userId: string
  fullName: string
  phone: string | null
  specialization: string | null
  availability: ExecutorAvailability
  canRepair: boolean
  canDeliver: boolean
  maxConcurrentJobs: number
  activeJobs: number
  capabilities: LookupResponse[]
  averageRating: number
  completedItemsCount: number
  isActive: boolean
  assignmentSuspendedAt: string | null
}
export interface ProviderAdminDetailResponse {
  profile: ProviderOrganizationResponse
  tenant: ProviderTenantResponse
  reviewedByUserId: string | null
  documents: ProviderDocumentResponse[]
  capabilities: LookupResponse[]
  coverageAreas: CoverageAreaResponse[]
  members: TeamMemberResponse[]
  executors: ExecutorSummaryResponse[]
  activeItems: number
  pendingAssignments: number
  totalItems: number
}

// ── Providers/ProviderBranchDtos.cs
export interface SaveProviderBranchRequest {
  name: string
  code: string
  phone?: string | null
  whatsAppNumber?: string | null
  city?: string | null
  district?: string | null
  addressLine?: string | null
  latitude?: number | null
  longitude?: number | null
  receivesPlatformDevices: boolean
  counterEnabled: boolean
  autoSendWhatsApp: boolean
  allowScanToClaim: boolean
  termsText?: string | null
  receiptFooter?: string | null
  abandonAfterDays?: number | null
  storageFeePerDay?: number | null
  freeStorageDays?: number | null
}
export interface SetBranchActiveRequest {
  isActive: boolean
}
export interface BranchOpeningHoursRequest {
  dayOfWeek: DayOfWeek
  opens?: string | null
  closes?: string | null
  isClosed: boolean
}
export interface SetBranchOpeningHoursRequest {
  days: BranchOpeningHoursRequest[]
}
export interface AddBranchClosureRequest {
  startsOn: string
  endsOn: string
  reason?: string | null
}
export interface SetBranchMembersRequest {
  memberIds: string[]
}
export interface SetExecutorHomeBranchRequest {
  branchId?: string | null
}
export interface ChangeItemBranchRequest {
  branchId: string
}
export interface BranchOpeningHoursResponse {
  dayOfWeek: DayOfWeek
  opens: string | null
  closes: string | null
  isClosed: boolean
}
export interface BranchClosureResponse {
  id: string
  startsOn: string
  endsOn: string
  reason: string | null
}
export interface BranchMemberResponse {
  memberId: string
  userId: string
  fullName: string
  role: ProviderMemberRole
}
export interface ProviderBranchResponse {
  id: string
  whatsAppGlobalEnabled: boolean
  name: string
  code: string
  isMain: boolean
  isActive: boolean
  phone: string | null
  whatsAppNumber: string | null
  city: string | null
  district: string | null
  addressLine: string | null
  latitude: number | null
  longitude: number | null
  receivesPlatformDevices: boolean
  counterEnabled: boolean
  autoSendWhatsApp: boolean
  allowScanToClaim: boolean
  termsText: string | null
  termsVersion: number
  receiptLogoUrl: string | null
  receiptFooter: string | null
  abandonAfterDays: number | null
  storageFeePerDay: number | null
  freeStorageDays: number
  effectiveAbandonAfterDays: number
  openingHours: BranchOpeningHoursResponse[]
  closures: BranchClosureResponse[]
  members: BranchMemberResponse[]
  executorsCount: number
  openItemsCount: number
  devicesInBranchCount: number
  createdAt: string
  updatedAt: string | null
}
export interface BranchOptionResponse {
  id: string
  name: string
  code: string
  isMain: boolean
  isActive: boolean
  receivesPlatformDevices: boolean
  counterEnabled: boolean
  termsText: string | null
  termsVersion: number
  phone: string | null
  addressLine: string | null
}
export interface MyCounterAccessResponse {
  available: boolean
  reason: string | null
}
export interface MyBranchesResponse {
  allBranches: boolean
  branches: BranchOptionResponse[]
  counter: MyCounterAccessResponse
}

// ── Providers/ProviderGrowthDtos.cs
export interface WalletResponse {
  availableAmount: number
  availableItems: number
  deductionsAmount: number
  onHoldAmount: number
  onHoldItems: number
  nextReleaseAt: string | null
  inProcessingAmount: number
  paidAmount: number
  lastPaidAt: string | null
  currency: string
  minWithdrawalAmount: number
  holdDays: number
  hasOpenWithdrawal: boolean
  canWithdraw: boolean
  cannotWithdrawReason: string | null
  bankAccount: BankAccountResponse | null
}
export interface BankAccountResponse {
  bankName: string
  ibanMasked: string
  accountHolderName: string
}
export interface UpdateBankAccountRequest {
  bankName: string
  iban: string
  accountHolderName: string
}
export interface BankAccountDetailResponse {
  bankName: string | null
  iban: string | null
  accountHolderName: string | null
}
export interface WalletItemResponse {
  kind: WalletItemKind
  serviceItemId: string
  referenceId: string | null
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  completedAt: string
  grossAmount: number
  commissionAmount: number
  netAmount: number
  availableAt: string | null
}
export interface WalletItemsRequest extends PaginatedRequest {
  bucket?: WalletItemsBucket
}
export interface CreateWithdrawalRequest {
  note?: string | null
}
export interface WithdrawalListRequest extends PaginatedRequest {
  status?: ProviderWithdrawalStatus | null
}
export interface WithdrawalResponse {
  id: string
  status: ProviderWithdrawalStatus
  amount: number
  itemsCount: number
  bankName: string
  ibanMasked: string
  accountHolderName: string
  note: string | null
  rejectionReason: string | null
  settlementId: string | null
  settlementNumber: string | null
  paymentReference: string | null
  createdAt: string
  paidAt: string | null
  closedAt: string | null
}
export interface AdminWithdrawalResponse extends WithdrawalResponse {
  providerOrganizationId: string
  organizationName: string
  iban: string
  requestedBy: string | null
}
export interface AdminWithdrawalListRequest extends PaginatedRequest {
  status?: ProviderWithdrawalStatus | null
  providerOrganizationId?: string | null
}
export interface RejectWithdrawalRequest {
  reason: string
}
export interface ProviderDemandRequest {
  radiusKm: number
}
export interface ProviderDemandResponse {
  waitingCustomers: number
  baseLatitude: number | null
  baseLongitude: number | null
  rows: ProviderDemandRow[]
}
export interface ProviderDemandRow {
  canonicalServiceId: string
  serviceNameAr: string
  serviceNameEn: string
  city: string
  district: string | null
  waiting: number
  oldestSince: string
  distanceKm: number | null
  needsCapability: boolean
  needsCoverage: boolean
  missingCapabilityIds: string[]
}
export interface TeamPerformanceRequest {
  from?: string | null
  to?: string | null
  executorId?: string | null
  branchId?: string | null
}
export interface TeamPerformanceResponse {
  from: string
  to: string
  executors: ExecutorPerformance[]
}
export interface ExecutorPerformance {
  executorId: string
  fullName: string
  isActive: boolean
  completed: number
  averageRating: number | null
  ratingsCount: number
  onTimeRate: number | null
  scheduledArrivals: number
  acceptanceRate: number | null
  assignmentsOffered: number
  assignmentsRejected: number
  assignmentsTimedOut: number
  quotationsSent: number
  quotationsRejected: number
  quotationRejectionRate: number | null
  averageWorkMinutes: number | null
  warrantyClaims: number
  disputes: number
  cancelledAfterAssignment: number
  revenue: number
}
export interface ExecutorScheduleResponse {
  executorId: string
  workingHours: WorkingHoursEntry[]
  timeOff: TimeOffResponse[]
  timeZone: string
  isOffNow: boolean
}
export interface WorkingHoursEntry {
  dayOfWeek: DayOfWeek
  start: string
  end: string
}
export interface UpdateWorkingHoursRequest {
  days: WorkingHoursEntry[]
}
export interface TimeOffResponse {
  id: string
  startsAt: string
  endsAt: string
  reason: ExecutorTimeOffReason
  note: string | null
  conflictingJobs: number
}
export interface CreateTimeOffRequest {
  startsAt: string
  endsAt: string
  reason: ExecutorTimeOffReason
  note?: string | null
}
export interface TeamMapResponse {
  generatedAt: string
  baseLatitude: number | null
  baseLongitude: number | null
  executors: TeamMapExecutor[]
  jobs: TeamMapJob[]
}
export interface TeamMapExecutor {
  executorId: string
  fullName: string
  availability: ExecutorAvailability
  isOffNow: boolean
  latitude: number | null
  longitude: number | null
  locationAt: string | null
  locationStale: boolean
  activeJobs: number
  currentJobId: string | null
  distanceToJobKm: number | null
  etaMinutes: number | null
}
export interface TeamMapJob {
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  executorId: string | null
  executorName: string | null
  latitude: number | null
  longitude: number | null
  district: string | null
  scheduledStart: string | null
  scheduledEnd: string | null
  isLate: boolean
}

// ── Providers/ProviderJoinDtos.cs
export interface JoinConfigResponse {
  inviteRequired: boolean
  steps: number[]
  optionalSteps: number[]
  maxPrices: number
  maxPrice: number
  maxFileBytes: number
  defaultCity: string
  cities: string[]
  cityOptions: JoinCityOption[]
}
export interface JoinOpenRequest {
  code?: string | null
}
export interface JoinOpenResponse {
  state: ProviderJoinOpenState
  code: string | null
  registration: JoinRegistrationResponse | null
}
export interface JoinConfirmPhoneRequest {
  code: string
  phone: string
}
export interface JoinSessionResponse {
  resumeToken: string
  registration: JoinRegistrationResponse
}
export interface JoinBasicsRequest {
  code?: string | null
  fullName: string
  phone: string
  type: ProviderType
  companyName?: string | null
  city: string
}
export interface JoinServicesRequest {
  serviceIds: string[]
}
export interface JoinDistrictsRequest {
  districts: string[]
}
export interface JoinTechnicianRow {
  name: string
  phone: string | null
  specialty: string | null
}
export interface JoinCapacityRequest {
  techniciansCount?: number | null
  hasWorkshop?: boolean | null
  workshopAddress?: string | null
  hasTransportVehicle?: boolean | null
  technicians: JoinTechnicianRow[]
  yearsOfExperience?: number | null
  hasTools?: boolean | null
  hasCar?: boolean | null
  residency?: ProviderJoinResidency | null
  worksWithCompany?: boolean | null
  employerName?: string | null
  workDays: number[]
  workFrom?: string | null
  workTo?: string | null
}
export interface JoinPriceRow {
  serviceId: string
  price: number
}
export interface JoinPricesRequest {
  prices: JoinPriceRow[]
}
export interface JoinFinishRequest {
  documentsLater: boolean
}
export interface JoinDocumentInfo {
  id: string
  type: ProviderJoinDocumentType
  documentNumber: string | null
  kind: string
  sizeBytes: number
  uploadedAt: string
}
export interface JoinRegistrationResponse {
  number: string
  completedSteps: number[]
  nextStep: number
  completed: boolean
  canUploadDocuments: boolean
  waitlisted: boolean
  fullName: string
  phone: string
  type: ProviderType
  companyName: string | null
  city: string
  serviceIds: string[]
  districts: string[]
  techniciansCount: number | null
  hasWorkshop: boolean | null
  workshopAddress: string | null
  hasTransportVehicle: boolean | null
  technicians: JoinTechnicianRow[]
  yearsOfExperience: number | null
  hasTools: boolean | null
  hasCar: boolean | null
  residency: ProviderJoinResidency | null
  worksWithCompany: boolean | null
  employerName: string | null
  workDays: number[]
  workFrom: string | null
  workTo: string | null
  prices: JoinPriceRow[]
  documents: JoinDocumentInfo[]
  documentsComplete: boolean
  documentsLater: boolean
  hasStatusLink: boolean
  statusToken: string | null
}
export interface JoinStatusStage {
  status: ProviderJoinStatus
  state: string
}
export interface JoinStatusDocument {
  type: ProviderJoinDocumentType
  uploadedAt: string
}
export interface JoinStatusResponse {
  number: string
  firstName: string
  type: ProviderType
  status: ProviderJoinStatus
  stages: JoinStatusStage[]
  rejected: boolean
  waitlisted: boolean
  statusChangedAt: string | null
  formCompleted: boolean
  allowedDocuments: ProviderJoinDocumentType[]
  missingDocuments: ProviderJoinDocumentType[]
  documents: JoinStatusDocument[]
  canUploadDocuments: boolean
  maxFileBytes: number
}
export interface JoinCatalogResponse {
  categories: JoinCategoryOption[]
}
export interface JoinCategoryOption {
  id: string
  nameAr: string
  nameEn: string
  iconUrl: string | null
  services: JoinServiceOption[]
}
export interface JoinServiceOption {
  id: string
  nameAr: string
  nameEn: string
  subcategoryNameAr: string
  subcategoryNameEn: string
}
export interface JoinCityOption {
  name: string
  nameEn: string
}
export interface JoinDistrictsResponse {
  city: string
  districts: JoinDistrictOption[]
}
export interface JoinDistrictOption {
  name: string
  nameEn: string | null
}
export interface JoinRequestListQuery {
  status?: ProviderJoinStatus | null
  type?: ProviderType | null
  categoryId?: string | null
  district?: string | null
  search?: string | null
}
export interface JoinRequestRow {
  id: string
  number: string
  fullName: string
  type: ProviderType
  companyName: string | null
  phone: string
  city: string
  services: string[]
  districtsCount: number
  documentsComplete: boolean
  status: ProviderJoinStatus
  completed: boolean
  stepsDone: number
  stepsTotal: number
  code: string | null
  createdAt: string
  updatedAt: string | null
}
export interface JoinStatusCount {
  status: ProviderJoinStatus
  count: number
}
export interface JoinRequestListResponse {
  items: JoinRequestRow[]
  statusCounts: JoinStatusCount[]
  totalCount: number
}
export interface JoinRequestServiceInfo {
  id: string
  nameAr: string
  categoryId: string
  categoryNameAr: string
  subcategoryNameAr: string
}
export interface JoinRequestPriceInfo {
  serviceId: string
  nameAr: string
  categoryNameAr: string
  price: number
}
export interface JoinRequestDocumentInfo {
  id: string
  type: ProviderJoinDocumentType
  documentNumber: string | null
  contentType: string
  sizeBytes: number
  uploadedAt: string
}
export interface JoinRequestEventInfo {
  id: string
  kind: ProviderJoinEventKind
  fromStatus: ProviderJoinStatus | null
  toStatus: ProviderJoinStatus | null
  text: string | null
  actorName: string | null
  createdAt: string
}
export interface JoinRequestDetailResponse {
  id: string
  number: string
  status: ProviderJoinStatus
  rejectionReason: string | null
  code: string | null
  codeSentToName: string | null
  completed: boolean
  completedAt: string | null
  completedSteps: number[]
  steps: number[]
  waitlisted: boolean
  fullName: string
  phone: string
  type: ProviderType
  companyName: string | null
  city: string
  services: JoinRequestServiceInfo[]
  districts: string[]
  techniciansCount: number | null
  hasWorkshop: boolean | null
  workshopAddress: string | null
  hasTransportVehicle: boolean | null
  technicians: JoinTechnicianRow[]
  yearsOfExperience: number | null
  hasTools: boolean | null
  hasCar: boolean | null
  residency: ProviderJoinResidency | null
  worksWithCompany: boolean | null
  employerName: string | null
  workDays: number[]
  workFrom: string | null
  workTo: string | null
  prices: JoinRequestPriceInfo[]
  documents: JoinRequestDocumentInfo[]
  documentsComplete: boolean
  documentsLater: boolean
  missingDocuments: ProviderJoinDocumentType[]
  events: JoinRequestEventInfo[]
  createdAt: string
  updatedAt: string | null
}
export interface ChangeJoinStatusRequest {
  status: ProviderJoinStatus
  reason?: string | null
}
export interface AddJoinNoteRequest {
  text: string
}
export interface JoinCodeResponse {
  id: string
  code: string
  sentToName: string | null
  isActive: boolean
  used: boolean
  usedAt: string | null
  requestId: string | null
  requestNumber: string | null
  requestName: string | null
  createdAt: string
}
export interface JoinCodesResponse {
  inviteRequired: boolean
  codes: JoinCodeResponse[]
}
export interface CreateJoinCodesRequest {
  count: number
}
export interface UpdateJoinCodeRequest {
  sentToName?: string | null
  isActive: boolean
}

// ── Providers/ProviderOrganizationDtos.cs
export interface UpdateProviderProfileRequest {
  legalName: string
  displayName: string
  phone: string
  email?: string | null
  city: string
  address?: string | null
  description?: string | null
  commercialRegistrationNumber?: string | null
  taxNumber?: string | null
}
export interface UploadProviderDocumentRequest {
  type: ProviderDocumentType
  documentNumber?: string | null
  expiresAt?: string | null
}
export interface UpdateProviderCapabilitiesRequest {
  capabilityIds: string[]
}
export interface CoverageAreaRequest {
  name?: string | null
  city: string
  district?: string | null
  latitude?: number | null
  longitude?: number | null
  radiusKm?: number | null
  polygon?: GeoPoint[] | null
}
export interface GeoPoint {
  latitude: number
  longitude: number
}
export interface UpdateProviderOperationsRequest {
  capacity: number
  delegateExecutorAssignmentToPlatform: boolean
}
export interface UpdateProviderBusinessModelRequest {
  businessModel: ProviderBusinessModel
}
export interface OnboardingStepsResponse {
  profileComplete: boolean
  documentsUploaded: boolean
  capabilitiesSet: boolean
  coverageSet: boolean
  capacitySet: boolean
  businessModelSet: boolean
  capabilitiesRequired: boolean
  coverageRequired: boolean
  canSubmit: boolean
}
export interface ProviderOrganizationResponse {
  id: string
  tenantCode: string
  type: ProviderType
  legalName: string
  displayName: string
  commercialRegistrationNumber: string | null
  taxNumber: string | null
  phone: string
  email: string | null
  city: string | null
  address: string | null
  description: string | null
  logoUrl: string | null
  verificationStatus: ProviderVerificationStatus
  businessModel: ProviderBusinessModel
  pendingBusinessModel: ProviderBusinessModel | null
  businessModelRequestedAt: string | null
  counterSubscriptionStatus: ProviderSubscriptionStatus | null
  submittedAt: string | null
  reviewedAt: string | null
  reviewNotes: string | null
  trialEndsAt: string | null
  capacity: number
  delegateExecutorAssignmentToPlatform: boolean
  commissionRate: number
  maxDiscountPercent: number | null
  storeModuleEnabled: boolean
  counterModuleEnabled: boolean
  supervisorMaxDiscountPercent: number
  branchesCount: number
  baseLatitude: number | null
  baseLongitude: number | null
  isDemo: boolean
  averageRating: number
  ratingsCount: number
  completedItemsCount: number
  documentsCount: number
  capabilitiesCount: number
  coverageAreasCount: number
  membersCount: number
  executorsCount: number
  createdAt: string
  updatedAt: string | null
  steps: OnboardingStepsResponse
}
export interface ProviderDocumentResponse {
  id: string
  type: ProviderDocumentType
  url: string
  documentNumber: string | null
  expiresAt: string | null
  status: ProviderDocumentStatus
  reviewNotes: string | null
  reviewedAt: string | null
  uploadedAt: string
}
export interface CoverageAreaResponse {
  id: string
  name: string | null
  shape: CoverageShape
  city: string
  district: string | null
  latitude: number | null
  longitude: number | null
  radiusKm: number | null
  polygon: GeoPoint[]
  isActive: boolean
}
export interface ServiceItemStatusCountResponse {
  status: ServiceItemStatus
  count: number
}
export interface ProviderDashboardResponse {
  verificationStatus: ProviderVerificationStatus
  trialEndsAt: string | null
  capacity: number
  activeItems: number
  pendingAssignments: number
  todayScheduledItems: number
  activeExecutors: number
  averageRating: number
  ratingsCount: number
  completedItemsCount: number
  itemsByStatus: ServiceItemStatusCountResponse[]
}
export interface ProviderCapabilitiesResponse {
  capabilities: LookupResponse[]
}

// ── Providers/ProviderPriceDtos.cs
export interface ProviderPriceRowResponse {
  serviceId: string
  serviceCode: string
  serviceNameAr: string
  serviceNameEn: string
  categoryId: string
  categoryNameAr: string
  subcategoryNameAr: string
  pricingType: PricingType
  priceUnitAr: string | null
  city: string
  district: string | null
  price: number | null
  unitNote: string | null
  note: string | null
  source: ProviderPriceSource | null
  updatedAt: string | null
  daysSinceUpdate: number | null
  platformPrice: number | null
  commissionRate: number
  netAmount: number | null
}
export interface ProviderPriceListRequest extends PaginatedRequest {
  categoryId?: string | null
  serviceId?: string | null
  city?: string | null
  district?: string | null
  wholeCityOnly?: boolean | null
  search?: string | null
  missingOnly?: boolean | null
}
export interface ProviderPriceListResponse {
  page: PaginatedResponse<ProviderPriceRowResponse>
  lineCount: number
  pricedCount: number
  canEdit: boolean
}
export interface ProviderPriceAreaResponse {
  city: string
  district: string | null
  label: string
}
export interface ProviderPriceCategoryResponse {
  id: string
  nameAr: string
  serviceCount: number
}
export interface ProviderPriceOptionsResponse {
  areas: ProviderPriceAreaResponse[]
  categories: ProviderPriceCategoryResponse[]
}
export interface ProviderPriceInput {
  serviceId: string
  city: string
  district: string | null
  price: number | null
  unitNote: string | null
  note: string | null
}
export interface SaveProviderPricesRequest {
  items: ProviderPriceInput[]
}
export interface SaveProviderPricesResponse {
  saved: number
  cleared: number
  unchanged: number
}
export interface AdjustProviderPricesRequest {
  percent: number
  categoryId?: string | null
  serviceId?: string | null
  city?: string | null
}
export interface AdjustProviderPricesResponse {
  updated: number
}
export interface ProviderPriceImportError {
  row: number
  message: string
}
export interface ProviderPriceImportResponse {
  saved: number
  cleared: number
  unchanged: number
  skipped: number
  errors: ProviderPriceImportError[]
}

// ── Providers/ProviderRegistrationDtos.cs
export interface ProviderRegistrationRequest {
  type: ProviderType
  legalName: string
  displayName: string
  phone: string
  email?: string | null
  city: string
  ownerFullName: string
  otpCode: string
  deviceId?: string | null
  businessModel: ProviderBusinessModel
  mainBranch?: RegistrationBranchRequest | null
}
export interface RegistrationBranchRequest {
  name?: string | null
  district?: string | null
  addressLine?: string | null
  latitude?: number | null
  longitude?: number | null
}
export interface ProviderRegistrationResponse {
  providerOrganizationId: string
  tenantCode: string
  phoneNumber: string
  session: AuthResponse
}

// ── Providers/ProviderTeamDtos.cs
export interface CreateSupervisorRequest {
  fullName: string
  phone: string
  email?: string | null
}
export interface CreateExecutorRequest {
  fullName: string
  phone: string
  email?: string | null
  specialization?: string | null
  maxConcurrentJobs: number
  maxQuoteTotal?: number | null
  maxDiscountPercent?: number | null
  capabilityIds: string[]
}
export interface ExecutorListRequest extends PaginatedRequest {
  availability?: ExecutorAvailability | null
  activeFilter?: ActiveFilter | null
  search?: string | null
}
export interface UpdateExecutorRequest {
  fullName: string
  phone: string
  email?: string | null
  specialization?: string | null
  maxConcurrentJobs: number
  maxQuoteTotal?: number | null
  maxDiscountPercent?: number | null
}
export interface UpdateExecutorCapabilitiesRequest {
  capabilityIds: string[]
}
export interface SetExecutorActiveRequest {
  isActive: boolean
}
export interface SetExecutorAvailabilityRequest {
  availability: ExecutorAvailability
}
export interface TeamMemberResponse {
  id: string
  userId: string
  fullName: string
  username: string
  phone: string | null
  email: string | null
  role: ProviderMemberRole
  isActive: boolean
  joinedAt: string
  executorId: string | null
  branchIds: string[]
}
export interface ExecutorResponse {
  id: string
  userId: string
  fullName: string
  username: string
  phone: string | null
  email: string | null
  language: string
  specialization: string | null
  availability: ExecutorAvailability
  homeBranchId: string | null
  homeBranchName: string | null
  canRepair: boolean
  canDeliver: boolean
  maxConcurrentJobs: number
  maxQuoteTotal: number | null
  maxDiscountPercent: number | null
  activeJobs: number
  capabilities: LookupResponse[]
  averageRating: number
  ratingsCount: number
  completedItemsCount: number
  isActive: boolean
  assignmentSuspendedAt: string | null
  assignmentSuspensionReason: string | null
  createdAt: string
}

// ── Quality/DisputeDtos.cs
export interface CreateDisputeRequest {
  parentOrderId: string
  serviceItemId?: string | null
  subject: string
  description: string
}
export interface DisputeListRequest extends PaginatedRequest {
  status?: DisputeStatus | null
  orderNumber?: string | null
  from?: string | null
  to?: string | null
}
export interface CustomerDisputeListRequest extends PaginatedRequest {
  status?: DisputeStatus | null
}
export interface ProviderDisputeListRequest extends PaginatedRequest {
  status?: DisputeStatus | null
}
export interface EscalateDisputeRequest {
  notes: string
}
export interface ResolveDisputeRequest {
  resolutionType: DisputeResolutionType
  refundAmount?: number | null
  resolutionNote: string
}
export interface RejectDisputeRequest {
  notes: string
}
export interface DisputeResponse {
  id: string
  disputeNumber: string
  parentOrderId: string
  orderNumber: string | null
  serviceItemId: string | null
  itemNumber: string | null
  serviceNameAr: string | null
  serviceNameEn: string | null
  subject: string
  description: string
  status: DisputeStatus
  resolutionType: DisputeResolutionType
  resolutionNote: string | null
  refundAmount: number | null
  resolvedAt: string | null
  createdAt: string
  updatedAt: string | null
}
export interface DisputeOrderSummaryResponse {
  id: string
  orderNumber: string | null
  status: ParentOrderStatus
  total: number
  paymentStatus: PaymentStatus
  paymentMethod: PaymentMethod | null
  createdAt: string
}
export interface DisputeItemSummaryResponse {
  id: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  statusBeforeHold: ServiceItemStatus | null
  finalAmount: number
  refundedAmount: number
  completedAt: string | null
  completionNotes: string | null
}
export interface DisputeDetailResponse extends DisputeResponse {
  order: DisputeOrderSummaryResponse
  item: DisputeItemSummaryResponse | null
  customer: PersonLookupResponse
  provider: LookupResponse | null
  executor: PersonLookupResponse | null
  timeline: TimelineEventResponse[]
}

// ── Quality/ReviewDtos.cs
export interface CreateReviewRequest {
  serviceRating: number
  executorRating?: number | null
  comment?: string | null
}
export interface ReviewListRequest extends PaginatedRequest {
  providerOrganizationId?: string | null
  executorId?: string | null
  minRating?: number | null
  maxRating?: number | null
  isPublished?: boolean | null
}
export interface ProviderReviewListRequest extends PaginatedRequest {
  executorId?: string | null
}
export interface SetReviewPublishedRequest {
  isPublished: boolean
}
export interface ReviewResponse {
  id: string
  serviceItemId: string
  itemNumber: string | null
  orderNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  customerId: string
  customerName: string | null
  executorId: string | null
  executorName: string | null
  providerOrganizationId: string | null
  providerName: string | null
  serviceRating: number
  executorRating: number | null
  comment: string | null
  isPublished: boolean
  createdAt: string
}
export interface ExecutorReviewSummaryResponse {
  executorId: string
  fullName: string
  averageRating: number
  ratingsCount: number
}
export interface ReviewSummaryResponse {
  averageRating: number
  ratingsCount: number
  distribution: number[]
  executors: ExecutorReviewSummaryResponse[]
}

// ── Reports/TechnicianReportDtos.cs
export interface TechnicianReportRequest {
  from?: string | null
  to?: string | null
}
export interface TechnicianReportResponse {
  executorId: string
  executorName: string
  organizationName: string
  from: string
  to: string
  generatedAt: string
  currency: string
  totals: TechnicianReportTotals
  previous: TechnicianReportTotals
  indicators: TechnicianReportIndicators
  daily: TechnicianDayCount[]
  weekly: TechnicianDayCount[]
  services: TechnicianServiceCount[]
  areas: TechnicianAreaCount[]
  items: TechnicianReportItem[]
  itemsTotal: number
}
export interface TechnicianReportTotals {
  received: number
  completed: number
  inProgress: number
  cancelled: number
  rejected: number
  timedOut: number
  totalValue: number | null
  notCompleted: number
}
export interface TechnicianReportIndicators {
  completionRate: number | null
  acceptanceRate: number | null
  onTimeRate: number | null
  averageRating: number | null
  ratingsCount: number
  averageWorkMinutes: number | null
}
export interface TechnicianDayCount {
  date: string
  completed: number
  received: number
}
export interface TechnicianServiceCount {
  serviceNameAr: string
  serviceNameEn: string
  count: number
}
export interface TechnicianAreaCount {
  city: string | null
  district: string | null
  count: number
}
export interface TechnicianReportItem {
  id: string
  itemNumber: string | null
  orderNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  issueNameAr: string | null
  issueNameEn: string | null
  city: string | null
  district: string | null
  status: ServiceItemStatus
  outcome: TechnicianJobOutcome
  assignedAt: string | null
  acceptedAt: string | null
  startedAt: string | null
  completedAt: string | null
  cancelledAt: string | null
  completionNotes: string | null
  amount: number | null
}
export interface TechnicianHomeSummaryResponse {
  completedToday: number
  inProgress: number
  waitingResponse: number
  completedThisWeek: number
  completedLastWeek: number
  lastSevenDays: TechnicianDayCount[]
}
export interface AdminReportRequest extends TechnicianReportRequest {
  providerOrganizationId?: string | null
  executorId?: string | null
}
export interface AdminTechnicianReportRequest extends PaginatedRequest {
  from?: string | null
  to?: string | null
  providerOrganizationId?: string | null
  executorId?: string | null
}
export interface AdminTechnicianReportRow {
  executorId: string
  executorName: string
  providerOrganizationId: string
  providerName: string
  received: number
  completed: number
  inProgress: number
  cancelled: number
  rejected: number
  timedOut: number
  totalValue: number
  averageRating: number | null
}
export interface FinanceReportResponse {
  from: string
  to: string
  currency: string
  totals: FinanceReportRow
  providers: FinanceReportRow[]
}
export interface FinanceReportRow {
  providerOrganizationId: string | null
  providerName: string
  completedItems: number
  grossAmount: number
  commissionAmount: number
  coveredAmount: number
  collectedInCash: number
  collectedByPlatform: number
  refundedAmount: number
  settledAmount: number
}
export interface OperationsReportResponse {
  from: string
  to: string
  totals: OperationsReportRow
  providers: OperationsReportRow[]
}
export interface OperationsReportRow {
  providerOrganizationId: string | null
  providerName: string
  received: number
  completed: number
  cancelled: number
  open: number
  waitingTechnician: number
  timedOut: number
  averageHoursToComplete: number | null
}

// ── Reports/TrackingDtos.cs
export interface TrackingReportRequest {
  from?: string | null
  to?: string | null
  providerOrganizationId?: string | null
  executorId?: string | null
  canonicalServiceId?: string | null
  branchId?: string | null
}
export interface TrackingItemRef {
  serviceItemId: string
  parentOrderId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
}
export interface JourneyStageStats {
  stage: JourneyStage
  count: number
  medianMinutes: number | null
  p90Minutes: number | null
  averageMinutes: number | null
}
export interface JourneyProviderRow {
  providerOrganizationId: string
  providerName: string
  items: number
  stages: JourneyStageStats[]
  slowestStage: JourneyStage | null
  slowestStageRatio: number | null
}
export interface JourneyHeatCell {
  day: DayOfWeek
  hour: number
  items: number
  medianMinutesToAccepted: number | null
}
export interface JourneySlowItem extends TrackingItemRef {
  providerName: string | null
  executorName: string | null
  stage: JourneyStage
  minutes: number
  timesMedian: number
  checkedOutAt: string
}
export interface JourneyReportResponse {
  from: string
  to: string
  items: number
  completed: number
  stages: JourneyStageStats[]
  providers: JourneyProviderRow[]
  heatmap: JourneyHeatCell[]
  slowest: JourneySlowItem[]
}
export interface PunctualityStats {
  visits: number
  onTime: number
  late: number
  early: number
  onTimeRate: number | null
  averageLateMinutes: number | null
  p90LateMinutes: number | null
}
export interface PunctualityTechnicianRow extends PunctualityStats {
  executorId: string
  fullName: string
  providerOrganizationId: string
  providerName: string
  worstLateMinutes: number | null
}
export interface PunctualityWeek extends PunctualityStats {
  weekStart: string
}
export interface LateVisit extends TrackingItemRef {
  executorId: string
  executorName: string
  providerName: string
  scheduledStart: string | null
  scheduledEnd: string
  arrivedAt: string
  lateMinutes: number
}
export interface PunctualityReportResponse {
  from: string
  to: string
  totals: PunctualityStats
  technicians: PunctualityTechnicianRow[]
  weeks: PunctualityWeek[]
  lateVisits: LateVisit[]
}
export interface QualityTechnicianRow {
  executorId: string
  fullName: string
  providerOrganizationId: string
  providerName: string
  completed: number
  fastCompletions: number
  quotationsSent: number
  quotationsRejected: number
  assignmentsOffered: number
  assignmentsDeclined: number
  assignmentsTimedOut: number
  disputes: number
  ratingsCount: number
  lowRatings: number
  averageRating: number | null
  warrantyClaims: number
  score: number | null
  grade: QualityGrade
}
export interface QualitySignal extends TrackingItemRef {
  kind: QualitySignalKind
  executorId: string
  executorName: string
  at: string
  value: number | null
  limit: number | null
  detail: string | null
}
export interface QualityReportResponse {
  from: string
  to: string
  technicians: QualityTechnicianRow[]
  signals: QualitySignal[]
}
export interface CashHolding {
  executorId: string
  fullName: string
  providerOrganizationId: string
  providerName: string
  heldAmount: number
  items: number
  oldestCollectedAt: string
  daysHeld: number
}
export interface CashHoldingsResponse {
  totalHeld: number
  items: number
  technicians: CashHolding[]
  handedOverLast30Days: number
}
export interface CashItemsRequest {
  executorId: string
  providerOrganizationId?: string | null
  handedOver: boolean
  branchId?: string | null
}
export interface CashItem extends TrackingItemRef {
  amount: number
  collectedAt: string
  handedOverAt: string | null
  handedOverBy: string | null
}
export interface CashHandoverRequest {
  serviceItemIds: string[]
  note?: string | null
}
export interface CashHandoverResponse {
  items: number
  amount: number
}
export interface AuditLogListRequest extends PaginatedRequest {
  from?: string | null
  to?: string | null
  userId?: string | null
  action?: AuditAction | null
  entityType?: string | null
  entityId?: string | null
  search?: string | null
}
export interface AuditLogResponse {
  id: string
  createdAt: string
  userId: string | null
  userName: string
  action: AuditAction
  entityType: string
  entityId: string | null
  oldValue: string | null
  newValue: string | null
  notes: string | null
  ipAddress: string | null
  tenantId: string | null
  via: string | null
  viaReference: string | null
}
export interface AuditEntityTypeCount {
  entityType: string
  count: number
}
export interface SystemHealthResponse {
  checkedAt: string
  environment: string
  version: string | null
  startedAt: string
  uptimeHours: number
  process: ProcessHealth
  database: DatabaseHealth
  jobs: JobsHealth
  ai: AiHealth
  push: PushStatusResponse
  sentryEnabled: boolean
}
export interface ProcessHealth {
  workingSetMb: number
  memoryLimitMb: number
  managedHeapMb: number
  is64Bit: boolean
  processorCount: number
}
export interface DatabaseHealth {
  ok: boolean
  roundTripMs: number | null
  error: string | null
}
export interface JobsHealth {
  ok: boolean
  servers: number
  enqueued: number
  processing: number
  scheduled: number
  failed: number
  recurring: RecurringJobHealth[]
  error: string | null
}
export interface RecurringJobHealth {
  id: string
  cron: string | null
  lastRunAt: string | null
  lastState: string | null
  nextRunAt: string | null
  error: string | null
}
export interface AiHealth {
  callsLast24Hours: number
  failedLast24Hours: number
  medianLatencyMs: number | null
  lastFailureAt: string | null
  lastFailure: string | null
}

// ── Scheduling/SchedulingDtos.cs
export interface RouteRequest {
  date?: string | null
}
export interface RouteResponse {
  date: string
  executorId: string
  executorName: string | null
  startSource: string
  startLatitude: number | null
  startLongitude: number | null
  stops: RouteStopResponse[]
  totalKm: number
  totalDriveMinutes: number
  bookedOrderKm: number
  savedKm: number
  withoutLocation: number
}
export interface RouteStopResponse {
  order: number
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  district: string | null
  city: string | null
  latitude: number | null
  longitude: number | null
  windowStart: string | null
  windowEnd: string | null
  driveKm: number | null
  driveMinutes: number | null
  estimatedArrival: string | null
  durationMinutes: number
  lateRisk: boolean
}
export interface DemandForecastRequest {
  days: number
  city?: string | null
  categoryId?: string | null
}
export interface DemandForecastResponse {
  from: string
  to: string
  historyWeeks: number
  trend: number
  history: DemandDayResponse[]
  forecast: DemandDayResponse[]
  heatmap: DemandCellResponse[]
  topCategories: DemandShareResponse[]
  topDistricts: DemandShareResponse[]
  activeTechnicians: number
  dailyCapacity: number
  peakLoadPercent: number
}
export interface DemandDayResponse {
  date: string
  count: number
  low: number | null
  high: number | null
}
export interface DemandCellResponse {
  weekday: number
  hour: number
  count: number
}
export interface DemandShareResponse {
  nameAr: string
  nameEn: string
  count: number
  percent: number
}

// ── StaffAssistant/StaffAssistantDtos.cs
export interface StaffAssistantContext {
  route: string | null
  entityType: string | null
  entityId: string | null
  branchId: string | null
}
export interface StartStaffAssistantConversationRequest {
  section?: string | null
  context?: StaffAssistantContext | null
}
export interface SendStaffAssistantMessageRequest {
  text: string
  context?: StaffAssistantContext | null
  mediaIds: string[]
}
export interface ConfirmStaffAssistantActionRequest {
  reason?: string | null
}
export interface StaffAssistantConversationListRequest extends PaginatedRequest {
}
export interface StaffAssistantUsageRequest {
  from?: string | null
  to?: string | null
  audience?: StaffAssistantAudience | null
}
export interface StaffAssistantSectionResponse {
  key: string
  nameAr: string
  nameEn: string
  assistantNameAr: string
  assistantNameEn: string
  routes: string[]
  suggestions: string[]
  readTools: number
  writeTools: number
}
export interface StaffAssistantSectionsResponse {
  enabled: boolean
  sections: StaffAssistantSectionResponse[]
  messagesLeftToday: number
}
export interface StaffAssistantKpi {
  label: string
  value: number | null
  text: string | null
  format: string
  hint: string | null
  tone: string | null
}
export interface StaffAssistantTableColumn {
  key: string
  label: string
  format: string
}
export interface StaffAssistantTable {
  columns: StaffAssistantTableColumn[]
  rows: Record<string, unknown>[]
  total: number
  viewAllRoute: string | null
}
export interface StaffAssistantField {
  label: string
  value: string | null
  number: number | null
  format: string
}
export interface StaffAssistantEntity {
  kind: string
  id: string | null
  title: string
  subtitle: string | null
  status: string | null
  statusText: string | null
  fields: StaffAssistantField[]
  route: string | null
}
export interface StaffAssistantStep {
  label: string
  state: string
  hint: string | null
}
export interface StaffAssistantOpenScreen {
  screen: string
  label: string
  serviceItemId: string | null
}
export interface StaffAssistantBriefItem {
  key: string
  severity: string
  text: string
  count: number | null
  route: string | null
  question: string | null
}
export interface StaffAssistantBriefResponse {
  greeting: string
  items: StaffAssistantBriefItem[]
  generatedAt: string
}
export interface StaffAssistantActionDetail {
  label: string
  value: string
}
export interface StaffAssistantActionResponse {
  id: string
  toolName: string
  kind: StaffToolKind
  summary: string
  details: StaffAssistantActionDetail[]
  requiredPermission: string | null
  reasonRequired: boolean
  status: StaffAssistantActionStatus
  expiresAt: string
  reason: string | null
  error: string | null
  resultText: string | null
  entityType: string | null
  entityId: string | null
  route: string | null
  decidedAt: string | null
}
export interface StaffAssistantCard {
  type: string
  title: string | null
  kpis: StaffAssistantKpi[] | null
  table: StaffAssistantTable | null
  entity: StaffAssistantEntity | null
  steps: StaffAssistantStep[] | null
  action: StaffAssistantActionResponse | null
  openScreen: StaffAssistantOpenScreen | null
  brief: StaffAssistantBriefResponse | null
  period: string | null
}
export interface StaffAssistantLink {
  label: string
  route: string
}
export interface StaffAssistantMediaResponse {
  id: string
  url: string
  contentType: string
  sizeBytes: number
}
export interface StaffAssistantMessageResponse {
  id: string
  role: StaffAssistantMessageRole
  text: string
  quickReplies: string[]
  card: StaffAssistantCard | null
  links: StaffAssistantLink[]
  section: string | null
  media: StaffAssistantMediaResponse[]
  createdAt: string
}
export interface StaffAssistantConversationResponse {
  id: string
  audience: StaffAssistantAudience
  section: string
  sectionNameAr: string
  sectionNameEn: string
  title: string | null
  status: StaffAssistantConversationStatus
  canSend: boolean
  contextRoute: string | null
  contextEntityType: string | null
  contextEntityId: string | null
  messages: StaffAssistantMessageResponse[]
  createdAt: string
  lastMessageAt: string
}
export interface StaffAssistantConversationSummaryResponse {
  id: string
  section: string
  title: string | null
  status: StaffAssistantConversationStatus
  lastMessagePreview: string | null
  createdAt: string
  lastMessageAt: string
}
export interface StaffAssistantTurnResponse {
  conversationId: string
  section: string
  canSend: boolean
  userMessage: StaffAssistantMessageResponse
  reply: StaffAssistantMessageResponse
}
export interface StaffAssistantActionResultResponse {
  action: StaffAssistantActionResponse
  message: StaffAssistantMessageResponse | null
}
export interface StaffAssistantUsageTotals {
  conversations: number
  messages: number
  modelCalls: number
  costUsd: number
  actionsProposed: number
  actionsExecuted: number
  actionsFailed: number
  users: number
}
export interface StaffAssistantUsageAudienceRow {
  audience: StaffAssistantAudience
  totals: StaffAssistantUsageTotals
}
export interface StaffAssistantUsageUserRow {
  userId: string
  name: string
  phone: string | null
  audience: StaffAssistantAudience
  providerOrganizationId: string | null
  providerName: string | null
  conversations: number
  messages: number
  costUsd: number
  actionsExecuted: number
  lastMessageAt: string
}
export interface StaffAssistantUsageOrganizationRow {
  providerOrganizationId: string
  name: string
  users: number
  conversations: number
  messages: number
  costUsd: number
}
export interface StaffAssistantUsageToolRow {
  toolName: string
  calls: number
  errors: number
  avgDurationMs: number
}
export interface StaffAssistantUsageResponse {
  from: string
  to: string
  totals: StaffAssistantUsageTotals
  byAudience: StaffAssistantUsageAudienceRow[]
  byUser: StaffAssistantUsageUserRow[]
  byOrganization: StaffAssistantUsageOrganizationRow[]
  tools: StaffAssistantUsageToolRow[]
  monthCostUsd: number
  monthlyBudgetUsd: number
}
export interface StaffAssistantEvalQuestionResult {
  id: string
  audience: StaffAssistantAudience
  section: string
  question: string
  expectedTools: string[]
  calledTools: string[]
  reply: string | null
  passed: boolean
  error: string | null
}
export interface StaffAssistantEvalRunResponse {
  id: string
  promptVersion: string
  model: string
  total: number
  passed: number
  failed: number
  errors: number
  costUsd: number
  startedAt: string
  finishedAt: string | null
  results: StaffAssistantEvalQuestionResult[]
}
export interface StaffAssistantEvalQuestionResponse {
  id: string
  audience: StaffAssistantAudience
  section: string
  question: string
  expectedTools: string[]
}
export interface StaffAssistantToolResponse {
  name: string
  audience: StaffAssistantAudience
  sections: string[]
  kind: StaffToolKind
  permission: string | null
  roles: string | null
  endpoint: string | null
  description: string
}

// ── Staff/StaffDtos.cs
export interface SaveStaffRoleRequest {
  nameAr: string
  nameEn: string
  description?: string | null
  permissions: string[]
}
export interface PermissionResponse {
  code: string
  nameAr: string
  nameEn: string
  implies: string | null
}
export interface PermissionGroupResponse {
  code: string
  nameAr: string
  nameEn: string
  permissions: PermissionResponse[]
}
export interface StaffRoleResponse {
  id: string
  code: string | null
  nameAr: string
  nameEn: string
  description: string | null
  isSystem: boolean
  permissions: string[]
  membersCount: number
  createdAt: string
  updatedAt: string | null
}

// ── Store/StoreCatalogDtos.cs
export interface StoreProductSpecDto {
  labelAr: string
  labelEn: string
  valueAr: string
  valueEn: string
}
export interface StoreProductOptionDto {
  kind: StoreOptionKind
  nameAr: string
  nameEn: string
  values: StoreProductOptionValueDto[]
}
export interface StoreProductOptionValueDto {
  key: string
  valueAr: string
  valueEn: string
  colorHex: string | null
}
export interface StoreProductVariantRequest {
  id?: string | null
  sku?: string | null
  optionValues: string[]
  price: number
  compareAtPrice?: number | null
  stockQuantity: number
  imageId?: string | null
  isActive: boolean
}
export interface UploadStoreImageRequest {
  cleanWithAi: boolean
}
export interface ReprocessStoreImageRequest {
  cleanWithAi: boolean
}
export interface StoreProductImageResponse {
  id: string
  productId: string | null
  status: StoreProductImageStatus
  imageUrl: string | null
  sourceUrl: string | null
  cleanWithAi: boolean
  aiCleaned: boolean
  error: string | null
  sortOrder: number
  createdAt: string
  processedAt: string | null
}
export interface StoreProductVariantResponse {
  id: string
  sku: string
  optionValues: string[]
  labelAr: string
  labelEn: string
  price: number
  compareAtPrice: number | null
  stockQuantity: number
  imageId: string | null
  imageUrl: string | null
  isActive: boolean
}
export interface StoreCategoryListRequest {
  status?: ActiveFilter | null
}
export interface CreateStoreCategoryRequest {
  code: string
  parentId?: string | null
  nameAr: string
  nameEn: string
  iconKey?: string | null
  sortOrder: number
}
export interface UpdateStoreCategoryRequest {
  nameAr: string
  nameEn: string
  iconKey?: string | null
  sortOrder: number
}
export interface SetStoreCategoryActiveRequest {
  isActive: boolean
}
export interface StoreCategoryResponse {
  id: string
  code: string
  parentId: string | null
  nameAr: string
  nameEn: string
  iconKey: string | null
  imageUrl: string | null
  sortOrder: number
  isActive: boolean
  productsCount: number
  children: StoreCategoryResponse[]
}
export interface StoreProductAiDraftRequest {
  imageIds: string[]
  hint?: string | null
  categoryId?: string | null
}
export interface StoreProductDraftResponse {
  product: CreateStoreProductRequest
  categoryNameAr: string | null
  categoryNameEn: string | null
  notes: string[]
}
export interface StoreGalleryImageResponse {
  id: string
  imageUrl: string
}
export interface StoreCustomerVariantResponse {
  id: string
  optionValues: string[]
  labelAr: string
  labelEn: string
  price: number
  compareAtPrice: number | null
  discountPercent: number | null
  inStock: boolean
  availableStock: number
  imageId: string | null
}
export interface StoreProductDetailResponse extends StoreProductCardResponse {
  sectionId: string | null
  sectionNameAr: string | null
  sectionNameEn: string | null
  categoryNameAr: string | null
  categoryNameEn: string | null
  images: StoreGalleryImageResponse[]
  highlightsAr: string[]
  highlightsEn: string[]
  specs: StoreProductSpecDto[]
  options: StoreProductOptionDto[]
  variants: StoreCustomerVariantResponse[]
  related: StoreProductCardResponse[]
}
export interface StoreHomeRailResponse {
  key: string
  titleAr: string
  titleEn: string
  categoryId: string | null
  products: StoreProductCardResponse[]
}
export interface StoreHomeResponse {
  sections: StoreCategoryResponse[]
  rails: StoreHomeRailResponse[]
}

// ── Store/StoreDtos.cs
export interface StoreProductListRequest extends PaginatedRequest {
  status?: ActiveFilter | null
  providerOrganizationId?: string | null
  search?: string | null
  categoryId?: string | null
}
export interface UpdateStoreProductRequest {
  sku: string
  nameAr: string
  nameEn: string
  descriptionAr?: string | null
  descriptionEn?: string | null
  price: number
  requiresDelivery: boolean
  requiresInstallation: boolean
  installationServiceId?: string | null
  deliveryServiceId?: string | null
  warehouseId?: string | null
  categoryId?: string | null
  brand?: string | null
  compareAtPrice?: number | null
  highlightsAr?: string[] | null
  highlightsEn?: string[] | null
  specs?: StoreProductSpecDto[] | null
  keywords?: string | null
  imageIds?: string[] | null
  options?: StoreProductOptionDto[] | null
  variants?: StoreProductVariantRequest[] | null
}
export interface CreateStoreProductRequest extends UpdateStoreProductRequest {
  stockQuantity: number
  fromAiDraft: boolean
}
export interface SetStoreProductActiveRequest {
  isActive: boolean
}
export interface AdjustStockRequest {
  delta: number
}
export interface StoreOrderListRequest extends PaginatedRequest {
  status?: StoreOrderStatus | null
  search?: string | null
  orderNumber?: string | null
}
export interface UpdateStoreOrderStatusRequest {
  status: StoreOrderStatus
  reason?: string | null
}
export interface StoreCatalogRequest extends PaginatedRequest {
  search?: string | null
  includeOutOfStock?: boolean
  categoryId?: string | null
  onSale?: boolean
  sort?: StoreProductSort | null
}
export interface AddStoreCartItemRequest {
  productId: string
  variantId?: string | null
  quantity: number
}
export interface UpdateStoreCartItemRequest {
  quantity: number
}
export interface StoreCheckoutRequest {
  addressId: string
  paymentMethod: PaymentMethod
  customerNotes?: string | null
}
export interface StoreRetryPaymentRequest {
  paymentMethod: PaymentMethod
}
export interface CustomerStoreOrderListRequest extends PaginatedRequest {
  status?: StoreOrderStatus | null
}
export interface StoreProductResponse {
  id: string
  sku: string
  nameAr: string
  nameEn: string
  descriptionAr: string | null
  descriptionEn: string | null
  price: number
  compareAtPrice: number | null
  stockQuantity: number
  imageUrl: string | null
  providerOrganizationId: string | null
  providerName: string | null
  requiresDelivery: boolean
  requiresInstallation: boolean
  installationServiceId: string | null
  deliveryServiceId: string | null
  warehouseId: string | null
  warehouseName: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string | null
  categoryId: string | null
  categoryNameAr: string | null
  categoryNameEn: string | null
  sectionId: string | null
  sectionNameAr: string | null
  sectionNameEn: string | null
  brand: string | null
  highlightsAr: string[]
  highlightsEn: string[]
  specs: StoreProductSpecDto[]
  keywords: string | null
  images: StoreProductImageResponse[]
  options: StoreProductOptionDto[]
  variants: StoreProductVariantResponse[]
  hasVariants: boolean
  soldCount: number
  isAiGenerated: boolean
  missingForSale: string[]
}
export interface StoreProductCardResponse {
  id: string
  nameAr: string
  nameEn: string
  descriptionAr: string | null
  descriptionEn: string | null
  price: number
  compareAtPrice: number | null
  discountPercent: number | null
  currency: string
  imageUrl: string | null
  brand: string | null
  categoryId: string | null
  hasVariants: boolean
  colorSwatches: string[]
  isNew: boolean
  inStock: boolean
  availableStock: number
  requiresDelivery: boolean
  requiresInstallation: boolean
  providerName: string | null
}
export interface StoreCartItemResponse {
  id: string
  productId: string
  variantId: string | null
  productNameAr: string
  productNameEn: string
  variantLabelAr: string | null
  variantLabelEn: string | null
  imageUrl: string | null
  quantity: number
  unitPrice: number
  total: number
  availableStock: number
  requiresInstallation: boolean
}
export interface StoreCartResponse {
  id: string
  currency: string
  itemsCount: number
  subtotal: number
  deliveryFee: number
  installationFee: number
  total: number
  items: StoreCartItemResponse[]
}
export interface StoreOrderItemResponse {
  id: string
  productId: string
  variantId: string | null
  productNameAr: string
  productNameEn: string
  variantLabelAr: string | null
  variantLabelEn: string | null
  imageUrl: string | null
  quantity: number
  unitPrice: number
  total: number
}
export interface StoreOrderSummaryResponse {
  id: string
  orderNumber: string | null
  status: StoreOrderStatus
  paymentStatus: PaymentStatus
  paymentMethod: PaymentMethod | null
  currency: string
  itemsCount: number
  subtotal: number
  deliveryFee: number
  installationFee: number
  total: number
  customerName: string | null
  fulfillmentOrderNumber: string | null
  createdAt: string
  checkedOutAt: string | null
  paidAt: string | null
  deliveredAt: string | null
  cancelledAt: string | null
}
export interface StoreOrderDetailResponse extends StoreOrderSummaryResponse {
  customerPhone: string | null
  customerNotes: string | null
  address: OrderAddressResponse
  items: StoreOrderItemResponse[]
  fulfillment: StoreFulfillmentResponse | null
}
export interface StoreFulfillmentResponse {
  parentOrderId: string
  orderNumber: string | null
  status: ParentOrderStatus
  paymentStatus: PaymentStatus
  items: StoreFulfillmentItemResponse[]
}
export interface StoreFulfillmentItemResponse {
  serviceItemId: string
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  executionMode: ExecutionMode
  status: ServiceItemStatus
  providerName: string | null
  executorName: string | null
  scheduledStart: string | null
  scheduledEnd: string | null
  completedAt: string | null
}

// ── Store/StoreWarehouseDtos.cs
export interface StoreWarehouseRequest {
  name: string
  city: string
  district?: string | null
  addressLine?: string | null
  latitude?: number | null
  longitude?: number | null
  contactName?: string | null
  contactPhone?: string | null
  notes?: string | null
  isActive: boolean
}
export interface StoreWarehouseListRequest {
  providerOrganizationId?: string | null
  platformOnly?: boolean
  includeInactive?: boolean
}
export interface StoreWarehouseResponse {
  id: string
  providerOrganizationId: string | null
  providerName: string | null
  name: string
  city: string
  district: string | null
  addressLine: string | null
  latitude: number
  longitude: number
  contactName: string | null
  contactPhone: string | null
  notes: string | null
  isActive: boolean
  productCount: number
  createdAt: string
  updatedAt: string | null
}
export interface StorePickupStopResponse {
  warehouseId: string | null
  place: string
  latitude: number | null
  longitude: number | null
  contactName: string | null
  contactPhone: string | null
  notes: string | null
  items: string[]
}

// ── Subscriptions/HomeInspectionDtos.cs
export interface HomeInspectionResponse {
  id: string | null
  serviceItemId: string
  orderId: string
  orderNumber: string | null
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  subscriptionId: string | null
  addressLabel: string | null
  district: string | null
  inspectorName: string | null
  status: HomeInspectionStatus | null
  score: number | null
  goodCount: number
  needsAttentionCount: number
  urgentCount: number
  summary: string | null
  submittedAt: string | null
  updatedAt: string | null
  canEdit: boolean
  areas: HomeInspectionAreaResponse[]
  checks: HomeInspectionCheckResponse[]
}
export interface HomeInspectionAreaResponse {
  key: string
  nameAr: string
  nameEn: string
}
export interface HomeInspectionCheckResponse {
  key: string
  areaKey: string
  labelAr: string
  labelEn: string
  result: HomeInspectionResult | null
  note: string | null
  recommendedServiceId: string | null
  recommendedServiceNameAr: string | null
  recommendedServiceNameEn: string | null
}
export interface HomeInspectionSummaryResponse {
  id: string
  serviceItemId: string
  itemNumber: string | null
  status: HomeInspectionStatus
  score: number
  needsAttentionCount: number
  urgentCount: number
  submittedAt: string | null
}
export interface SaveHomeInspectionRequest {
  summary?: string | null
  checks: SaveHomeInspectionCheckRequest[]
  submit: boolean
}
export interface SaveHomeInspectionCheckRequest {
  key: string
  result?: HomeInspectionResult | null
  note?: string | null
}

// ── Subscriptions/HomeSubscriptionDtos.cs
export interface SubscriptionPlanResponse {
  id: string
  code: string
  nameAr: string
  nameEn: string
  descriptionAr: string | null
  descriptionEn: string | null
  price: number
  currency: string
  termMonths: number
  unitNameAr: string | null
  unitNameEn: string | null
  includedUnits: number
  extraUnitPrice: number
  maxUnits: number
  waitingDays: number
  memberDiscountPercent: number
  entitlements: PlanEntitlementResponse[]
}
export interface PlanEntitlementResponse {
  id: string
  kind: SubscriptionEntitlementKind
  canonicalServiceId: string | null
  subcategoryId: string | null
  nameAr: string
  nameEn: string
  visitsPerTerm: number
  coverageCapPerUnit: number | null
  includesHomeInspection: boolean
}
export interface SubscriptionPlanAdminResponse extends SubscriptionPlanResponse {
  reminderMonths: number[]
  isActive: boolean
  showAfterService: boolean
  sortOrder: number
  activeSubscriptions: number
  pendingSubscriptions: number
  createdAt: string
  updatedAt: string | null
}
export interface SaveSubscriptionPlanRequest {
  code: string
  nameAr: string
  nameEn: string
  descriptionAr?: string | null
  descriptionEn?: string | null
  price: number
  termMonths: number
  unitNameAr?: string | null
  unitNameEn?: string | null
  includedUnits: number
  extraUnitPrice: number
  maxUnits: number
  waitingDays: number
  memberDiscountPercent: number
  reminderMonths: number[]
  sortOrder: number
  isActive: boolean
  showAfterService: boolean
  entitlements: SavePlanEntitlementRequest[]
}
export interface SavePlanEntitlementRequest {
  kind: SubscriptionEntitlementKind
  canonicalServiceId?: string | null
  subcategoryId?: string | null
  visitsPerTerm: number
  coverageCapPerUnit?: number | null
  includesHomeInspection: boolean
}
export interface SubscribeRequest {
  planId: string
  sourceOrderId?: string | null
  addressId: string
  unitCount: number
  paymentMethod: PaymentMethod
}
export interface CancelSubscriptionRequest {
  reason: string
}
export interface AdminCancelSubscriptionRequest extends CancelSubscriptionRequest {
  refundAmount?: number | null
  refundReference?: string | null
}
export interface RenewSubscriptionRequest {
  paymentMethod: PaymentMethod
}
export interface PaySubscriptionRequest {
  paymentMethod: PaymentMethod
}
export interface SetAutoRenewRequest {
  enabled: boolean
}
export interface ActivateSubscriptionRequest {
  paymentReference?: string | null
  paymentMethod?: PaymentMethod | null
}
export interface HomeSubscriptionListRequest extends PaginatedRequest {
  status?: HomeSubscriptionStatus | null
  planId?: string | null
  search?: string | null
}
export interface CustomerHomeSubscriptionListRequest extends PaginatedRequest {
  status?: HomeSubscriptionStatus | null
}
export interface HomeSubscriptionResponse {
  id: string
  consentedAt: string | null
  sourceOrderId: string | null
  subscriptionNumber: string
  planId: string
  planNameAr: string
  planNameEn: string
  status: HomeSubscriptionStatus
  addressId: string
  addressLabel: string | null
  city: string | null
  district: string | null
  unitCount: number
  unitNameAr: string | null
  unitNameEn: string | null
  termMonths: number
  price: number
  currency: string
  paymentMethod: PaymentMethod
  paidAt: string | null
  memberDiscountPercent: number
  startsAt: string | null
  endsAt: string | null
  waitingEndsAt: string | null
  cancelledAt: string | null
  cancellationReason: string | null
  createdAt: string
  refundedAmount: number
  refundedAt: string | null
  autoRenew: boolean
  renewalOfId: string | null
  renewedById: string | null
  canRenew: boolean
  canPay: boolean
  suggestedRefund: number | null
  coveredTotal: number
  entitlements: SubscriptionEntitlementUsageResponse[]
  customer: PersonLookupResponse | null
}
export interface SubscriptionEntitlementUsageResponse {
  id: string
  kind: SubscriptionEntitlementKind
  canonicalServiceId: string | null
  subcategoryId: string | null
  nameAr: string
  nameEn: string
  visitsPerTerm: number
  usedVisits: number
  remainingVisits: number
  coverageCap: number | null
  availableFrom: string | null
  includesHomeInspection: boolean
}
export interface HomeSubscriptionDetailResponse extends HomeSubscriptionResponse {
  usage: SubscriptionUsageResponse[]
}
export interface SubscriptionUsageResponse {
  serviceItemId: string
  orderId: string
  orderNumber: string | null
  itemNumber: string | null
  serviceNameAr: string
  serviceNameEn: string
  status: ServiceItemStatus
  entitlementId: string | null
  finalAmount: number
  coveredAmount: number
  checkedOutAt: string | null
}
export interface HomeSubscriptionSummaryResponse {
  pendingActivation: number
  active: number
  expired: number
  cancelled: number
  revenue: number
  refunded: number
  coveredTotal: number
  costRatio: number | null
  currency: string
  plans: HomeSubscriptionPlanSummary[]
}
export interface HomeSubscriptionPlanSummary {
  planId: string
  nameAr: string
  nameEn: string
  active: number
  pendingActivation: number
  revenue: number
  coveredTotal: number
}
export interface CartCoverageResponse {
  addressId: string
  subscriptions: LookupResponse[]
  currency: string
  subtotal: number
  coveredTotal: number
  total: number
  items: CartCoverageItemResponse[]
}
export interface CartCoverageItemResponse {
  serviceItemId: string
  serviceNameAr: string
  serviceNameEn: string
  amount: number
  coveredAmount: number
  customerPays: number
  entitlementId: string | null
  entitlementNameAr: string | null
  entitlementNameEn: string | null
  coveredOnQuote: boolean
  waitingUntil: string | null
}

// ── Support/SupportDtos.cs
export interface CreateSupportTicketRequest {
  subject: string
  description: string
  category: SupportTicketCategory
  priority?: SupportTicketPriority | null
  parentOrderId?: string | null
  serviceItemId?: string | null
}
export interface SupportTicketListRequest extends PaginatedRequest {
  status?: SupportTicketStatus | null
  openOnly?: boolean | null
}
export interface SendSupportMessageRequest {
  body?: string | null
}
export interface SupportTicketSummaryResponse {
  id: string
  ticketNumber: string
  kind: SupportTicketKind
  category: SupportTicketCategory
  priority: SupportTicketPriority
  status: SupportTicketStatus
  subject: string
  hasUnread: boolean
  lastMessagePreview: string | null
  orderNumber: string | null
  itemNumber: string | null
  createdAt: string
  updatedAt: string
}
export interface SupportAttachmentResponse {
  id: string
  url: string
  fileName: string
  contentType: string
  sizeBytes: number
}
export interface SupportMessageResponse {
  id: string
  authorSide: SupportMessageSide
  authorName: string
  isMine: boolean
  body: string
  isInternal: boolean
  attachments: SupportAttachmentResponse[]
  createdAt: string
}
export interface SupportEventResponse {
  type: SupportTicketEventType
  fromValue: string | null
  toValue: string | null
  note: string | null
  actorName: string | null
  isInternal: boolean
  createdAt: string
}
export interface SupportTicketLinkResponse {
  orderId: string | null
  orderNumber: string | null
  serviceItemId: string | null
  itemNumber: string | null
  serviceNameAr: string | null
  serviceNameEn: string | null
}
export interface SupportTicketResponse extends SupportTicketSummaryResponse {
  description: string
  link: SupportTicketLinkResponse | null
  attachments: SupportAttachmentResponse[]
  messages: SupportMessageResponse[]
  events: SupportEventResponse[]
  canReply: boolean
  canClose: boolean
  resolvedAt: string | null
  closedAt: string | null
}
export interface AdminSupportTicketListRequest extends PaginatedRequest {
  kind?: SupportTicketKind | null
  status?: SupportTicketStatus | null
  openOnly?: boolean | null
  priority?: SupportTicketPriority | null
  category?: SupportTicketCategory | null
  assignedToUserId?: string | null
  unassigned?: boolean | null
  mine?: boolean | null
  requesterUserId?: string | null
  from?: string | null
  to?: string | null
  search?: string | null
}
export interface SupportRequesterResponse {
  userId: string
  fullName: string
  phone: string | null
  role: Role
  providerOrganizationId: string | null
  providerOrganizationName: string | null
}
export interface AdminSupportTicketListItemResponse extends SupportTicketSummaryResponse {
  channel: SupportChannel
  requester: SupportRequesterResponse
  assignedTo: PersonLookupResponse | null
  messagesCount: number
}
export interface AdminSupportTicketResponse extends AdminSupportTicketListItemResponse {
  description: string
  link: SupportTicketLinkResponse | null
  attachments: SupportAttachmentResponse[]
  messages: SupportMessageResponse[]
  events: SupportEventResponse[]
  firstResponseAt: string | null
  resolvedAt: string | null
  closedAt: string | null
}
export interface AdminSupportReplyRequest {
  body?: string | null
  isInternal: boolean
  status?: SupportTicketStatus | null
}
export interface UpdateSupportTicketStatusRequest {
  status: SupportTicketStatus
  note?: string | null
}
export interface AssignSupportTicketRequest {
  assignedToUserId?: string | null
}
export interface UpdateSupportTicketPriorityRequest {
  priority: SupportTicketPriority
}
export interface SupportSummaryResponse {
  openCustomerReports: number
  openTechnicianComplaints: number
  openDashboardTickets: number
  new: number
  unassigned: number
  assignedToMe: number
  urgent: number
  awaitingSupport: number
}
