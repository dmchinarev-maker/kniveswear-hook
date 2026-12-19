const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm');
const source=require('fs').readFileSync('hook.js','utf8');
const ctx={};vm.runInNewContext(source.slice(source.indexOf('  function family(title)'),source.indexOf("  if (!document.querySelector('.t-store, .t706")),ctx);
const make=(uid,title,quantity='1')=>({uid,title,url:'https://kniveswear.ru/tproduct/'+uid,price:'44000',partuids:'[]',editions:[{uid:uid+100,quantity,Размер:'54',sku:'K'+uid}]});
const list=['Пальто 1','Пальто 2','Тренч','Брюки','Свитер','Рубашка','Тест'].map((s,i)=>make(i+1,s)).concat(make(9,'Пальто 3','0'));
test('coat shelf excludes current, sold out and other outerwear',()=>assert.deepEqual(Array.from(ctx.selectProducts(list,list[0],[]),p=>p.uid),[2]));
test('cart excludes all represented categories',()=>assert.deepEqual(Array.from(ctx.selectProducts(list,null,[{name:'Пальто 1'},{name:'Брюки'}]),p=>p.uid),[5,6]));
test('order carries edition and inventory',()=>{let p=list[3],i=ctx.orderItem(p,p.editions[0]);assert.equal(i.uid,'104');assert.equal(i.sku,'K4');assert.equal(i.options[0].variant,'54');assert.equal(i.inv,1);assert.equal(i.price,44000)});
