const jwt = require('jsonwebtoken')

const JWT_SECRET_KEY = "JWT@MYTRA#2025"

exports.generateToken = (user) => {
  return jwt.sign(
    { id: user._id, emailAddress: user.emailAddress },
    JWT_SECRET_KEY,
    { expiresIn: '1h' }
  )
}

exports.verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET_KEY)
}
