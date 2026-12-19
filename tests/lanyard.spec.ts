import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const rail = '[data-slot="team-lanyard-rail"]';
test('desktop: flip, back links, Escape, keyboard navigation and autoplay',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});await page.goto('/#experience');
 const badge=page.locator('[data-badge="0"]');await badge.focus();await badge.press('Enter');await expect(badge).toHaveAttribute('aria-pressed','true');
 await expect(page.locator('[data-links] a').first()).toBeVisible();await expect(page.locator('[data-links] a').first()).toHaveAttribute('href','mailto:punithsaireddy17@gmail.com');
 await badge.press('Escape');await expect(badge).toHaveAttribute('aria-pressed','false');await badge.press('ArrowRight');await expect(page.locator('[data-badge="1"]')).toBeFocused();
 await page.locator('[data-badge="1"]').press('Home');await expect(badge).toBeFocused();
 await page.getByRole('button',{name:'Play badge tour'}).click();await expect(page.locator(rail)).toHaveAttribute('data-flipped','0',{timeout:5000});
 await page.getByRole('button',{name:'Pause badge tour'}).click();await expect(page.getByRole('button',{name:'Play badge tour'})).toBeVisible();
});
test('desktop: pointer flip, reel pull and horizontal drag',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});await page.goto('/#experience');const badge=page.locator('[data-badge="0"]');
 await badge.click();await expect(badge).toHaveAttribute('aria-pressed','true');await badge.press('Escape');
 let box=(await badge.boundingBox())!;let x=box.x+box.width/2,y=box.y+box.height/2;
 await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y+90,{steps:12});
 await expect.poll(()=>page.locator('[data-lanyard="0"] [data-strap]').evaluate(el=>parseFloat((el as HTMLElement).style.getPropertyValue('--stretch')))).toBeGreaterThan(20);
 await page.mouse.up();await expect.poll(()=>page.locator('[data-lanyard="0"] [data-strap]').evaluate(el=>Math.abs(parseFloat((el as HTMLElement).style.getPropertyValue('--stretch')))),{timeout:10000}).toBeLessThan(1);
 box=(await badge.boundingBox())!;x=box.x+box.width/2;y=box.y+box.height/2;const before=(await page.locator('[data-lanyard="0"]').boundingBox())!.x;
 await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x-100,y,{steps:15});const during=(await page.locator('[data-lanyard="0"]').boundingBox())!.x;expect(during).toBeLessThan(before-25);await page.mouse.up();
});
for(const width of [360,768,1440])for(const colorScheme of ['light','dark'] as const)test(`rail ${width} ${colorScheme}: accessible front/back and responsive`,async({page})=>{
 await page.setViewportSize({width,height:1000});await page.emulateMedia({colorScheme,reducedMotion:'reduce'});await page.goto('/#experience');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 expect((await new AxeBuilder({page}).include(rail).analyze()).violations).toEqual([]);
 const badge=page.locator('[data-badge="0"]');await badge.focus();await badge.press('Enter');await expect(badge).toHaveAttribute('aria-pressed','true');await expect(page.locator('[data-links] a').first()).toBeVisible();
 expect((await new AxeBuilder({page}).include(rail).analyze()).violations).toEqual([]);
 await page.screenshot({path:`../../work/lanyard-${width}-${colorScheme}.png`});
 if(width===360){await expect(page.locator(rail)).toHaveAttribute('data-mode','carousel');await page.getByRole('button',{name:'Show experience Locobuzz Solutions'}).click();await expect(page.locator(rail)).toHaveAttribute('data-active','1');}
});
test('mobile horizontal swipe changes the centered badge',async({page})=>{
 await page.setViewportSize({width:360,height:900});await page.goto('/#experience');const badge=page.locator('[data-badge="0"]');await badge.scrollIntoViewIfNeeded();const box=(await badge.boundingBox())!;
 await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await page.mouse.move(box.x+box.width/2-100,box.y+box.height/2,{steps:12});await page.mouse.up();await expect(page.locator(rail)).toHaveAttribute('data-active','1');
});
