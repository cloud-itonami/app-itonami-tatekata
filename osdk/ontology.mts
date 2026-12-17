import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objConstructionStep = defineObject({
  apiName: "ConstructionStep",
  displayName: "Construction Step",
  pluralDisplayName: "Construction Steps",
  description: "A 4D construction step in the giemon factory robotic build sequence, tracking spatial coordinates, timing, and assigned robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepIndex: int(),
    xCoordinate: dbl(),
    yCoordinate: dbl(),
    zCoordinate: dbl(),
    durationSeconds: int(),
    isCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotOperation = defineObject({
  apiName: "RobotOperation",
  displayName: "Robot Operation",
  pluralDisplayName: "Robot Operations",
  description: "A robot operation record assigning a specific robot to a construction step, tracking calibration state and execution mode.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotId: str(),
    calibrationStatus: str(),
    lastCalibratedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDepositField = defineObject({
  apiName: "DepositField",
  displayName: "Deposit Field",
  pluralDisplayName: "Deposit Fields",
  description: "A concrete-deposition material-process field tracking flow rate, pressure, and deposition quality for robotic concrete placement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flowRateLitersPerSecond: dbl(),
    pressureMegapascals: dbl(),
    depositionQuality: str(),
    isCalibrated: bool(),
    calibratedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeldField = defineObject({
  apiName: "WeldField",
  displayName: "Weld Field",
  pluralDisplayName: "Weld Fields",
  description: "A weld material-process field tracking weld parameters, qualified procedures, and thermal input for robotic welding operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    weldProcedureId: str(),
    thermalInputJoules: dbl(),
    isProcedureQualified: bool(),
    qualifiedAt: ts(),
    heatAffectedZoneDepth: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThermalSimulation = defineObject({
  apiName: "ThermalSimulation",
  displayName: "Thermal Simulation",
  pluralDisplayName: "Thermal Simulations",
  description: "A 2-D finite-difference heat-conduction PDE simulation result for thermal analysis of construction materials.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gridSizeX: int(),
    gridSizeY: int(),
    maxTemperatureCelsius: dbl(),
    convergenceTolerance: dbl(),
    isConverged: bool(),
    simulatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessFixture = defineObject({
  apiName: "ProcessFixture",
  displayName: "Process Fixture",
  pluralDisplayName: "Process Fixtures",
  description: "A process fixture record used to hold and position materials during robotic construction steps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fixtureType: str(),
    loadCapacityKg: dbl(),
    isInUse: bool(),
    lastInspectedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkConstructionStepRobotOperations = defineLink({
  apiName: "constructionStepRobotOperations",
  one: {
    object: objConstructionStep,
    metadata: {
      apiName: "robotOperations",
      displayName: "robotOperations",
      pluralDisplayName: "robotOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotOperation,
    metadata: {
      apiName: "constructionStep",
      displayName: "constructionStep",
      pluralDisplayName: "constructionStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotOperationDepositFields = defineLink({
  apiName: "robotOperationDepositFields",
  one: {
    object: objRobotOperation,
    metadata: {
      apiName: "depositFields",
      displayName: "depositFields",
      pluralDisplayName: "depositFields",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDepositField,
    metadata: {
      apiName: "robotOperation",
      displayName: "robotOperation",
      pluralDisplayName: "robotOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotOperationWeldFields = defineLink({
  apiName: "robotOperationWeldFields",
  one: {
    object: objRobotOperation,
    metadata: {
      apiName: "weldFields",
      displayName: "weldFields",
      pluralDisplayName: "weldFields",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeldField,
    metadata: {
      apiName: "robotOperation",
      displayName: "robotOperation",
      pluralDisplayName: "robotOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConstructionStepThermalSimulations = defineLink({
  apiName: "constructionStepThermalSimulations",
  one: {
    object: objConstructionStep,
    metadata: {
      apiName: "thermalSimulations",
      displayName: "thermalSimulations",
      pluralDisplayName: "thermalSimulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThermalSimulation,
    metadata: {
      apiName: "constructionStep",
      displayName: "constructionStep",
      pluralDisplayName: "constructionStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessFixtureConstructionSteps = defineLink({
  apiName: "processFixtureConstructionSteps",
  one: {
    object: objProcessFixture,
    metadata: {
      apiName: "constructionSteps",
      displayName: "constructionSteps",
      pluralDisplayName: "constructionSteps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionStep,
    metadata: {
      apiName: "processFixture",
      displayName: "processFixture",
      pluralDisplayName: "processFixture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tatekataRoboticConstructionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tatekataRoboticConstructionGovernedRecords",
      displayName: "tatekataRoboticConstructionGovernedRecords",
      pluralDisplayName: "tatekataRoboticConstructionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionStep,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tatekataRoboticConstructionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tatekataRoboticConstructionDomainItems",
      displayName: "tatekataRoboticConstructionDomainItems",
      pluralDisplayName: "tatekataRoboticConstructionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionStep,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAssignRobotToStep = defineCreateObjectAction({
  objectType: objRobotOperation,
  apiName: "assign-robot-to-step",
  displayName: "Assign Robot to Step",
  description: "Assigns a robot to a construction step, setting calibration status and execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotId: reqStr(),
    calibrationStatus: reqStr(),
    lastCalibratedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateDepositField = defineCreateObjectAction({
  objectType: objDepositField,
  apiName: "calibrate-deposit-field",
  displayName: "Calibrate Deposit Field",
  description: "Calibrates a concrete-deposition field by updating flow rate, pressure, and calibration status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flowRateLitersPerSecond: reqDbl(),
    pressureMegapascals: reqDbl(),
    depositionQuality: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteConstructionStep = defineCreateObjectAction({
  objectType: objConstructionStep,
  apiName: "complete-construction-step",
  displayName: "Complete Construction Step",
  description: "Marks a construction step as completed and records the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stepIndex: reqInt(),
    xCoordinate: reqDbl(),
    yCoordinate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQualifyWeldProcedure = defineCreateObjectAction({
  objectType: objWeldField,
  apiName: "qualify-weld-procedure",
  displayName: "Qualify Weld Procedure",
  description: "Qualifies a weld procedure by setting qualification status and recording thermal input parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    weldProcedureId: reqStr(),
    thermalInputJoules: reqDbl(),
    isProcedureQualified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunThermalSimulation = defineCreateObjectAction({
  objectType: objThermalSimulation,
  apiName: "run-thermal-simulation",
  displayName: "Run Thermal Simulation",
  description: "Initiates a 2-D FDM heat-conduction PDE simulation with specified grid size and convergence tolerance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gridSizeX: reqInt(),
    gridSizeY: reqInt(),
    maxTemperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
