import {lstatSync} from 'fs';
import * as os from 'os';
import * as path from 'path';
import {globSync} from 'glob';
import * as core from '@actions/core';
import * as exec from '@actions/exec';

import * as context from './context.js';
import * as installer from './installer.js';

async function run(): Promise<void> {
  try {
    if (os.platform() == 'darwin') {
      core.setFailed('Not supported on darwin platform');
      return;
    }

    const inputs: context.Inputs = await context.getInputs();
    const upx = await installer.getUPX(inputs.version);

    if (inputs.installOnly) {
      const dir = path.dirname(upx);
      core.addPath(dir);
      core.debug(`Added ${dir} to PATH`);
      return;
    }

    const files = inputs.files.flatMap(pattern => globSync(pattern).filter(file => lstatSync(file).isFile()));
    if (files.length == 0) {
      core.warning(`No files were found. Please check the 'files' input.`);
      return;
    }

    for (const filepath of files) {
      await exec.exec(`${upx} ${inputs.args} ${filepath}`);
    }
  } catch (error) {
    core.setFailed(error.message);
  }
}

run();
