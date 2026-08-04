export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type SyncStatus = 'success' | 'failed' | 'pending' | 'syncing';

export interface User {
  id: string;
  username: string;
  avatar: string;
}

export interface Repository {
  owner: string;
  name: string;
  branch: string;
  rootFolder: string;
}

export interface Problem {
  id: string;
  title: string;
  slug: string;
  difficulty: Difficulty;
  topics: string[];
  language: string;
  runtime: string;
  memory: string;
  url: string;
}

export interface Solution {
  problem: Problem;
  sourceCode: string;
  submittedAt: string;
  commitSha: string;
}

export interface SyncRecord {
  id: string;
  problem: Problem;
  status: SyncStatus;
  timestamp: string;
  message: string;
}

export interface AppSettings {
  autoSync: boolean;
  manualSync: boolean;
  syncConfirmation: boolean;
  folderStructure: string;
  readmeGeneration: boolean;
  metadataInclusion: boolean;
  commitTemplate: string;
  rootFolder: string;
  preferredLanguage: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface RepositoryConfig {
  repository: Repository | null;
}
