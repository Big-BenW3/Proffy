declare module "bun:sqlite" {
  export class Database {
    constructor(path?: string, options?: { create?: boolean; readwrite?: boolean; readonly?: boolean });
    exec(sql: string): void;
    query<T = unknown>(sql: string): {
      all(...params: unknown[]): T[];
      get(...params: unknown[]): T | null;
      run(...params: unknown[]): { changes: number; lastInsertRowid: number | string };
    };
    close(): void;
  }
}
