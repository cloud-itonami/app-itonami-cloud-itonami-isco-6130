import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateHerdHealthStatus {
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
    grazingAccess: {
      displayName: 'GrazingAccess';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    headCount: {
      displayName: 'HeadCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    herdTag: {
      displayName: 'HerdTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastHealthCheckAt: {
      displayName: 'LastHealthCheckAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    species: {
      displayName: 'Species';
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
   * Records the result of a livestock health inspection, updating the last health check timestamp and grazing access status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grazingAccess?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly headCount: ActionParam.PrimitiveType<'integer'>;

    readonly herdTag: ActionParam.PrimitiveType<'string'>;

    readonly lastHealthCheckAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly species: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the result of a livestock health inspection, updating the last health check timestamp and grazing access status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateHerdHealthStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateHerdHealthStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the result of a livestock health inspection, updating the last health check timestamp and grazing access status.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [grazingAccess]
 * @param {ActionParam.PrimitiveType<"integer">} headCount
 * @param {ActionParam.PrimitiveType<"string">} herdTag
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHealthCheckAt]
 * @param {ActionParam.PrimitiveType<"string">} species
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateHerdHealthStatus extends ActionDefinition<updateHerdHealthStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateHerdHealthStatus';
    description: 'Records the result of a livestock health inspection, updating the last health check timestamp and grazing access status.';
    displayName: 'Update Herd Health Status';
    modifiedEntities: {
      LivestockHerd: {
        created: true;
        modified: false;
      };
    };
    parameters: updateHerdHealthStatus.ParamsDefinition;
    rid: 'ri.action.update-herd-health-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-herd-health-status';

    signatures: updateHerdHealthStatus.Signatures;
  };
  apiName: 'updateHerdHealthStatus';
  type: 'action';
  unsanitizedApiName: 'update-herd-health-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateHerdHealthStatus: updateHerdHealthStatus = {
  apiName: 'updateHerdHealthStatus',
  type: 'action',
  unsanitizedApiName: 'update-herd-health-status',
  osdkMetadata: $osdkMetadata,
};
