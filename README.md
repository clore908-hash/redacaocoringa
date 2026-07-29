# Redação Coringa

Sistema de memorização de uma estrutura de redação flexível para o ENEM: as
"4 Cartas" (estrutura fixa), um banco de 10 repertórios coringa, flashcards
com repetição espaçada (SM-2), quiz e simulado guiado com correção por IA —
agora com login por e-mail/senha e progresso salvo no Supabase.

## 1. Rodar localmente

```bash
npm install
```

Copie `.env.local.example` para `.env.local` (ou apenas edite o `.env.local`
que já vem preenchido com a URL/chave do Supabase que você me passou) e
configure ao menos uma IA para a correção — **o Gemini é o mais fácil de
começar, é gratuito e sem cartão**:

```
NEXT_PUBLIC_SUPABASE_URL=https://tsumitezbqtykafaegqv.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_KKBzXj4RE5sjhQRNCAJdPg_HJXpO1DN
GEMINI_API_KEY=coloque_aqui_sua_chave_gratuita
```

**Como conseguir a chave gratuita do Gemini (2 minutos, sem cartão):**
1. Entre em https://aistudio.google.com/apikey com uma conta Google
2. Clique em "Create API key" (pode criar um projeto novo se pedir)
3. Copie a chave (começa com `AIza...`) e cole em `GEMINI_API_KEY`

O plano gratuito do Gemini libera algumas centenas de correções por dia e não
pede cartão de crédito — mais que suficiente para uso pessoal.

**O app tenta várias IAs em cascata**, na ordem Gemini → OpenRouter →
Anthropic: se a chave configurada de uma falhar (sem crédito, fora do ar
temporariamente, limite atingido), a próxima assume sozinha, sem você
precisar fazer nada. Configure só uma, duas ou as três — quanto mais
configuradas, mais resistente a essas falhas o app fica:

- **Gemini** (gratuito): https://aistudio.google.com/apikey
- **OpenRouter** (gratuito, agrega várias IAs diferentes):
  https://openrouter.ai/settings/keys
- **Anthropic** (paga por uso, geralmente a de melhor qualidade):
  https://console.anthropic.com/settings/keys

Sem nenhuma das duas chaves, o app inteiro funciona normalmente (estrutura,
repertório, flashcards, quiz); só o botão "Corrigir com IA" do simulado
guiado fica indisponível.

```bash
npm run dev
```

Abra http://localhost:3000 — você vai cair em `/login` primeiro.

## 2. Configurar o Supabase (uma vez só)

No painel do seu projeto (https://supabase.com/dashboard/project/tsumitezbqtykafaegqv):

1. **Rode o schema**: abra *SQL Editor > New query*, cole o conteúdo de
   `supabase/schema.sql` deste projeto (o arquivo inteiro, mesmo que já
   tenha rodado uma versão anterior — ele foi escrito pra ser seguro rodar
   de novo) e clique em *Run*. Isso cria:
   - a tabela `progresso` (uma linha por usuário) com RLS — cada pessoa só
     enxerga e altera o próprio progresso;
   - a tabela `perfis`, que controla o **acesso por aprovação**: toda conta
     nova nasce com status `pendente`, exceto `cdss7@aluno.ifal.edu.br`, que
     nasce `admin` e já aprovada automaticamente.
2. **Desative a confirmação por e-mail** (obrigatório, não opcional dessa
   vez): *Authentication > Providers > Email* e desligue **"Confirm email"**.
   Sem isso, o Supabase ainda vai pedir clique em link de confirmação antes
   de liberar a conta — o que conflita com o fluxo de aprovação manual que
   você pediu.
3. Em *Authentication > URL Configuration*, adicione a URL do site em
   produção (ex.: `https://reda-ocoringao.vercel.app`) em *Site URL* — isso
   é usado em outros fluxos do Supabase (como redefinição de senha), mesmo
   sem confirmação de e-mail.
4. **Pegue a chave `service_role`**, necessária para o painel de admin criar
   e apagar contas de teste: *Project Settings > API Keys*, copie a chave
   listada como **`service_role`** (não é a mesma `publishable`/`anon` que
   você já usa) e cole em `SUPABASE_SERVICE_ROLE_KEY` no `.env.local` — essa
   chave ignora toda a segurança do banco, então **nunca** a exponha no
   navegador nem a leve com o prefixo `NEXT_PUBLIC_`; ela só é usada dentro
   das rotas `app/api/admin/*`, que rodam no servidor.

### Como funciona a aprovação

- Qualquer pessoa pode ir em `/login`, clicar em **"Solicitar acesso"** e
  criar e-mail/senha. A conta é criada na hora (sem e-mail de confirmação),
  mas fica presa numa tela de **"aguardando aprovação"** — ela não consegue
  usar o app ainda.
- Você entra com `cdss7@aluno.ifal.edu.br` (que já nasce administrador) e
  vê, na barra lateral, o botão **"Painel de aprovação"**. Lá aparecem
  todas as contas pendentes — aprova ou nega com um clique.
- Assim que aprovar, a pessoa só precisa recarregar a página dela (ou
  clicar em "Verificar de novo" na tela de espera) para entrar.
- Se você já tinha uma conta com `cdss7@aluno.ifal.edu.br` criada *antes*
  de rodar o `schema.sql`, o próprio script já cuida de promovê-la a admin.

### Contas de teste (24h, com opção de estender)

No topo do painel de admin, o campo **"Criar conta de teste"** cria uma
conta pronta (e-mail + senha gerada na hora, aprovada automaticamente) com
acesso por 24 horas. Depois de criada:

- A senha só aparece **uma vez**, na hora da criação — copie e envie pra
  pessoa antes de sair da tela.
- Enquanto o prazo não vence, a conta funciona normalmente.
- Quando vence, a pessoa cai numa tela de "seu período de teste acabou" e
  não consegue mais usar o app.
- No painel, contas com prazo mostram um selo (`expira em Xh`/`Xd` ou
  `expirado`) e ganham botões **+1 mês**, **+1 ano** e **tornar
  permanente** (remove o prazo de vez).
- O botão vermelho de lixeira **apaga a conta por completo** — usuário,
  perfil e todo o progresso salvo, sem deixar rastro (é por isso que a
  chave `service_role` é necessária: apagar uma conta de verdade exige
  privilégio que a chave pública não tem). Pede confirmação (clique duas
  vezes) antes de executar, porque não tem volta.

## 3. Subir pro GitHub e deployar na Vercel

```bash
git init
git add .
git commit -m "Redação Coringa"
git branch -M main
git remote add origin <url-do-seu-repositorio>
git push -u origin main
```

Na Vercel: *Add New > Project*, importe o repositório e, em
*Environment Variables*, adicione as variáveis do `.env.local`
(`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` e ao
menos uma chave de IA — `GEMINI_API_KEY`, `OPENROUTER_API_KEY` e/ou
`ANTHROPIC_API_KEY`).
O `.env.local` **não vai** para o Git (está no `.gitignore` de propósito, já
que ele pode acabar guardando segredos locais) — a Vercel precisa das
variáveis cadastradas manualmente no painel.

Depois do primeiro deploy, volte ao passo 2.2 e adicione a URL final da
Vercel nas *Redirect URLs* do Supabase.

## 4. Estrutura do projeto

```
app/
  page.js              → app autenticado (shell + as 6 seções)
  login/page.js         → entrar / solicitar acesso
  aguardando/page.js    → tela de espera para contas não aprovadas
  expirado/page.js      → tela para contas de teste vencidas
  admin/page.js         → painel de aprovação (só para perfis.admin = true)
  auth/callback/route.js→ trocas de sessão do Supabase (reset de senha etc.)
  api/corrigir/route.js → corrige a redação (usa lib/ia-providers.js)
  api/sortear-tema/route.js → gera um tema + textos de apoio inéditos (idem)
  api/admin/criar-teste/route.js → cria conta de teste de 24h (usa a service_role key)
  api/admin/excluir/route.js     → apaga uma conta por completo (idem)
  layout.js, globals.css
public/
  og-image.png          → imagem de capa ao compartilhar o link (WhatsApp etc.)
components/
  Nav.jsx, UIAtoms.jsx, JokerMark.jsx, LoginForm.jsx, WhatsAppButton.jsx
  sections/Inicio.jsx, Estrutura.jsx, Repertorio.jsx,
           Memorizar.jsx, Treinar.jsx, Progresso.jsx
lib/
  data.js       → estrutura, repertório, conectivos, banco fixo de temas
                  (usado no quiz e como reserva), algoritmo SM-2
  ia-providers.js → chamada única a Gemini/OpenRouter/Anthropic, com
                  fallback entre eles — reaproveitada por corrigir e
                  sortear-tema
  progresso.js  → leitura/gravação do progresso no Supabase
  exigir-admin.js → confirma que quem chama uma rota /api/admin/* é admin
  supabase/client.js, server.js → clientes normais (respeitam RLS)
  supabase/admin.js  → cliente com a service_role key (só em rotas admin)
proxy.js        → protege rotas, renova sessão, checa aprovação e prazo (Next.js 16)
supabase/schema.sql → schema + RLS + sistema de aprovação, pra colar no SQL Editor
```

## 5. O que mudou da versão em artifact para esta

- Persistência trocou de `window.storage` (exclusivo do ambiente do Claude)
  para a tabela `progresso` no Supabase, protegida por RLS por usuário.
- A correção por IA deixou de chamar a API da Anthropic direto do navegador
  (só funcionava dentro do Claude.ai) e agora passa por
  `app/api/corrigir/route.js`, que roda no servidor e tenta Gemini,
  OpenRouter e Anthropic em cascata — a primeira chave configurada que
  responder é usada; se falhar, a próxima assume automaticamente.
- A imagem que aparece ao compartilhar o link (WhatsApp, etc.) é um PNG
  estático em `public/og-image.png`, referenciado em `app/layout.js`.
- Acesso agora é por aprovação manual (tabela `perfis` + `proxy.js`), sem
  confirmação por e-mail. `cdss7@aluno.ifal.edu.br` nasce administrador.
- No simulado guiado, o tema + textos de apoio deixaram de vir só de um
  banco fixo: agora a IA gera uma proposta inédita a cada sorteio
  (`app/api/sortear-tema/route.js`), evitando repetir qualquer tema que a
  pessoa já viu (histórico salvo em `progresso.temas_vistos`). Se todas as
  IAs configuradas falharem, cai para o banco fixo de `lib/data.js` como
  reserva. O banco fixo continua sendo usado no quiz relâmpago.
- Botão flutuante do WhatsApp em todas as páginas
  (`components/WhatsAppButton.jsx`), linkando para +55 82 9613-7186.
- Painel de admin ganhou criação de contas de teste (24h, com opção de
  estender pra 1 mês/1 ano ou tornar permanente) e exclusão completa de
  contas — usa a chave `service_role` do Supabase em rotas de servidor
  dedicadas (`app/api/admin/*`), nunca exposta ao navegador.
- Os temas de treino agora trazem **textos de apoio** (TEXTO I / TEXTO II) e
  o comando formal, no mesmo formato de uma prova de redação do ENEM.
- Login por e-mail e senha via Supabase Auth, com página dedicada e
  confirmação por e-mail.
