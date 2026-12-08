import {fixtures,assess} from './engine.mjs';
const newState=()=>({assets:structuredClone(fixtures),selected:0,queued:false});
let state=newState();
const root=document.querySelector('#detail'), list=document.querySelector('#assets');
function render(focus) {
 list.innerHTML=state.assets.map((a,i)=>{const o=assess(a);return `<button class="asset" type="button" data-index="${i}" aria-pressed="${state.selected===i}"><b>${a.name}</b><small>${a.id} · ${a.area}</small><span class="pill ${o.kind}">${o.label}</span></button>`;}).join('');
 const a=state.assets[state.selected], o=assess(a);
 const bars=a.history.map((n,i)=>`<div class="bar ${i>3&&n>1?'hot':''} ${n===null?'empty':''}" title="Periodo ${i+1}: ${n??'sin registro'}" style="height:${n===null?12:Math.max(15,n/6*100)}%">${n??'·'}</div>`).join('');
 root.innerHTML=`<div class="detailhead"><div><p class="eyebrow">02 / FICHA DEL EQUIPO</p><h2>${a.name}</h2><p class="sub">${a.id} · ${a.area} · ${a.hours} h de uso registradas</p></div><span class="pill ${o.kind}">${o.label}</span></div>
 <p class="reason">${o.reason}</p><div class="chart"><div class="chart-label">Alertas de servicio por periodo</div><div class="bars" role="img" aria-label="Periodos 1 a 6: ${a.history.map(n=>n??'sin registro').join(', ')}">${bars}</div><div class="periods" aria-hidden="true"><span>P1</span><span>P2</span><span>P3</span><span>P4</span><span>P5</span><span>P6</span></div></div>
 <div class="actions"><div class="sub">Calibración programada según calendario: en ${a.dueIn} días.</div>${o.kind==='risk'? `<label class="switch"><input id="backup" type="checkbox" ${a.backup?'checked':''}> Equipo de respaldo disponible</label>`:''}<div class="proposal" role="status">${o.next}</div>${o.kind==='risk'?`<button type="button" class="primary" id="plan" ${!o.canPlan||state.queued?'disabled':''}>${state.queued?'Propuesta guardada':'Guardar propuesta para revisión'}</button><div class="record" role="status">${state.queued?'Pendiente de aprobación biomédica. No se agendó una intervención.':'La propuesta no confirma una intervención.'}</div>`:''}</div>`;
 if(focus) document.querySelector(focus)?.focus();
}
list.addEventListener('click',e=>{const trigger=e.target.closest('[data-index]'); if(!trigger)return; state.selected=Number(trigger.dataset.index);render(`[data-index="${state.selected}"]`);});
root.addEventListener('change',e=>{if(e.target.id!=='backup')return;state.assets[state.selected].backup=e.target.checked;if(!e.target.checked)state.queued=false;render('#backup');});
root.addEventListener('click',e=>{if(e.target.id!=='plan'||!assess(state.assets[state.selected]).canPlan)return;state.queued=true;render('#backup');});
document.querySelector('#reset').addEventListener('click',()=>{state=newState();render();});
render();
