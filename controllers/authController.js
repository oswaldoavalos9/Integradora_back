const User = require('../models/User');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    res.json({ token, role: user.role, email: user.email });
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error });
  }
};

exports.register = async (req, res) => {
  const { email, password } = req.body;
  try {
    const userExistente = await User.findOne({ email });
    if (userExistente) {
      return res.status(400).json({ message: 'El correo ya está registrado' });
    }

    const isFirstUser = (await User.countDocuments({})) === 0;
    const role = isFirstUser ? 'admin' : 'user';
    const nuevoUsuario = new User({ email, password, role });
    await nuevoUsuario.save();
    res.status(201).json({ message: 'Usuario registrado exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error });
  }
};
