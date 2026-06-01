const mongoose = require('mongoose');

// Todo'nun şeması (Veri tabanındaki iskeleti)
const TodoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true // Başlık olmadan veri kaydedilemez!
    },
    completed: {
        type: Boolean,
        default: false // İlk oluşturulduğunda görev varsayılan olarak yapılmamıştır.
    },
    date: {
        type: Date,
        default: Date.now // O anki tarihi otomatik atar.
    }
});

// Bu şemayı 'Todo' adıyla dışarıya ihraç ediyoruz ki index.js'de kullanabilelim.
module.exports = mongoose.model('Todo', TodoSchema);