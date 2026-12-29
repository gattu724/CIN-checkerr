/* CIN Lens — deterministic, pure validation rules; no network dependencies. */
(function(root){
'use strict';
const states=Object.freeze({AN:'Andaman & Nicobar Islands',AP:'Andhra Pradesh',AR:'Arunachal Pradesh',AS:'Assam',BR:'Bihar',CH:'Chandigarh',CT:'Chhattisgarh',CG:'Chhattisgarh',DD:'Daman & Diu',DN:'Dadra & Nagar Haveli',DH:'Dadra & Nagar Haveli',DL:'Delhi',GA:'Goa',GJ:'Gujarat',HP:'Himachal Pradesh',HR:'Haryana',JH:'Jharkhand',JK:'Jammu & Kashmir',KA:'Karnataka',KL:'Kerala',LA:'Ladakh',LD:'Lakshadweep',MH:'Maharashtra',ML:'Meghalaya',MN:'Manipur',MP:'Madhya Pradesh',MZ:'Mizoram',NL:'Nagaland',OR:'Odisha',OD:'Odisha',PB:'Punjab',PY:'Puducherry',RJ:'Rajasthan',SK:'Sikkim',TN:'Tamil Nadu',TG:'Telangana',TS:'Telangana',TR:'Tripura',UP:'Uttar Pradesh',UR:'Uttarakhand',UT:'Uttarakhand',UK:'Uttarakhand',WB:'West Bengal'});
const types=Object.freeze({PLC:'Public Limited Company',PTC:'Private Limited Company',OPC:'One Person Company',GOI:'Central Government Company',SGC:'State Government Company',NPL:'Not-for-Profit / Section 8 Company',FTC:'Private foreign subsidiary / foreign-owned company',FLC:'Public foreign / financial leasing company (source definitions differ)',ULL:'Public Unlimited Liability Company',ULT:'Private Unlimited Liability Company',GAP:'Guarantee / Association — Public',GAT:'Guarantee / Association — Private'});
const aliases=new Set(['CG','DH','OD','TS','UK','UT']);
const limit=10000, maxChars=1000000;
const fields=[['Listing',0,1,/^[LU]$/,'Use L (listed) or U (unlisted).'],['Industry',1,6,/^[0-9]{5}$/,'Use exactly five digits.'],['State',6,8,/^[A-Z]{2}$/,'Use two letters.'],['Year',8,12,/^[0-9]{4}$/,'Use four digits.'],['Company type',12,15,/^[A-Z]{3}$/,'Use three letters.'],['Registration',15,21,/^[0-9]{6}$/,'Use six digits.']];
function validateBase(raw,year=new Date().getFullYear()){
 const input=String(raw), trimmed=input.trim(), id=trimmed.toUpperCase();
 const errors=[],notes=[],segments=[]; const add=(field,message)=>errors.push({field,message});
 const result={input,id,kind:'Unknown',listing:null,state:null,year:null,type:null,industry:null,registration:null,errors,notes,segments,valid:false};
 if(!id){add('Input','Enter a CIN or LLPIN.');return result;}
 if(input!==trimmed)notes.push('Outer whitespace trimmed.'); if(trimmed!==id)notes.push('Converted to uppercase.');
 if(!/^[a-zA-Z0-9-]+$/.test(trimmed))add('Characters','Use only ASCII letters, digits and the LLPIN hyphen; no internal spaces or symbols.');
 const cin=id.length>=13 || /^[LU][0-9]/.test(id), llp=!cin && (id.includes('-')||/^[A-Z]{3}/.test(id)||id.length===7||id.length===8);
 if(cin){result.kind='Company';if(id.length!==21)add('Length',`CIN must contain 21 characters; found ${id.length}.`);
 if(id.length===21){for(const [label,start,end,regex,hint] of fields){const value=id.slice(start,end);const ok=regex.test(value);segments.push({label,value,ok});if(!ok)add(label,`Positions ${start+1}–${end}: ${hint}`);}
 const [l,i,s,y,t,r]=segments; if(l.ok)result.listing=l.value==='L'?'Listed':'Unlisted';if(i.ok)result.industry=i.value;
 if(s.ok){if(Object.hasOwn(states,s.value)){result.state=states[s.value];if(aliases.has(s.value))notes.push('Alternate state abbreviation; confirm actual CIN with MCA.');}else{add('State',`Unknown state code ${s.value} at positions 7–8.`);s.ok=false;}}
 if(y.ok){const n=Number(y.value);if(n<1800||n>year){add('Year',`Incorporation year must be within 1800–${year} (plausibility rule).`);y.ok=false;}else result.year=n;}
 if(t.ok){if(Object.hasOwn(types,t.value)){result.type=types[t.value];if(t.value==='FLC')notes.push('FLC has conflicting definitions in published references; verify legal classification.');}else{add('Company type',`Unknown company type ${t.value} at positions 13–15.`);t.ok=false;}}
 if(r.ok)result.registration=r.value;
 if(l.value==='L'&&['PTC','OPC','ULT','GAT','FTC'].includes(t.value))notes.push('Listed flag with a private-company code is unusual; verify listing and legal type against the registry.');
 if(t.value==='OPC'&&result.year&&result.year<2014)notes.push('OPC predates its 2014 introduction; verify possible conversion or historical record.');
 }}else if(llp){result.kind='LLP';result.type='Limited Liability Partnership';result.listing='Not applicable';if(id.length!==8)add('Length',`LLPIN must contain 8 characters including the hyphen; found ${id.length}.`);if(/^[A-Z]{3}[0-9]{4}$/.test(id))notes.push(`Possible intended format: ${id.slice(0,3)}-${id.slice(3)}. Re-enter to confirm.`);if(id.length===8){for(const [label,start,end,regex,hint] of [['Prefix',0,3,/^[A-Z]{3}$/,'Use three letters.'],['Separator',3,4,/^-$/,'Position 4 must be a hyphen (-).'],['Serial',4,8,/^[0-9]{4}$/,'Use four digits.']]){const value=id.slice(start,end),ok=regex.test(value);segments.push({label,value,ok});if(!ok)add(label,hint);}if(segments[2].ok)result.registration=segments[2].value;}}
 else add('Format',`Expected a 21-character CIN or an 8-character LLPIN (AAA-1234); found ${id.length} characters.`);
 result.valid=errors.length===0;return result;
}
// Diagnostic metadata is shared by the UI, CSV and audit evidence.
function validate(raw,year=new Date().getFullYear()){
 const r=validateBase(raw,year), id=r.id;
 const specs=r.kind==='Company'?fields.map(([label,start,end,regex,hint])=>({label,start,end,regex,hint})):r.kind==='LLP'?[{label:'Prefix',start:0,end:3,regex:/^[A-Z]{3}$/,hint:'Three ASCII letters.'},{label:'Separator',start:3,end:4,regex:/^-$/,hint:'A hyphen (-).'},{label:'Serial',start:4,end:8,regex:/^[0-9]{4}$/,hint:'Four digits.'}]:[];
 const expectedLength=r.kind==='Company'?21:r.kind==='LLP'?8:null;
 for(const e of r.errors){
  const f=specs.find(s=>s.label===e.field);
  if(f && id.length===expectedLength){
   e.start=f.start+1;e.end=f.end;e.actual=id.slice(f.start,f.end);e.expected=f.hint;
   if(e.field==='State')e.expected+=' Use a recognized state code, e.g. MH, AP or DL; confirm the actual state.';
   if(e.field==='Company type')e.expected+=' Use a recognized legal type, e.g. PTC, PLC or OPC; confirm the actual type.';
   if(e.field==='Year')e.expected+=` Plausible range: 1800–${year}.`;
   const charRule=e.field==='Listing'?/^[LU]$/:['Industry','Year','Registration','Serial'].includes(e.field)?/^[0-9]$/:e.field==='Separator'?/^-$/:/^[A-Z]$/;
   const bad=Array.from(e.actual).map((v,i)=>charRule.test(v)?null:f.start+i+1).filter(v=>v!==null);
   e.positions=bad.length?bad:Array.from({length:f.end-f.start},(_,i)=>f.start+i+1);
   e.message=`Position${e.start===e.end?'':'s'} ${e.start}${e.start===e.end?'':'–'+e.end}: received “${e.actual}”. ${e.expected}`;
  }else if(e.field==='Length'){
   e.actual=String(id.length);e.expected=`${expectedLength} characters`;e.message+=` ${Math.abs(id.length-expectedLength)} character(s) ${id.length<expectedLength?'short':'extra'}. Exact insertion/deletion location cannot be inferred; compare with the original record.`;
  }else if(e.field==='Characters'){
   const original=String(raw).trim();e.positions=[];for(let i=0;i<original.length;i++)if(!/^[A-Za-z0-9-]$/.test(original[i]))e.positions.push(i+1);
   e.message+=' Invalid character position(s) in trimmed input: '+e.positions.slice(0,30).join(', ')+(e.positions.length>30?' …':'')+'.';
  }
 }
 return r;
}
function batch(text,year){if(text.length>maxChars)throw Error('Input exceeds 1 million characters. Split the batch.');const rows=text.split(/\r\n|\n|\r/).map((input,i)=>({input,line:i+1})).filter(x=>x.input.trim());if(rows.length>limit)throw Error(`Maximum ${limit.toLocaleString('en-IN')} non-empty lines per batch. Split the batch.`);const seen=new Map();return rows.map(({input,line})=>{const r=validate(input,year);r.line=line;r.duplicateOf=seen.get(r.id)||null;if(!r.duplicateOf)seen.set(r.id,line);return r;});}
function csv(rows){const safe=v=>{let s=String(v??'');if(/^[\s]*[=+\-@\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};return [['Line','Identifier','Input','Validity','Entity','Listing','State','Year','Company type','Industry code','Registration','Errors','Notes','Duplicate of'],...rows.map(r=>[r.line,r.id,r.input,r.valid?'Valid format':'Invalid',r.kind,r.listing??'Not encoded',r.state??'Not encoded',r.year??'Not encoded',r.type,r.industry,r.registration,r.errors.map(e=>e.field+': '+e.message).join(' | '),r.notes.join(' | '),r.duplicateOf])].map(row=>row.map(safe).join(',')).join('\r\n');}
const api={states,types,validate,batch,csv,limit,maxChars};if(typeof module!=='undefined')module.exports=api;else root.CINLens=api;
})(typeof globalThis!=='undefined'?globalThis:this);
