'use strict';
const find = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const baking=["cookies","biscuits","brownies"].includes(document.body.dataset.dish);
const storagePrefix='sunday-'+document.body.dataset.dish+'-v1-';
const storage = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(storagePrefix + key)) ?? fallback; }
    catch { return fallback; }
  },
  put(key, value) {
    try { localStorage.setItem(storagePrefix + key, JSON.stringify(value)); }
    catch { /* The recipe also works without browser storage. */ }
  }
};
const ingredients = groups.flatMap(g => g[1]);
let unit = storage.get('unit','us') === 'metric' ? 'metric' : 'us';
const checked = new Set(ingredients.map(i=>i[0]).filter(id=>(storage.get('checked',[])||[]).includes(id)));
const measure = s=>s.replace(/\{([^|]+)\|([^}]+)\}/g,(_,us,metric)=> unit==='us'?us:metric);
const icon = name=>'<svg aria-hidden="true" class="icon"><use href="#'+name+'"/></svg>';
function formatIngredient(row, detail=false) {
  const [,us,metric,name,note] = row;
  const n=unit==='us'?us:metric;
  return (n?'<b>'+n+'</b> ':'')+name+(detail && note?'<small>'+note+'</small>':'');
}
function updateCount() {
  find('#tally').textContent=checked.size+' of '+ingredients.length+' checked';
  find('#clear').disabled=!checked.size;
  storage.put('checked',[...checked]);
}
function render() {
  all('[data-unit]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.unit===unit)));
  find('#lists').innerHTML=groups.map(([title,items])=>'<section><h3>'+title+'</h3><ul>'+items.map(row=>
    '<li><label><input type="checkbox" value="'+row[0]+'" '+(checked.has(row[0])?'checked':'')+'><span class="box">'+icon('check')+'</span><span class="item">'+formatIngredient(row,true)+'</span></label></li>'
  ).join('')+'</ul></section>').join('');
  find('#steps').innerHTML=steps.map((step,i)=>
    '<li><span class="number" aria-hidden="true">'+(i+1)+'</span><div><div class="step-heading"><h3>'+step.name+'</h3><span class="time">'+icon(step.icon||'clock')+step.time+'</span></div><p>'+measure(step.text)+'</p></div></li>'
  ).join('');
  updateCount();
}
find('#lists').addEventListener('change',({target:box})=>{
  if(box.checked) checked.add(box.value); else checked.delete(box.value);
  updateCount();
});
find('#clear').addEventListener('click',()=>{
  checked.clear();
  all('#lists input').forEach(c=>c.checked=false);
  updateCount();
});
all('[data-unit]').forEach(b=>b.onclick=()=>{
  unit=b.dataset.unit;
  storage.put('unit',unit);
  render();
});
find('#print').onclick=()=>window.print();
const guide=find('#guide');
// Revised instructions can reorder steps without clearing unit or checklist preferences.
const stepKey=document.body.dataset.stepKey || 'step';
let current=storage.get(stepKey,0);
if(!Number.isInteger(current)||current<0||current>=steps.length) current=0;
function updateStart(){
  find('.start span').textContent=(current?'Resume ':'Start ')+(baking?'baking':'cooking');
}
function renderGuide(){
  const step=steps[current];
  find('#position').textContent='Step '+(current+1)+' of '+steps.length;
  find('#duration').textContent=step.time;
  find('#step-title').textContent=step.name;
  find('#direction').innerHTML=measure(step.text);
  // A step may use part of a batch or something prepared earlier.
  const needed=step.items.map(key=>step.portions?.[key]
    ? measure(step.portions[key])
    : formatIngredient(ingredients.find(i=>i[0]===key),true));
  find('#needed').innerHTML=[...needed,...(step.tools||[]).map(measure)].map(x=>'<li>'+x+'</li>').join('');
  find('.segments').innerHTML=steps.map((_,i)=>'<span class="'+(i<=current?'filled':'')+'"></span>').join('');
  find('#previous').disabled=current===0;
  find('#next').textContent=current===steps.length-1?'Finish':'Next step';
  find('.guide-content').scrollTop=0;
  storage.put(stepKey,current);
  updateStart();
}
all('.start,.launch').forEach(b=>b.onclick=()=>{
  renderGuide();guide.showModal();document.body.classList.add('reading');
});
guide.addEventListener('close',()=>{document.body.classList.remove('reading');});
find('#exit').onclick=()=>guide.close();
find('#previous').onclick=()=>{if(current>0){current--;renderGuide();}};
find('#next').onclick=()=>{
  if(current<steps.length-1){current++;renderGuide();return;}
  current=0;storage.put(stepKey,0);updateStart();guide.close();
  find('#toast').textContent=baking ? "Enjoy your "+document.body.dataset.dish+"!" : document.body.dataset.meal === "breakfast" ? "Enjoy your breakfast!" : document.body.dataset.meal === "lunch" ? "Enjoy your lunch!" : "Enjoy your dinner!";
  setTimeout(()=>{find('#toast').textContent='';},3400);
};
guide.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'&&current<steps.length-1){e.preventDefault();find('#next').click();}
  if(e.key==='ArrowLeft'&&current>0){e.preventDefault();find('#previous').click();}
});
render();
updateStart();

const filters=all('.study [data-filter]');
const comparisonRows=all('.study tbody tr');
filters.forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.filter;
  filters.forEach(option=>option.setAttribute('aria-pressed',String(button===option)));
  let total=0;
  for(const row of comparisonRows){
    row.hidden=key!=='all'&&!row.dataset.tags.split(' ').includes(key);
    if(!row.hidden) total++;
  }
  find('.match-count').textContent=key==='all'?'Showing all '+comparisonRows.length+' comparison recipes':'Showing '+total+' of '+comparisonRows.length+' recipes';
}));
