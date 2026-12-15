import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchFinishedProduct {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bagWeightKg: {
      displayName: 'BagWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    batchId: {
      displayName: 'BatchId';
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
    dispatchDestination: {
      displayName: 'DispatchDestination';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    logisticsId: {
      displayName: 'LogisticsId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logisticsStatus: {
      displayName: 'LogisticsStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    packagingFormat: {
      displayName: 'PackagingFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storageLocation: {
      displayName: 'StorageLocation';
      multiplicity: false;
      nullable: false;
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
   * Initiates dispatch of a completed production batch, assigning packaging format, storage location, and destination for distribution.
   */
  export interface Params {
    readonly bagWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchDestination?: ActionParam.PrimitiveType<'string'> | null;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logisticsId: ActionParam.PrimitiveType<'string'>;

    readonly logisticsStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly packagingFormat: ActionParam.PrimitiveType<'string'>;

    readonly storageLocation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates dispatch of a completed production batch, assigning packaging format, storage location, and destination for distribution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchFinishedProduct.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchFinishedProduct.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates dispatch of a completed production batch, assigning packaging format, storage location, and destination for distribution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} bagWeightKg
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dispatchDestination]
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} logisticsId
 * @param {ActionParam.PrimitiveType<"string">} [logisticsStatus]
 * @param {ActionParam.PrimitiveType<"string">} packagingFormat
 * @param {ActionParam.PrimitiveType<"string">} storageLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchFinishedProduct extends ActionDefinition<dispatchFinishedProduct.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchFinishedProduct';
    description: 'Initiates dispatch of a completed production batch, assigning packaging format, storage location, and destination for distribution.';
    displayName: 'Dispatch Finished Product';
    modifiedEntities: {
      FinishedProductLogistics: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchFinishedProduct.ParamsDefinition;
    rid: 'ri.action.dispatch-finished-product';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-finished-product';

    signatures: dispatchFinishedProduct.Signatures;
  };
  apiName: 'dispatchFinishedProduct';
  type: 'action';
  unsanitizedApiName: 'dispatch-finished-product';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchFinishedProduct: dispatchFinishedProduct = {
  apiName: 'dispatchFinishedProduct',
  type: 'action',
  unsanitizedApiName: 'dispatch-finished-product',
  osdkMetadata: $osdkMetadata,
};
