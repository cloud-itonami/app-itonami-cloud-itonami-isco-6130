import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHarvestYield {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    harvestedAt: {
      displayName: 'HarvestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    harvestId: {
      displayName: 'HarvestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    organicCertified: {
      displayName: 'OrganicCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    qualityGrade: {
      displayName: 'QualityGrade';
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
    yieldKilograms: {
      displayName: 'YieldKilograms';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Creates or updates a harvest record with yield weight, quality grade, and certification status for a completed harvest event.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly harvestId: ActionParam.PrimitiveType<'string'>;

    readonly organicCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly qualityGrade: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldKilograms: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a harvest record with yield weight, quality grade, and certification status for a completed harvest event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHarvestYield.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHarvestYield.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a harvest record with yield weight, quality grade, and certification status for a completed harvest event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [harvestedAt]
 * @param {ActionParam.PrimitiveType<"string">} harvestId
 * @param {ActionParam.PrimitiveType<"boolean">} [organicCertified]
 * @param {ActionParam.PrimitiveType<"string">} qualityGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} yieldKilograms
 */
export interface recordHarvestYield extends ActionDefinition<recordHarvestYield.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHarvestYield';
    description: 'Creates or updates a harvest record with yield weight, quality grade, and certification status for a completed harvest event.';
    displayName: 'Record Harvest Yield';
    modifiedEntities: {
      HarvestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHarvestYield.ParamsDefinition;
    rid: 'ri.action.record-harvest-yield';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-harvest-yield';

    signatures: recordHarvestYield.Signatures;
  };
  apiName: 'recordHarvestYield';
  type: 'action';
  unsanitizedApiName: 'record-harvest-yield';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHarvestYield: recordHarvestYield = {
  apiName: 'recordHarvestYield',
  type: 'action',
  unsanitizedApiName: 'record-harvest-yield',
  osdkMetadata: $osdkMetadata,
};
