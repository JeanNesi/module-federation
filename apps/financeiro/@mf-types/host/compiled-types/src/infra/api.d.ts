export declare const setAuthToken: (token: string) => void;
export declare const get: <T>(url: string) => Promise<T>;
export declare const post: <T>(url: string, body: unknown) => Promise<T>;
