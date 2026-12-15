import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FarmPlot } from './FarmPlot.js';
import type { FieldRobot } from './FieldRobot.js';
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

export namespace LivestockHerd {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'grazingAccess'
    | 'headCount'
    | 'herdTag'
    | 'lastHealthCheckAt'
    | 'species'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly grazingPlots: FarmPlot.ObjectSet;
    readonly robot: $SingleLinkAccessor<FieldRobot>;
  }

  export interface Props {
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
     *   display name: 'GrazingAccess'
     */
    readonly grazingAccess: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HeadCount'
     */
    readonly headCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HerdTag'
     */
    readonly herdTag: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHealthCheckAt'
     */
    readonly lastHealthCheckAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Species'
     */
    readonly species: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LivestockHerd, LivestockHerd.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LivestockHerd.Props = keyof LivestockHerd.Props,
  > = $Osdk.Instance<LivestockHerd, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LivestockHerd.Props = keyof LivestockHerd.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LivestockHerd extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LivestockHerd';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LivestockHerd.ObjectSet;
    props: LivestockHerd.Props;
    linksType: LivestockHerd.Links;
    strictProps: LivestockHerd.StrictProps;
    requiredProps: 'entityId';
    apiName: 'LivestockHerd';
    description: 'A tracked group of animals (cattle, poultry, goats, etc.) managed within the mixed-farming operation.';
    displayName: 'Livestock Herd';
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
      grazingPlots: $ObjectMetadata.Link<FarmPlot, true>;
      robot: $ObjectMetadata.Link<FieldRobot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GrazingAccess'
       */
      grazingAccess: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HeadCount'
       */
      headCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HerdTag'
       */
      herdTag: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHealthCheckAt'
       */
      lastHealthCheckAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Species'
       */
      species: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LivestockHerd';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const LivestockHerd = {
  type: 'object',
  apiName: 'LivestockHerd',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LivestockHerd',
  },
} satisfies LivestockHerd & { internalDoNotUseMetadata: { rid: string } } as LivestockHerd;
