import { useState, useEffect } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const cevap = await fetch('http://localhost:3000/api/todos');
        const veriler = await cevap.json();
        if (isMounted) setTodos(veriler);
      } catch (error) {
        console.error('Veri çekilirken hata oluştu:', error);
      }
    };
    fetchData();
    return () => { isMounted = false; };
  }, []);

  // ADD TODO (POST)
  const AddTodo = async (e) => {
    e.preventDefault(); // Sayfanın kendi kendine yenilenmesini engelliyoruz

    if (!newTitle.trim()) return; // Boş görev eklenmesini önle

    try {
      const cevap = await fetch('http://localhost:3000/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Backend'e JSON gönderdiğimizi belirtiyoruz
        },
        body: JSON.stringify({ title: newTitle }), // Yazılan başlığı paketleyip gönderiyoruz
      });

      const newTodo = await cevap.json();

      // Ekranın anında güncellenmesi için yeni gelen görevi mevcut listeye ekliyoruz
      setTodos([...todos, newTodo]);
      setNewTitle(''); // İnput kutusunu temizle
    } catch (error) {
      console.error('Görev eklenirken hata oluştu:', error);
    }
  };

  // 🔄 GÖREV DURUMUNU GÜNCELLEME (PUT)
  const toggleTodo = async (id, currentStatus) => {
    try {
      const cevap = await fetch(`http://localhost:3000/api/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        // Backend'e görevin şu anki durumunun TERSİNİ gönderiyoruz (true ise false, false ise true)
        body: JSON.stringify({ completed: !currentStatus }), 
      });

      if (!cevap.ok) throw new Error('Güncelleme hatası!');

      const guncelTodo = await cevap.json();
      
      // State'i güncelliyoruz: Tıkladığımız todo'yu bulup yenisiyle değiştiriyoruz
      setTodos(todos.map(todo => todo._id === id ? guncelTodo : todo));
    } catch (error) {
      console.error('Güncelleme yapılırken hata oluştu:', error);
    }
  };

  // ❌ GÖREVİ SİLME (DELETE)
  const deleteTodo = async (id) => {
    try {
      const cevap = await fetch(`http://localhost:3000/api/todos/${id}`, {
        method: 'DELETE',
      });

      if (!cevap.ok) throw new Error('Silme hatası!');

      // State'i güncelliyoruz: Silinen todo'yu listeden filtreleyerek uçuruyoruz
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (error) {
      console.error('Silme işlemi yapılırken hata oluştu:', error);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h2>📋 Todo Listesi (React + Node.js)</h2>

      {/* 3. ARAYÜZE İNPUT VE BUTON EKLEDİĞİMİZ ALAN */}
      <form onSubmit={AddTodo} style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Yeni bir görev yaz..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)} // Kutudaki her harf değişiminde state'i güncelle
          style={{ padding: '10px', flex: 1, borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Ekle
        </button>
      </form>
      
      {/* Listeleme Alanı */}
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {todos.map((todo) => (
          <li 
            key={todo._id} 
            style={{ 
              padding: '10px', 
              borderBottom: '1px solid #ddd',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            {/* Görevin Yazısı (Tıklanınca güncelleme fonksiyonunu çağırır) */}
            <span 
              onClick={() => toggleTodo(todo._id, todo.completed)}
              style={{ 
                cursor: 'pointer',
                flex: 1,
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#888' : '#2c3e50'
              }}
            >
              {todo.title}
            </span>

            {/* Silme Butonu */}
            <button 
              onClick={() => deleteTodo(todo._id)}
              style={{ 
                backgroundColor: '#dc3545', 
                color: 'white', 
                border: 'none', 
                padding: '5px 10px', 
                borderRadius: '4px', 
                cursor: 'pointer' 
              }}
            >
              Sil
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && <p>Henüz hiç görev eklenmemiş.</p>}
    </div>
  );
}

export default App;