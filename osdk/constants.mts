export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1080" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-108-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.preparedanimalfeedmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1080" as const;
export const ONTOLOGY_DISPLAY_NAME = "Prepared Animal Feed Manufacturing Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of prepared-animal-feed plant operations from raw-material intake through mixing, pelletizing, cooling, packaging, inspection, and finished-product logi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/prepared-animal-feed-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "RawMaterialIntake": "intakeId",
  "ProcessPhase": "phaseId",
  "ComplianceAudit": "auditId",
  "FinishedProductLogistics": "logisticsId",
  "EquipmentMaintenance": "maintenanceId"
} as const;
export const ACTION_BINDINGS = {
  "log-raw-material-intake": {
    "objectType": "RawMaterialIntake",
    "primaryKey": "intakeId"
  },
  "advance-batch-phase": {
    "objectType": "ProcessPhase",
    "primaryKey": "phaseId"
  },
  "record-compliance-audit": {
    "objectType": "ComplianceAudit",
    "primaryKey": "auditId"
  },
  "dispatch-finished-product": {
    "objectType": "FinishedProductLogistics",
    "primaryKey": "logisticsId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenance",
    "primaryKey": "maintenanceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
