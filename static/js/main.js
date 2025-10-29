async function fetchJSON(url){ const r=await fetch(url); return r.json(); }
function el(q){return document.querySelector(q)}
async function init(){
  const districts = await fetchJSON('/api/districts');
  const sel = el('#district');
  sel.innerHTML = '<option value="">-- select --</option>' + districts.map(d=>`<option value="${d.id}">${d.name}</option>`).join('');
}
function showMessage(msg){
  const area = el('#card-area');
  area.innerHTML = `<div class="card">${msg}</div>`;
}
function drawBars(metrics){
  const area = el('#chart-area');
  area.innerHTML = '';
  metrics.forEach(m=>{
    const perc = Math.max(5, Math.min(90, Math.round(m.value/ (m.max||1) * 100)));
    const div = document.createElement('div');
    div.className = 'bar';
    div.style.background = 'linear-gradient(90deg, #4b8bf5 '+perc+'%, #6ea2ff 0%)';
    div.textContent = m.label + ': ' + m.value;
    area.appendChild(div);
  });
}
document.addEventListener('DOMContentLoaded', async ()=>{
  await init();
  el('#btn-view').addEventListener('click', async ()=>{
    const id = el('#district').value;
    if(!id){ showMessage('Please choose a district'); return; }
    showMessage('Loading...');
    const data = await fetchJSON('/api/district/' + id);
    if(data.error){ showMessage('Data not available'); return; }
    // Show simple cards
    const area = el('#card-area');
    area.innerHTML = '';
    area.innerHTML += `<div class="card"><div class="big">${data.district_name}</div><div class="label">Workers employed (month): ${data.current_workers}</div></div>`;
    area.innerHTML += `<div class="card"><div class="label">Wages paid this month: ₹ ${data.current_wages}</div></div>`;
    area.innerHTML += `<div class="card"><div class="label">Last month workers: ${data.prev_workers}</div></div>`;
    // Draw simple bars using three metrics
    drawBars([
      {label:'This month workers', value:data.current_workers, max: Math.max(data.current_workers,data.prev_workers,data.avg_workers)},
      {label:'Wages (₹)', value:data.current_wages, max: Math.max(data.current_wages,data.prev_wages,data.avg_wages)},
      {label:'Avg workers (6m)', value:data.avg_workers, max: Math.max(data.current_workers,data.prev_workers,data.avg_workers)}
    ]);
  });
});
