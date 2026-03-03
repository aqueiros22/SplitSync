require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedUsers = [
  { name: 'Diogo', email: 'diogo@test.com', password: '123' },
  { name: 'Ana', email: 'ana@test.com', password: '123' },
  { name: 'João', email: 'joao@test.com', password: '123' }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Ligado ao MongoDB para seeding...');

    // Limpar utilizadores existentes para não duplicar
    await User.deleteMany({});
    
    // Inserir novos utilizadores
    const createdUsers = await User.insertMany(seedUsers);
    console.log('Utilizadores de teste criados:');
    createdUsers.forEach(u => console.log(`- ${u.name} (ID: ${u._id})`));

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();