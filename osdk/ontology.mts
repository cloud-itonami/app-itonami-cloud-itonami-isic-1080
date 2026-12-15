import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1080 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single manufacturing batch tracked from raw-material intake through mixing, pelletizing, cooling, and packaging, carrying nutrient-content data and batch-level compliance status.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    batchName: str(),
    targetSpecies: str(),
    plannedQuantityKg: dbl(),
    actualQuantityKg: dbl(),
    batchStatus: str(),
    nutrientProteinPercent: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRawMaterialIntake = defineObject({
  apiName: "RawMaterialIntake",
  displayName: "Raw Material Intake",
  pluralDisplayName: "Raw Material Intakes",
  description: "A logged intake event for a raw material (grain, protein meal, vitamin/mineral premix, medication) entering the plant, with supplier provenance and quality-assurance results.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    materialType: str(),
    materialName: str(),
    supplierName: str(),
    quantityKg: dbl(),
    moisturePercent: dbl(),
    qualityPass: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessPhase = defineObject({
  apiName: "ProcessPhase",
  displayName: "Process Phase",
  pluralDisplayName: "Process Phases",
  description: "A discrete manufacturing phase (mixing, pelletizing, cooling, packaging) within a production batch, tracking equipment state, operator assignments, and phase-level telemetry.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    equipmentId: str(),
    operatorId: str(),
    phaseStatus: str(),
    steamPressureBar: dbl(),
    dieExtrusionRate: dbl(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAudit = defineObject({
  apiName: "ComplianceAudit",
  displayName: "Compliance Audit",
  pluralDisplayName: "Compliance Audits",
  description: "An append-only audit record capturing food-safety and regulatory compliance checks for a production batch, including metal-detector and packaging-integrity inspection results.",
  primaryKeyPropertyApiName: "auditId",
  titlePropertyApiName: "auditId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditId: str(),
    auditType: str(),
    auditResult: str(),
    findings: str(),
    auditorId: str(),
    auditTimestamp: ts(),
    remediationRequired: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishedProductLogistics = defineObject({
  apiName: "FinishedProductLogistics",
  displayName: "Finished Product Logistics",
  pluralDisplayName: "Finished Product Logisticses",
  description: "A logistics record for a completed production batch, tracking packaging format, storage location, and dispatch details for distribution to feed operations.",
  primaryKeyPropertyApiName: "logisticsId",
  titlePropertyApiName: "logisticsId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logisticsId: str(),
    packagingFormat: str(),
    bagWeightKg: dbl(),
    storageLocation: str(),
    dispatchDestination: str(),
    dispatchedAt: ts(),
    logisticsStatus: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentMaintenance = defineObject({
  apiName: "EquipmentMaintenance",
  displayName: "Equipment Maintenance",
  pluralDisplayName: "Equipment Maintenances",
  description: "A scheduled or completed maintenance event for plant equipment (mixers, steam conditioners, pellet dies, coolers, metal detectors, baggers), tracking maintenance type and equipment",
  primaryKeyPropertyApiName: "maintenanceId",
  titlePropertyApiName: "maintenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceId: str(),
    equipmentId: str(),
    maintenanceType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    technicianId: str(),
    equipmentHealthScore: dbl(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsIntake = defineLink({
  apiName: "batchContainsIntake",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawMaterialIntake,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasProcessPhase = defineLink({
  apiName: "batchHasProcessPhase",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "phaseRecords",
      displayName: "phaseRecords",
      pluralDisplayName: "phaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessPhase,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasComplianceAudit = defineLink({
  apiName: "batchHasComplianceAudit",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAudit,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasLogistics = defineLink({
  apiName: "batchHasLogistics",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "logisticsRecord",
      displayName: "logisticsRecord",
      pluralDisplayName: "logisticsRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishedProductLogistics,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkProcessPhaseUsesEquipment = defineLink({
  apiName: "processPhaseUsesEquipment",
  one: {
    object: objProcessPhase,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentMaintenance,
    metadata: {
      apiName: "parentPhase",
      displayName: "parentPhase",
      pluralDisplayName: "parentPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionLogRawMaterialIntake = defineCreateObjectAction({
  objectType: objRawMaterialIntake,
  apiName: "log-raw-material-intake",
  displayName: "Log Raw Material Intake",
  description: "Records a new raw-material intake event with supplier provenance, quantity, and quality-assurance results, linking it to the active production batch.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    materialType: reqStr(),
    materialName: reqStr(),
    supplierName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceBatchPhase = defineCreateObjectAction({
  objectType: objProcessPhase,
  apiName: "advance-batch-phase",
  displayName: "Advance Batch Phase",
  description: "Transitions a production batch to the next manufacturing phase (mixing → pelletizing → cooling → packaging), recording phase telemetry and operator assignment.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    equipmentId: reqStr(),
    operatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceAudit,
  apiName: "record-compliance-audit",
  displayName: "Record Compliance Audit",
  description: "Appends a new compliance audit record to a production batch, capturing food-safety, metal-detector, or packaging-integrity inspection results.",
  status: "active",
  parameterConfiguration: {
    auditId: reqStr(),
    auditType: reqStr(),
    auditResult: reqStr(),
    findings: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchFinishedProduct = defineCreateObjectAction({
  objectType: objFinishedProductLogistics,
  apiName: "dispatch-finished-product",
  displayName: "Dispatch Finished Product",
  description: "Initiates dispatch of a completed production batch, assigning packaging format, storage location, and destination for distribution.",
  status: "active",
  parameterConfiguration: {
    logisticsId: reqStr(),
    packagingFormat: reqStr(),
    bagWeightKg: reqDbl(),
    storageLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenance,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Creates a scheduled maintenance event for plant equipment, specifying maintenance type, technician assignment, and target date.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    equipmentId: reqStr(),
    maintenanceType: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
