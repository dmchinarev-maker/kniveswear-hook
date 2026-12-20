const test=require('node:test'),assert=require('node:assert/strict');
const source=require('fs').readFileSync('hook.js','utf8');
test('Tilda hosts both coat charts directly and shows the full slide',()=>{
 assert.doesNotMatch(source,/updateCharts|96-102\.png|9b9456854337e92317249830072893d4|a8e9bdf98f0e3191c7bd696cc21cbc21/);
 assert.match(source,/dc41c65290a82879ed74492555e0f8d6.*cb8aa796e82fa40e32e1f8f0fcab5c5a.*background-size:contain/);
});
