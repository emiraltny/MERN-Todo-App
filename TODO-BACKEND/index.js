require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Gelen JSON verilerini sunucunun doğruca okuyabilmesi için bu ayar şart:
app.use(express.json());
app.use(cors());

// 📍 MONGODB BAĞLANTISI
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('☁️ MongoDB Atlas Bulut Veri Tabanına Başarıyla Bağlandık!'))
  .catch((err) => console.error('❌ Bağlantı hatası:', err));

// Test rotamız
app.get('/', (req, res) => {
    res.send('Todo API Çalışıyor!');
});

// ------------------------------ TODO API ROTALARI ------------------------------
// Az önce Todo.js'de oluşturduğumuz şablonu (Modeli) buraya çağırıyoruz:
const Todo = require('./Todo');

// ➕ YENİ TODO EKLEME ROTASI (POST)
app.post('/api/todos', async (req, res) => {
    try {
        // Frontend (veya postman'den) gelen başlık verisini yakalıyoruz
        const yeniTodo = new Todo({
            title: req.body.title
        });

        // Veriyi MongoDB bulut veri tabanına kaydediyoruz
        const kaydedilenTodo = await yeniTodo.save();

        // Her şey yolundaysa kaydedilen veriyi geri gönderiyoruz
        res.status(201).json(kaydedilenTodo);
    } catch (error) {
        // Bir hata oluşursa ön yüze hata mesajı dönüyoruz
        res.status(500).json({ mesaj: "Görev kaydedilirken hata çıktı!", hata: error.message });
    }
});

// 📄 TÜM TODO GÖREVLERİNİ GETİRME ROTASI (GET)
app.get('/api/todos', async (req, res) => {
    try {
        // Todo.find() komutu veri tabanındaki TÜM verileri bir dizi (array) olarak getirir
        const todos = await Todo.find();
        
        // Başarılıysa verileri 200 koduyla geri gönderiyoruz
        res.status(200).json(todos);
    } catch (error) {
        // Hata durumunda mesaj dönüyoruz
        res.status(500).json({ mesaj: "Görevler getirilirken bir hata oluştu!", hata: error.message });
    }
});

// 🔄 GÖREV GÜNCELLEME ROTASI (PUT)
app.put('/api/todos/:id', async (req, res) => {
    try {
        // 1. Adresten gelen ID bilgisini yakala
        const { id } = req.params; 
        
        // 2. Ön yüzden gelen yeni verileri yakala (Örn: tamamlandi: true)
        const guncelVeri = req.body;

        // 3. Veri tabanında bu ID'li görevi bul ve yeni verilerle güncelle
        // { new: true } ayarı, fonksiyonun bize görevin güncellenmiş SON halini dönmesini sağlar.
        const guncellenenTodo = await Todo.findByIdAndUpdate(id, guncelVeri, { new: true });

        // Eğer öyle bir görev bulunamadıysa hata dön
        if (!guncellenenTodo) {
            return res.status(404).json({ mesaj: "Güncellenecek görev bulunamadı!" });
        }

        // Başarılıysa güncel halini geri gönder
        res.status(200).json(guncellenenTodo);
    } catch (error) {
        res.status(500).json({ mesaj: "Güncelleme yapılırken hata oluştu!", hata: error.message });
    }
});

// ❌ GÖREV SİLME ROTASI (DELETE)
app.delete('/api/todos/:id', async (req, res) => {
    try {
        // 1. Adresten silinecek görevin ID'sini al
        const { id } = req.params;

        // 2. Veri tabanından bu ID'ye sahip görevi bul ve sil
        const silinenTodo = await Todo.findByIdAndDelete(id);

        // Eğer öyle bir görev zaten yoksa hata dön
        if (!silinenTodo) {
            return res.status(404).json({ mesaj: "Silinmek istenen görev bulunamadı!" });
        }

        // Başarılıysa silinen görevi ve bir onay mesajını geri dön
        res.status(200).json({ mesaj: "Görev başarıyla silindi", veri: silinenTodo });
    } catch (error) {
        res.status(500).json({ mesaj: "Silme işlemi yapılırken hata oluştu!", hata: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Sunucu http://localhost:${PORT} adresinde ayaklandı.`);
});