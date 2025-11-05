
import React, { useRef } from "react";
import TicketForm from "./TicketForm";
import Logo from "./Logo";
import { sidebar } from "../../../public/images";


export default function Sidebar({ onAddTicket }) {
  const offcanvasId = "sidebarOffcanvas";
  const offcanvasRef = useRef(null);

  // wrapper para fechar o offcanvas em telas pequenas após adicionar ticket
  const handleAddTicket = (ticket) => {
    if (typeof onAddTicket === "function") onAddTicket(ticket);
      try {
        const el = document.getElementById(offcanvasId);
        const bs = window.bootstrap;
        if (!el || !bs) return;
        const instance = bs.Offcanvas.getInstance(el) || new bs.Offcanvas(el);
        instance.hide();
      } catch (e) {
        // se bootstrap não estiver disponível, não bloqueia
      }
  };

  return (
    <>
      {/* botão toggle visível apenas em telas pequenas */}
      <button
        className="btn btn-outline-dark d-md-none position-absolute m-3 mt-4"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target={`#${offcanvasId}`}
        aria-controls={offcanvasId}
        aria-label="Mostrar o formulário de criação de ticket"
      >
        <img src={sidebar} alt="ícone de sidebar" width="24" height="24" className="me-2" />
        <strong>Criar Ticket</strong>
      </button>

      {/* sidebar fixa para md+ */}
      <aside
        className="d-none d-md-flex bg-white border-end flex-column sidebar"
      >
        <Logo isMobile={false} />
        <TicketForm onAddTicket={handleAddTicket} />
      </aside>

      {/* offcanvas para telas pequenas */}
      <div
        className="offcanvas offcanvas-start" 
        tabIndex="-1"
        id={offcanvasId}
        aria-labelledby={`${offcanvasId}Label`}
        ref={offcanvasRef}
      >
        <Logo isMobile={true} />
        <div className="offcanvas-body">
          <TicketForm onAddTicket={handleAddTicket} />
        </div>
      </div>
    </>
  );
}