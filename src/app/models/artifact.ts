export interface Artifact {
  id?: string;
  artifactType: 'FILE';
  filename?: string;
  contentType?: string;
  createdAt?: string;
  modifiedAt?: string;
  created?: string;
  createdBy?: string;
  lastModifiedBy?: string;
  lastModifiedDate?: string;
  version?: number;
  value: string;
}
