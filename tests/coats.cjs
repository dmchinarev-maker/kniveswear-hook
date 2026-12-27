const {test}=require('node:test');
const assert=require('node:assert/strict');
const {parseHTML}=require('linkedom');
const vm=require('node:vm');
const source=require('fs').readFileSync('hook.js','utf8');
test('remove only expired red coat notices, preserve controls and other products',()=>{
 const {document}=parseHTML('<html><head><meta name="description" content="Москва. Предзаказ."></head><body><div class="t-store__card"><div class="t-store__card__title">Пальто с капюшоном и красным подбортом [предзаказ]</div><span>предзаказ</span></div><div class="t-store__prod-popup__info"><h1>Пальто с капюшоном и красным подбортом [предзаказ]</h1><p>Дроп 25 ноября 2026, заказы начнем отгружать ближе к концу недели<br><br>Шерсть<br>Москва</p><button>Купить</button></div><div class="t-store__card"><h1>Плащ [предзаказ]</h1></div></body></html>');
 const ctx={document,location:{pathname:'/tproduct/970795482143-palto'}};
 const btn=document.querySelector('button');
 vm.runInNewContext(source.slice(source.indexOf('  function cleanCoatCopy'),source.indexOf('  function scan()'))+'cleanCoatCopy();cleanCoatCopy()',ctx);
 assert.equal(document.querySelector('meta').content,'Москва.');
 assert.equal(document.querySelector('p').innerHTML,'Шерсть<br>Москва');
 assert.equal(document.querySelector('button'),btn);
 assert.equal(document.querySelector('.t-store__card').textContent,'Пальто с капюшоном и красным подбортом');
 assert.equal(document.querySelector('h1').textContent,'Пальто с капюшоном и красным подбортом');
 assert.equal(document.querySelector('body > :last-child').textContent,'Плащ [предзаказ]');
});
test('density appears once on both red-facing coats',()=>{
 for (const style of ['капюшоном','воротником']) {
 const {document}=parseHTML('<html><body><div class="t-store__prod-popup__info"><h1>Пальто с '+style+' и красным подбортом</h1><div class="js-store-prod-all-text">Состав основной ткани: шерсть.<br>Размеры</div></div></body></html>');
 vm.runInNewContext(source.slice(source.indexOf('  function cleanCoatCopy'),source.indexOf('  function scan()'))+'cleanCoatCopy();cleanCoatCopy()',{document,location:{pathname:'/'}});
 assert.equal(document.querySelector('.js-store-prod-all-text').textContent.split('800 г/м²').length,2);
 }
});
test('saved cart, search, recommendations and accessible names drop expired preorder text',()=>{
 const name='Пальто с капюшоном и красным подбортом';
 const {document}=parseHTML('<html><body><div class="t706__product"><a>'+name+' [предзаказ]</a><button>+</button></div><div class="t-site-search-popup__result"><b>'+name+'</b> [предзаказ]</div><a href="/tproduct/970795482143-palto">'+name+' [предзаказ]</a><img alt="'+name+' [предзаказ]"></body></html>');
 const btn=document.querySelector('button');
 vm.runInNewContext(source.slice(source.indexOf('  function cleanCoatCopy'),source.indexOf('  function scan()'))+'cleanCoatCopy();cleanCoatCopy()', {document,location:{pathname:'/'}});
 assert.doesNotMatch(document.body.innerHTML,/предзаказ/i);
 assert.equal(document.querySelector('button'),btn);
 assert.equal(document.querySelector('img').alt,name);
});
