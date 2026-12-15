export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tatekata" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tatekata-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tatekataroboticconstruction" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTatekata" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tatekata Robotic Construction Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for robotic construction process math covering concrete-deposition and weld material-process fields, thermal simulation, and robot operation sequences for the giemon factory build." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tatekata-robotic-construction-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConstructionStep": "entityId",
  "RobotOperation": "entityId",
  "DepositField": "entityId",
  "WeldField": "entityId",
  "ThermalSimulation": "entityId",
  "ProcessFixture": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-robot-to-step": {
    "objectType": "ConstructionStep",
    "primaryKey": "entityId"
  },
  "calibrate-deposit-field": {
    "objectType": "DepositField",
    "primaryKey": "entityId"
  },
  "qualify-weld-procedure": {
    "objectType": "WeldField",
    "primaryKey": "entityId"
  },
  "run-thermal-simulation": {
    "objectType": "ThermalSimulation",
    "primaryKey": "entityId"
  },
  "complete-construction-step": {
    "objectType": "ConstructionStep",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
