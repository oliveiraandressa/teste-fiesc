import React from "react";
import TicketList from "../ticket/TicketList";
import { Button } from "react-bootstrap";
import { play } from "../../../public/images";

export default function Dashboard({ pending, classified, onProcess }) {
  return (
    <div className="container-fluid p-5 mt-md-0 mt-3">
        <div className="row d-flex justify-content-between align-items-center mt-md-0 mt-5">
          <div className="col-12 col-lg-8 mt-2 mb-3 text-lg-start text-center">
            <h1>Dashboard de Triagem</h1>
            <span className="text-muted">
              Crie e processe tickets para priorização automática.
            </span>
          </div>
          <div className="col-12 col-lg-4 my-3 text-lg-end text-center">
            <Button className="btn btn-process" onClick={onProcess} id="processarFila">
              <img src={play} alt="ícone de play" className="me-1 icon-svg-xsm" />
              Processar Fila Pendente
            </Button>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6 my-4 text-md-start text-center fila-pendente">
            <h5 className="fw-bold mb-3 ">Fila Pendente</h5>
            <TicketList tickets={pending} type="pending" />
          </div>
          <div className="col-md-6 my-4 text-md-start text-center  fila-classificada">
            <h5 className="fw-bold mb-3">Fila Classificada</h5>
            <TicketList tickets={classified} type="classified" />
          </div>
        </div>
      </div>

  );
}
