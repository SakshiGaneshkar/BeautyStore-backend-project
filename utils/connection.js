const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://sakshiganeshkar21_db_user:Sakshi%402105@cluster0.zvc4srn.mongodb.net/?appName=Cluster0')
    console.log('MongoDB connected')
  } catch (error) {
    console.log('Database connection failed', error)
  }
}

module.exports = connectDB
