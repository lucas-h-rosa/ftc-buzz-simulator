# 🐝 Buzz Simulator

<p align="center">
  <a href="https://github.com/lucas-h-rosa/ftc-buzz-simulator">
    <img src="https://img.shields.io/badge/GitHub-ftc--buzz--simulator-181717?style=for-the-badge&logo=github">
  </a>
  <a href="https://www.linkedin.com/in/lucas-hochmann-rosa">
    <img src="https://img.shields.io/badge/LinkedIn-Lucas_Hochmann_Rosa-0A66C2?style=for-the-badge&logo=linkedin">
  </a>
  <a href="#-tecnologias">
    <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  </a>
  <a href="#-tecnologias">
    <img src="https://img.shields.io/badge/Three.js-0.187-000000?style=for-the-badge&logo=threedotjs&logoColor=white">
  </a>
  <a href="#-tecnologias">
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white">
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/Licença-MIT-2ea44f?style=for-the-badge">
  </a>
</p>

<p align="center">🇧🇷 Português · <a href="README.en.md">🇺🇸 English</a></p>

> Projete, programe e jogue FTC - direto do navegador. Criado em parceria com a **[WestSharksFTC #24823](https://www.westsharksftc.com/)**.

---

## ⚡ Início Rápido

```bash
git clone https://github.com/lucas-h-rosa/ftc-buzz-simulator.git
cd ftc-buzz-simulator
npm install
npm run dev
```

Para gerar e testar a versão de produção:

```bash
npm run build
npm run preview
```

---

## 📌 Visão Geral

O **Buzz Simulator** é um simulador 3D da temporada **BIOBUZZ™ presented by RTX** (*FIRST*® Tech Challenge 2026-2027), todo em português do Brasil. Estudantes do ensino médio treinam estratégia, pilotagem, CAD e programação do robô sem precisar do robô físico.

Roda no navegador em Windows, macOS, Linux, Chromebook e tablets, **sem instalação, sem conta e sem servidor**. Tudo fica no próprio aparelho e, depois do primeiro acesso, funciona offline.

A fonte da verdade das regras é o manual oficial *BIOBUZZ Competition Manual*, versão **TU07**.

> **Versão de testes (0.x):** regras, física e pontuação ainda podem mudar entre as versões.

---

## ✨ Funcionalidades

- **Campo 3D com as medidas do manual:** 36 TILES, LOADING ZONES, GARDENS, a estrutura com duas HIVEs biestáveis (±30°) e 4 FLOWERS; 40 POLLEN e 16 NECTAR perfurados na largada oficial (§10.3.1), com física real.
- **Partida completa:** AUTO de 30 s, transição de 8 s e TELEOP de 2:00, com relógio oficial e buzinas.
- **Pontuação automática** de todas as linhas da Tabela 10-2 e dos RANKING POINTS SWARM, POLLINATOR 1 e 2.
- **Faltas automáticas**, com MAJOR FOUL creditado à adversária:
  - G410: NECTAR na FLOWER antes de 1:00;
  - G402: encostar num adversário estando todo no lado dele durante o AUTO;
  - G405: lançar um elemento para fora do campo, para longe da própria HIVE;
  - G421: PIN contra a parede ou outro robô por mais de 3 s (e outra MAJOR a cada 3 s).
- **Robôs:** robô de treino 18 × 18 pol (mecanum) e variantes inspiradas nos starter bots públicos (goBILDA, REV DUO, AndyMark), com medidas tiradas do CAD.
- **Robôs-bot:** parceiro e até 2 adversários (fácil, médio ou difícil), com HUMAN PLAYER azul automático.
- **Formatos de partida:** 1 × 1 contra bot, dupla local contra 2 bots, jogador solo contra 2 bots, equipe de bots contra equipe de bots e treino livre. O número da sua equipe aparece na partida.
- **Dupla local:** cada jogador pilota seu próprio robô com um controle. Na câmera "Seguir robô", a tela se divide e acompanha os dois; cada jogador ajusta sua própria câmera.
- **Placar de transmissão** e tela final inspirada no seu HTML, com os logos FIRST, BIOBUZZ/RTX e FTC autorizados, resumo por categoria e detalhamento; **replay** dos últimos 30 s e **ranking** local exportável.
- **Abertura de evento** ao entrar no site e **interface compacta** na partida: barra de ícones no canto, controles e painel do robô recolhidos, placar redimensionável.
- **Galpão industrial** modelado no Blender: piso de concreto, chapa ondulada, estrutura de aço, containers, mezanino e arquibancada com plateia (preset Alto). DRIVE TEAMS e HUMAN PLAYERS como apicultores de macacão (rosa na vermelha, lavanda na azul), além dos **sons**: os avisos da partida (início, fim do AUTO, contagem 3-2-1, início do TELEOP, FLOWERS liberadas, 30 s finais, fim e resultado) são os do FTC Live, e os demais (batidas, lançamento, torcida) são sintetizados.
- **Arena com as peças do CAD oficial** (presets Médio e Alto): HIVE, estrutura e FLOWERS montadas no Blender a partir do CAD da AndyMark, com a colisão da estrutura na geometria real. Os modelos são gerados localmente (`npm run field:parts` e `npm run field:models`, ver `docs/visual-plan.md`) e ficam fora do repositório; sem eles, o jogo usa as peças geradas no código.
- **Starter bots com o CAD oficial** como visual (Médio e Alto), gerados localmente com `npm run robots:models`, e **pausa** com menu próprio: livre no jogo solo e limitada a 30 s por aliança com dois jogadores.
- **Arena nas cores do vídeo e do CAD:** TILES cinza-claro, perímetro de policarbonato com perfis pretos, FLOWERS verdes com topo amarelo e CELLS da HIVE com molduras na cor da aliança.
- **Gráficos com iluminação de ginásio:** sombras suaves, reflexos em metal e plástico, oclusão de ambiente e TILES de espuma com relevo, em três presets de qualidade (o Baixo, para Chromebooks, continua leve).
- **Conheça a *FIRST*:** página que apresenta a *FIRST*®, os três programas e os desafios da temporada *FIRST* CANOPY, os valores, o SESI como operador no Brasil e como entrar numa equipe, com links para os sites oficiais (sem logotipos).
- **Controles** por teclado, gamepad e toque; qualidade gráfica ajustável para computadores escolares modestos.

---

## 🧭 Sumário

- [Arquitetura](#️-arquitetura)
- [Mapa dos Módulos](#️-mapa-dos-módulos)
- [Tecnologias](#-tecnologias)
- [Dinâmica da partida](#-dinâmica-da-partida)
- [Regras de construção do projeto](#-regras-de-construção-do-projeto)
- [Requisitos](#️-requisitos)
- [Instalação](#-instalação)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)
- [Execução](#️-execução)
- [Deploy e uso offline](#-deploy-e-uso-offline)
- [Avisos](#️-avisos)
- [Autor](#‍-autor)
- [Licença](#-licença)

---

## 🏗️ Arquitetura

```text
ftc-buzz-simulator/
├── index.html
├── package.json
├── vite.config.ts
├── data/rules/biobuzz-tu07.json    # regras do manual em dados, com a página citada
├── docs/                           # análise, roadmap, bots e starter bots
├── .github/workflows/deploy.yml    # build limpo e publicação no GitHub Pages
├── public/                         # ícone, manifesto, imagens e o galpão (models/venue)
├── scripts/                        # conversor STEP → GLB e plugin offline
│   └── blender/                    # galpão, arena e starter bots gerados no Blender
└── src/
    ├── rules/      # leitura tipada do arquivo de regras
    ├── scoring/    # motor de pontuação puro (Tabela 10-2)
    ├── match/      # relógio, HUMAN PLAYER e histórico de partidas
    ├── sim/        # física: campo, HIVE, FLOWER, elementos e robô
    ├── game/       # partida, autônomos, bots, faltas e replay
    ├── render/     # palco Three.js, cenário e sons
    ├── input/      # teclado, gamepad e toque
    ├── config/     # preferências e variantes de robô
    ├── ui/         # telas, Score Overlay e HUD
    └── styles/     # tokens de cor da FIRST e estilos
```

O motor de pontuação não depende do 3D: recebe um "retrato" da partida e devolve pontos e RP, então cada regra é testada isoladamente. A física roda em passo fixo: as mesmas entradas dão o mesmo resultado.

---

## 🗺️ Mapa dos Módulos

| Arquivo | Função |
| ------ | ------ |
| `src/game/game.ts` | Controlador da partida: fases, robôs, bots, faltas, sons e replay. |
| `src/scoring/scoring.ts` | Pontuação da Tabela 10-2, faltas e RANKING POINTS. |
| `src/game/fouls.ts` | Faltas de contato (G402 e G421) por geometria. |
| `src/game/bot.ts` | Cérebro dos robôs-bot: coletar, lançar com revezamento e estacionar. |
| `src/sim/robot.ts` | Robô físico: tração, intake, lançador e mecanismo da FLOWER. |
| `src/sim/hive.ts` / `src/sim/flower.ts` | HIVE basculante (TIP) e pilha da FLOWER. |
| `src/ui/app.ts` | Navegação e telas Jogar, Placares, Conheça a FIRST e Sobre. |
| `src/ui/home.ts` | Página inicial e página "Conheça a *FIRST*" (programas, temporada *FIRST* CANOPY, valores, SESI e como participar). |
| `scripts/step-to-glb.mjs` | Converte montagens STEP grandes em GLB (`npm run cad:convert`). |
| `scripts/offline-plugin.mjs` | Gera o service worker que deixa o app offline. |

---

## 🧰 Tecnologias

**Linguagem:** TypeScript 7, com tipagem forte para as regras.

**3D:** Three.js, que roda em WebGL 2 de Chromebooks antigos.

**Física:** Rapier (WebAssembly), rápida e determinística.

**Build e testes:** Vite 8 e Vitest.


**CAD:** `occt-import-js` (OpenCascade em WebAssembly) e `meshoptimizer`.

**Áudio:** Web Audio API, com sons sintetizados no código e os avisos de partida do FTC Live em `public/sounds/ftclive/`.

**Modelagem:** Blender 5 em linha de comando, para o galpão, a arena e os starter bots.

**Fonte:** Roboto empacotada, a fonte oficial da *FIRST*, que funciona offline.

---

## 🎮 Dinâmica da partida

Na tela **Jogar** a equipe escolhe número, evento, robô, programa do AUTO (um dos exemplos), formato de partida e nível dos bots. Os formatos locais disponíveis são 1 × 1 contra bot, dupla local contra 2 bots, jogador solo contra 2 bots, equipe bot contra equipe bot e treino livre. A partida segue o manual:

| Fase | Duração | Quem controla |
| --- | --- | --- |
| AUTO | 30 s | Programa de exemplo escolhido |
| Transição | 8 s | Robôs parados (G403) |
| TELEOP | 2:00 | Piloto; com 1:00 restante, FLOWERS e todo o NECTAR liberados |

**Controles do jogador 1:**

| Ação | Teclado | Gamepad |
|---|---|---|
| Mover | W A S D | analógico esquerdo |
| Girar | Q / E | analógico direito |
| Reverter intake e ejetar elementos (segure) | X | X |
| Lançar todo o depósito em rajada | F | B |
| Mecanismo da FLOWER: colocar (robô de treino) ou servo de retirada (REV DUO, AndyMark) | G | RB |
| Mira do lançador | Automática para a abertura da HIVE; usa 20° como referência do robô e eleva o ângulo quando necessário em curta distância | - |
| HUMAN PLAYER: introduzir NECTAR | N | Y |
| Câmera · reiniciar · pausar | C · R · Esc | Back · - · Start |
| Placar: transmissão → cronômetro grande → piloto → oculto | V | - |
| Câmera "Seguir robô": girar / inclinar / aproximar | arrastar o mouse / roda / duplo clique volta ao padrão | analógico direito ↕ inclina; R3 + ↔ gira |

**Controles do 2º jogador:** ↑/←/↓/→ deslocam, J/L giram, O segura para reverter o intake e ejetar elementos, Y lança (B no segundo gamepad) e U usa a FLOWER. O intake fica ativo por padrão. Os starter bots de tração tanque giram com A/D ou o analógico direito e avançam/recuam com W/S ou o analógico esquerdo. A tela de configuração inclui um teste animado para os dois controles e uma opção field-oriented independente por jogador. As câmeras Plateia 1 e Plateia 2 ficam em lados opostos; a câmera Seguir robô divide a tela na Dupla. Com 2º jogador e TeleOp em Java, os botões A/B/X/Y do gamepad1 no teclado passam para 1/2/3/4, e LB/RB para Z/X.

---

## 📐 Regras de construção do projeto

- Identificadores, nomes de arquivos e pastas, chaves do JSON de regras e mensagens técnicas de log ficam em inglês.
- Textos de interface e documentação ficam em português do Brasil.
- Comentários no código ficam em português, reservados para decisões não óbvias - o "porquê", não o "o quê".
- Termos oficiais do FTC (POLLEN, NECTAR, HIVE, TIP, FLOWER, GARDEN, LOADING ZONE, LEAVE, PARK) seguem a grafia do manual.
- Toda regra implementada cita a seção ou página do manual. O que não está no manual fica marcado como **suposição** em `data/rules/biobuzz-tu07.json`.

---

## ⚙️ Requisitos

- **Para jogar:** navegador moderno com WebGL 2 e WebAssembly (Chrome, Edge, Firefox ou Safari atuais).
- **Para desenvolver:** Node.js 20 ou superior e npm 10 ou superior.

---

## 🔧 Instalação

```bash
npm install
```

---

## 🔐 Variáveis de Ambiente

Este projeto não usa variáveis de ambiente. A aplicação roda inteiramente no navegador e guarda preferências e partidas no próprio aparelho (IndexedDB e localStorage).

---

## ▶️ Execução

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento em `http://localhost:5173` |
| `npm test` | Testes de pontuação, relógio, HIVE, FLOWER, bots, faltas e replay |
| `npm run build` | Verifica os tipos e gera o site estático em `dist/` |
| `npm run preview` | Serve o `dist/` localmente para conferência |
| `npm run cad:convert -- robo.step robo.glb` | Converte um STEP grande de robô em GLB |
| `npm run venue:model` | Regera o galpão no Blender (`public/models/venue`) |
| `npm run field:parts` e `npm run field:models` | Gera a arena a partir do CAD oficial em `cad/arena` (local, fora do git) |
| `npm run robots:models` | Gera os starter bots a partir dos CADs em `cad/robots` (local, fora do git) |
| `npm run sounds:ftclive` | Atualiza os sons em `public/sounds/ftclive` a partir do FTC Live instalado e aberto |

---

## 🌐 Deploy e uso offline

O conteúdo de `dist/` é um site estático e pode ser publicado em qualquer hospedagem gratuita.

**GitHub Pages:** o workflow `.github/workflows/deploy.yml` roda os testes, faz o build e publica a cada push na `main`. Para ativar, em *Settings → Pages*, escolha *GitHub Actions* como fonte. O build sai de um checkout limpo, então o CAD oficial e os starter bots dos fabricantes nunca vão para o site; o jogo usa os modelos próprios. Os sons do FTC Live fazem parte do repositório e vão para o site.

> Não publique um `dist/` gerado na sua máquina se você rodou `field:models` ou `robots:models`: esses arquivos entram no build local.

**Offline (PWA):** no primeiro acesso, o service worker guarda o app no aparelho (cerca de 23 MB). Depois disso, o Buzz Simulator abre e joga sem internet, e o navegador oferece "Instalar app".

---

## ⚠️ Avisos

- O Buzz Simulator é um **projeto independente, sem afiliação nem endosso da *FIRST*®**. *FIRST*®, *FIRST*® Tech Challenge e BIOBUZZ™ são marcas registradas da For Inspiration and Recognition of Science and Technology (*FIRST*).
- Os logos FIRST, BIOBUZZ/RTX e FTC usados no placar foram obtidos da instalação local do FTC Live BIOBUZZ 2027 e incluídos com autorização confirmada pelo autor; consulte [public/branding/CREDITOS.md](public/branding/CREDITOS.md). Os 12 sons de partida do FTC Live também estão incluídos (origem e aviso em [CREDITOS.md](public/branding/CREDITOS.md)); não reutilizamos os demais assets. Os modelos 3D e os demais ícones foram recriados para este projeto; as cores seguem a paleta oficial da *FIRST*. O manual e os CADs oficiais não são redistribuídos.
- **Limitações conhecidas:**
  - a massa que faz a HIVE virar não consta no manual; o valor atual é uma suposição calibrável;
  - a posição exata das FLOWERS e zonas foi estimada pelas figuras do manual, até a conferência com o CAD oficial;
  - as faltas de contato são estimadas pela física, sem árbitro: a intenção do G405 é deduzida pela direção do lançamento;
  - a visão é geométrica: a câmera vê as tags pelo campo de visão, distância (até 12 pés) e ângulo, sem oclusão por robôs ou elementos e sem ruído; Limelight e processadores próprios (OpenCV) ainda não existem.
- O diretório `dist/` é gerado pelo build e não deve ser versionado.

Documentação detalhada: [roadmap](docs/phase-1-analysis.md) · [starter bots](docs/starter-bots.md) · [robôs-bot](docs/bots.md).

---

## 👨‍💻 Autor

**Lucas Hochmann Rosa**

- Repositório: <https://github.com/lucas-h-rosa/ftc-buzz-simulator>
- GitHub: <https://github.com/lucas-h-rosa>
- LinkedIn: <https://www.linkedin.com/in/lucas-hochmann-rosa>
- E-mail: contato.lucashrosa@gmail.com

Em parceria com a **WestSharksFTC #24823** (SESI SENAI Chapecó).

---

## 📄 Licença

Licenciado sob MIT. Sinta-se livre para usar, modificar e distribuir, mantendo o aviso de copyright e atribuindo crédito a **Lucas Hochmann Rosa**.

---
