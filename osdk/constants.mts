export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tatekata" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tatekata-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tatekataroboticconstruction" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTatekata" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tatekata Robotic Construction Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for robotic construction process math covering 4D construction steps, robot operations, concrete-deposition and weld material-process fields, thermal simulation, and process fixtures for the" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "tatekataRoboticConstructionToRepositoryAnchor",
    "fromObject": "ConstructionStep",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "tatekataRoboticConstructionToCanonicalParent",
    "fromObject": "ConstructionStep",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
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
    "objectType": "RobotOperation",
    "primaryKey": "entityId"
  },
  "calibrate-deposit-field": {
    "objectType": "DepositField",
    "primaryKey": "entityId"
  },
  "complete-construction-step": {
    "objectType": "ConstructionStep",
    "primaryKey": "entityId"
  },
  "qualify-weld-procedure": {
    "objectType": "WeldField",
    "primaryKey": "entityId"
  },
  "run-thermal-simulation": {
    "objectType": "ThermalSimulation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
