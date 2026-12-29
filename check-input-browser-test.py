from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);pg=b.new_page();errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.set_content(Path(sys.argv[1]).read_text());pg.evaluate("location.hash='review';showPage()")
 pg.locator('#fixValidate').click();assert 'No identifiers entered' in pg.locator('#fixStatus').inner_text()
 pg.locator('#fixInput').fill('AAA1234\nAAB5678\nAAC-9012');pg.locator('#fixValidate').click();assert pg.locator('#fixList input').count()==2;assert 'Checked 3' in pg.locator('#fixStatus').inner_text();assert pg.locator('#review').is_visible()
 pg.locator('.fix-direct').first.click();assert pg.locator('#fixInput').input_value().startswith('AAA-1234');pg.locator('#undoFix').click();assert pg.locator('#fixInput').input_value().startswith('AAA1234')
 pg.locator('#fixInput').fill('AAA-1234');pg.locator('#fixValidate').click();assert 'No safe separator fixes found' in pg.locator('#fixStatus').inner_text();assert pg.locator('#fixList input').count()==0
 pg.evaluate("location.hash='checker';showPage()");pg.locator('#ids').fill('ABC9876');pg.evaluate("location.hash='review';showPage()");assert pg.locator('#fixInput').input_value()=='ABC9876';pg.locator('#fixValidate').click();assert pg.locator('#fixList input').count()==1
 assert not errors,errors;print('PASS: empty input, direct editing, check, refreshed counts, apply, undo, no-fix state, shared validator input, no JS errors.');b.close()
