/**
 * 跨平台构建包装脚本：默认使用国内可访问的二进制镜像，避免 GitHub 下载超时。
 * 用法：npm run build:cn
 *       node scripts/build.js --win --x64        （自定义参数）
 * 可用环境变量 ELECTRON_MIRROR / ELECTRON_BUILDER_BINARIES_MIRROR 覆盖默认镜像。
 */
const { spawnSync } = require('child_process');
const path = require('path');

const root = path.resolve(__dirname, '..');
const cli = path.join(root, 'node_modules', 'electron-builder', 'cli.js');

const env = {
  ...process.env,
  ELECTRON_MIRROR:
    process.env.ELECTRON_MIRROR || 'https://npmmirror.com/mirrors/electron/',
  ELECTRON_BUILDER_BINARIES_MIRROR:
    process.env.ELECTRON_BUILDER_BINARIES_MIRROR ||
    'https://npmmirror.com/mirrors/electron-builder-binaries/',
};

const extraArgs = process.argv.slice(2);
const args = [cli, ...(extraArgs.length ? extraArgs : ['--win', '--x64', '--ia32'])];

const result = spawnSync(process.execPath, args, { cwd: root, env, stdio: 'inherit' });
process.exit(result.status == null ? 1 : result.status);
