(function(root){'use strict';
const clean=v=>String(v??'').trim();
function header(v){return /^(?:cin|llpin|cinllpin|llpincin|cinno|llpinno|cinnumber|llpinnumber|companycin|companyregistrationcin|corporateidentitynumber|corporateidentificationnumber|limitedliabilitypartnershipidentificationnumber|limitedliabilitypartnershipidentitynumber|corporateidentifier|identifier|identifiers)$/.test(clean(v).toLowerCase().replace(/[^a-z]/g,''));}
function candidate(v){return /^(?:[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}|[A-Z]{3}-?\d{4})$/i.test(v);}
function scan(sheets){const entries=[],sources=[],unmatched=[];let chars=0;function add(value,sheet,row,col){if(entries.length>=10000||(chars+=value.length+1)>1000000)throw Error('More than 10,000 identifiers or one million characters. Split the workbook.');entries.push(value);sources.push({sheet,row,col});}
for(const s of sheets){const rows=s.rows;let head=-1,cols=[];for(let i=0;i<Math.min(20,rows.length);i++){const found=[];rows[i].forEach((v,j)=>{if(header(v))found.push(j);});if(found.length){head=i;cols=found;break;}}
let count=0;for(let i=head+1;i<rows.length;i++){const row=rows[i];const indexes=head>=0?cols:Object.keys(row).map(Number);for(const j of indexes){const v=clean(row[j]);if(!v||header(v)|| (head<0&&!candidate(v)))continue;add(v,s.name,s.rowNumbers?.[i]??i+1,j+1);count++;}}
if(!count)unmatched.push(s.name);}
return {entries,sources,unmatched};}
const api={scan,header,candidate};if(typeof module!=='undefined')module.exports=api;else root.CINSmartExcel=api;})(globalThis);
