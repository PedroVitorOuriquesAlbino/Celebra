# Celebra ✦

> Aplicativo mobile e web para **planejamento de eventos, gestão financeira e escala de equipes técnicas**, desenvolvido como projeto final da disciplina de **Projeto Integrador Mobile** na **UNISATC** — **Nota 10/10**.

![Expo](https://img.shields.io/badge/Expo-~58.0-000020?style=flat&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?style=flat&logo=react&logoColor=black)
![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat&logo=react&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-13%20(Auth%20%2B%20Firestore)-FFCA28?style=flat&logo=firebase&logoColor=black)
![Status](https://img.shields.io/badge/Status-Conclu%C3%ADdo%20(Nota%2010)-10B981?style=flat)

<p align="center">
  <img width="320" alt="Prévia da interface do aplicativo Celebra" src="https://github.com/user-attachments/assets/4c78a509-15fa-4284-998a-94f002242002" />
</p>

- **Protótipo no Figma:** [Projeto Mobile — Figma](https://www.figma.com/design/BokBynZmbgmAXZolGQj2Ig/Projeto-Mobile---Figma?node-id=0-1&t=kM9KdhrEguXCpo7V-1)
- **Repositório original da equipe:** [gustavodaboit18/Celebra](https://github.com/gustavodaboit18/Celebra) *(cópia de portfólio com histórico completo de commits preservado)*

---

## Sobre o Projeto

O **Celebra** conecta produtoras/organizadores de eventos aos seus profissionais de campo (filmmakers, fotógrafos, operadores de drone, técnicos de som, entre outros) em dois fluxos distintos controlados por papel no **Firebase Authentication** e **Cloud Firestore**:

### Visão do Organizador (Administrador)
- **Dashboard financeiro e operacional:** faturamento bruto, pendente e realizado, despesas da equipe por categoria e tipo de evento, taxa de confirmação da equipe, filtros por período (mês atual, próximos 3 meses, ano atual e personalizado) e modo de privacidade para ocultar valores.
- **Gestão completa de eventos:** criação, edição, busca, filtros combinados (período, equipe, tipo de evento), múltiplos locais com horários e notas de produção, conclusão e reabertura de eventos.
- **Escala e convites em tempo real:** envio e reenvio de convites com **validação automática de indisponibilidade**, registro de profissionais informativos, gestão de despesas por profissional e controle de parcelas financeiras (até 12x).
- **Cadastros da empresa (Gestão):** tipos de evento, tipos de profissional, tipos de local, tipos de despesa, locais e clientes, com arquivamento lógico (`ativo: false`) e reativação para preservar o histórico.
- **Vínculo de equipe:** compartilhamento do ID da empresa (20 caracteres) via cópia rápida ou WhatsApp.
- **Exportação em PDF:** geração e compartilhamento de resumo formatado do evento (`expo-print` + `expo-sharing`).

### Visão do Técnico (Profissional de Campo)
- **Painel inicial e agenda mensal interativa:** resumo de convocações pendentes e aceitas, calendário com indicadores visuais por status e bloqueio/liberação de **datas de indisponibilidade** sincronizadas em tempo real.
- **Eventos e convocações:** abas de aceitos e pendentes com busca, filtro por intervalo de datas, ordenação cronológica e agrupamento por mês.
- **Detalhes da convocação:** data, horário (padronizado em fuso de Brasília — `America/Sao_Paulo`), número de convidados, locais ordenados por horário com atalho para rotas no mapa, equipe confirmada, notas da produção, aceite/recusa com transação atômica no Firestore e exportação em PDF.
- **Central de notificações em tempo real:** abas *Não Lidas* e *Lidas*, alternância individual/em lote, redirecionamento para o evento correspondente, lembretes de proximidade (7 dias, 3 dias e dia do evento) e avisos de convocação/remoção/recusa.
- **Perfil e segurança:** edição de nome e telefone com CPF bloqueado após cadastro, preferência persistente de notificações (`Firestore` + `AsyncStorage`) e envio de redefinição de senha.

---

## Minha Participação

Atuei principalmente no **front-end da visão do Técnico** e em funcionalidades transversais do aplicativo, incluindo:

- Telas e ajustes de layout do **painel do técnico**, **agenda/calendário** e **detalhes do convite/evento** (incluindo ordenação da equipe, estados de carregamento e bloqueio de edição de CPF).
- **Serviço e tela de notificações** (notificação de novo evento, remoção de convocação, controle de leitura lida/não lida, redirecionamento e lembretes).
- **Componentes reutilizáveis e responsividade** (`CartaoPadrao`, hook `useResponsivo` e ajustes de rolagem na versão Web).
- **Tratamento de erros na exportação de eventos em PDF**.

---

## Tecnologias Utilizadas

- **Mobile / Web:** React Native `0.88`, Expo `~58.0`, React `19.3`, React Native Web
- **Navegação & UI:** React Navigation (Stack & Bottom Tabs), React Native Paper, `@expo/vector-icons` (`Feather`, `MaterialCommunityIcons`), `@expo-google-fonts/inter`, `react-native-toast-message`
- **Backend & Segurança:** Firebase `13` (Authentication + Cloud Firestore) com regras de segurança declarativas em [`firestore.rules`](firestore.rules)
- **Recursos nativos:** `expo-notifications`, `expo-print`, `expo-sharing`, `expo-file-system`, `expo-clipboard`, `expo-device`, `@react-native-async-storage/async-storage`, `@react-native-community/datetimepicker`
- **Build:** EAS Build (`eas.json`)

---

## Estrutura do Projeto

```text
Celebra/
├── App.js                       # Inicialização de fontes, sessão Auth e tema
├── firestore.rules              # Regras de segurança por empresa e papel
├── docs/                        # Documentação oficial do banco, regras e telas
├── assets/                      # Ícones e recursos visuais
└── src/
    ├── compartilhado/           # Helpers (fuso Brasília, CPF, UFs, filtro de datas)
    ├── componentes/             # Barra inferior, cabeçalho, cartões e modais
    ├── configuracao/            # Configuração do Firebase via variáveis EXPO_PUBLIC_*
    ├── estilos/                 # Folhas de estilo separadas por tela
    ├── navegacao/               # Navegadores raiz, autenticação, organizador e técnico
    ├── servicos/                # Repositório de eventos, auth, escala, PDF e notificações
    ├── telas/
    │   ├── autenticacao/        # Login, cadastro e vínculo por ID da empresa
    │   ├── organizador/         # Dashboard, lista/criação/detalhes, gestão e empresa
    │   └── tecnico/             # Painel, agenda, eventos, perfil e detalhes do convite
    └── tema/                    # Paleta de cores, fontes e utilitário responsivo
```

---

## Como Executar Localmente

### Pré-requisitos
- Node.js 20+ e npm
- Projeto configurado no **Firebase** (Authentication com E-mail/Senha + Cloud Firestore com as regras de [`firestore.rules`](firestore.rules))
- App **Expo Go** (Android/iOS) ou navegador para a versão Web

### Passos

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz do projeto com base em [`.env.exemplo`](.env.exemplo):
   ```env
   EXPO_PUBLIC_FIREBASE_API_KEY=sua_api_key
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=seu_auth_domain
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=seu_project_id
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=seu_storage_bucket
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=seu_messaging_sender_id
   EXPO_PUBLIC_FIREBASE_APP_ID=seu_app_id
   ```
   *(O arquivo `.env` está no `.gitignore` e não é versionado por segurança.)*

3. **Inicie o Expo:**
   ```bash
   npx expo start -c
   ```
   - `npm run android` — abrir no Android
   - `npm run ios` — abrir no iOS
   - `npm run web` — abrir no navegador

---

## Documentação Adicional

- [Modelo de banco e regras de negócio](docs/modelo-banco-e-regras-celebra.md)
- [Dicionário de dados](docs/dicionario-de-dados.md)
- [Guia do Firebase](docs/guia-firebase-e-dicionario-ptbr.md)
- [Perfil do técnico](docs/perfil-tecnico.md)
- [Tela de eventos do técnico](docs/tela-eventos-tecnico.md)
- [Agenda do técnico](docs/tela-agenda-tecnico.md)
- [Detalhes do evento para técnico](docs/detalhes-evento-tecnico.md)

---

## Equipe

Projeto desenvolvido em grupo na **UNISATC** por:
- **Pedro Vitor Ouriques Albino** — [@PedroVitorOuriquesAlbino](https://github.com/PedroVitorOuriquesAlbino)
- **Gustavo Correa da Boit** — [@gustavodaboit18](https://github.com/gustavodaboit18)
- **Fernando Fernandes de Farias** — [@FernandoFernandesFarias](https://github.com/FernandoFernandesFarias)
- **Thalysson** — [@thalysson98](https://github.com/thalysson98)
