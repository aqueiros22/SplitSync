const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');

router.post('/add', async (req, res) => {
  try {
    const { description, amount, paidBy } = req.body;

    // Criar a despesa
    const newExpense = new Expense({
      description,
      amount,
      paidBy,
      // Removemos a lógica de grupo complexa por agora para garantir que grava
    });

    await newExpense.save();

    // Avisar o Frontend via Socket.io
    const io = req.app.get('socketio');
    io.emit('new_expense', {
      description,
      amount,
      paidBy
    });

    res.status(201).json(newExpense);
  } catch (err) {
    console.error("Erro no Backend:", err); // Isto vai imprimir o erro no teu terminal
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;