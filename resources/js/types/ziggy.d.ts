declare global {
    function route(): {
        current(name?: string, params?: Record<string, unknown>): boolean | string | undefined;
    };
    function route(name: string, params?: Record<string, unknown> | string | number, absolute?: boolean): string;
}

export {};

