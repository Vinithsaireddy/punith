import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
for(const width of [360,768,1440]){
  for(const colorScheme of ['light','dark'] as const){
    test(`${width}px ${colorScheme}: layout and accessibility`,async({page})=>{
      await page.setViewportSize({width,height:1000});await page.emulateMedia({colorScheme,reducedMotion:'reduce'});
      const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/');await page.evaluate(()=>document.fonts.ready);
      await expect(page.locator('html')).toHaveAttribute('data-theme',colorScheme);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      for(const id of ['about','projects','experience','contact']){await page.locator(`#${id}`).scrollIntoViewIfNeeded();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}
      const audit=await new AxeBuilder({page}).analyze();expect(audit.violations).toEqual([]);expect(errors).toEqual([]);
      await page.screenshot({path:`../../work/profile-${width}-${colorScheme}.png`,fullPage:true});
    });
  }
}
test('theme persistence, palette keyboard navigation, clipboard, notes and reduced motion',async({page,context})=>{
  await context.grantPermissions(['clipboard-read','clipboard-write']);await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});await page.goto('/');
  await page.getByRole('button',{name:'Switch to light theme',exact:true}).click();await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await page.keyboard.press('Control+k');await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('combobox').fill('experience');await page.keyboard.press('Enter');await expect(page.getByRole('dialog')).not.toBeVisible();await expect(page.locator('#experience')).toBeFocused();
  await page.keyboard.press('Meta+k');await page.getByRole('combobox').fill('theme');await page.keyboard.press('Enter');await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.keyboard.press('Control+k');await page.getByRole('combobox').fill('copy');await page.keyboard.press('Enter');await expect(page.getByRole('status')).toContainText('Email copied');expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe('punithsaireddy17@gmail.com');
  await page.getByRole('button',{name:'Open command palette'}).click();await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).not.toBeVisible();await expect(page.getByRole('button',{name:'Open command palette'})).toBeFocused();
  await page.getByRole('button',{name:'Read project notes'}).first().click();await expect(page.getByRole('button',{name:'Close notes'})).toHaveAttribute('aria-expanded','true');
  await expect(page.locator('.project-card').first()).toHaveCSS('transform','none');
});
test('palette focus trap, arrows, empty search and accessibility',async({page})=>{
  await page.goto('/');await page.getByRole('button',{name:'Open command palette'}).click();await page.keyboard.press('ArrowDown');await expect(page.locator('#command-1')).toHaveAttribute('aria-selected','true');
  for(let i=0;i<6;i++){await page.keyboard.press('Tab');expect(await page.evaluate(()=>document.querySelector('dialog')?.contains(document.activeElement))).toBe(true);}
  expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
  await page.getByRole('combobox').fill('no such command');await expect(page.getByText('No matches.')).toBeVisible();await page.keyboard.press('Enter');await expect(page.getByRole('dialog')).toBeVisible();
});
test('theme is set before application JavaScript and handles unavailable storage',async({page})=>{
  await page.emulateMedia({colorScheme:'dark'});await page.route('**/assets/*.js',r=>r.abort());await page.goto('/');await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.unroute('**/assets/*.js');await page.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})});await page.goto('/');await page.getByRole('button',{name:'Switch to light theme',exact:true}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
});
test('normal motion cards become readable after scrolling',async({page})=>{
  await page.setViewportSize({width:360,height:800});await page.goto('/');const card=page.locator('.project-card').last();await card.scrollIntoViewIfNeeded();await expect.poll(async()=>card.evaluate(el=>Number.parseFloat(el.parentElement!.style.getPropertyValue('--rise')))).toBeGreaterThan(.95);await card.getByRole('button').click();await expect(card.getByRole('button')).toHaveAttribute('aria-expanded','true');
});
