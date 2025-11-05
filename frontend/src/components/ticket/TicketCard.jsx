import React, { useState } from "react";
import { Badge, Modal, Button, OverlayTrigger, Tooltip } from "react-bootstrap";
import classNames from "classnames";

const prioridadeCores = {
  CRITICA: "danger",
  ALTA: "warning",
  MEDIA: "info",
  BAIXA: "success",
};
const tipoUrgenciaTexto = {
  CRITICA: "crítica",
  ALTA: "alta",
  MEDIA: "média",
  BAIXA: "baixa",
};

const tipoClienteTexto = {
  PREMIUM: "Premium",
  BASICO: "Básico",
  GRATUITO: "Gratuito",
};

export default function TicketCard({ titulo, tipo_cliente, urgencia_calculada, descricao, id }) {
  const [showModal, setShowModal] = useState(false);
  
  const ticketClass = classNames(
    "container-fluid", 
    { "ticket-classificado": urgencia_calculada != null,
      "ticket-pendente": urgencia_calculada == ''
     }
  );

  const handleCardClick = () => {
    if (descricao && descricao.trim()) {
      setShowModal(true);
    }
  };

  const handleCloseModal = () => setShowModal(false);

  return (
    <>
      <div className="p-3 bg-white rounded shadow-sm border mb-1"
        onClick={handleCardClick}
        style={{ cursor: descricao && descricao.trim() ? 'pointer' : 'default' }}
        role="button"
        tabIndex={0}
      >
        <div className={ticketClass}>
          <div className="row">
            <div className="col-12 text-end">
              {urgencia_calculada && (
                <Badge bg={prioridadeCores[urgencia_calculada]} className="badge-custom"> 
                  {tipoUrgenciaTexto[urgencia_calculada]} 
                </Badge>
              )}
            </div>
            <div className="col-12">
              <strong>{titulo}</strong> <br />
              </div>

            <div className="col-12 text-muted small my-2">
              {descricao && descricao.trim() && (
                <div className="col-12 text-muted small mt-1 ">
                  <small>Clique para ver detalhes</small>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Modal para mostrar descrição completa */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Body>
          <div className="container-fluid">
            <div className="row">
                <div className="col-10">
                  <h4>{titulo}</h4>
                  </div>
                <div className="col-2">
                  <Badge bg={prioridadeCores[urgencia_calculada]} className="badge-custom">
                    {tipoUrgenciaTexto[urgencia_calculada]}
                  </Badge>
                </div>
            </div>
            <div className="col-12">
              <div className="mb-2">
                <small className="text-muted">Tipo de Cliente:</small> <br />
                 {tipoClienteTexto[tipo_cliente]}
              </div>
              <p className="mt-2">
               <small className="text-muted">Descrição:</small><br />
                {descricao}
              </p>
            </div>
         
          
        </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
