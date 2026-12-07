import * as core from '@actions/core';

export interface Inputs {
  version: string;
  files: string[];
  args: string;
  installOnly: boolean;
}

export async function getInputs(): Promise<Inputs> {
  return {
    version: core.getInput('version') || 'latest',
    files: core.getMultilineInput('files'),
    args: core.getInput('args'),
    installOnly: core.getBooleanInput('install-only')
  };
}
