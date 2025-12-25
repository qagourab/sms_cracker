import { test, expect } from '@playwright/test';
import { execSync } from 'child_process';

function adb(cmd: string) {
  const serial = process.env.ADB_SERIAL ? `-s ${process.env.ADB_SERIAL} ` : '';
  return execSync(`adb ${serial}${cmd}`, { encoding: 'utf8' });
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForSms(textFragment: string, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const out = adb('shell content query --uri content://sms/inbox');
      if (out.includes(textFragment)) return out;
    } catch (e) {
      // fall through and retry
    }
    await sleep(1000);
  }
  throw new Error('Timeout waiting for SMS');
}

test('receive SMS on Android emulator and verify body', async () => {
  const sender = process.env.SMS_SENDER || '15555215556';
  const message = process.env.SMS_MESSAGE || 'Your OTP is 123456';

  // Send SMS to emulator. For the default emulator console this uses `adb emu`.
  // If you have multiple devices, set ADB_SERIAL env var to target a specific device.
  adb(`emu sms send ${sender} "${message}"`);

  const inbox = await waitForSms('Your OTP is');
  expect(inbox).toContain('Your OTP is 123456');
});
