const test=require('node:test'),assert=require('node:assert/strict'),S=require('./smart-excel');
test('multiple identifier columns, invalid preserved, unrelated ignored',()=>assert.deepEqual(S.scan([{name:'a',rows:[['Company','CIN','Revenue','LLPIN'],['ABC','BAD','123','AAA-1234']]}]).entries,['BAD','AAA-1234']));
test('multiple sheets and headerless candidates',()=>assert.deepEqual(S.scan([{name:'a',rows:[['Company','Corporate Identity Number'],['A','L17110MH1973PLC019786']]},{name:'b',rows:[['Other','AAA-1234'],['Name','junk']]}]).entries,['L17110MH1973PLC019786','AAA-1234']));
test('title before header',()=>assert.deepEqual(S.scan([{name:'a',rows:[['Title'],['LLPIN No.'],['bad']]}]).entries,['bad']));
test('no unrelated values',()=>assert.deepEqual(S.scan([{name:'a',rows:[['Company','Revenue'],['Name','123']]}]).entries,[]));
test('limit enforced',()=>assert.throws(()=>S.scan([{name:'a',rows:[['CIN'],...Array.from({length:10001},()=>['X'])]}]),/10,000/));
