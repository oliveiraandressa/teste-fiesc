import React from "react";
import TicketCard from "./TicketCard";
import { emptyBox } from "../../../public/images";

export default function TicketList({ tickets, type }) {
  if (!tickets.length)
    return (
      <div className="text-muted py-4 fila-vazia-box fila">
        <img src={emptyBox} alt="caixa vazia" className="mb-3 icon-svg-lsm" /> <br />
        <span className="bold">
          {type === "pending"
            ? "Nenhum ticket pendente"
            : "Nenhum ticket classificado"}
        </span>
        <br />
        <small>
          {type === "pending"
            ? "Crie novos tickets para começar"
            : "Clique em 'Processar Fila Pendente' para começar"}
        </small>
        
      </div>
    );

  return (
    <div className="d-flex flex-column gap-2">
      {tickets.map((ticket, i) => (
        <TicketCard key={i} {...ticket} />
      ))}
    </div>
  );
}
