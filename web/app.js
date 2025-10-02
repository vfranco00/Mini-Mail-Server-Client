const api = (path, opts={}) => {
  const token = localStorage.getItem('token');
  return fetch(path, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': 'Bearer ' + token } : {}),
      ...(opts.headers||{})
    }
  }).then(async r => {
    const ct = r.headers.get('content-type') || '';
    const data = ct.includes('application/json') ? await r.json() : await r.text();
    if (!r.ok) throw new Error((data && data.error) || JSON.stringify(data));
    return data;
  });
};

async function register() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  try {
    const out = await api('/api/auth/register', { method:'POST', body: JSON.stringify({name,email,password}) });
    localStorage.setItem('token', out.token);
    showApp();
  } catch (e) {
    document.getElementById('loginError').textContent = e.message;
  }
}

async function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  try {
    const out = await api('/api/auth/login', { method:'POST', body: JSON.stringify({email,password}) });
    localStorage.setItem('token', out.token);
    showApp();
  } catch (e) {
    document.getElementById('loginError').textContent = e.message;
  }
}

function logout() {
  localStorage.removeItem('token');
  location.reload();
}

async function showApp() {
  document.getElementById('login').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  await refresh();
}

async function refresh() {
  const me = await api('/api/auth/me');
  document.getElementById('me').textContent = JSON.stringify(me.user, null, 2);
  const emails = await api('/api/emails');
  document.getElementById('emails').innerHTML = emails.map(e => `
    <div class="card">
      <b>${escapeHtml(e.subject)}</b><br/>
      <small>${escapeHtml(e.from_addr)} → ${escapeHtml(e.to_addr)}</small>
      <p>${escapeHtml(e.body)}</p>
      <button onclick="markRead(${e.id}, ${!e.is_read})">${e.is_read ? 'Marcar como não lido' : 'Marcar como lido'}</button>
      <button onclick="removeEmail(${e.id})">Excluir</button>
    </div>
  `).join('');

  const contacts = await api('/?'); // lista todos
  document.getElementById('contacts').innerHTML =
    (Array.isArray(contacts) ? contacts : []).map(c=>`<div>${escapeHtml(c.name)} — ${escapeHtml(c.email)}</div>`).join('');
}

async function sendEmail() {
  const to = document.getElementById('to').value;
  const subject = document.getElementById('subject').value;
  const body = document.getElementById('body').value;
  const me = await api('/api/auth/me');
  const out = await api('/api/emails', {
    method: 'POST',
    body: JSON.stringify({ from_addr: me.user.email, to_addr: to, subject, body })
  });
  if (out && out.id) { document.getElementById('body').value=''; await refresh(); }
}

async function markRead(id, is_read) {
  await api(`/api/emails/${id}/read`, { method:'PATCH', body: JSON.stringify({ is_read }) });
  await refresh();
}
async function removeEmail(id) {
  await api(`/api/emails/${id}`, { method:'DELETE' });
  await refresh();
}

async function upsertContact() {
  const name = document.getElementById('cname').value;
  const email = document.getElementById('cemail').value;
  await api('/', { method:'PUT', body: JSON.stringify({ name, email }) });
  await refresh();
}
async function deleteContact() {
  const name = document.getElementById('rname').value;
  const email = document.getElementById('remail').value;
  await api('/', { method:'DELETE', body: JSON.stringify({ name, email }) });
  await refresh();
}

// util simples p/ evitar XSS em HTML estático
function escapeHtml(s) {
  return String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}

// auto-login se já houver token
if (localStorage.getItem('token')) {
  showApp();
}
