import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";

export default function TicketForm({ onAddTicket }) {

  // estado local do formulário, inicializado com valores vazios
  const [form, setForm] = useState({ titulo: "", descricao: "", tipo_cliente: "GRATUITO" });
  // estado para controlar erros de validação
  const [errors, setErrors] = useState({ titulo: "", descricao: "" });

  // função para validar um campo específico
  const validateField = (name, value) => {
    if (name === "titulo" && !value.trim()) {
      return "O título é obrigatório";
    }
    if (name === "descricao" && !value.trim()) {
      return "A descrição é obrigatória";
    }
    return "";
  };

  // atualiza o estado do formulário conforme o usuário digita
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // valida o campo em tempo real e limpa o erro se estiver válido
    const error = validateField(name, value);
    setErrors({ ...errors, [name]: error });
  };

  // lida com o envio do formulário
  const handleSubmit = (e) => {
    // previne o comportamento padrão de recarregar a página
    e.preventDefault();
    
    // valida todos os campos obrigatórios
    const tituloError = validateField("titulo", form.titulo);
    const descricaoError = validateField("descricao", form.descricao);
    
    // atualiza os erros
    setErrors({
      titulo: tituloError,
      descricao: descricaoError
    });
    
    // se houver erros, não envia o formulário
    if (tituloError || descricaoError) {
      return;
    }
    
    // chama a função passada via props para adicionar o ticket
    onAddTicket(form);
    // reseta o formulário e erros após o envio
    setForm({ titulo: "", descricao: "", tipo_cliente: "GRATUITO" });
    setErrors({ titulo: "", descricao: "" });
  };

  return (
    <div className="">
      <h4 className="fw-bold mb-3">Novo Ticket</h4>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="titulo" className="form-label">Título *</label>
          <input 
            id="titulo" 
            name="titulo" maxLength={50}
            className={`form-control ${errors.titulo ? 'is-invalid' : ''}`}
            placeholder="Resumo do problema" 
            value={form.titulo} 
            onChange={handleChange} 
          />
          {errors.titulo && (
            <div className="invalid-feedback">
              {errors.titulo}
            </div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="descricao" className="form-label">Descrição *</label>
          <textarea 
            id="descricao" 
            name="descricao" 
            className={`form-control ${errors.descricao ? 'is-invalid' : ''}`}
            value={form.descricao} 
            onChange={handleChange} 
            rows={3} 
            placeholder="Descreva o problema em detalhes..." 
          />
          {errors.descricao && (
            <div className="invalid-feedback">
              {errors.descricao}
            </div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="tipo_cliente" className="form-label">Tipo de Cliente</label>
          <select id="tipo_cliente" name="tipo_cliente" className="form-select" value={form.tipo_cliente} onChange={handleChange}>
            <option value="GRATUITO">Gratuito</option>
            <option value="BASICO">Básico</option>
            <option value="PREMIUM">Premium</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-100 my-4" id="createTicket">
          <strong>Criar Ticket</strong>
        </button>
      </form>
    </div>
  );
}
