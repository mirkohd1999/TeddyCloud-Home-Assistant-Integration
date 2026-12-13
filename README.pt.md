<!-- source-sha256: c79fd779113236affd11ff5add07c6698944832d840e54b2c079a46cf8866e1f; generator-sha256: f09f1186c228b86dce177b41a9cb5f90b277ebb0c4857002a32fbdca4b55fe77 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

<a name="-teddycloud-home-assistant-integration"></a>

# 🧸 TeddyCloud Home Assistant Integração

**Sua Tonieboxen e o seu TonieColeta diretamente em Home Assistant.**

Exibir status de reprodução, imagens de caracteres e tempos de execução, gerenciar limites de volume e LEDBrilho e projetar seu painel com cartões correspondentes.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Conteúdo

- [Funções](#funktionen)
- [Instalação](#installation)
- [Painel](#dashboard)
- [Luz](#licht)
- [Auto-forma](#selbst-gestalten)
- [Tonie- Biblioteca](#tonie-bibliothek)
- [MQTT e botões auriculares](#mqtt-und-ohrtasten)
- [Imagens e duração](#bilder-und-laufzeit)
- [Correção de erro](#fehlerbehebung)
- [Atualizações e Suporte](#updates-und-support)
- [Aviso legal/reclamação](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Funções

| Área | Oportunidades |
| --- | --- |
| Tonieboxen | Automaticamente sobre MQTT Reconhecer ou adicionar manualmente; Gerenciando várias caixas |
| Reprodução | Mostrar o título, a imagem da figura, o estado de reprodução e o tempo estimado de execução |
| Estado desligado | Reconhecer a falta de atividade da caixa e considerar as execuções de rádio atuais com base em seu tempo de execução |
| Volume | Ler o volume atual e definir os limites de alto-falante e fone de ouvido |
| LED | Brilho ligado, ofuscado ou em lugares |
| Luz | Activar e diminuir as luzes no painel; opcional TonieCor e sensor aplicado seguir |
| Estado | Exibir status da estação de carregamento e eventos de chave de ouvido |
| Painel | Oito modelos, visualização ao vivo e blocos de construção livremente designáveis |
| Biblioteca | Tonies automaticamente coletar, pesquisar, classificar e gerenciar juntos |
| Amostras de escuta | Iniciar e parar amostras de escuta disponíveis diretamente no painel |
| Línguas | Exibir automaticamente os mapas do painel em 14 idiomas |

**Limites:** Reproduzir/Pausa e o volume atual de Toniebox não pode ser controlado remotamente. Uma percentagem de bateria confiável e uma posição de reprodução real não estão disponíveis. Estima-se o progresso indicado. Um status de estação de carregamento relatado não confirma um processo de carregamento ativo. Limites de volume; e LED- As configurações só podem ser feitas no próximo *Verificação da frescura* a Toniebox tornar-se eficaz.

<a name="installation"></a>

## Instalação

> **Nota a: Home Assistant:** Desde a versão **2026.11** é: HACS como [Mercado (mercado)](https://www.home-assistant.io/integrations/marketplace/) directamente dentro Home Assistant integrado. Você vai encontrá-lo debaixo **Configurações → Marketplace**. Até a versão 2026.10 inclusive, as versões anteriores aplicam-se HACS- Instruções. Já acabou. HACS As extensões instaladas são adotadas automaticamente ao serem alteradas. A HACS- O Button lá em cima ainda funciona.

<a name="voraussetzungen"></a>

### Condições

- Home Assistant De nervuras [MQTTIntegração](https://www.home-assistant.io/integrations/mqtt/)
- Uma [TeddyCloudServidores](https://github.com/toniebox-reverse-engineering/teddycloud), que TonieboxDados sobre a MQTTO corretor envia
- [Mercado](https://www.home-assistant.io/integrations/marketplace/) desligado Home Assistant 2026.11 ou [HACS](https://www.hacs.xyz/) para versões mais antigas do assistente home para a instalação recomendada
- Acesso à Internet se as imagens, os tempos de execução e as amostras de escuta forem carregados a partir do catálogo online

A integração utiliza o existente MQTTligação de Home Assistant. Adicional MQTT- Dados de acesso não são necessários. Ela será como **Integração** instalado, não como complemento.

<a name="direkt-über-den-marktplatz-ab-home-assistant-202611"></a>

### Diretamente através do mercado (off) Home Assistant 2026.11)

1. Abertura **Configurações → Marketplace** Ou usá-lo para usá-lo. HACS- Button lá em cima.
2. Procurar **TeddyCloud Home Assistant Integração**Abra o hit e escolha **Instalação**.
3. Siga a janela de configuração. Escolher **Procurar automaticamente** ou **Adicionar manualmente** e definir o nome da caixa e cor da caixa. Se não aparecer nenhuma janela de configuração, abrir **Configurações → Dispositivos e Serviços → Adicionar integração**Descolagem Home Assistant novo, se necessário.

<a name="direkt-über-hacs-bis-home-assistant-202610"></a>

### Directamente sobre HACS (total) Home Assistant 2026.10)

1. Clique na **Abrir HACS Repositório**- Button em cima ou aberto HACS e procurar por **TeddyCloud Home Assistant Integração**.
2. Abra o hit e baixe a versão mais recente publicada.
3. **Descolagem Home Assistant nova.**
4. Abertura **Configurações → Dispositivos e Serviços → Adicionar integração**.
5. Procurar **TeddyCloud Home Assistant Integração**.
6. Escolher **Procurar automaticamente** ou **Adicionar manualmente** e definir o nome da caixa e cor da caixa.

Mudar a Toniebox para pesquisa automática ou configurar uma figura. Sem MQTTUma caixa silenciosa não pode ser detectada de forma confiável. Alternativamente, você pode inserir o ID da caixa manualmente.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativa: repositório personalizado

Se a integração não aparecer na pesquisa, adicione o repositório manualmente.

**Desligado Home Assistant 2026.11:** Abertura **Configurações → Marketplace → Adicionando via link** (English: Adicionar do link), dê o abaixo mencionado GitHub-Endereçar e confirmar. Convide - se quando for chamado GitHub- Conta. Selecione o tipo, se necessário **Integração** Em seguida, instale a entrada.

**Até Home Assistant 2026.10:**

1. Abertura **HACS → → Repositórios personalizados**.
2. Digite este endereço:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Escolha o tipo **Integração** Adicionar o repositório.
4. Pesquisar em HACS após **TeddyCloud Home Assistant Integração** Baixe a última versão publicada.
5. Descolagem Home Assistant Renovar e realinhar a integração **Configurações → Dispositivos e Serviços** Uma.

<a name="manuell-ohne-marktplatz-oder-hacs"></a>

### Manualmente sem mercado, ou HACS

1. Encarregar o funcionário [Pacote de instalação `teddycloud_homeassistant.zip`](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest/download/teddycloud_homeassistant.zip) Para baixo.
2. Desembalar o conteúdo do pacote ZIP diretamente após `/config/custom_components/teddycloud_homeassistant/`. Criar a pasta se necessário. O ficheiro `manifest.json` Deve estar directamente nesta pasta.
3. Descolagem Home Assistant Renovar e incorporar a integração **Configurações → Dispositivos e Serviços** Além disso.

<a name="dashboard"></a>

## Painel

A integração automaticamente integra seu recurso de cartão em painéis de armazenamento sempre que possível.

1. Abra um painel e escolha **Editar → Adicionar mapa**.
2. Escolher **TeddyCloud Home Assistant Integração**.
3. Escolher Toniebox e submissão. Com apenas uma caixa correspondente, normalmente é selecionada automaticamente.
4. Verifique a antevisão e salve o cartão.

| Apresentação | Conteúdo |
| --- | --- |
| **Tudo** | Jogador e TonieboxConfigurações |
| **Música** | TonieImagem e título |
| **Compacto** | Tira de poupança de espaço |
| **Imagem grande** | Imagem, título e duração |
| **Peças** | Imagem, título e estado como peças |
| **Estado** | Playback, estação de carregamento, volume e botões de ouvido |
| **Pagamentos** | limite de falante, limite de auscultadores e LED |
| **Auto-forma** | Blocos de construção próprios, ordem e largura |

<a name="einblicke"></a>

### Vistas

| Música | Auto-forma | Pagamentos |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Mostrar o nome, a cor da caixa, a exibição da imagem e um ID de entidade manual podem ser encontrados no editor de cartões sob **Outras configurações (opcional)**.

A carta do jogador que TonieEditores de bibliotecas e cartões seguem a linguagem do perfil de usuário do Home Assistant. Está disponível apoio para alemão, inglês, francês, espanhol, italiano, holandês, polonês, português, checo, dinamarquês, sueco, norueguês (Bokmål), finlandês e turco. Um idioma não suportado usa o inglês. Títulos de reprodução de rádio, nomes de personagens e até mesmo nomes de caixas premiados não são traduzidos.

<a name="licht"></a>

## Luz

1. Abertura **Configurações → Dispositivos e Serviços → TeddyCloud Home Assistant Integração → Configuração**.
2. Selecionar abaixo **Luz** Uma ou mais lâmpadas de assistente de casa existentes e salvá-los.
3. Abra seu painel e escolha **Edição → Adicionar mapa → TeddyCloud Luz**.
4. Escolha o associado Toniebox Desliga. O cartão luminoso separado oferece botão de ligar/desligar, controle de brilho e o interruptor para o TonieIluminação automática.

O controle de luz está exclusivamente neste próprio cartão. A TonieboxAs cartas não contêm controlo de luz. O dimmer controla apenas as lâmpadas com função de brilho; a 0% estão desligadas.

A automática está desligada no início. Activar com **Ligar automaticamente**; sua condição é mantida após reinícios. Ele usa os sensores existentes **Tonie Emitido** e **TonieCor**: Uma figura sobreposta liga a luz. Após a remoção ou expiração do tempo estimado de jogo, a luz desliga. Isto também se aplica assim que a caixa é reportada como offline; O atraso off-line normal permanece.

O existente TonieSensor de cor prefere um ponto claramente colorido da figura. Os fundos de uma única cor na borda da imagem são mascarados neste reconhecimento de cor clara. Por exemplo, Benjamin usa uma cor de suas roupas em vez de representar cinza como uma luz de lâmpada branca. O cartão mostra a cor da luz usada e o estado automático. Nas figuras sem superfícies coloridas, a cor da luz ainda pode ser neutra.

A TonieSensor de cor e seu atributo `rgb_color` fornecer a mesma cor melhorada que a luz também usa. Nenhum outro sensor é necessário. No caso de alterações de cor, o brilho da lâmpada é mantido.

Sem uma cor de figura válida, a cor de luz anterior é mantida. Lâmpadas sem função de cor ainda podem ser ligadas/desligadas e, se suportadas, apagadas. Iluminação manual também funciona quando relatado offline Toniebox. Controle com desligamento automático Tonie- Não mudes a luz.

<a name="selbst-gestalten"></a>

## Auto-forma

Selecione no editor de cartões **Auto-forma**. Activar os blocos de construção desejados e ordená-los com **↑ / ↓**.

Imagem disponível/Toniebox, título e nome da caixa, status da reprodução, estação de carregamento, tempo de execução/progresso, volume atual, limite da coluna, limite do fone de ouvido, LED- Brilho e botões de ouvido.

Para diferentes larguras:

1. Selecionar abaixo **Disposições** A opção **Peças**.
2. Digite o número total de **Colunas** 1, 2 ou 3.
3. Selecione para cada módulo ativo **Coluna 1**, **2 colunas** ou **Largura total**.
4. Verifique a antevisão e salve o cartão.

Em telas estreitas, as peças são dispostas automaticamente entre si.

<details>
<summary>Opcional YAMLExemplo</summary>

O editor visual cria a configuração automaticamente. Para um dispositivo manual:

```yaml
type: custom:teddycloud-homeassistant-card
entity: media_player.meine_toniebox
mode: custom
layout: grid
columns: 2
sections:
  - artwork
  - title
  - playback
  - charger
  - led
section_widths:
  artwork: 2
  title: 1
  playback: 1
  charger: 1
  led: 2
```

Substituir a entidade exemplo com o seu ID real sob **Configurações → Dispositivos e Serviços → Entidades**. Outros identificadores de módulo são `progress`, `volume`, `speaker`, `headphone` e `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Biblioteca

**Sua Tonies – automaticamente recolhidos e claramente dispostos num único local.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

A biblioteca é o seu próprio cartão de painel. Armazenado Tonies permanecer visível mesmo se não Toniebox está ligado.

<a name="einrichten"></a>

### Configuração

Um Administrador do Painel Abre **Editar → Adicionar mapa**, escolher **TeddyCloud Tonie- Biblioteca** e salvar o cartão.

Para um cartão manual:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Recolha e gestão

- **Recolha automática:** Uma vez um novo ID de áudio de um Toniebox Será recebido, o Tonie Armazenado.
- **Ocultar sons do sistema:** Os jingles de início reconhecidos e os anúncios do sistema não aparecem na coleção.
- **Ordenação:** Frequentemente ouvido Tonies Em cima. O número é baseado em novas deteções ou listas.
- **Procurar:** O campo de pesquisa filtra a coleção comum por título.
- **Processamento:** Os administradores podem personalizar o título, o tempo de execução e a imagem. Suporte para endereços de imagem e JPG-, PNG- e WebP- Carrega até 2 MB.
- **Adicionar manualmente:** Os administradores podem Tonies Adicionar um ID de áudio.
- **Apagar:** Usuários registrados podem remover entradas após a confirmação.

O ID de áudio não é exibido nas peças. Os administradores encontram- nos ao editar em **Ficha técnica**. Quando adicionado manualmente, é um campo obrigatório.

<a name="hörproben-direkt-im-dashboard"></a>

### Ouvir amostras diretamente no painel

In Tonies Aparece com amostra de orelha disponível **Teste de escuta** ao lado das outras acções do azulejo. No início, o botão muda **■ Parar**O teste de escuta é reproduzido no dispositivo onde o painel está aberto. Não há nenhum reprodutor adicional, barra de progresso, hora ou menu de reprodução. Ao iniciar outro teste de audição ou sair do painel, a reprodução atual termina. Nenhum site externo é aberto.

A única fonte é o [catálogo tonies-json](https://github.com/toniebox-reverse-engineering/tonies-json). O ID de áudio determina a amostra de escuta e, portanto, a versão de conteúdo e linguagem. Sem um catálogo claro e um link de amostra de escuta armazenado, nenhum botão aparece.

Os dados do catálogo serão regularmente actualizados. Com **Actualização das amostras auditivas** Além disso, a comparação para a coleção existente pode ser iniciada manualmente. A integração armazena apenas o link para a amostra auditiva. Arquivos de áudio não são baixados nem estão dentro Home Assistant ou TeddyCloud Armazenado. O navegador só carrega a amostra diretamente via HTTPS ao reproduzir.

Amostras de escuta estão disponíveis para administradores e usuários de login normais. Você não estará na Toniebox Reproduzir e alterar nem a frequência nem a marcação da última figura ouvida.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Frequência, última figura e entradas duplicadas

O mais frequentemente reconhecido Tonies Em cima. Armazenamento temporário MQTTAs mensagens não aumentam o medidor.

O Último Conhecido Tonie Cada caixa recebe uma moldura na cor da caixa. Várias caixas usam o mesmo Tonie Por fim, vários anéis de cor são exibidos. Os sons do sistema não substituem uma figura real.

IDs de áudio que o catálogo atribui exclusivamente ao mesmo conteúdo são apresentados como um mapa. Contadores são combinados e seus próprios dados são preferidos. Os mesmos títulos por si só não são suficientes para reunir para que diferentes episódios permaneçam separados.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Salvar e restaurar a biblioteca

Os administradores podem ser encontrados na parte inferior do cartão da biblioteca **Salvar e restaurar a biblioteca**.

- **Segurança de download** Cria um arquivo ZIP com caracteres, títulos próprios, tempos de execução, cores, atribuições de ID de áudio confirmadas, contadores e imagens de caracteres armazenados. Endereços de imagem externa e amostras auditivas permanecem links; arquivos de áudio não são armazenados. Os IDs da caixa e os estados atuais de reprodução não são transmitidos.
- **Garantia de importação** Verifica o ficheiro e primeiro mostra o número de entradas, imagens e conflitos novos e existentes. Até lá, a biblioteca não será alterada.
- **Aplicar a importação agora** Por padrão, adiciona novos itens e informações em falta. As informações próprias existentes são mantidas. A substituição será: **A informação existente sobrepõe- se explicitamente à cópia de segurança** ser activado. Os contadores de reconhecimento não são adicionados após a importação repetida.

A pré-visualização é válida por dez minutos e está vinculada à sessão de administrador e ao status da biblioteca verificada. Para alterações intercalares, por favor **Verifique novamente** Votação. São suportados um máximo de 32 MB ZIP, 64 MB descompactados e 5.000 entradas. As imagens salvas são transferidas para a memória privada da imagem quando importadas. O formato ZIP é um backup de biblioteca portátil e complementa o backup completo do sistema do Home Assistant.

<a name="berechtigungen"></a>

### Notações

| Acção | Administradores | Utilizadores registados normais |
| --- | :---: | :---: |
| Ver e procurar a colecção | ✓ | ✓ |
| Reproduzir amostras de escuta no painel | ✓ | ✓ |
| Tonies Apagar | ✓ | ✓ |
| Tonies Adicionar manualmente | ✓ | — |
| Exportar e importar biblioteca | ✓ | — |
| Editar título, tempo de execução e imagens | ✓ | — |

Todos os usuários registrados veem a mesma coleção comum. As alterações aplicam-se a todo o sistema de assistentes domésticos. Os direitos de processamento são verificados no lado do servidor; Usuários anônimos não têm acesso.

A coleta decorre dos dados de reconhecimento recebidos. Um histórico de uso anterior completo do Toniebox não pode ser lido posteriormente. Você pode configurar figuras ausentes novamente ou adicioná-las manualmente como um administrador. As informações próprias não são substituídas pelos dados do catálogo.

<a name="mqtt-und-ohrtasten"></a>

## MQTT e botões auriculares

A Toniebox comunicar os seus dados sobre: TeddyCloud e a MQTT- Corretor para Home Assistant. Os tópicos seguem este esquema:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Exemplo: `teddyCloud/box/DEINE_BOX_ID/Playback`. O prefixo é detectado durante a pesquisa ou configuração manual; padrão é: `teddyCloud`.

Pro Box fornece a integração de um leitor de mídia de leitura, configurações para o limite de alto-falante, limite de fone de ouvido e LED bem como sensores para o volume atual e ambos os botões de ouvido prontos. Nome e cor podem ser usados em **Configurações → Dispositivos e Serviços → TeddyCloud Home Assistant Integração → Configuração** Mudança.

| Botão de ouvido | MQTTCampo |
| --- | --- |
| Orelha grande | `VolUp` |
| Orelha pequena | `VolDown` |

Os sensores do botão de ouvido mudam brevemente após uma operação detectada `pressed` e depois de um segundo `released`. Mensagens armazenadas retidas não acionam uma tecla. A tela não usa contadores ou timestamps. Os sensores reportam a operação na caixa; Seu volume atual não pode ser controlado remotamente.

<a name="bilder-und-laufzeit"></a>

## Imagens e duração

A integração busca por imagens, tempos de execução e amostras de escuta no [ToniesCatálogo](https://github.com/toniebox-reverse-engineering/tonies-json). Se faltar uma resposta clara, uma imagem de substituição ou **Duração desconhecida**. Os administradores podem complementar as informações na biblioteca.

<a name="geschützte-bildspeicherung"></a>

### Armazenamento de imagens protegido

Figura de imagens e uploads da própria biblioteca estão abaixo `/config/.storage/teddycloud_homeassistant/images/` e não são públicos `/local/` fornecido. A integração fornece-os através de um endpoint assistente doméstico autenticado. As placas de painel usam endereços de imagem assinados de curta duração e os renovam automaticamente.

A procura de imagens MQTT e indicadores de status funcionam com um índice de memória. Os acessos de arquivos são executados no executor Home Assistant para que a mídia de armazenamento lenta não bloqueie o loop do evento Home Assistant.

Endereços de imagem externos armazenados conscientemente e próprios `/local/`Arquivos fora dos diretórios de integração permanecem sob seu controle e não serão alterados.

Se TeddyCloud endereços de imagem não acessíveis, como `http://localhost/...` Relatório, verifique as opções de integração **TeddyCloudEndereço das imagens de capa**.

<a name="fehlerbehebung"></a>

## Correção de erro

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Verificar a conexão e o diagnóstico do download

Abertura **Configurações → Dispositivos e Serviços → TeddyCloud → Configurar → Verificar conexão**. O teste mostra a corrente MQTT- Estado de conexão, novas mensagens caixa, status do catálogo e a disponibilidade da imagem figura armazenada separadamente. Uma caixa de dormir não é tratada como um erro de corretor. Os endereços de imagem externos são marcados como sem verificação e não baixados em uma base de teste.

Para solução de problemas também **Baixar um diagnóstico** disponível no menu da entrada de integração. O diagnóstico inclui números de versão, valores de status técnico e tamanhos de biblioteca. Não contém nomes de caixas, IDs de áudio, títulos de reprodução de rádio, endereços do servidor, MQTT-Tópicos, dados de acesso ou endereços de imagem assinados.

As configurações normais podem ser encontradas sob **Configuração → Toniebox e definir a luz**.

<a name="erkennung-beim-figurenwechsel"></a>

### Reconhecimento na mudança de números

Mensagens de título e imagem são coletadas brevemente para que chegue em diferentes velocidades MQTTas mensagens são processadas em conjunto. Durante a perda de peso, a atribuição atual é esvaziada; caracteres armazenados permanecem na biblioteca. Títulos próprios e hits de catálogo claros têm prioridade. Inútil ou contraditória MQTTAs mensagens não sobrepõem as tarefas conhecidas.

Se um ID de áudio não for exclusivamente reconhecido, ele pode aparecer temporariamente sem um título ou imagem. Os mesmos títulos por si só não levam a mesclar ou excluir entradas.

### Toniebox offline

O reconhecimento offline utiliza o TeddyCloud Data de notificação **Lastlakes**. Mensagens repetidas com o mesmo tempo antigo não manter a caixa online. Se faltar um valor válido do LastSeen, a recepção serve fresco MQTT- Notificações como substituto.

Após um início de reprodução recentemente reconhecido, a caixa permanece com um conhecido Tonie- Duração até **buffer de fim estimado mais 2 minutos** online. Mensagens repetidas de “plays” não reiniciam este período. Durante a remoção da figura ou durante uma mensagem de parada, a proteção em tempo de execução termina.

O tempo normal de espera é **5 minutos** e pode ser colocado por caixa sob **Configurações → Dispositivos e Serviços → TeddyCloud Home Assistant Integração → Configurar → Desligado após falta de atividade caixa** ligado **1 a 120 minutos** Contratação. Então o mapa mostra **Toniebox offline**. A cor da caixa selecionada é mantida na tela offline.

O ecrã é uma estimativa. Se a caixa for desligada durante uma reprodução de rádio, ela pode aparecer como online até o final estimado. Sem um termo conhecido, aplica-se apenas o período de atividade definido.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox não foi encontrado

Ligue a caixa ou configure uma figura. Verifique isso: MQTT- As mensagens chegam sob o prefixo apropriado e o ID da caixa correta. Se necessário, você pode adicionar o ID da caixa manualmente.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Cartão em falta ou não carregado

Descolagem Home Assistant Recarregar após a instalação e recarregar o painel. Com painéis de armazenamento, a integração gerencia seu recurso de cartão automaticamente. In YAMLOs recursos gerenciados devem digitar manualmente o endereço do módulo JavaScript fornecido pela integração.

Para a biblioteca, o tipo de cartão é `custom:teddycloud-tonie-library-card`, para os quais Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### A biblioteca permanece vazia

Colocar uma figura em um ligado Toniebox. Teste em **Ferramentas de Desenvolvimento → Condições**se a entidade do reprodutor de mídia é uma `content_audio_id` recebe. Sem dados de reconhecimento, a integração não pode Tonie gravar automaticamente.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Imagem, título ou duração em falta

Verificar os atributos do leitor de mídia `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` e `duration_source`. Outras informações **Configurações → Sistema → Protocolos**. “Estado definido” não substitui recebido MQTTdados.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Configurações não são adotadas imediatamente

Os controladores alteram os limites de volume e LED- Brilho. Os comandos não podem ser dados até ao próximo *Verificação da frescura* tornar-se eficaz. O feedback da caixa confirma a alteração.

<a name="updates-und-support"></a>

## Atualizações e Suporte

**Versões disponíveis (a partir de 12 de dezembro de 2026):**

| Versão | Estado |
| --- | --- |
| [v0.7.0](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.7.0) | Versão estável atual do status mencionado |
| [v0.6.11](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.6.11) | Versão secundária |
| v0.6.10 e mais velhos | Não está mais disponível como uma etiqueta de versão ou lançamento |

A última versão estável pode ser encontrada em [Publicação actual](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest). Ao retornar para uma versão mais antiga, um backup assistente home é recomendado com antecedência. As versões mais antigas já instaladas não são automaticamente desinstaladas removendo as versões.

**Actualização:** Desligado Home Assistant 2026.11 você encontrará atualizações em **Configurações → Atualizações**. Para versões mais antigas, instale a atualização sobre HACSDescolagem Home Assistant em seguida, recarregar o painel nos dispositivos usados.

**Remover completamente:** Como administrador, remova o TeddyCloud- Integração sob **Configurações → Dispositivos e Serviços** e então desinstalá-los no mercado (a partir de 2026.11) ou em HACS (até 2026.10). Ao remover a última caixa configurada, a biblioteca, seus próprios títulos, uploads, arquivos figurados, metadados de integração e gerenciados automaticamente TeddyCloud- Recursos de cartões apagados. As tarefas de fundo em curso são terminadas de antemão. Se forem criadas outras caixas, os dados em conjunto necessários permanecem.

Configuração do painel e manual criados pessoalmente YAMLOs recursos não são alterados automaticamente. Imagens e recursos estrangeiros são preservados.

**Perguntas e erros:** [GitHubAbertura - Emissão](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues)Por favor, assistente de casa, TeddyCloud- versão e integração, bem como mensagens de erro relevantes. Não publicar senhas ou tokens.

<a name="rechtliche-hinweise--disclaimer"></a>

## Aviso legal/reclamação

Este projecto é uma integração de código aberto independente e não oficial para Home Assistant e TeddyCloud.

Não há conexão comercial com tonies GmbH ou outros titulares de direitos envolvidos. O projecto não é um produto oficial de tonies ou TeddyCloud.

Todas as marcas, nomes de produtos, figuras e amostras de escuta pertencem aos respectivos titulares de direitos.

A integração serve para gerenciar e visualizar Tonieboxen e TonieColecções. Não se destina a contornar medidas de proteção contra cópia ou distribuir conteúdo protegido por direitos autorais.

A GPL-2.0-onlyA licença deste projeto não se estende a marcas estrangeiras, imagens, arquivos de áudio ou dados de catálogo.

Mais velho, originalmente sob MIT versões publicadas do projeto são mirkohd1999 Além disso, abaixo GPL-2.0-only desde que estejam disponíveis os direitos necessários. Os já concedidos MIT-Os direitos permanecem; Para essas versões mais antigas, a respectiva licença pode ser selecionada. Remover versões mais antigas e tags de versão não altera esses direitos existentes. O conteúdo de terceiros e suas condições de licença permanecem inalterados. Os pormenores são apresentados no [Anúncios de licença](NOTICE).

Os titulares de direitos podem fazer perguntas ou reclamações sobre as possibilidades de contato do meu GitHubPerfis de contacto para mim.

**Copyright:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Licença:** [Licença Pública Geral GNU v2.0 somenteGPL-2.0-only)](LICENSE) · [Anúncios de licença](NOTICE) · **Downloads:** [Publicação actual](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
