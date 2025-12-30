const User = require('../models/user')
const bcrypt = require('bcrypt')
const { generateToken } = require('../utils/jwt')

exports.register = async (req, res) => {
  try {
    const { fullName, emailAddress, mobileNo, password } = req.body

    const existingUser = await User.findOne({ emailAddress })
    if (existingUser) {
      return res.json({ status: false, message: "User already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      emailAddress,
      mobileNo,
      password: hashedPassword
    })

    const token = generateToken(user);

    res.json({ status: true, token, user: { id: user._id, fullName, emailAddress } })
  } catch (error) {
    console.error(error)
    res.json({ status: false, message: "Internal server error" })
  }
}

exports.loginUser = async (req, res) => {
  try {
    const { emailAddress, password } = req.body
    
    const user = await User.findOne({ emailAddress })
    if (!user) return res.json({ status: false, message: "User not found" })

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.json({ status: false, message: "Incorrect password" })

    const token = generateToken(user);
    res.json({ status: true, token, user: { id: user._id, fullName: user.fullName, emailAddress } })
  } catch (error) {
    console.error(error)
    res.json({ status: false, message: "Internal server error" })
  }
}
