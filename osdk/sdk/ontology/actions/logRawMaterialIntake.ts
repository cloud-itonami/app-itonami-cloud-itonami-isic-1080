import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRawMaterialIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialName: {
      displayName: 'MaterialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    qualityPass: {
      displayName: 'QualityPass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quantityKg: {
      displayName: 'QuantityKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    supplierName: {
      displayName: 'SupplierName';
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
   * Records a new raw-material intake event with supplier provenance, quantity, and quality-assurance results, linking it to the active production batch.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId: ActionParam.PrimitiveType<'string'>;

    readonly materialName: ActionParam.PrimitiveType<'string'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly moisturePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly qualityPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quantityKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly supplierName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new raw-material intake event with supplier provenance, quantity, and quality-assurance results, linking it to the active production batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRawMaterialIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRawMaterialIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new raw-material intake event with supplier provenance, quantity, and quality-assurance results, linking it to the active production batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intakeId
 * @param {ActionParam.PrimitiveType<"string">} materialName
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"double">} [moisturePercent]
 * @param {ActionParam.PrimitiveType<"boolean">} [qualityPass]
 * @param {ActionParam.PrimitiveType<"double">} [quantityKg]
 * @param {ActionParam.PrimitiveType<"string">} supplierName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logRawMaterialIntake extends ActionDefinition<logRawMaterialIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRawMaterialIntake';
    description: 'Records a new raw-material intake event with supplier provenance, quantity, and quality-assurance results, linking it to the active production batch.';
    displayName: 'Log Raw Material Intake';
    modifiedEntities: {
      RawMaterialIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: logRawMaterialIntake.ParamsDefinition;
    rid: 'ri.action.log-raw-material-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-raw-material-intake';

    signatures: logRawMaterialIntake.Signatures;
  };
  apiName: 'logRawMaterialIntake';
  type: 'action';
  unsanitizedApiName: 'log-raw-material-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRawMaterialIntake: logRawMaterialIntake = {
  apiName: 'logRawMaterialIntake',
  type: 'action',
  unsanitizedApiName: 'log-raw-material-intake',
  osdkMetadata: $osdkMetadata,
};
