# 🦍 Gorilla FX — Frontend

Frontend da **Gorilla FX**, uma plataforma de **câmbio digital** que oferece
operações de **transferências internacionais**, **conversão de moedas**, 
**análise de taxas cambiais** e **gestão de saldo**, com áreas separadas para
**Clientes** e **Administradores**.

---

## 🚀 Tecnologias Utilizadas

- ⚛️ **React** (com Vite)
- 🟦 **TypeScript**
- 📦 **Node.js**
- 🌐 **Axios** (comunicação com API)
- 🎨 **Tailwind CSS**
- 🔐 **JWT Authentication**
- 📊 **Componentes de visualização financeira**
- ⚡ **Vite** (build rápido e moderno)

---
## 🎨 Design (Figma)

O layout e a experiência visual do **Gorilla FX** foram planejados e prototipados no **Figma**, garantindo uma interface moderna, intuitiva e focada em usabilidade.

O design contempla:
- Área do Cliente (dashboard, extrato, transferências e câmbio)
- Área Administrativa
- Componentes reutilizáveis
- Identidade visual da casa de câmbio Gorilla FX

🔗 Link do Figma: **BLOQUEADO PRA CONSULTA EXTERNA**

---

## 🏦 Funcionalidades

### 👤 Área do Cliente
- Login seguro com JWT
- Visualização de saldo (Ledger / Available)
- Extrato de transações
- Filtros por período:
  - Hoje
  - Últimos 7 dias
  - Últimos 30 dias
  - 3 meses
  - 1 ano
  - Período personalizado
- Transferências entre contas
- Conversão cambial
- Visualização de contrapartes (remetente / destinatário)

---

### 🛠️ Área Administrativa
- Gerenciamento de contas
- Monitoramento de transações
- Análise de taxas cambiais
- Controle de operações FX (IN / OUT)
- Visão geral financeira da plataforma

---

## 🔄 Integração com Backend

Este frontend consome a API do projeto:

👉 **Backend:**  
[`cambio-backend`](https://github.com/Locomontero/cambio-backend)

### Exemplo de configuração da API:

```ts
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8080",
});
```

## 🔄 Como rodar o projeto:
Pré´- requisitos : 
 Node.js >= 18
 NPM ou YARN

```ts
git clone https://github.com/Locomontero/gorilla-fx-frontend.git
cd gorilla-fx-frontend
npm install
npm run dev
http://localhost:5173

```

## 🔄 Status do projeto:
Em desenvolvimento ativo...