from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); pg=b.new_page(accept_downloads=True); errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.set_content(Path(sys.argv[1]).read_text());pg.evaluate("location.hash='review';showPage()");pg.locator('#fixDemo').click();assert pg.locator('#fixList input').count()==2
 pg.locator('.fix-direct').first.click();assert pg.locator('#ids').input_value().startswith('AAA-1234\nAAB5678');assert pg.locator('#fixList input').count()==1;assert 'Applied 1' in pg.locator('#fixStatus').inner_text();assert pg.locator('#review').is_visible()
 pg.locator('#undoFix').click();assert pg.locator('#fixList input').count()==2;pg.locator('#fixSelectAll').check();pg.locator('#applyFixes').click();assert pg.locator('#ids').input_value().startswith('AAA-1234\nAAB-5678');assert 'Applied 2' in pg.locator('#fixStatus').inner_text();assert pg.locator('#applyFixes').is_disabled();pg.locator('#undoFix').click();assert pg.locator('#fixList input').count()==2
 with pg.expect_download() as dl: pg.locator('#fixExport').click()
 assert dl.value.suggested_filename=='correction-log.json';assert not errors,errors;print('PASS: inline single fix, bulk apply, immediate revalidation, same page, undo, log download, no JS errors.');b.close()
