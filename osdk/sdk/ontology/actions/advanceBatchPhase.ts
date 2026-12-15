import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceBatchPhase {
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
    dieExtrusionRate: {
      displayName: 'DieExtrusionRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    equipmentId: {
      displayName: 'EquipmentId';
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
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseStatus: {
      displayName: 'PhaseStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    steamPressureBar: {
      displayName: 'SteamPressureBar';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Transitions a production batch to the next manufacturing phase (mixing → pelletizing → cooling → packaging), recording phase telemetry and operator assignment.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dieExtrusionRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly phaseStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly steamPressureBar?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a production batch to the next manufacturing phase (mixing → pelletizing → cooling → packaging), recording phase telemetry and operator assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceBatchPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceBatchPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a production batch to the next manufacturing phase (mixing → pelletizing → cooling → packaging), recording phase telemetry and operator assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dieExtrusionRate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"string">} [phaseStatus]
 * @param {ActionParam.PrimitiveType<"double">} [steamPressureBar]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceBatchPhase extends ActionDefinition<advanceBatchPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceBatchPhase';
    description: 'Transitions a production batch to the next manufacturing phase (mixing → pelletizing → cooling → packaging), recording phase telemetry and operator assignment.';
    displayName: 'Advance Batch Phase';
    modifiedEntities: {
      ProcessPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceBatchPhase.ParamsDefinition;
    rid: 'ri.action.advance-batch-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-batch-phase';

    signatures: advanceBatchPhase.Signatures;
  };
  apiName: 'advanceBatchPhase';
  type: 'action';
  unsanitizedApiName: 'advance-batch-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceBatchPhase: advanceBatchPhase = {
  apiName: 'advanceBatchPhase',
  type: 'action',
  unsanitizedApiName: 'advance-batch-phase',
  osdkMetadata: $osdkMetadata,
};
