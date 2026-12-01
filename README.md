<p align="center"><img src="build/icon.png" width="96" alt="LOOPGEN"></p>

# LOOPGEN

App Windows para criar vídeos em loop (fundos para eventos, ecrãs LED, cenários) a partir de texto. Escreves em português o que queres ver, por exemplo *"duas cores a passar da direita para a esquerda com estrelas brancas a piscar"*, a app monta as camadas, afinas tudo nos controlos e exportas o vídeo. Faz parte do [ShowKit](https://github.com/NunesDanielPT/launcher-catalog).

Criado por **Daniel Nunes** — [github.com/NunesDanielPT](https://github.com/NunesDanielPT)

## Download

Instala pelo **ShowKit** ou descarrega o `LOOPGEN-Setup-x.y.z.exe` da [última release](https://github.com/NunesDanielPT/loopgen/releases/latest) (Windows 10/11, 64 bits). Não precisa de administrador.

### Definições (botão no canto)
- **Atualizações**: ao abrir (e de 6 em 6 horas) o LOOPGEN procura uma versão nova e mostra um aviso; descarrega e instala só quando carregares no botão, e volta a abrir com as tuas camadas
- **Sobre**: versão, créditos e licenças

## Como usar

1. Escreve o que queres ver e carrega em **Acrescentar** (ou Ctrl+Enter). **Substituir tudo** começa do zero.
2. Cada efeito vira uma camada: muda cores, velocidade, quantidade, direção, opacidade e modo de mistura.
3. Escolhe resolução, duração do loop, FPS e formato, e carrega em **Exportar vídeo**.

O loop fecha sempre no frame inicial, por isso pode ficar em repeat num player (VIDEOHOST, PLAYERSLICE, Resolume…) sem salto.

### O que a app percebe

| Escreves | Fica |
|---|---|
| `cores`, `gradiente`, `faixas`, `duas/três cores` | Cores em movimento |
| `estrelas`, `neve`, `bokeh`, `luzes`, `confettis`, `partículas` | Partículas |
| `ondas`, `mar` | Ondas (linhas ou cheias) |
| `grelha`, `retro`, `synthwave` | Grelha retro em perspetiva |
| `riscas`, `listras`, `barras` | Riscas (diagonais, verticais, horizontais) |
| `círculos`, `pulsos`, `radar` | Anéis a expandir |
| `plasma`, `lava`, `aurora`, `abstrato` | Plasma |
| `texto "BEM-VINDOS"` | Texto (fixo, a pulsar, a flutuar, com brilho, rodapé a rolar) |
| `vinheta` | Cantos escurecidos |

Modificadores: cores (`azul`, `vermelho escuro`, `dourado`…), direção (`da direita para a esquerda`, `a cair`, `a subir`, `diagonal`), velocidade (`lento`, `rápido`, `muito rápido`, `parado`), quantidade (`300 estrelas`, `muitas`, `poucas`), tamanho (`grandes`, `pequenas`), `a piscar`, `neon`, `fundo preto`.
Ordens gerais: `20 segundos`, `4K`, `formato vertical`, `60 fps`, `mais rápido`, `mais lento`, `tira as estrelas`.

### Saída

- Resoluções: Full HD, HD, 4K, vertical, quadrado ou personalizada (para LED walls fora de formato).
- Formatos: MP4 H.264 ou WebM (VP9/VP8).
- Frame PNG, e presets em `.json` para guardar e reabrir.

A exportação é em tempo real: um loop de 10 s demora 10 s a gravar.

## Desenvolvimento

```bash
npm install
npm start        # corre a app
npm run dist     # cria dist\LOOPGEN-Setup-x.y.z.exe
```

Toda a app está em `app/index.html` (canvas 2D, sem dependências). `main.js` é a janela Electron e as atualizações; `preload.js` liga as duas.

**Lançar uma versão:** sobe `version` no `package.json`, acrescenta a secção no `CHANGELOG.md` e faz push para `main`. O GitHub Actions cria o instalador e publica a release `vX.Y.Z` (se ainda não existir); a app instalada e o ShowKit passam a mostrá-la.

## Licença

MIT © Daniel Nunes
