const $=s=>document.querySelector(s), dialog=$('dialog');
const rub=n=>n.toLocaleString('ru-RU')+' ₽';
const init={
cabin(){
 const nights=$('#nights'),sauna=$('#sauna');
 for(let i=1;i<=14;i++)nights.add(new Option(i,i,false,i===2));
 function update(){$('#stay').textContent=rub(7500*nights.value+3000*sauna.checked)}
 sauna.onchange=nights.onchange=update;update()
},
sound(){
 const models=[['35 ч','Пассивная',249],['52 ч','Активная',270]];
 const controls=[...document.querySelectorAll('[data-model]')];
 function select(i){
 controls.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 $('#spec').innerHTML=['От одного заряда','Шумоизоляция','Вес'].map((name,k)=>'<div class="line">'+name+'<b>'+models[i][k]+(k===2?' г':'')+'</b></div>').join('')+'<div class="total">Цена <b>'+rub(i?18990:12990)+'</b></div>'
 }
 controls.forEach((b,i)=>b.onclick=()=>select(i));select(0)
},
camera(){
 let items=[['Камера Forma 35',18900,0],['Плёнка ISO 400',1290,0],['Кожаный ремень',1790,0]];
 function refresh(){$('#total').textContent=items.reduce((sum,m)=>sum+m[2],0)+' шт. · '+rub(items.reduce((sum,m)=>sum+m[1]*m[2],0))}
 items.forEach(item=>{
 let row=document.createElement('div');row.className='line';
 row.innerHTML='<span>'+item[0]+'<small>'+rub(item[1])+'</small></span><div class="qty"><button disabled aria-label="Убрать — '+item[0]+'">−</button><output>0</output><button aria-label="Добавить — '+item[0]+'">+</button></div>';
 $('#menu').append(row);
 const [minus,plus]=row.querySelectorAll('button');
 function change(d){item[2]+=d;row.querySelector('output').textContent=item[2];minus.disabled=!item[2];plus.disabled=item[2]>=99;refresh()}
 minus.onclick=()=>change(-1);plus.onclick=()=>change(1)
 });refresh()
}};
let stopViewer;
dialog.addEventListener('close',()=>{stopViewer?.();stopViewer=null});
document.querySelectorAll('[data-show]').forEach(btn=>btn.onclick=()=>{
 const id=btn.dataset.show;
 $('#inside').replaceChildren($('#'+id).content.cloneNode(true));
 $('#modalName').textContent=btn.querySelector('b').textContent+' · Концепт';
 init[id]();dialog.showModal();dialog.scrollTop=0;
 stopViewer=window.showViewer(id,$('#inside'))
});
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#brief').onclick=async()=>{
 const msg=$('#message');
 try{await navigator.clipboard.writeText(msg.value);$('.result').textContent='Готово! Вставьте текст в чат и дополните его.'}
 catch{msg.hidden=false;msg.select();$('.result').textContent='Выделенный текст можно скопировать вручную.'}
};
