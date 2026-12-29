// 1. Initialize Backend Connection
const SUPABASE_URL = 'mcttbbzhhuteqwhtmsyu';
const SUPABASE_KEY = 'sb_publishable_ZavS4s8WXfT6X3AgoYQQHg_Bh625h3o';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const noteInput = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const notesList = document.getElementById('notesList');

// 2. Read (Fetch notes from database)
async function loadNotes() {
  const { data, error } = await db
    .from('notes')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error loading notes:', error);
    return;
  }

  notesList.innerHTML = data.map(note => `
    <li>
      <span>${note.content}</span>
      <button class="delete" onclick="deleteNote(${note.id})">Delete</button>
    </li>
  `).join('');
}

// 3. Create (Insert note into database)
async function addNote() {
  const text = noteInput.value.trim();
  if (!text) return;

  const { error } = await db
    .from('notes')
    .insert([{ content: text }]);

  if (error) {
    console.error('Error adding note:', error);
    return;
  }

  noteInput.value = '';
  loadNotes();
}

// 4. Delete (Remove note from database)
async function deleteNote(id) {
  const { error } = await db
    .from('notes')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting note:', error);
    return;
  }

  loadNotes();
}

// Event Listeners
addBtn.addEventListener('click', addNote);
noteInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addNote();
});

// Load data when page opens
loadNotes();
