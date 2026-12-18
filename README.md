<a href="https://mreaggle.com"><img src="docs/galeria.webp" alt="A galeria em mreaggle.com: a águia de boné azul e óculos escuros ao lado da planta das seis salas" width="100%"></a>

# Oi, eu sou o Mreaggle

Kauan Dias. Trabalho com segurança de aplicações, danço jumpstyle e guardo tudo o que já fiz na internet desde 2010. A coleção está em **[mreaggle.com](https://mreaggle.com)**, também [em inglês](https://mreaggle.com/en/).

**Para começar**

| Obra | O que é |
| --- | --- |
| [Deolane San Paolo](https://mreaggle.com/DeolaneSanPaolo/) | Jogo de investigação geográfica com cara de DOS |
| [Religio Mundi](https://mreaggle.com/religiomundi/) | Atlas de 482 tradições religiosas |
| [Brasil Político 2026](https://mreaggle.com/brasil-politico/) | Responda e veja onde você cai no mapa |
| [Organizefy](https://mreaggle.com/organizefy/) | Meu acervo de música num app |
| [Jumpstyle United Nations](https://jumpstyle.com.br/JUN/) | Museu online do jumpstyle |

Redes: [Instagram, TikTok, Spotify e o resto](https://linktr.ee/mreaggle).

## Sobre este repositório

Aqui fica o código da galeria. É HTML, CSS e JavaScript sem framework, montado por um script em Node sem dependências.

```sh
node build.mjs                   # gera dist/
npx serve dist                   # abre no navegador
./publicar.sh                    # envia e publica em mreaggle.com
```

| Onde | O quê |
| --- | --- |
| `src/obras.mjs` | As obras: ano, sala, técnica, situação, textos e links |
| `src/sobre.html`, `src/canal.html` | As páginas Sobre e Canal |
| `src/bancada.mjs` | As ferramentas da bancada |
| `src/en/`, `public/js/textos.js` | A versão em inglês e os textos da interface nos dois idiomas |
| `public/` | Estilo, scripts, fontes e imagens |

Para pendurar uma obra nova, acrescente um item em `src/obras.mjs` e duas capas em `public/obras/` (`nome.webp`, 960 por 720, e `nome-480.webp`). A tradução vai em `src/en/obras.mjs`; sem ela o build para e diz o que falta.

A publicação sai de [Mreaggle.github.io](https://github.com/Mreaggle/Mreaggle.github.io), que guarda o domínio. O player do rodapé lê as faixas de `/organizefy/`, então ele só toca no site publicado.

Fontes [Jersey 10](https://fonts.google.com/specimen/Jersey+10) e [Atkinson Hyperlegible Next](https://fonts.google.com/specimen/Atkinson+Hyperlegible+Next), ambas sob a SIL Open Font License.
