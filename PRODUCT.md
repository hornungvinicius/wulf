# Wulf Hospital Veterinário

register: brand

Site de um hospital veterinário 24 horas no Centro de Ponta Grossa/PR, aberto em 2017.

**Quem usa:** responsáveis por cães e gatos. Metade chega pelo celular com pressa e precisa do telefone; a outra metade está escolhendo onde vacinar, operar ou internar.

**Voz:** profissional e acolhedora, frases diretas. O cliente do projeto cortou o tom informal ("pra quem manca", "liga antes de sair"). Sem promessa de resultado, desconto em serviço, medo ou animal sofrendo (regras do CFMV). RT sempre visível.

**Visual:** Rawline pesada, manuscrita Reginetta só em palavras curtas (contorno por `scripts/manuscrita.py`, imagem por `scripts/artes.py`), tons pastéis de menta, sálvia, amarelo e creme sobre branco, texto em petróleo (pedido da cliente: mais suave que a logo e sem vermelho), bichos recortados com as patas sobre as bordas.

**Antes de publicar:** `npx astro build && python scripts/scan-cfmv.py` precisa terminar com 0 erros, e o RT aprova o texto.

**Não fazer:** vermelho, foto escura ou bicho triste, tudo alinhado à esquerda, etiqueta ou badge em cima de título, três cards iguais com ícone, confete, gente recortada, texto com sombra, travessão.

**Fotos:** todo espaço reservado usa `src/components/Foto.astro`. O `src` é o nome do arquivo em `public/img/fotos` sem extensão: `<Foto nome="Recepção" src="recepcao-1" />`. As atuais vieram do site antigo e são provisórias.

**Bordas nítidas:** contorno vetorial gigante no hero serrilha botão e ícone na placa de vídeo. Letreiro, manuscrita e faixa são webp. Ícones: Lucide, e Simple Icons para WhatsApp e Instagram.

**Acessibilidade:** WCAG AA, teclado e `prefers-reduced-motion`.
