export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6130" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-613-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mixedfarmingisco6130" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6130" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mixed Farming Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for independent smallholder mixed crop-and-animal farming operations with robot-performed field work under a governor-gated actor model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mixed-farming-isco-6130-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FarmPlot": "entityId",
  "LivestockHerd": "entityId",
  "FieldRobot": "entityId",
  "GovernorGate": "entityId",
  "HarvestRecord": "entityId",
  "OperatorLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-robot-action": {
    "objectType": "GovernorGate",
    "primaryKey": "entityId"
  },
  "record-harvest-yield": {
    "objectType": "HarvestRecord",
    "primaryKey": "entityId"
  },
  "update-herd-health-status": {
    "objectType": "LivestockHerd",
    "primaryKey": "entityId"
  },
  "dispatch-robot-to-plot": {
    "objectType": "FieldRobot",
    "primaryKey": "entityId"
  },
  "flag-operator-log-tamper": {
    "objectType": "OperatorLog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
