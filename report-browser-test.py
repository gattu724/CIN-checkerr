from pathlib import Path
from playwright.sync_api import sync_playwright
import tempfile, sys
html=Path(sys.argv[1]).read_text()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
    page=b.new_page(viewport={'width':1440,'height':960},accept_downloads=True)
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(html,wait_until='load')
    page.locator('#ids').fill('L17110MH1973PLC019786\nAAA-1234\nU62013XX2023PTC123456\nAAA-1234');page.locator('#check').click();page.locator('a[href="#reports"]').first.click();page.locator('#reportClient').fill('Example client');page.locator('#reportReviewer').fill('Example reviewer');page.locator('#reportRef').fill('DEMO-001');page.locator('#reportNotes').fill('Illustrative data, not registry verified.')
    page.evaluate("() => {window.open=()=>{throw new Error('Popups are blocked')}}")
    page.locator('#reportBuild').click();assert page.locator('#workspaceDialog').is_visible();assert page.locator('#dialogBody .report-record').count()==4;assert 'Example client' in page.locator('#dialogBody').inner_text();assert 'XX' in page.locator('#dialogBody').inner_text()
    page.screenshot(path='/mnt/data/CIN-Lens-Report-Preview.png')
    with page.expect_download() as dl: page.get_by_role('button',name='Download report',exact=True).click()
    target=Path(tempfile.mkdtemp())/'report.html';dl.value.save_as(target);source=target.read_text();assert 'DEMO-001' in source and source.count('class="report-record"')==4
    page.evaluate("() => {window.print=()=>{window.printedRecordCount=document.querySelectorAll('#printReportRoot .report-record').length;window.printClass=document.body.classList.contains('printing-custom-report')}}")
    page.get_by_role('button',name='Print / Save as PDF',exact=True).click();assert page.evaluate('window.printedRecordCount')==4 and page.evaluate('window.printClass');assert not page.locator('#workspaceDialog').is_visible();assert page.locator('#printReportRoot').count()==0
    print('PASS same-page preview with blocked popups, HTML export, print data and cleanup')
    page.locator('#reportScope').select_option('issues');page.locator('#reportBuild').click();assert page.locator('#dialogBody .report-record').count()==2;page.locator('#dialogClose').click();print('PASS filtered report includes invalid and duplicate records')
    page.locator('a[href="#checker"]').first.click();page.locator('#ids').fill('\n'.join('U62013AP2023PTC'+str(i).zfill(6) for i in range(1,106)));page.locator('#check').click();page.locator('a[href="#reports"]').first.click();page.locator('#reportScope').select_option('all');page.locator('#reportBuild').click();assert page.locator('#dialogBody .report-record').count()==100;assert 'first 100 of 105' in page.locator('#dialogBody').inner_text();assert '105' in page.locator('#dialogBody .report-kpis').inner_text()
    with page.expect_download() as full: page.get_by_role('button',name='Download report',exact=True).click()
    full_target=target.parent/'full.html';full.value.save_as(full_target);assert full_target.read_text().count('class="report-record"')==105;print('PASS 105-record batch: capped preview, full summary and full export')
    rp=b.new_page();rp.set_content(source);rp.pdf(path='/mnt/data/CIN-Lens-Sample-Printable-Report.pdf',print_background=True,prefer_css_page_size=True);assert not errors,errors;print('PASS standalone sample PDF generated; no uncaught page errors');b.close()
