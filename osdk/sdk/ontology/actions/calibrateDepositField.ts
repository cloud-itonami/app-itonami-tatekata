import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateDepositField {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibratedAt: {
      displayName: 'CalibratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    depositionQuality: {
      displayName: 'DepositionQuality';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flowRateLitersPerSecond: {
      displayName: 'FlowRateLitersPerSecond';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCalibrated: {
      displayName: 'IsCalibrated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pressureMegapascals: {
      displayName: 'PressureMegapascals';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Calibrates a concrete-deposition field by updating flow rate, pressure, and calibration status.
   */
  export interface Params {
    readonly calibratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depositionQuality: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowRateLitersPerSecond: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCalibrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pressureMegapascals: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Calibrates a concrete-deposition field by updating flow rate, pressure, and calibration status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateDepositField.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateDepositField.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Calibrates a concrete-deposition field by updating flow rate, pressure, and calibration status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [calibratedAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} depositionQuality
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} flowRateLitersPerSecond
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCalibrated]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} pressureMegapascals
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateDepositField extends ActionDefinition<calibrateDepositField.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateDepositField';
    description: 'Calibrates a concrete-deposition field by updating flow rate, pressure, and calibration status.';
    displayName: 'Calibrate Deposit Field';
    modifiedEntities: {
      DepositField: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateDepositField.ParamsDefinition;
    rid: 'ri.action.calibrate-deposit-field';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-deposit-field';

    signatures: calibrateDepositField.Signatures;
  };
  apiName: 'calibrateDepositField';
  type: 'action';
  unsanitizedApiName: 'calibrate-deposit-field';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateDepositField: calibrateDepositField = {
  apiName: 'calibrateDepositField',
  type: 'action',
  unsanitizedApiName: 'calibrate-deposit-field',
  osdkMetadata: $osdkMetadata,
};
