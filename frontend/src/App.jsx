import { useState, useEffect } from "react";
import MainLayout from "./layouts/MainLayout";    // código que vai pra layout
import Home from "./pages/Home";    
import api from './services/api';
import "./assets/styles/styles.scss";
import { ToastContainer, toast } from 'react-toastify';


export default function App() {

  const [pendingTickets, setPendingTickets] = useState([]);

  const [classifiedTickets, setClassifiedTickets] = useState([]);

    // Inclui novo ticket
  const addTicket = async (ticket) => {
    try {
      const resp = await api.post('/tickets', ticket);
      const created = resp?.data ?? resp;
      setPendingTickets((prev) => (Array.isArray(prev) ? [...prev, created] : [created]));
      toast.success('Ticket criado com sucesso!')
    } catch (err) {
      toast.error('Ocorreu um erro na criação do ticket. Tente novamente em alguns minutos.');
      console.error(err);
    }
  };

  // Busca tickets pendentes na API
  const getTicketsPendentes = async () => {
      try {
        const resp = await api.get('/tickets/pendentes');
        // garante que você armazene um array (axios: resp.data)
        const data = resp?.data ?? resp;
        setPendingTickets(Array.isArray(data) ? data : []);
      } catch (err) {
        toast.error('Ocorreu um erro na atualização dos tickets. Tente novamente em alguns minutos.');
        console.error(err);
      }
    };
  
  // Busca tickets classificados na API
  const getTicketsClassificados = async () => {
    try {
      const resp = await api.get('/tickets/classificados');
      const data = resp?.data ?? resp;
      setClassifiedTickets(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error('Ocorreu um erro na busca dos tickets classificados. Tente novamente em alguns minutos.');
      console.error("Erro ao buscar tickets da API:", error);
    }
  };

  // Processa tickets pendentes
  const processTickets = async () => {
    if(pendingTickets.length == 0){
       toast.error('Nenhum item pendente para processar');
    }
    else{
      try {
        const resp = await api.get('/tickets/processar');
        const data = resp?.data ?? resp;
        const tickets = data?.tickets ?? data ?? [];
        setClassifiedTickets((c) => (Array.isArray(c) ? [...c, ...tickets] : [...tickets]));
        setPendingTickets([])
        toast.success('Tickets priorizados com sucesso!')
      } catch (err) {
        getTicketsPendentes();
        toast.error('Ocorreu um erro na priorização dos tickets. Tente novamente em alguns minutos.');
        console.error(err);
      }
    }
  };
  
  useEffect(() => {
      getTicketsPendentes();
      getTicketsClassificados();
  }, []);

  return (
    <>
    <MainLayout onAddTicket={addTicket}>
      <Home pending={pendingTickets} classified={classifiedTickets} onProcess={processTickets} />
    </MainLayout>
    <ToastContainer
        position="bottom-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
      />
    </>
  );
}