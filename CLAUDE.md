# LOOPGEN — instruções para o Claude

- Nome visível: **LOOPGEN**; repositório NunesDanielPT/loopgen. Autor: Daniel Nunes (github.com/NunesDanielPT). Comunicar em português de Portugal.
- Gerador de vídeos em loop para eventos a partir de texto em português (sem IA: regras de palavras-chave → camadas). Electron, sem framework na interface; toda a app está em `app/index.html` (canvas 2D).
- Faz parte do ShowKit (repo `launcher-catalog`, entrada `loopgen` no `apps.json`).

## Regras
1. Todos os efeitos têm de fechar o loop: o tempo entra só como `t` em [0,1) e qualquer movimento/ciclo usa múltiplos inteiros de `t` (o frame em t=1 é igual ao de t=0).
2. Presets e o estado guardado (`localStorage` `loopgen.v1`) têm de continuar a abrir: parâmetros novos entram com valor por omissão em `d()` de cada efeito (o `load()` junta os por omissão).
3. O interpretador de texto (`parse`) trabalha sobre texto normalizado (minúsculas, sem acentos). Palavra nova = acrescentar a `KW` ou aos modificadores e ao README.
4. Atualizações: `electron-updater` com GitHub Releases. Procura ao arrancar e de 6 em 6 horas; só descarrega e instala quando o utilizador carrega no botão. Não instalar durante uma exportação.
5. Créditos (Definições → cartão de topo): criador Daniel Nunes, github.com/NunesDanielPT. Manter sempre.
6. Publicar uma versão: subir `version` no `package.json`, acrescentar a secção no `CHANGELOG.md` e fazer push para `main`. A CI cria a release `vX.Y.Z` com `LOOPGEN-Setup-X.Y.Z.exe` se ainda não existir; o ShowKit apanha-a sozinho.
7. Ícones: `build/icon.png` / `build/icon.ico` / `app/icon.png` e as barras laterais do instalador (`build/*Sidebar.bmp`) são gerados juntos; ao mudar o ícone, mudar todos (e `icons/loopgen.png` no launcher-catalog).
