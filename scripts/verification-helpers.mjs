export async function enterStudio(page){
  if(await page.locator('#studio-entry').count()){
    await page.locator('[data-enter-studio]').click();
    await page.waitForFunction(()=>window.studioEntered===true);
  }
}

export async function enterExhibition(page){
  await enterStudio(page);
  await page.locator('.ribbon-explore').click();
  await page.waitForFunction(()=>{const state=window.stackDebug?.();return state?.renderer==='static'||state?.experience?.progress>.99995;});
  await page.mouse.move(-10,-10);
}
