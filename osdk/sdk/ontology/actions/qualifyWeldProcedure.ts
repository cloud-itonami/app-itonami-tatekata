import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace qualifyWeldProcedure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    beadCount: {
      displayName: 'BeadCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentAmperage: {
      displayName: 'CurrentAmperage';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isQualified: {
      displayName: 'IsQualified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    timestamp: {
      displayName: 'Timestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    voltage: {
      displayName: 'Voltage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    weldType: {
      displayName: 'WeldType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a weld material-process field as qualified after passing welding procedure qualification testing.
   */
  export interface Params {
    readonly beadCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentAmperage: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQualified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly timestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voltage: ActionParam.PrimitiveType<'double'>;

    readonly weldType: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a weld material-process field as qualified after passing welding procedure qualification testing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: qualifyWeldProcedure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<qualifyWeldProcedure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a weld material-process field as qualified after passing welding procedure qualification testing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [beadCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentAmperage
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isQualified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [timestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} voltage
 * @param {ActionParam.PrimitiveType<"string">} weldType
 */
export interface qualifyWeldProcedure extends ActionDefinition<qualifyWeldProcedure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'qualifyWeldProcedure';
    description: 'Marks a weld material-process field as qualified after passing welding procedure qualification testing.';
    displayName: 'Qualify Weld Procedure';
    modifiedEntities: {
      WeldField: {
        created: true;
        modified: false;
      };
    };
    parameters: qualifyWeldProcedure.ParamsDefinition;
    rid: 'ri.action.qualify-weld-procedure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'qualify-weld-procedure';

    signatures: qualifyWeldProcedure.Signatures;
  };
  apiName: 'qualifyWeldProcedure';
  type: 'action';
  unsanitizedApiName: 'qualify-weld-procedure';
  osdkMetadata: typeof $osdkMetadata;
}

export const qualifyWeldProcedure: qualifyWeldProcedure = {
  apiName: 'qualifyWeldProcedure',
  type: 'action',
  unsanitizedApiName: 'qualify-weld-procedure',
  osdkMetadata: $osdkMetadata,
};
