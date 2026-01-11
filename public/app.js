const API_BASE = 'http://localhost:3000/api';

/* =========================
    FUNGSI HELPER TOKEN
========================= */
function getAuthHeader() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
}

/* =========================
    REGISTRASI, LOGIN & LOGOUT
========================= */

// TAMBAHAN: Fungsi Registrasi Baru
async function register() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const role = document.getElementById('role').value;

  if (!username || !password) {
    alert('Username dan password harus diisi!');
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, role })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Register gagal');

    alert('Registrasi Berhasil! Silakan Login.');
    window.location.href = 'login.html';
  } catch (err) {
    alert('Kesalahan: ' + err.message);
  }
}

async function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const msg = document.getElementById('msg');

  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login gagal');

    localStorage.setItem('token', data.token);
    localStorage.setItem('role', data.role);
    localStorage.setItem('userId', data.userId);

    window.location.href = data.role === 'admin' ? 'admin.html' : 'user.html';
  } catch (err) {
    if (msg) msg.innerText = err.message;
  }
}

function logout() {
  localStorage.clear();
  window.location.href = 'login.html';
}

/* =========================
    FITUR USER (API KEY & LIHAT)
========================= */
async function loadApiKey() {
  try {
    const res = await fetch(`${API_BASE}/apikey`, {
      headers: getAuthHeader()
    });
    const data = await res.json();
    if (data.apiKey) {
      document.getElementById('apiKey').innerText = data.apiKey;
    }
  } catch (err) {
    console.error('Gagal memuat API Key:', err);
  }
}

async function generateApiKey() {
  try {
    const res = await fetch(`${API_BASE}/generate-api-key`, {
      method: 'POST',
      headers: getAuthHeader()
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Gagal generate');

    document.getElementById('apiKey').innerText = data.apiKey;
    alert('API Key Baru Berhasil Dibuat! Silakan copy ke box di bawah.');
  } catch (err) {
    alert('Kesalahan: ' + err.message);
  }
}

async function loadJadwalByApiKey() {
  const inputKey = document.getElementById('inputApiKey').value.trim();

  if (!inputKey) {
    alert('Silakan masukkan API Key Anda ke dalam kotak input!');
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/jadwal/user`, {
      headers: { 'x-api-key': inputKey }
    });

    const data = await res.json();
    const list = document.getElementById('jadwalList');
    if (!list) return;

    list.innerHTML = '';

    if (res.status === 401 || res.status === 403) {
      alert('API Key tidak valid! Pastikan Anda menyalin dengan benar.');
      return;
    }

    if (!res.ok || !Array.isArray(data)) {
      alert('Gagal memuat data atau jadwal kosong');
      return;
    }

    if (data.length === 0) {
      list.innerHTML = '<li>Tidak ada jadwal tersedia.</li>';
      return;
    }

    data.forEach(j => {
      const li = document.createElement('li');
      li.innerHTML = `
        <div style="display: flex; justify-content: space-between; width: 100%; border-bottom: 1px solid #eee; padding: 10px 0;">
          <span><strong>${j.bus}</strong> (${j.tujuan})</span>
          <span style="background: #2c3e50; color: white; padding: 2px 8px; border-radius: 4px;">${j.jam}</span>
        </div>
      `;
      list.appendChild(li);
    });
  } catch (err) {
    alert('Gagal memuat jadwal: ' + err.message);
  }
}

/* =========================
    FITUR ADMIN (CRUD JADWAL)
========================= */

async function tambahJadwal() {
  const tujuan = document.getElementById('tujuan').value;
  const jam = document.getElementById('jam').value;
  const bus = document.getElementById('bus').value;

  try {
    const res = await fetch(`${API_BASE}/jadwal`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ tujuan, jam, bus })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Gagal menambah');
    
    alert('Jadwal berhasil ditambah!');
    loadAllJadwalAdmin();
    resetForm();
  } catch (err) {
    alert('Error: ' + err.message);
  }
}

function prepareEdit(id, tujuan, jam, bus) {
  document.getElementById('editId').value = id;
  document.getElementById('tujuan').value = tujuan;
  document.getElementById('jam').value = jam;
  document.getElementById('bus').value = bus;

  document.getElementById('btnAdd').style.display = 'none';
  document.getElementById('btnUpdate').style.display = 'block';

  document.getElementById('tujuan').focus();
}

async function simpanPerubahan() {
  const id = document.getElementById('editId').value;
  const payload = {
    tujuan: document.getElementById('tujuan').value,
    jam: document.getElementById('jam').value,
    bus: document.getElementById('bus').value
  };

  try {
    const res = await fetch(`${API_BASE}/jadwal/${id}`, {
      method: 'PUT',
      headers: getAuthHeader(),
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error('Gagal mengupdate jadwal');

    alert('Jadwal berhasil diperbarui!');
    resetForm();
    loadAllJadwalAdmin();
  } catch (err) {
    alert('Error saat update: ' + err.message);
  }
}

function resetForm() {
  if(document.getElementById('editId')) document.getElementById('editId').value = '';
  document.getElementById('tujuan').value = '';
  document.getElementById('jam').value = '';
  document.getElementById('bus').value = '';

  document.getElementById('btnAdd').style.display = 'block';
  document.getElementById('btnUpdate').style.display = 'none';
}

async function loadAllJadwalAdmin() {
  try {
    const res = await fetch(`${API_BASE}/jadwal`, { 
      headers: getAuthHeader()
    });
    
    const data = await res.json();
    const tableBody = document.getElementById('adminJadwalTable');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    if (!Array.isArray(data)) {
      tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:red;">
        Gagal memuat data: ${data.message || 'Format data salah'}
      </td></tr>`;
      return;
    }

    data.forEach(j => {
      tableBody.innerHTML += `
        <tr>
          <td>${j.tujuan}</td>
          <td>${j.jam}</td>
          <td>${j.bus}</td>
          <td class="action-btns">
            <button class="btn btn-edit" onclick="prepareEdit(${j.id}, '${j.tujuan}', '${j.jam}', '${j.bus}')">Edit</button>
            <button class="btn btn-del" onclick="hapusJadwal(${j.id})">Hapus</button>
          </td>
        </tr>
      `;
    });
  } catch (err) {
    console.error('Gagal load tabel admin:', err);
  }
}

async function hapusJadwal(id) {
  if (!confirm('Yakin ingin menghapus jadwal ini?')) return;

  try {
    const res = await fetch(`${API_BASE}/jadwal/${id}`, {
      method: 'DELETE',
      headers: getAuthHeader()
    });

    if (!res.ok) throw new Error('Gagal menghapus');
    alert('Jadwal dihapus!');
    loadAllJadwalAdmin();
  } catch (err) {
    alert(err.message);
  }
}

/* =========================
    AUTO LOAD DATA
========================= */
window.onload = () => {
  if (document.getElementById('apiKey')) {
    loadApiKey();
  }
  if (document.getElementById('adminJadwalTable')) {
    loadAllJadwalAdmin();
  }
};