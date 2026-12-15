import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DepositField } from './DepositField.js';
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

export namespace ThermalSimulation {
  export type PropertyKeys =
    | 'coolingRateCelsiusPerSec'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'gridSizeX'
    | 'gridSizeY'
    | 'isConverged'
    | 'maxTemperatureCelsius'
    | 'timestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly thermalSimulations: DepositField.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CoolingRateCelsiusPerSec'
     */
    readonly coolingRateCelsiusPerSec: $PropType['double'] | undefined;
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
     *   display name: 'GridSizeX'
     */
    readonly gridSizeX: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GridSizeY'
     */
    readonly gridSizeY: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConverged'
     */
    readonly isConverged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxTemperatureCelsius'
     */
    readonly maxTemperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Timestamp'
     */
    readonly timestamp: $PropType['timestamp'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ThermalSimulation, ThermalSimulation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThermalSimulation.Props = keyof ThermalSimulation.Props,
  > = $Osdk.Instance<ThermalSimulation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThermalSimulation.Props = keyof ThermalSimulation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ThermalSimulation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ThermalSimulation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ThermalSimulation.ObjectSet;
    props: ThermalSimulation.Props;
    linksType: ThermalSimulation.Links;
    strictProps: ThermalSimulation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ThermalSimulation';
    description: 'A 2-D FDM heat-conduction PDE simulation result capturing thermal behavior during robotic construction.';
    displayName: 'Thermal Simulation';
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
      thermalSimulations: $ObjectMetadata.Link<DepositField, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CoolingRateCelsiusPerSec'
       */
      coolingRateCelsiusPerSec: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'GridSizeX'
       */
      gridSizeX: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GridSizeY'
       */
      gridSizeY: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConverged'
       */
      isConverged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxTemperatureCelsius'
       */
      maxTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Timestamp'
       */
      timestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    };
    rid: 'ri.ThermalSimulation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ThermalSimulation = {
  type: 'object',
  apiName: 'ThermalSimulation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ThermalSimulation',
  },
} satisfies ThermalSimulation & { internalDoNotUseMetadata: { rid: string } } as ThermalSimulation;
