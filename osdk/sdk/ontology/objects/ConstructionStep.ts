import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RobotOperation } from './RobotOperation.js';
import type { DepositField } from './DepositField.js';
import type { WeldField } from './WeldField.js';
import type { ProcessFixture } from './ProcessFixture.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ConstructionStep {
  export type PropertyKeys =
    | 'assignedRobotId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompleted'
    | 'stepIndex'
    | 'updatedAt'
    | 'validationDigest'
    | 'xCoordinate'
    | 'yCoordinate'
    | 'zCoordinate';

  export interface Links {
    readonly depositFields: DepositField.ObjectSet;
    readonly processFixture: $SingleLinkAccessor<ProcessFixture>;
    readonly robotOperations: RobotOperation.ObjectSet;
    readonly weldFields: WeldField.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedRobotId'
     */
    readonly assignedRobotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCompleted'
     */
    readonly isCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StepIndex'
     */
    readonly stepIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'XCoordinate'
     */
    readonly xCoordinate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'YCoordinate'
     */
    readonly yCoordinate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ZCoordinate'
     */
    readonly zCoordinate: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ConstructionStep, ConstructionStep.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConstructionStep.Props = keyof ConstructionStep.Props,
  > = $Osdk.Instance<ConstructionStep, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConstructionStep.Props = keyof ConstructionStep.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConstructionStep extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConstructionStep';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConstructionStep.ObjectSet;
    props: ConstructionStep.Props;
    linksType: ConstructionStep.Links;
    strictProps: ConstructionStep.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ConstructionStep';
    description: 'A single 4D construction step in the robotic build sequence, assigning a robot to execute material deposition or welding at a spatial location.';
    displayName: 'Construction Step';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      depositFields: $ObjectMetadata.Link<DepositField, true>;
      processFixture: $ObjectMetadata.Link<ProcessFixture, false>;
      robotOperations: $ObjectMetadata.Link<RobotOperation, true>;
      weldFields: $ObjectMetadata.Link<WeldField, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedRobotId'
       */
      assignedRobotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCompleted'
       */
      isCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StepIndex'
       */
      stepIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'XCoordinate'
       */
      xCoordinate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YCoordinate'
       */
      yCoordinate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ZCoordinate'
       */
      zCoordinate: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ConstructionStep';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConstructionStep = {
  type: 'object',
  apiName: 'ConstructionStep',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConstructionStep',
  },
} satisfies ConstructionStep & { internalDoNotUseMetadata: { rid: string } } as ConstructionStep;
