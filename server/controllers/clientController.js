const Client = require("../models/Client");

// CREATE CLIENT
const createClient = async (req, res) => {
  try {
    const client = await Client.create({
      user: req.user.id,
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
    });

    res.status(201).json(client);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET CLIENTS
const getClients = async (req, res) => {
  try {
    const clients = await Client.find({ user: req.user.id });
    res.json(clients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createClient, getClients };