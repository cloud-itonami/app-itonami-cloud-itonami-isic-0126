export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0126" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-012-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oleaginousfruitplantationops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0126" as const;
export const ONTOLOGY_DISPLAY_NAME = "Oleaginous Fruit Plantation Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing plantation blocks, field operations, supply procurement, and governance decisions across an oleaginous-fruit growing enterprise (ISIC 0126)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/oleaginous-fruit-plantation-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PlantationBlock": "blockId",
  "FieldOperation": "operationId",
  "SupplyProcurement": "procurementId",
  "GovernanceDecision": "decisionId",
  "PlantationOperator": "operatorId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-plantation-block": {
    "objectType": "PlantationBlock",
    "primaryKey": "blockId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "operationId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "procure-supply-item": {
    "objectType": "SupplyProcurement",
    "primaryKey": "procurementId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "deactivate-plantation-operator": {
    "objectType": "PlantationOperator",
    "primaryKey": "operatorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
