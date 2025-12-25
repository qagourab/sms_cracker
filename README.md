# sms_cracker

Playwright + TypeScript sample to automate Android SMS (emulator) using `adb`.

Prerequisites
- Android emulator running (API level with `content` provider accessible). Use Android Studio or `emulator`.
- `adb` available on PATH and connected to the target emulator/device.
- Node.js installed.

Install

```bash
cd /workspaces/sms_cracker
npm install
npx playwright install
```

Run the test

Start an Android emulator and then run:

```bash
# If multiple devices, set ADB_SERIAL to target specific device serial
export ADB_SERIAL=emulator-5554
npm test
```

How it works
- The test sends an SMS to the emulator using `adb emu sms send <sender> <message>`.
- It then queries the device SMS inbox via `adb shell content query --uri content://sms/inbox` and looks for the message body.

Notes
- `adb emu sms send` works with Android emulator console. For real devices, use a different injection method.
- Reading SMS via `content://sms` requires the device/emulator to expose the SMS content provider (works on typical AVDs).
