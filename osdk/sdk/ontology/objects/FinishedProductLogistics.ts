import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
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

export namespace FinishedProductLogistics {
  export type PropertyKeys =
    | 'bagWeightKg'
    | 'batchId'
    | 'createdAt'
    | 'dispatchDestination'
    | 'dispatchedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'logisticsId'
    | 'logisticsStatus'
    | 'packagingFormat'
    | 'storageLocation'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentBatch: $SingleLinkAccessor<ProductionBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BagWeightKg'
     */
    readonly bagWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchDestination'
     */
    readonly dispatchDestination: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchedAt'
     */
    readonly dispatchedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'LogisticsId'
     */
    readonly logisticsId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LogisticsStatus'
     */
    readonly logisticsStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PackagingFormat'
     */
    readonly packagingFormat: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StorageLocation'
     */
    readonly storageLocation: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FinishedProductLogistics, FinishedProductLogistics.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FinishedProductLogistics.Props = keyof FinishedProductLogistics.Props,
  > = $Osdk.Instance<FinishedProductLogistics, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FinishedProductLogistics.Props = keyof FinishedProductLogistics.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FinishedProductLogistics extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FinishedProductLogistics';
  primaryKeyApiName: 'logisticsId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FinishedProductLogistics.ObjectSet;
    props: FinishedProductLogistics.Props;
    linksType: FinishedProductLogistics.Links;
    strictProps: FinishedProductLogistics.StrictProps;
    requiredProps: 'logisticsId';
    apiName: 'FinishedProductLogistics';
    description: 'A logistics record for a completed production batch, tracking packaging format, storage location, and dispatch details for distribution to feed operations.';
    displayName: 'Finished Product Logistics';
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
      parentBatch: $ObjectMetadata.Link<ProductionBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'logisticsId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BagWeightKg'
       */
      bagWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchDestination'
       */
      dispatchDestination: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchedAt'
       */
      dispatchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'LogisticsId'
       */
      logisticsId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogisticsStatus'
       */
      logisticsStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackagingFormat'
       */
      packagingFormat: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StorageLocation'
       */
      storageLocation: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FinishedProductLogistics';
    status: 'ACTIVE';
    titleProperty: 'logisticsId';
    type: 'object';
    visibility: undefined;
  };
}

export const FinishedProductLogistics = {
  type: 'object',
  apiName: 'FinishedProductLogistics',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'logisticsId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FinishedProductLogistics',
  },
} satisfies FinishedProductLogistics & { internalDoNotUseMetadata: { rid: string } } as FinishedProductLogistics;
