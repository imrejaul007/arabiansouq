import "server-only";
import {
  isDatabaseConfigured,
  query,
  transaction,
  type DatabaseClient,
} from "../db";

export interface AdminDatabase {
  query: DatabaseClient["query"];
  transaction<T>(operation: (client: DatabaseClient) => Promise<T>): Promise<T>;
  isConfigured(): boolean;
}
export const adminDatabaseConnection: AdminDatabase = {
  query,
  transaction,
  isConfigured: isDatabaseConfigured,
};
