# Créditos dos arquivos de marca

Os três arquivos desta pasta foram obtidos da instalação local do FIRST Tech Challenge Live BIOBUZZ 2027, pelo manifesto de assets de `http://localhost/assets/manifest`:

- `first-horizontal.png` — `img/FIRST_logo_horiz.png`.
- `biobuzz-rtx-wordmark.svg` — `img/logos/biobuzz_season_primary_word.svg`.
- `ftc-horizontal-reverse.svg` — `img/logos/ftc_horiz_reverse.svg`.

A presença das marcas identifica a temporada e não indica afiliação, patrocínio ou endosso da FIRST ao Buzz Simulator. O aviso de independência também aparece na página Sobre.

## Logos adicionados na home v2

- `first-horizontal-rgb.png` e `first-horizontal-rgb-reverse.png` — pacote oficial `first-logo-all-formats` (horizontal, RGB, cores e reverse), sem alterações.
- `westsharks.png` e `westsharks-mini.png` — logo da equipe WestSharksFTC #24823, enviado pela própria equipe e redimensionado.

Os logos da FIRST seguem o manual de marca (cores sobre fundo claro, reverse sobre fundo escuro, sem alterar proporção). A presença das marcas não indica afiliação, patrocínio ou endosso da FIRST ao Buzz Simulator.

## Sons de partida (`public/sounds/ftclive/`)

Copiados da instalação local do FTC Live BIOBUZZ 2027 (v8.1.x) pelo manifesto de assets, com `npm run sounds:ftclive`. São áudio da *FIRST*, em FLAC, cerca de 1,1 MB no total:

| Arquivo | Tamanho | Momento no simulador |
| --- | --- | --- |
| `countdown.flac` | 161 kB | contagem antes da partida |
| `charge.flac` | 62 kB | início do AUTO |
| `endauto.flac` | 80 kB | fim do AUTO |
| `controllers.flac` | 84 kB | "peguem os controles" |
| `3-2-1.flac` | 63 kB | contagem da transição |
| `firebell.flac` | 82 kB | início do TELEOP |
| `windchimes.flac` | 131 kB | FLOWERS liberadas |
| `whistle.flac` | 80 kB | 30 s finais |
| `endmatch.flac` | 109 kB | fim da partida |
| `results.flac` | 106 kB | resultado |
| `foghorn.flac` | 86 kB | partida abortada |
| `unmute.flac` | 27 kB | som reativado |

Aviso: não há licença de redistribuição publicada para esses áudios (o repositório `FIRST-Tech-Challenge/scorekeeper` não declara licença e o instalador só traz o termo geral do portal). Eles foram incluídos por decisão do autor, em um projeto aberto, gratuito e sem fins lucrativos, sem afiliação ou endosso da FIRST. Se a FIRST pedir a retirada, apague a pasta: o jogo usa as buzinas sintetizadas.
