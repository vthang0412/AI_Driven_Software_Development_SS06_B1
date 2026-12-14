import {openBrowser} from 'file:///C:/Users/Admin/AppData/Local/Temp/opencode/pw-runner/browser.mjs';
import {spawn} from 'child_process';

const serverA = spawn('npm', ['run', 'server'], {cwd: 'app-a', shell: true});
const devA = spawn('npm', ['run', 'dev'], {cwd: 'app-a', shell: true});

await new Promise(r => setTimeout(r, 4000));

const browser = await openBrowser();
const page = await browser.newPage();

await page.goto('http://localhost:5190');
await page.waitForTimeout(2000);
await page.screenshot({path: 'app-a-booking.png'});

const tabs = await page.$$('button, a');
for (const t of tabs) {
  const text = await t.textContent();
  if (text.includes('Phòng họp')) {
    await t.click();
    break;
  }
}
await page.waitForTimeout(1500);
await page.screenshot({path: 'app-a-rooms.png'});

const tabs2 = await page.$$('button, a');
for (const t of tabs2) {
  const text = await t.textContent();
  if (text.includes('Lịch của tôi')) {
    await t.click();
    break;
  }
}
await page.waitForTimeout(1500);
await page.screenshot({path: 'app-a-my-bookings.png'});

await browser.close();
serverA.kill();
devA.kill();
console.log('App A screenshots taken!');
