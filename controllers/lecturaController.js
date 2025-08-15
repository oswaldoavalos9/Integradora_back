const Lectura = require('../models/Lectura');

const getLecturas = async (req, res) => {
  try {
    const canales = await Lectura.aggregate([
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: "$channel_num",
          latest: { $first: "$$ROOT" }
        }
      }
    ]);
    res.json(canales.map(c => c.latest));
  } catch (error) {
    console.error('Error al obtener lecturas:', error);
    res.status(500).json({ message: 'Error al obtener lecturas', error });
  }
};

module.exports = { getLecturas };
