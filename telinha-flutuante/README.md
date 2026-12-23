# K.L Telinha — bolha flutuante de vídeo (teste)

Pasta **nova**, adicionada por fora. **Nada dentro da K.L foi mudado** — nenhum arquivo, tela, botão ou index da loja foi alterado. Esta pasta só adiciona a função do player.

## O que é

- **APK nativo `K.L Telinha`** (app separado, aparece ao lado da K.L instalada pelo navegador): abre a **K.L original** do jeito que já é e coloca por cima uma **bolha redonda flutuante** de vídeo, igual ao ícone que boia sobre a tela. Arraste a bolha para qualquer lugar/borda; toque nela e abre o **playerzinho flutuante** (arrastável para qualquer direção, gruda no canto mais perto ao soltar). A bolha e o playerzinho continuam por cima de outros apps (overlay, com a permissão do dono). No playerzinho: tocar/pausar, **Arquivo** (vídeo do celular), **Link** (.mp4), **PiP** nativo do Android, **—** minimiza de volta para a bolha (o vídeo continua) e **✕** fecha.
- **Página `index.html`** desta pasta: baixar/instalar o APK e testar a telinha dentro da página (mini player arrastável + PiP do navegador quando liberado).

> Limite real: a K.L instalada pelo navegador (PWA), sozinha, **não flutua por cima de outros apps**. Quem faz isso é este APK nativo baseado nela.
>
> A telinha da página web é **só referência visual** — ela flutua dentro da página e **não é a entrega**. A entrega é o APK: bolha e playerzinho são **janela de sistema** (`TYPE_APPLICATION_OVERLAY`, serviço em primeiro plano), fora da interface do app.
>
> **Teste que vale:** abrir a K.L no APK → tocar na bolha → permitir “exibir sobre outros apps” → **sair para a tela inicial e abrir outro app** → a bolha/playerzinho continuam lá, fora da interface, arrastáveis para qualquer lugar. Se não continuar fora, não está pronto.

## Instalar no celular (passo a passo)

1. Abra a página desta pasta e toque em **Baixar o APK K.L Telinha**.
2. Abra o arquivo `korvil-kl-telinha.apk` baixado. Se o celular pedir, permita **instalar apps** desta origem (só desta vez).
3. Abra o app **K.L Telinha**: a K.L abre normal, com a bolha ▶ no canto inferior direito.
4. Toque na bolha e permita **“exibir sobre outros apps”** para o K.L Telinha — é essa permissão que faz a bolha boiar por cima de tudo.
5. Arraste a bolha para onde quiser. Toque nela para abrir o playerzinho e escolha **Arquivo** ou **Link**.

## Arquivos desta pasta

- `index.html` + `manifest.json` + `sw.js` + `icon.svg` — página de instalar/testar (mesmo padrão de instalar da K.L).
- `korvil-kl-telinha.apk.b64` — o APK em texto base64. O envio para o repositório aceita só arquivos de texto, então o botão da página remonta o `.apk` de verdade no celular e baixa. SHA-256 do APK: `dad6d8ddf8657b6ec778c447c39f06352884d7c3ef5670292d48e5abef532d0b` (29 KB, versão 1.0-teste, Android 8+).
- `android/` — código-fonte completo do APK (Java, sem bibliotecas) e `compilar.sh` para recompilar com JDK + Android build-tools/platform. A chave de assinatura é de **teste**, gerada localmente fora do repositório — nunca publique a chave privada.

## Sobre o arquivo de “gravar a tela” do computador

O arquivo lembrado é o `clone-gemini.html` (“Ver minha tela” / “Sua tela ao vivo”, `getDisplayMedia`). O playerzinho no canto ao sair para a área de trabalho é a **prévia/PiP nativa do Chrome no computador** ao compartilhar a tela toda — não é o arquivo flutuando sozinho. O próprio código avisa que ver a tela ao vivo **não funciona no celular/navegador móvel**, então ele não serve direto no celular. O equivalente no celular é este APK com overlay. Um modo de prévia da tela do celular (MediaProjection) dentro do playerzinho pode entrar numa próxima versão, com a permissão do dono.
