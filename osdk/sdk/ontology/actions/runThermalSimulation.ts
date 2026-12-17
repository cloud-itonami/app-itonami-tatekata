import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runThermalSimulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    convergenceTolerance: {
      displayName: 'ConvergenceTolerance';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    gridSizeX: {
      displayName: 'GridSizeX';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    gridSizeY: {
      displayName: 'GridSizeY';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isConverged: {
      displayName: 'IsConverged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxTemperatureCelsius: {
      displayName: 'MaxTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    simulatedAt: {
      displayName: 'SimulatedAt';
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
  };

  /**
   * Initiates a 2-D FDM heat-conduction PDE simulation with specified grid size and convergence tolerance.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly convergenceTolerance?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gridSizeX: ActionParam.PrimitiveType<'integer'>;

    readonly gridSizeY: ActionParam.PrimitiveType<'integer'>;

    readonly isConverged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly simulatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a 2-D FDM heat-conduction PDE simulation with specified grid size and convergence tolerance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runThermalSimulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runThermalSimulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a 2-D FDM heat-conduction PDE simulation with specified grid size and convergence tolerance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [convergenceTolerance]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} gridSizeX
 * @param {ActionParam.PrimitiveType<"integer">} gridSizeY
 * @param {ActionParam.PrimitiveType<"boolean">} [isConverged]
 * @param {ActionParam.PrimitiveType<"double">} maxTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [simulatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runThermalSimulation extends ActionDefinition<runThermalSimulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runThermalSimulation';
    description: 'Initiates a 2-D FDM heat-conduction PDE simulation with specified grid size and convergence tolerance.';
    displayName: 'Run Thermal Simulation';
    modifiedEntities: {
      ThermalSimulation: {
        created: true;
        modified: false;
      };
    };
    parameters: runThermalSimulation.ParamsDefinition;
    rid: 'ri.action.run-thermal-simulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-thermal-simulation';

    signatures: runThermalSimulation.Signatures;
  };
  apiName: 'runThermalSimulation';
  type: 'action';
  unsanitizedApiName: 'run-thermal-simulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runThermalSimulation: runThermalSimulation = {
  apiName: 'runThermalSimulation',
  type: 'action',
  unsanitizedApiName: 'run-thermal-simulation',
  osdkMetadata: $osdkMetadata,
};
