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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6130 under ADR-2608130100 and ADR-0093.",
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

export const objFarmPlot = defineObject({
  apiName: "FarmPlot",
  displayName: "Farm Plot",
  pluralDisplayName: "Farm Plots",
  description: "A geospatially bounded parcel of farmland managed by the mixed-farming operation, containing crop rows or pasture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plotCode: str(),
    areaHectares: dbl(),
    soilType: str(),
    lastSurveyedAt: ts(),
    irrigationEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLivestockHerd = defineObject({
  apiName: "LivestockHerd",
  displayName: "Livestock Herd",
  pluralDisplayName: "Livestock Herds",
  description: "A tracked group of animals (cattle, poultry, goats, etc.) managed within the mixed-farming operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    herdTag: str(),
    species: str(),
    headCount: int(),
    lastHealthCheckAt: ts(),
    grazingAccess: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldRobot = defineObject({
  apiName: "FieldRobot",
  displayName: "Field-and-Barn Robot",
  pluralDisplayName: "Field-and-Barn Robots",
  description: "An autonomous or semi-autonomous robotic unit performing crop tending, feed distribution, and livestock-health monitoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotSerial: str(),
    batteryLevelPercent: int(),
    operatingMode: str(),
    lastMaintenanceAt: ts(),
    sensorArrayActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Mixed Farm Governor Gate",
  pluralDisplayName: "Mixed Farm Governor Gates",
  description: "A governance checkpoint that evaluates and approves or rejects proposed robot actions before execution, enforcing safety and regulatory constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateId: str(),
    riskThreshold: dbl(),
    humanSignOffRequired: bool(),
    lastEvaluatedAt: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestRecord = defineObject({
  apiName: "HarvestRecord",
  displayName: "Harvest Record",
  pluralDisplayName: "Harvest Records",
  description: "An auditable record of a completed harvest event, including yield, quality metrics, and provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    harvestId: str(),
    yieldKilograms: dbl(),
    qualityGrade: str(),
    harvestedAt: ts(),
    organicCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorLog = defineObject({
  apiName: "OperatorLog",
  displayName: "Operator Log",
  pluralDisplayName: "Operator Logs",
  description: "An immutable audit entry capturing operator decisions, governor approvals, and robot action outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logEntryId: str(),
    actionDescription: str(),
    outcomeStatus: str(),
    loggedAt: ts(),
    tamperEvident: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlotContainsCrop = defineLink({
  apiName: "plotContainsCrop",
  one: {
    object: objFarmPlot,
    metadata: {
      apiName: "harvestRecords",
      displayName: "harvestRecords",
      pluralDisplayName: "harvestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestRecord,
    metadata: {
      apiName: "sourcePlot",
      displayName: "sourcePlot",
      pluralDisplayName: "sourcePlot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHerdGrazesOnPlot = defineLink({
  apiName: "herdGrazesOnPlot",
  one: {
    object: objLivestockHerd,
    metadata: {
      apiName: "grazingPlots",
      displayName: "grazingPlots",
      pluralDisplayName: "grazingPlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmPlot,
    metadata: {
      apiName: "herd",
      displayName: "herd",
      pluralDisplayName: "herd",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotMonitorsHerd = defineLink({
  apiName: "robotMonitorsHerd",
  one: {
    object: objFieldRobot,
    metadata: {
      apiName: "monitoredHerds",
      displayName: "monitoredHerds",
      pluralDisplayName: "monitoredHerds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLivestockHerd,
    metadata: {
      apiName: "robot",
      displayName: "robot",
      pluralDisplayName: "robot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGatesRobotAction = defineLink({
  apiName: "governorGatesRobotAction",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "gatedRobots",
      displayName: "gatedRobots",
      pluralDisplayName: "gatedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldRobot,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLogRecordsGovernorDecision = defineLink({
  apiName: "logRecordsGovernorDecision",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "decisionLogs",
      displayName: "decisionLogs",
      pluralDisplayName: "decisionLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorLog,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveRobotAction = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-robot-action",
  displayName: "Approve Robot Action",
  description: "Approves a proposed robot action after evaluating it against the governor gate's risk threshold and safety constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateId: reqStr(),
    riskThreshold: reqDbl(),
    humanSignOffRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHarvestYield = defineCreateObjectAction({
  objectType: objHarvestRecord,
  apiName: "record-harvest-yield",
  displayName: "Record Harvest Yield",
  description: "Creates or updates a harvest record with yield weight, quality grade, and certification status for a completed harvest event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    harvestId: reqStr(),
    yieldKilograms: reqDbl(),
    qualityGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateHerdHealthStatus = defineCreateObjectAction({
  objectType: objLivestockHerd,
  apiName: "update-herd-health-status",
  displayName: "Update Herd Health Status",
  description: "Records the result of a livestock health inspection, updating the last health check timestamp and grazing access status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    herdTag: reqStr(),
    species: reqStr(),
    headCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotToPlot = defineCreateObjectAction({
  objectType: objFieldRobot,
  apiName: "dispatch-robot-to-plot",
  displayName: "Dispatch Robot to Plot",
  description: "Assigns a field-and-barn robot to a specific farm plot for crop tending or feed distribution, subject to governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotSerial: reqStr(),
    batteryLevelPercent: reqInt(),
    operatingMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagOperatorLogTamper = defineCreateObjectAction({
  objectType: objOperatorLog,
  apiName: "flag-operator-log-tamper",
  displayName: "Flag Operator Log Tamper",
  description: "Marks an operator log entry as potentially tampered with, triggering an audit review workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logEntryId: reqStr(),
    actionDescription: reqStr(),
    outcomeStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
