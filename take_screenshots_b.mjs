import {openBrowser} from 'file:///C:/Users/Admin/AppData/Local/Temp/opencode/pw-runner/browser.mjs';
import {spawn} from 'child_process';

const serverB = spawn('npm', ['run', 'server'], {cwd: 'app-b', shell: true});
const devB = spawn('npm', ['run', 'dev'], {cwd: 'app-b', shell: true});

await new Promise(r => setTimeout(r, 4000));

const browser = await openBrowser();
const page = await browser.newPage();

await page.goto('http://localhost:5190');
await page.waitForTimeout(2000);
await page.screenshot({path: 'app-b-booking.png'});

const tabs = await page.$$('button, a');
for (const t of tabs) {
  const text = await t.textContent();
  if (text.includes('Phòng họp')) {
    await t.click();
    break;
  }
}
await page.waitForTimeout(1500);
await page.screenshot({path: 'app-b-rooms.png'});

const tabs2 = await page.$$('button, a');
for (const t of tabs2) {
  const text = await t.textContent();
  if (text.includes('Lịch của tôi')) {
    await t.click();
    break;
  }
}
await page.waitForTimeout(1500);
await page.screenshot({path: 'app-b-my-bookings.png'});

await browser.close();
serverB.kill();
devB.kill();
console.log('App B screenshots taken!');
