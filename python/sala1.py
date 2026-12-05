"""Scrum na Biblioteca — Regras de negócio em Python (Atividades 06 a 12).

Alunos: Daniel Alves, Kaio Costa e Francisco Breno
Produto: Aplicativo de reserva de salas de estudo (Sala 1)
"""


def reagendar(reserva_atual: str, destino: str, slots: dict, corrigido: bool = True) -> dict:
    """v4 (Atividades 06–10): troca para horário livre preservando a reserva se ocupado."""
    if slots.get(destino) != "Livre":
        return {
            "ok": False,
            "horario": reserva_atual,
            "mensagem": f"Destino ocupado ({destino}). Reserva mantida às {reserva_atual}.",
        }

    antigo = reserva_atual
    if corrigido:
        slots[antigo] = "Livre"  # Correção da Daily (Ativ. 09): libera o horário antigo
    slots[destino] = "Ocupado (Ana)"
    return {
        "ok": True,
        "horario": destino,
        "mensagem": f"Reserva alterada para {destino}",
    }


def confirmar_reagendamento(
    sala: str,
    data: str,
    horario_atual: str,
    destino: str,
    slots: dict,
    detalhada: bool = True,
) -> dict:
    """v5 (Atividade 11 · PB-01): exibe sala, data e novo horário (vs. mensagem genérica)."""
    if slots.get(destino) != "Livre":
        return {
            "ok": False,
            "mensagem": f"Horário {destino} ocupado. Mantida: {sala} · {data} · {horario_atual}",
        }

    if not detalhada:
        return {"ok": True, "mensagem": "Reserva alterada"}

    return {"ok": True, "mensagem": f"Confirmação: {sala} · {data} · {destino}"}


def filtrar_horarios(agenda: dict, data: str, so_livres: bool = False) -> dict:
    """v6 (Atividades 11–12 · PB-F): alterna todos os horários, só livres e dia sem vagas."""
    itens = [s for s in agenda[data] if not so_livres or s["livre"]]

    if not itens:
        return {"itens": [], "mensagem": "Nenhum horário livre nesta data"}

    mensagem = "Filtro ativo: só livres" if so_livres else "Visualização completa"
    return {"itens": itens, "mensagem": mensagem}


def gerar_lembrete(evento: str, minutos_antes: int = 30, corrigido: bool = True) -> list[str]:
    """v7 (Atividades 11–12 · PB-L): envio, troca, cancelamento e limites de 30 e 29 min."""
    if evento == "sem_alteracao":
        return ["09:30 — Sala 1 · 10/11 · 10:00"]

    if evento == "cancelada":
        return []

    if evento == "reagendada":
        if not corrigido:
            # Falha reproduzida na Etapa 4 (CT-L02): disparava também às 09:30
            return [
                "09:30 — Sala 1 · 10/11 · 10:00",
                "10:30 — Sala 1 · 10/11 · 11:00",
            ]
        if minutos_antes < 30:
            return ["10:31 (imediato) — Sala 1 · 10/11 · 11:00"]
        if minutos_antes == 30:
            return ["10:30 — Sala 1 · 10/11 · 11:00"]
        return ["10:30 — Sala 1 · 10/11 · 11:00"]

    raise ValueError(f"Evento desconhecido: {evento}")
