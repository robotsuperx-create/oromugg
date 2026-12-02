export declare const securityHeaders: { key: string; value: string }[];
export declare function headers(): Promise<{ source: string; headers: { key: string; value: string }[] }[]>;
