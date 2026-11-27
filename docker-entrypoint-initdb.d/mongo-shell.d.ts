import type {
  Db,
  Document
} from 'mongodb';

type ShellRole =
  | string
  | {
      role: string;
      db: string;
    };

type ShellCommand = Document | string;

interface ShellUserInput {
  user: string;
  pwd?: string | Record<string, unknown>;
  roles?: ShellRole[];
  customData?: Record<string, unknown>;
  mechanisms?: string[];
}

interface ShellRolePrivilege {
  resource: {
    db: string;
    collection?: string;
  };
  actions: string[];
}

interface ShellRoleDefinition {
  role: string;
  privileges: ShellRolePrivilege[];
  roles: ShellRole[];
}

interface MongoShellDb {
  getSiblingDB(name: string): MongoShellDb;
  getCollectionNames(): string[];
  createCollection(
    name: string,
    options?: Parameters<Db['createCollection']>[1]
  ): Document;
  createUser(user: ShellUserInput): Document;
  updateUser(username: string, updates: Omit<ShellUserInput, 'user'>): Document;
  getUser(username: string, args?: Document): Document | null;
  getUsers(args?: Document): Document[];
  getRole(roleName: string, args?: Document): Document | null;
  createRole(roleDef: ShellRoleDefinition): Document;
  adminCommand(cmd: ShellCommand): Document;
}

declare global {
  var db: MongoShellDb;
  function cat(path: string): string;
  function printjson(x: unknown): void;
}
