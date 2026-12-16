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
    heatAffectedZoneDepth: {
      displayName: 'HeatAffectedZoneDepth';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isProcedureQualified: {
      displayName: 'IsProcedureQualified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qualifiedAt: {
      displayName: 'QualifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    thermalInputJoules: {
      displayName: 'ThermalInputJoules';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    weldProcedureId: {
      displayName: 'WeldProcedureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Qualifies a weld procedure by setting qualification status and recording thermal input parameters.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heatAffectedZoneDepth?: ActionParam.PrimitiveType<'double'> | null;

    readonly isProcedureQualified: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly thermalInputJoules: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weldProcedureId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Qualifies a weld procedure by setting qualification status and recording thermal input parameters.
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
 * Qualifies a weld procedure by setting qualification status and recording thermal input parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [heatAffectedZoneDepth]
 * @param {ActionParam.PrimitiveType<"boolean">} isProcedureQualified
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [qualifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} thermalInputJoules
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} weldProcedureId
 */
export interface qualifyWeldProcedure extends ActionDefinition<qualifyWeldProcedure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'qualifyWeldProcedure';
    description: 'Qualifies a weld procedure by setting qualification status and recording thermal input parameters.';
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
