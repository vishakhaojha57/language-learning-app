const mongoose = require('mongoose');

const uri = 'mongodb://vishakhaojha57_db_user:Savitri321@ac-ea6a4ye-shard-00-00.qntejh6.mongodb.net:27017,ac-ea6a4ye-shard-00-01.qntejh6.mongodb.net:27017,ac-ea6a4ye-shard-00-02.qntejh6.mongodb.net:27017/?ssl=true&authSource=admin&retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(uri)
  .then(() => {
    console.log('✅ Connected successfully!');

    // 👇 YEH LINE ADD KARO SCHEMA VERIFY KARNE KE LIYE
    console.log("Verified Models in System:", mongoose.modelNames());

    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Connection error:', err);
    process.exit(1);
  });
