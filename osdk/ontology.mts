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
  description: "Common governed interface for cloud-itonami/app-itonami-tatekata under ADR-2608130100 and ADR-0093.",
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

export const objConstructionStep = defineObject({
  apiName: "ConstructionStep",
  displayName: "Construction Step",
  pluralDisplayName: "Construction Steps",
  description: "A single 4D construction step in the robotic build sequence, assigning a robot to execute material deposition or welding at a spatial location.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepIndex: int(),
    xCoordinate: dbl(),
    yCoordinate: dbl(),
    zCoordinate: dbl(),
    assignedRobotId: str(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotOperation = defineObject({
  apiName: "RobotOperation",
  displayName: "Robot Operation",
  pluralDisplayName: "Robot Operations",
  description: "A robot operation sequence entry defining the motion and tooling parameters for a robot executing a construction step.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotId: str(),
    operationType: str(),
    toolHeadId: str(),
    speedMmPerSec: dbl(),
    isActive: bool(),
    timestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDepositField = defineObject({
  apiName: "DepositField",
  displayName: "Concrete Deposition Field",
  pluralDisplayName: "Concrete Deposition Fields",
  description: "A material-process field representing concrete deposition parameters and spatial distribution for 3D printing-style construction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    layerHeightMm: dbl(),
    extrusionWidthMm: dbl(),
    flowRateLitersPerMin: dbl(),
    totalLayers: int(),
    isCalibrated: bool(),
    timestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeldField = defineObject({
  apiName: "WeldField",
  displayName: "Weld Material-Process Field",
  pluralDisplayName: "Weld Material-Process Fields",
  description: "A material-process field representing welding parameters and bead geometry for joining structural elements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    weldType: str(),
    currentAmperage: dbl(),
    voltage: dbl(),
    beadCount: int(),
    isQualified: bool(),
    timestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThermalSimulation = defineObject({
  apiName: "ThermalSimulation",
  displayName: "Thermal Simulation",
  pluralDisplayName: "Thermal Simulations",
  description: "A 2-D FDM heat-conduction PDE simulation result capturing thermal behavior during robotic construction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gridSizeX: int(),
    gridSizeY: int(),
    maxTemperatureCelsius: dbl(),
    coolingRateCelsiusPerSec: dbl(),
    isConverged: bool(),
    timestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessFixture = defineObject({
  apiName: "ProcessFixture",
  displayName: "Process Fixture",
  pluralDisplayName: "Process Fixtures",
  description: "A synthetic or real process data fixture used for test coverage and validation of construction process math.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fixtureName: str(),
    isSynthetic: bool(),
    dataPointCount: int(),
    timestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStepAssignedRobotOperation = defineLink({
  apiName: "stepAssignedRobotOperation",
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

export const linkDepositFieldUsedByStep = defineLink({
  apiName: "depositFieldUsedByStep",
  one: {
    object: objConstructionStep,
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
      apiName: "constructionStep",
      displayName: "constructionStep",
      pluralDisplayName: "constructionStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWeldFieldAppliedToStep = defineLink({
  apiName: "weldFieldAppliedToStep",
  one: {
    object: objConstructionStep,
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
      apiName: "constructionStep",
      displayName: "constructionStep",
      pluralDisplayName: "constructionStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkThermalSimValidatesDeposit = defineLink({
  apiName: "thermalSimValidatesDeposit",
  one: {
    object: objThermalSimulation,
    metadata: {
      apiName: "thermalSimulations",
      displayName: "thermalSimulations",
      pluralDisplayName: "thermalSimulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDepositField,
    metadata: {
      apiName: "depositField",
      displayName: "depositField",
      pluralDisplayName: "depositField",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessFixtureCoversStep = defineLink({
  apiName: "processFixtureCoversStep",
  one: {
    object: objProcessFixture,
    metadata: {
      apiName: "coveredSteps",
      displayName: "coveredSteps",
      pluralDisplayName: "coveredSteps",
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

export const actionAssignRobotToStep = defineCreateObjectAction({
  objectType: objConstructionStep,
  apiName: "assign-robot-to-step",
  displayName: "Assign Robot to Step",
  description: "Assigns a robot to a construction step by setting the assignedRobotId property and marking the step as ready for execution.",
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

export const actionCalibrateDepositField = defineCreateObjectAction({
  objectType: objDepositField,
  apiName: "calibrate-deposit-field",
  displayName: "Calibrate Deposit Field",
  description: "Marks a concrete deposition field as calibrated after parameter validation, enabling it for use in construction steps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    layerHeightMm: reqDbl(),
    extrusionWidthMm: reqDbl(),
    flowRateLitersPerMin: reqDbl(),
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
  description: "Marks a weld material-process field as qualified after passing welding procedure qualification testing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    weldType: reqStr(),
    currentAmperage: reqDbl(),
    voltage: reqDbl(),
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
  description: "Triggers execution of the 2-D FDM heat-conduction PDE solver for a given deposit field configuration.",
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

export const actionCompleteConstructionStep = defineCreateObjectAction({
  objectType: objConstructionStep,
  apiName: "complete-construction-step",
  displayName: "Complete Construction Step",
  description: "Marks a construction step as completed after all robot operations and material processes have been verified.",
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
