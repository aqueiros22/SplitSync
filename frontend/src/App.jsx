import { useEffect, useState } from 'react';
import io from 'socket.io-client';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const socket = io('http://localhost:3000');

function App() {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  // Estado para os dados do gráfico
  const [chartData, setChartData] = useState({
    labels: ['Diogo', 'Ana', 'João'],
    datasets: [{
      label: 'Gastos Totais (€)',
      data: [0, 0, 0], // Começa a zero
      backgroundColor: ['#3b82f6', '#10b981', '#f59e0b']
    }]
  });

  useEffect(() => {
    // Ouvir o evento do Socket.io
    socket.on('new_expense', (data) => {
      console.log("Nova despesa recebida:", data);
      
      // Lógica para atualizar o gráfico localmente
      setChartData(prev => {
        const newData = [...prev.datasets[0].data];
        // Se o Diogo pagou (ID termina em 2514), somamos ao índice 0
        if (data.paidBy === "69a729ac2df0bfbc8dde2514") newData[0] += data.amount;
        if (data.paidBy === "69a729ac2df0bfbc8dde2515") newData[1] += data.amount;
        if (data.paidBy === "69a729ac2df0bfbc8dde2516") newData[2] += data.amount;

        return { ...prev, datasets: [{ ...prev.datasets[0], data: newData }] };
      });
    });

    return () => socket.off('new_expense');
  }, []);

  const addExpense = async () => {
    if (!description || !amount) return alert("Preenche tudo!");

    try {
      await axios.post('http://localhost:3000/api/expenses/add', {
        description,
        amount: parseFloat(amount),
        paidBy: "69a729ac2df0bfbc8dde2514", // USA O TEU ID DO DIOGO AQUI
      });
      // Limpar os campos após enviar
      setDescription('');
      setAmount('');
    } catch (error) {
      console.error("Erro ao enviar:", error);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>SplitSync Dashboard</h1>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input placeholder="Descrição" onChange={e => setDescription(e.target.value)} />
        <input placeholder="Valor (€)" type="number" onChange={e => setAmount(e.target.value)} />
        <button onClick={addExpense} style={{ background: '#3b82f6', color: 'white', border: 'none', padding: '10px' }}>
          Adicionar Despesa
        </button>
      </div>

      <div style={{ width: '600px' }}>
        <Bar data={chartData} options={{ responsive: true }} />
      </div>
    </div>
  );
}

export default App;