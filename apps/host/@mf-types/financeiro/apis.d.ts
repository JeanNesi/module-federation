
    export type RemoteKeys = 'financeiro/App';
    type PackageType<T> = T extends 'financeiro/App' ? typeof import('financeiro/App') :any;