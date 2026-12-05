# Scrum na Biblioteca — Atividades Práticas (01 a 12) e Slides (06 a 12)

## 🌐 Links de entrega publicados

| Entrega | Escopo | Link direto |
| :--- | :--- | :--- |
| **Parte 1 — Questões 01 a 05** | Consulta, reserva, priorização, impedimento e cancelamento (14 testes) | https://daniel-leite-hub.github.io/scrum-atividades-eng-software/ |
| **Parte 2 — Questões 06 a 12** *(★ Apresentação em sala)* | Eventos do Scrum, Product Backlog (`PB-01`), User Stories e DoD (`PB-F` e `PB-L` · 15 testes) | https://daniel-leite-hub.github.io/scrum-atividades-eng-software/pages/atividades-06-a-12.html |
| **Slides 16:9 (Apresentação 06 a 12)** | Deck interativo de 14 slides com demos ao vivo e trechos em Python | https://daniel-leite-hub.github.io/scrum-atividades-eng-software/pages/slides.html |

> Projeto da disciplina de **Engenharia de Software** que reúne a resolução completa das 12 atividades práticas em trio sobre o framework **Scrum** para o aplicativo de reservas da **Sala 1 da biblioteca**, organizado em **duas entregas independentes** (Parte 1: 01–05 e Parte 2: 06–12 com foco na apresentação em sala).

---

## Integrantes do grupo

| Integrante | Papéis no foco da apresentação (Ativ. 06–12) | Histórico na base (Ativ. 01–05) |
| :--- | :--- | :--- |
| **Daniel Alves** | Product Owner (06–08, 10–12) · Developers na Daily (09) | PO, SM (01 R2, 03 D2) e Dev (04 C2) |
| **Kaio Costa** | Scrum Master (06–07, 10–12) · Observador (09) · Estudante na Review (08) | SM, PO (04 C2) e Dev (01 R2, 03 D2) |
| **Francisco Breno** | Developers (06 a 12) | Dev, PO (01 R2, 03 D2) e SM (04 C2) |

---

## ★ Foco da Apresentação em Sala — Questões 06 a 12

As **Atividades 06 a 12** ficam destacadas das 5 primeiras questões em toda a navegação:

1. **Slides 16:9 interativos ([`pages/slides.html`](pages/slides.html)):** 14 slides prontos para projeção com **demos ao vivo embutidas** (Reagendamento `v4`, Confirmação `PB-01`, Filtro `PB-F` e Lembrete `PB-L`), **trechos pontuais de código em Python** (`C`), grade de navegação (`G`), tela cheia (`F`) e exportação para PDF (`PDF` / `Ctrl+P`).
2. **Regras de negócio e testes em Python ([`python/sala1.py`](python/sala1.py) e [`python/test_sala1.py`](python/test_sala1.py) · 15 testes `unittest`):** implementação em Python puro (biblioteca padrão) dos fluxos de Reagendamento, Confirmação detalhada (`PB-01`), Filtro (`PB-F`) e Lembrete (`PB-L`).
3. **Resolução e protótipos completos ([`pages/atividades-06-a-12.html`](pages/atividades-06-a-12.html) · 15 testes):**

| Atividade | Tema | Principais entregas |
| :--- | :--- | :--- |
| **06 a 10** | Eventos do Scrum na prática | Ordem `06 → 07 → 09 → 08 → 10`: linha do tempo, Planejamento (5 períodos), Daily com ajuste, Review e Retrospectiva |
| **11** | Product Backlog na prática | Encaminhamento de `R1`–`R5`, fichas `PB-01`, `PB-F`, `PB-L` e `PB-02`, Sprint Backlog e comparador antes/depois de `PB-01` com duas datas |
| **12** | User Stories e DoD | Fichas com Três Cs e INVEST, simulação completa do lembrete (envio, troca, cancelamento e limites de 30 e 29 min), 8 cenários *Dado/Quando/Então* e decisão de Pronto |

---

## Base Inicial — Atividades 01 a 05 (contexto prévio)

Mantida separada em [`index.html`](index.html) (**14 testes clicáveis**), reunindo a fundação do aplicativo da Sala 1 construída antes da Atividade 06:

| Atividade | Tema | Principais entregas |
| :--- | :--- | :--- |
| **01** | Introdução ao Scrum | Consulta da Sala 1 em duas rodadas (tela em branco → aviso de ocupado) e pilares/valores |
| **02** | Papéis, Artefatos e Eventos | Product Backlog, Sprint Backlog ajustado na Diária, reserva livre/ocupada, Revisão e Retrospectiva |
| **03** | Product Owner | Priorização por valor (5 atrasos vs. 8 reservas sem uso) e fluxo de cancelamento |
| **04** | Scrum Master | Impedimento de acesso ao ambiente de teste, chamado ao suporte e plano adaptado |
| **05** | Time Scrum | Plano inicial e ajustado corrigindo inconsistência entre *"Minhas reservas"* e *"Consultar horários"* |

---

## Estrutura do projeto

```text
scrum-atividades-eng-software/
├── index.html                        # Base inicial — Atividades 01 a 05 (14 testes)
├── pages/
│   ├── atividades-06-a-12.html       # ★ Foco em sala — Atividades 06 a 12 (15 testes)
│   └── slides.html                   # ★ Deck de 14 slides 16:9 (demos ao vivo + PDF)
├── assets/
│   ├── css/
│   │   ├── style.css                 # Layout editorial das páginas e atividades
│   │   └── slides.css                # Tema 16:9 dos slides + impressão 1 slide/página
│   └── js/
│       ├── core.js                   # Utilitários compartilhados (abas, hash, switches e testes)
│       ├── parte1.js                 # Protótipos e 14 testes (Base 01–05)
│       ├── parte2.js                 # Protótipos e 15 testes (Foco 06–12)
│       └── slides.js                 # Navegação por teclado, grade e demos nos slides
├── python/
│   ├── sala1.py                      # Regras de negócio em Python (Atividades 06 a 12)
│   └── test_sala1.py                 # 15 testes automatizados em unittest (06 a 12)
├── docs/
│   ├── respostas-06-a-12.md          # Respostas escritas — Atividades 06 a 12
│   └── respostas-01-a-05.md          # Respostas escritas — Base 01 a 05
└── README.md                         # Apresentação do trabalho e integrantes
```

---

## Como visualizar

O projeto não utiliza dependências externas nem etapa de build:

1. Para **projetar em sala**, abra [`pages/slides.html`](pages/slides.html) no navegador e pressione `F` (tela cheia), `C` (alternar código Python nos slides de demo), `G` (grade de slides) ou `PDF` para exportar os 14 slides em PDF paisagem.
2. Para executar os **15 testes em Python** no terminal: `python -m unittest discover -s python -v`.
3. Para executar todos os **15 testes interativos das Atividades 06 a 12** no navegador, abra [`pages/atividades-06-a-12.html`](pages/atividades-06-a-12.html).
4. Para consultar a **Base Inicial (01 a 05)** e seus 14 testes, abra [`index.html`](index.html).
