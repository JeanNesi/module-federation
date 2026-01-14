
    export type RemoteKeys = 'host/api';
    type PackageType<T> = T extends 'host/api' ? typeof import('host/api') :any;