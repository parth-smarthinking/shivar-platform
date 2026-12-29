// Builds the app on Windows, macOS and Linux. "web" puts the screens into www/, "apk" runs Gradle.
import { execSync } from 'node:child_process';
import { cpSync, existsSync, rmSync } from 'node:fs';
import path from 'node:path';

const mobile = path.resolve(import.meta.dirname, '..');
const web = path.resolve(mobile, '../web');
const win = process.platform === 'win32';
const run = (cmd, cwd, env = {}) => execSync(cmd, { cwd, stdio: 'inherit', env: { ...process.env, ...env } });

if (process.argv[2] === 'web') {
  run('npx next build', web, { NEXT_PUBLIC_STANDALONE: '1' });
  rmSync(path.join(mobile, 'www'), { recursive: true, force: true });
  cpSync(path.join(web, '.next-standalone'), path.join(mobile, 'www'), { recursive: true });
  rmSync(path.join(web, 'public/demo.json'), { force: true });
} else {
  // Android Studio's usual place on Windows, when nothing else says where the SDK is
  const sdk = path.join(process.env.LOCALAPPDATA ?? '', 'Android', 'Sdk');
  const unset = !process.env.ANDROID_HOME && !process.env.ANDROID_SDK_ROOT && !existsSync(path.join(mobile, 'android/local.properties'));
  run(win ? '.\\gradlew.bat assembleDebug' : './gradlew assembleDebug', path.join(mobile, 'android'), win && unset && existsSync(sdk) ? { ANDROID_HOME: sdk } : {});
}
