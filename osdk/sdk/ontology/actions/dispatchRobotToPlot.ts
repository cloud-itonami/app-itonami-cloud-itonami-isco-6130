import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRobotToPlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevelPercent: {
      displayName: 'BatteryLevelPercent';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    lastMaintenanceAt: {
      displayName: 'LastMaintenanceAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operatingMode: {
      displayName: 'OperatingMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotSerial: {
      displayName: 'RobotSerial';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sensorArrayActive: {
      displayName: 'SensorArrayActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Assigns a field-and-barn robot to a specific farm plot for crop tending or feed distribution, subject to governor approval.
   */
  export interface Params {
    readonly batteryLevelPercent: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastMaintenanceAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operatingMode: ActionParam.PrimitiveType<'string'>;

    readonly robotSerial: ActionParam.PrimitiveType<'string'>;

    readonly sensorArrayActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a field-and-barn robot to a specific farm plot for crop tending or feed distribution, subject to governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRobotToPlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRobotToPlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a field-and-barn robot to a specific farm plot for crop tending or feed distribution, subject to governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} batteryLevelPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMaintenanceAt]
 * @param {ActionParam.PrimitiveType<"string">} operatingMode
 * @param {ActionParam.PrimitiveType<"string">} robotSerial
 * @param {ActionParam.PrimitiveType<"boolean">} [sensorArrayActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRobotToPlot extends ActionDefinition<dispatchRobotToPlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRobotToPlot';
    description: 'Assigns a field-and-barn robot to a specific farm plot for crop tending or feed distribution, subject to governor approval.';
    displayName: 'Dispatch Robot to Plot';
    modifiedEntities: {
      FieldRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRobotToPlot.ParamsDefinition;
    rid: 'ri.action.dispatch-robot-to-plot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-robot-to-plot';

    signatures: dispatchRobotToPlot.Signatures;
  };
  apiName: 'dispatchRobotToPlot';
  type: 'action';
  unsanitizedApiName: 'dispatch-robot-to-plot';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRobotToPlot: dispatchRobotToPlot = {
  apiName: 'dispatchRobotToPlot',
  type: 'action',
  unsanitizedApiName: 'dispatch-robot-to-plot',
  osdkMetadata: $osdkMetadata,
};
