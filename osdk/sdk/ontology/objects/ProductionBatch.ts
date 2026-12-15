import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RawMaterialIntake } from './RawMaterialIntake.js';
import type { ProcessPhase } from './ProcessPhase.js';
import type { ComplianceAudit } from './ComplianceAudit.js';
import type { FinishedProductLogistics } from './FinishedProductLogistics.js';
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

export namespace ProductionBatch {
  export type PropertyKeys =
    | 'actualQuantityKg'
    | 'batchId'
    | 'batchName'
    | 'batchStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'nutrientProteinPercent'
    | 'plannedQuantityKg'
    | 'targetSpecies'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditRecords: ComplianceAudit.ObjectSet;
    readonly intakeRecords: RawMaterialIntake.ObjectSet;
    readonly logisticsRecord: FinishedProductLogistics.ObjectSet;
    readonly phaseRecords: ProcessPhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualQuantityKg'
     */
    readonly actualQuantityKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BatchName'
     */
    readonly batchName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchStatus'
     */
    readonly batchStatus: $PropType['string'] | undefined;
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
     *   display name: 'NutrientProteinPercent'
     */
    readonly nutrientProteinPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedQuantityKg'
     */
    readonly plannedQuantityKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetSpecies'
     */
    readonly targetSpecies: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProductionBatch, ProductionBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionBatch.Props = keyof ProductionBatch.Props,
  > = $Osdk.Instance<ProductionBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionBatch.Props = keyof ProductionBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductionBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductionBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductionBatch.ObjectSet;
    props: ProductionBatch.Props;
    linksType: ProductionBatch.Links;
    strictProps: ProductionBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'ProductionBatch';
    description: 'A single manufacturing batch tracked from raw-material intake through mixing, pelletizing, cooling, and packaging, carrying nutrient-content data and batch-level compliance status.';
    displayName: 'Production Batch';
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
      auditRecords: $ObjectMetadata.Link<ComplianceAudit, true>;
      intakeRecords: $ObjectMetadata.Link<RawMaterialIntake, true>;
      logisticsRecord: $ObjectMetadata.Link<FinishedProductLogistics, true>;
      phaseRecords: $ObjectMetadata.Link<ProcessPhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualQuantityKg'
       */
      actualQuantityKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchName'
       */
      batchName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchStatus'
       */
      batchStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'NutrientProteinPercent'
       */
      nutrientProteinPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedQuantityKg'
       */
      plannedQuantityKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetSpecies'
       */
      targetSpecies: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProductionBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductionBatch = {
  type: 'object',
  apiName: 'ProductionBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductionBatch',
  },
} satisfies ProductionBatch & { internalDoNotUseMetadata: { rid: string } } as ProductionBatch;
