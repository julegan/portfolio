const assert=require('node:assert/strict');
const {measure}=require('./shows-publication-outcomes.cjs');
const rows=(...ids)=>ids.map(id=>({id}));
assert.deepEqual(measure(rows('a'),rows('a','b'),rows('a','b')),{baselineRecords:1,canonicalRecords:2,newCanonicalIds:1,automaticallyAccepted:1,remainingNewIds:0});
assert.equal(measure(rows('a'),rows('a','b'),rows('a')).automaticallyAccepted,0);
assert.equal(measure(rows('a'),rows('a'),rows('a')).remainingNewIds,0);
console.log('Publication outcome fixtures passed');
