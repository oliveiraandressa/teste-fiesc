import { funil } from "../../../public/images";

export default function Logo({ isMobile, offcanvasId = "sidebarOffcanvas" }) {
return (
    <>
      <div className="offcanvas-header row ms-1">
          <div className="col-1 d-flex align-items-center justify-content-end p-0 pt-3">
            <img src={funil} alt="ícone de funil" className="img-fluid logo-icon" />
          </div>
          <div className="col-9 pt-3">
              <h6 className="offcanvas-title" id="sidebarOffcanvasLabel">
                <span className="logo-text">PriorityFlow</span> <br />
                <span className="text-muted" id="subtitle">
                Ticket Triage System
                </span>
              </h6>
          </div>
          <div className="col-2 d-flex pe-3">
            {/* botão de fechar visível apenas em telas pequenas */}
            {isMobile && (
            <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Fechar"></button>
            )}
          </div>
        </div>
        <hr />
    </>
  );
}
