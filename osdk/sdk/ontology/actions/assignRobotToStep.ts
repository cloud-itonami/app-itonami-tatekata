import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignRobotToStep {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedRobotId: {
      displayName: 'AssignedRobotId';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    stepIndex: {
      displayName: 'StepIndex';
      multiplicity: false;
      nullable: false;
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
    xCoordinate: {
      displayName: 'XCoordinate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    yCoordinate: {
      displayName: 'YCoordinate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    zCoordinate: {
      displayName: 'ZCoordinate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Assigns a robot to a construction step by setting the assignedRobotId property and marking the step as ready for execution.
   */
  export interface Params {
    readonly assignedRobotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly stepIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly xCoordinate: ActionParam.PrimitiveType<'double'>;

    readonly yCoordinate: ActionParam.PrimitiveType<'double'>;

    readonly zCoordinate?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a robot to a construction step by setting the assignedRobotId property and marking the step as ready for execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignRobotToStep.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignRobotToStep.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a robot to a construction step by setting the assignedRobotId property and marking the step as ready for execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedRobotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"integer">} stepIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} xCoordinate
 * @param {ActionParam.PrimitiveType<"double">} yCoordinate
 * @param {ActionParam.PrimitiveType<"double">} [zCoordinate]
 */
export interface assignRobotToStep extends ActionDefinition<assignRobotToStep.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignRobotToStep';
    description: 'Assigns a robot to a construction step by setting the assignedRobotId property and marking the step as ready for execution.';
    displayName: 'Assign Robot to Step';
    modifiedEntities: {
      ConstructionStep: {
        created: true;
        modified: false;
      };
    };
    parameters: assignRobotToStep.ParamsDefinition;
    rid: 'ri.action.assign-robot-to-step';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-robot-to-step';

    signatures: assignRobotToStep.Signatures;
  };
  apiName: 'assignRobotToStep';
  type: 'action';
  unsanitizedApiName: 'assign-robot-to-step';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignRobotToStep: assignRobotToStep = {
  apiName: 'assignRobotToStep',
  type: 'action',
  unsanitizedApiName: 'assign-robot-to-step',
  osdkMetadata: $osdkMetadata,
};
