// Estado simple usando localStorage para demo
const $ = (s, d=document)=> d.querySelector(s);
const $$ = (s, d=document)=> Array.from(d.querySelectorAll(s));

const stateKey = 'aereosiempre-reservas';
const year = new Date().getFullYear();
$('#year').textContent = year;

$('#btnEntrar').addEventListener('click', ()=> {
  $('#app').classList.remove('hidden');
  window.scrollTo({top: $('#app').offsetTop, behavior:'smooth'});
});

$$('.tablink').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    $$('.tablink').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    $$('.tabcontent').forEach(s=>s.classList.remove('active'));
    $('#' + tab).classList.add('active');
  });
});

const load = () => JSON.parse(localStorage.getItem(stateKey)||'[]');
const save = (rows) => localStorage.setItem(stateKey, JSON.stringify(rows));

function renderTable(){
  const tbody = $('#tablaHistorial tbody');
  tbody.innerHTML = '';
  const rows = load();
  for(const r of rows){
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.folio}</td>
      <td>${r.cliente}</td>
      <td>${r.origen}</td>
      <td>${r.destino}</td>
      <td>${r.salida}</td>
      <td>${r.regreso||''}</td>
      <td>${r.aerolinea||''}</td>
      <td>${r.pasajeros}</td>
      <td>${r.creado}</td>
    `;
    tbody.appendChild(tr);
  }
}

function nextFolio(){
  const rows = load();
  const last = rows.at(-1);
  const n = last ? parseInt(last.folio.split('-').pop())+1 : 1;
  const date = new Date();
  const y = date.getFullYear().toString().slice(-2);
  const m = String(date.getMonth()+1).padStart(2,'0');
  return `ASC-${y}${m}-${String(n).padStart(4,'0')}`;
}

$('#formReserva').addEventListener('submit', (e)=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const row = {
    folio: nextFolio(),
    cliente: fd.get('cliente').trim(),
    origen: fd.get('origen').trim().toUpperCase(),
    destino: fd.get('destino').trim().toUpperCase(),
    aerolinea: fd.get('aerolinea').trim(),
    pasajeros: parseInt(fd.get('pasajeros')||'1',10),
    salida: fd.get('salida'),
    regreso: fd.get('regreso') || '',
    creado: new Date().toLocaleString('es-MX')
  };
  const rows = load();
  rows.push(row);
  save(rows);
  renderTable();
  alert('✅ Reservación guardada con folio ' + row.folio);
  e.target.reset();
  // Cambiar a historial
  $$('.tablink').forEach(b=>b.classList.remove('active'));
  document.querySelector('.tablink[data-tab="historial"]').classList.add('active');
  $$('.tabcontent').forEach(s=>s.classList.remove('active'));
  $('#historial').classList.add('active');
});

$('#btnBorrar').addEventListener('click', ()=>{
  if(confirm('¿Borrar todas las reservaciones guardadas en este dispositivo?')){
    save([]);
    renderTable();
  }
});

$('#btnExportar').addEventListener('click', ()=>{
  const rows = load();
  const head = ['folio','cliente','origen','destino','salida','regreso','aerolinea','pasajeros','creado'];
  const csv = [head.join(',')].concat(rows.map(r=> head.map(k=> JSON.stringify((r[k]??'').toString().replaceAll('\n',' '))).join(','))).join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'reservaciones.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

// Inicial
renderTable();
