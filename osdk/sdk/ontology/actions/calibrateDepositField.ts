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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    extrusionWidthMm: {
      displayName: 'ExtrusionWidthMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    flowRateLitersPerMin: {
      displayName: 'FlowRateLitersPerMin';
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
    layerHeightMm: {
      displayName: 'LayerHeightMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    timestamp: {
      displayName: 'Timestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalLayers: {
      displayName: 'TotalLayers';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Marks a concrete deposition field as calibrated after parameter validation, enabling it for use in construction steps.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extrusionWidthMm: ActionParam.PrimitiveType<'double'>;

    readonly flowRateLitersPerMin: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCalibrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly layerHeightMm: ActionParam.PrimitiveType<'double'>;

    readonly timestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalLayers?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a concrete deposition field as calibrated after parameter validation, enabling it for use in construction steps.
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
 * Marks a concrete deposition field as calibrated after parameter validation, enabling it for use in construction steps.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} extrusionWidthMm
 * @param {ActionParam.PrimitiveType<"double">} flowRateLitersPerMin
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCalibrated]
 * @param {ActionParam.PrimitiveType<"double">} layerHeightMm
 * @param {ActionParam.PrimitiveType<"timestamp">} [timestamp]
 * @param {ActionParam.PrimitiveType<"integer">} [totalLayers]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateDepositField extends ActionDefinition<calibrateDepositField.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateDepositField';
    description: 'Marks a concrete deposition field as calibrated after parameter validation, enabling it for use in construction steps.';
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
