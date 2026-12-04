/* Linha Dev — dados do plano e exercícios */
const R = String.raw;
const W = [
  { c: '--r', n: 'Linha Vermelha', s: 'Estrutura, estilo e publicação', b: 'Página no ar' },
  { c: '--b', n: 'Linha Azul', s: 'Layout responsivo e lógica JS', b: 'Landing responsiva' },
  { c: '--a', n: 'Linha Âmbar', s: 'Interatividade, localStorage e APIs', b: 'App com API' },
  { c: '--g', n: 'Linha Verde', s: 'Supabase e projeto final', b: 'Full stack' }];
const M = 'https://developer.mozilla.org/pt-BR/docs/', J = 'https://javascript.info/', S = 'https://supabase.com/docs/';
const D = [
['Primeira página HTML','Criar uma página com texto, lista, imagem e link.','MDN: Começando com HTML',M+'Learn/HTML/Introduction_to_HTML/Getting_started','Página "Sobre mim" em dia01/ com h1, parágrafos, ul, imagem e link.',['Escrevo a estrutura base de memória','Explico tag, elemento e atributo','Imagem tem alt e o link abre em nova aba']],
['HTML semântico e formulários','Estruturar a página com tags semânticas e um formulário.','MDN: Estrutura de documento',M+'Learn/HTML/Introduction_to_HTML/Document_and_website_structure','Header, nav, 3 seções, footer e formulário de contato com label e required.',['Zero erros no validador W3C','Clicar no label foca o campo','Sei por que usar main em vez de div']],
['Git local','Versionar um projeto com commits claros.','Learn Git Branching','https://learngitbranching.js.org/?locale=pt_BR','git init em estudos-web, 5+ commits pequenos, .gitignore e README.',['git log mostra 5+ commits claros','Explico working dir, staging e commit','Desfaço uma alteração com git restore']],
['GitHub e GitHub Pages','Publicar a página com URL pública.','GitHub Docs: Pages','https://docs.github.com/pt/pages/quickstart','Criar o repo, conectar o remote, push e ativar Pages.',['A página abre no celular pela URL','Um push aparece online em até 2 min','Sei a diferença entre push e pull']],
['CSS e Box Model','Estilizar com seletores, cores, fontes e espaçamentos.','MDN: O modelo de caixa',M+'Learn/CSS/Building_blocks/The_box_model','style.css externo, paleta de 3 cores, 1 Google Font, inspeção no DevTools.',['Desenho o Box Model de um elemento','Estilizo com classes, não ids','Testo um estilo no DevTools e aplico']],
['Mini-projeto: cartão de visita','Publicar uma página pessoal completa.','MDN: Depurando CSS',M+'Learn/CSS/Building_blocks/Debugging_CSS','Repo cartao-visita com foto, bio, habilidades, links e formulário.',['URL pública e W3C sem erros','8+ commits com mensagens claras','README com print e link']],
['Flexbox','Alinhar e distribuir elementos com Flexbox.','Flexbox Froggy','https://flexboxfroggy.com/#pt-br','Navbar, linha de 3 cards com gap e rodapé centralizado.',['Termino o Froggy sem olhar respostas','Centralizo algo em 3 linhas de CSS','Explico eixo principal e eixo cruzado']],
['Responsividade mobile-first','Funcionar bem de 360 a 1440 px.','MDN: Design responsivo',M+'Learn/CSS/CSS_layout/Responsive_Design','Cards em 1, 2 e 3 colunas com media queries min-width.',['Nenhuma rolagem horizontal em 360 px','CSS escrito mobile-first','Conferi no meu celular']],
['JS: variáveis e condicionais','Guardar dados e tomar decisões.','javascript.info: Variáveis',J+'variables','Calculadora de IMC, conversor de temperatura e verificador de maioridade.',['Sei quando usar const e let','Explico por que usar ===','Acho a linha do erro no console']],
['Funções e laços','Reaproveitar lógica e repetir tarefas.','javascript.info: Funções',J+'function-basics','Scripts viram funções com return; tabuada, ehPar e FizzBuzz.',['Todas as funções usam return','Reescrevo uma função como arrow','FizzBuzz certo sem consulta']],
['Arrays e objetos','Modelar dados com arrays de objetos.','javascript.info: Métodos de array',J+'array-methods','Array de 6 livros + map, filter, find, reduce e push.',['Uso map e filter sem for manual','Sei o que cada método retorna','Array salvo e commitado']],
['Mini-projeto: landing Minha Estante','Landing responsiva com cards gerados por JS.','javascript.info: Buscando elementos',J+'searching-elements-dom','Repo minha-estante-landing; cards vindos do array.',['Novo objeto no array cria um card','Layout ok em 360, 768 e 1280 px','URL pública e README com print']],
['DOM: criar e alterar','Criar, alterar e remover elementos via JS.','javascript.info: Modificando o documento',J+'modifying-document','Função renderizar(lista) com createElement e textContent.',['Explico textContent × innerHTML','renderizar() não duplica cards','Uso classList.toggle']],
['Eventos e formulários','Reagir a cliques, digitação e envio.','javascript.info: Eventos',J+'introduction-browser-events','Formulário "Adicionar livro" + busca que filtra ao digitar.',['A página não recarrega no submit','O formulário limpa após adicionar','A busca ignora maiúsculas']],
['CRUD com delegação','Lido, editar e excluir com um só listener.','javascript.info: Delegação de eventos',J+'event-delegation','Botões com data-id e um listener no container.',['Um único addEventListener','CRUD em memória funcionando','Excluir pede confirmação']],
['localStorage e JSON','Manter os dados após recarregar.','javascript.info: localStorage',J+'localstorage','Funções salvar() e carregar().',['Após F5 os livros continuam','Não quebra com storage vazio','Explico por que converter para string']],
['fetch e async/await','Buscar dados de uma API real.','javascript.info: Fetch',J+'fetch','Busca na Open Library com "Carregando…" e mensagem de erro.',['Vejo a requisição na aba Network','Sem internet, o app mostra erro','Explico o que await faz']],
['Mini-projeto: Minha Estante local','Busca na API + coleção salva no navegador.','The Odin Project: Clean Code','https://www.theodinproject.com/lessons/foundations-clean-code','Repo minha-estante: buscar, adicionar, ler, avaliar, excluir.',['Fluxo completo ok no celular','O mesmo livro não entra duas vezes','Funções curtas (até ~25 linhas)']],
['Supabase: tabela e select','Criar a tabela na nuvem e listar dados.','Supabase: Tables',S+'guides/database/tables','Tabela livros com RLS e listagem via supabase-js.',['Os 3 livros aparecem na página','Trato { data, error }','Explico chave primária e RLS']],
['Create: salvar no banco','Gravar no Supabase os livros da busca.','Supabase: insert',S+'reference/javascript/insert','"Adicionar à estante" vira insert no banco.',['O livro aparece no Table Editor','Outro navegador mostra os mesmos livros','Clique duplo não duplica']],
['Update e Delete','Completar o CRUD no banco.','Supabase: update',S+'reference/javascript/update','Lido, nota e excluir com .eq("id", id); ordenação e filtro.',['CRUD persiste no banco','Nota fora de 1–5 é rejeitada','Nenhum resto de localStorage']],
['Login e RLS por usuário','Cada pessoa vê só a própria estante.','Supabase: Row Level Security',S+'guides/database/postgres/row-level-security','signUp, signIn, signOut + políticas auth.uid() = user_id.',['Duas contas não se enxergam','Deslogado, nada carrega','Explico a política em 2 frases']],
['Polimento e deploy','App apresentável e configurado para a URL pública.','Supabase: Redirect URLs',S+'guides/auth/redirect-urls','Estados vazio/carregando/erro, Site URL, merge e Lighthouse.',['Lighthouse: acessibilidade ≥ 90','Tudo funciona no celular','Nenhuma chave secret no repo']],
['Entrega do projeto final','Apresentar o projeto como portfólio.','Make a README','https://www.makeareadme.com/','README completo + roteiro de teste de ponta a ponta.',['O roteiro de teste passa sem erro','Explico a arquitetura em voz alta','Repositório fixado no perfil']]];
const F = ['Estação vencida. O trem segue.','Mais um dia de código de verdade.','Ontem você sabia menos. Isso é progresso.','Constância vence talento sem treino.','Feito é melhor que perfeito. Próxima!','Um commit por dia muda o ano inteiro.','Você está construindo algo real.'];

const LIVROS6 = R`const livros = [
  { titulo: 'Dom Casmurro', autor: 'Machado de Assis', ano: 1899, lido: true },
  { titulo: 'O Cortiço', autor: 'Aluísio Azevedo', ano: 1890, lido: false },
  { titulo: 'Vidas Secas', autor: 'Graciliano Ramos', ano: 1938, lido: true },
  { titulo: 'Capitães da Areia', autor: 'Jorge Amado', ano: 1937, lido: false },
  { titulo: 'A Hora da Estrela', autor: 'Clarice Lispector', ano: 1977, lido: false },
  { titulo: 'Memórias Póstumas de Brás Cubas', autor: 'Machado de Assis', ano: 1881, lido: true },
];`;
const DB0 = R`// Cliente simulado: funciona como o supabase-js, mas sem internet.
const db = supabase.createClient('https://SEU-PROJETO.supabase.co', 'sb_publishable_xxx');
`;

/* Cada exercício: d (dia), t (título), files, intro, req, html/css/js (código inicial), test (roda dentro da prévia).
   Nos testes: ok(condição, mensagem), $(sel), $$(sel), cs(el, prop), fn('nome'), sleep(ms), __src (JS do aluno). */
const EX = {
1:{t:'Página "Sobre mim"',files:['html','css'],intro:'Monte sua primeira página. Imagens externas não carregam nesta prévia: o texto do alt aparece no lugar, e é isso que os testes conferem.',
req:['Um h1 com seu nome','2 ou mais parágrafos','Uma lista ul com 3 ou mais itens (hobbies)','Uma img com alt descritivo','Um link externo que abre em nova aba'],
html:R`<!-- Escreva sua página "Sobre mim" aqui -->
<h1></h1>
`,css:'',js:'',
test:R`const h=$('h1');ok(h&&h.textContent.trim().length>1,'Tem um <h1> com texto');
ok($$('p').filter(p=>p.textContent.trim()).length>=2,'Tem 2 ou mais parágrafos com texto');
ok($$('ul > li').length>=3,'Tem uma <ul> com 3 ou mais <li>');
const im=$$('img');ok(im.length>0,'Tem uma <img>');ok(im.length>0&&im.every(i=>(i.getAttribute('alt')||'').trim().length>2),'Toda <img> tem alt descritivo');
const a=$$('a[href]');ok(a.some(x=>/^https?:\/\//.test(x.getAttribute('href'))),'Tem um link para um site externo (http...)');
ok(a.some(x=>x.getAttribute('target')==='_blank'),'O link abre em nova aba (target="_blank")');`},

2:{t:'Estrutura semântica + contato',files:['html','css'],intro:'Reescreva a página com tags semânticas e um formulário de contato acessível.',
req:['header, nav, main e footer','nav com 3 links âncora (#sobre, #projetos, #contato)','3 section com esses ids dentro do main','Formulário com nome, e-mail (type="email") e mensagem (textarea)','Todo campo com label for ligado ao id','Pelo menos 2 campos required e um button'],
html:R`<!-- Estrutura semântica + formulário de contato -->
`,css:'',js:'',
test:R`ok($('header'),'Tem <header>');const nav=$('nav');ok(nav&&nav.querySelectorAll('a[href^="#"]').length>=3,'<nav> com 3+ links âncora (#...)');
ok($('main'),'Tem <main>');const sec=$$('main section[id]');ok(sec.length>=3,'3+ <section> com id dentro do <main>');
const ids=sec.map(s=>'#'+s.id);ok(nav&&nav.querySelectorAll('a').length&&[...nav.querySelectorAll('a')].every(a=>ids.includes(a.getAttribute('href'))),'Cada link do menu aponta para uma seção que existe');
ok($('footer'),'Tem <footer>');const f=$('form');ok(f,'Tem um <form>');
const ins=f?[...f.querySelectorAll('input,textarea')]:[];ok(ins.length>=3,'Formulário com 3+ campos');
ok(f&&f.querySelector('input[type=email]'),'Campo de e-mail usa type="email"');ok(f&&f.querySelector('textarea'),'Mensagem usa <textarea>');
ok(ins.length&&ins.every(i=>i.id&&f.querySelector('label[for="'+i.id+'"]')),'Todo campo tem <label for> ligado ao id');
ok(ins.filter(i=>i.required).length>=2,'Pelo menos 2 campos com required');ok(f&&f.querySelector('button'),'Tem um <button> de enviar');`},

3:{t:'Quiz: Git local',intro:'Git não roda aqui dentro, então hoje o treino é um quiz. Pratique os comandos no seu computador.',quiz:[
{q:'Você editou index.html. Qual comando coloca a alteração na staging area?',o:['git commit','git add index.html','git push','git init'],a:1,x:'git add prepara o arquivo; o commit grava o que está no stage.'},
{q:'O que git status mostra?',o:['O histórico de commits','Arquivos modificados, no stage e não rastreados','Os repositórios remotos','A diferença linha a linha'],a:1,x:'Histórico é git log; diferença linha a linha é git diff.'},
{q:'Qual é a melhor mensagem de commit?',o:['mudanças','Adiciona rodapé com links de contato','asdf','commit 3'],a:1,x:'Curta, no imperativo e dizendo o quê mudou.'},
{q:'Como descartar uma alteração NÃO commitada em style.css?',o:['git restore style.css','git log style.css','git add style.css','git commit -m "desfaz"'],a:0,x:'git restore volta o arquivo para a versão do último commit.'},
{q:'Para que serve o .gitignore?',o:['Apagar arquivos','Listar arquivos que o Git não deve rastrear','Esconder commits','Configurar seu nome'],a:1,x:'Ex.: node_modules/, .env, arquivos do sistema.'}]},

4:{t:'Quiz: GitHub e Pages',intro:'Revise os conceitos de repositório remoto e publicação.',quiz:[
{q:'Como conectar o repositório local a um repo do GitHub?',o:['git remote add origin URL','git clone URL','git push URL','git init URL'],a:0,x:'remote add cria o apelido origin apontando para a URL.'},
{q:'Diferença entre push e pull:',o:['push envia commits ao remoto; pull traz commits do remoto','São a mesma coisa','push apaga o remoto','pull cria um repositório'],a:0,x:'push = subir; pull = baixar e juntar.'},
{q:'Para o GitHub Pages abrir seu site direto, o arquivo principal deve se chamar:',o:['home.html','main.html','index.html','site.html'],a:2,x:'O servidor procura index.html em cada pasta.'},
{q:'Você deu push e o site não mudou. Primeiro passo:',o:['Apagar o repositório','Esperar 1–2 min e recarregar sem cache (Ctrl+Shift+R)','Trocar de navegador','Rodar git init de novo'],a:1,x:'O Pages leva alguns instantes para publicar, e o navegador guarda cache.'},
{q:'Onde se ativa o GitHub Pages?',o:['Settings → Pages','Issues','Profile','Pull requests'],a:0,x:'Settings → Pages → escolha a branch main.'}]},

5:{t:'Domando o Box Model',files:['html','css'],intro:'Use o CSS para que o card tenha exatamente 300 px de largura total, contando padding e borda.',
req:['.card com box-sizing: border-box e width total de 300px','padding de 20px e borda 2px solid','margin de 16px e border-radius de 12px','Cor de fundo no .card','Nenhum seletor por id (use classes)'],
html:R`<div class="card">
  <h2>Box Model</h2>
  <p>Conteúdo do card.</p>
</div>
`,css:R`/* Estilize o .card aqui */
`,js:'',
test:R`const c=$('.card');ok(c,'.card existe');if(!c)return;
ok(cs(c,'box-sizing')==='border-box','box-sizing: border-box');
ok(cs(c,'padding-top')==='20px'&&cs(c,'padding-left')==='20px','padding de 20px');
ok(cs(c,'border-top-width')==='2px'&&cs(c,'border-top-style')==='solid','borda 2px solid');
ok(cs(c,'margin-top')==='16px','margin de 16px');ok(c.offsetWidth===300,'Largura total = 300px (agora: '+c.offsetWidth+'px)');
ok(parseFloat(cs(c,'border-top-left-radius'))===12,'border-radius de 12px');
const bg=cs(c,'background-color');ok(bg&&bg!=='rgba(0, 0, 0, 0)'&&bg!=='rgb(255, 255, 255)','.card tem cor de fundo');
ok(!/#[a-z]/i.test([...document.styleSheets].flatMap(s=>[...s.cssRules]).map(r=>r.selectorText||'').join(' ')),'Nenhum seletor por id');`},

6:{t:'Cartão de visita digital',files:['html','css'],intro:'Seu primeiro mini-projeto: um cartão pessoal completo, pronto para publicar.',
req:['header com sua foto (img com alt) e h1','main com bio e lista de 3+ habilidades','3+ links, sendo um de e-mail (mailto:)','footer','Um container .cartao com max-width até 480px e centralizado','Fonte do body definida (não a padrão)'],
html:R`<div class="cartao">
  <!-- monte o cartão aqui -->
</div>
`,css:R`body {
  margin: 0;
}
`,js:'',
test:R`ok($('header h1'),'<header> com <h1>');ok($$('img').length&&$$('img').every(i=>(i.alt||'').trim()),'Foto com alt');
ok($$('main ul li').length>=3,'3+ habilidades em lista no <main>');
ok($$('a[href]').length>=3,'3+ links');ok($('a[href^="mailto:"]'),'Um link de e-mail (mailto:)');ok($('footer'),'Tem <footer>');
const c=$('.cartao');ok(c,'Existe o container .cartao');
if(c){const mw=parseFloat(cs(c,'max-width'));ok(mw<=480,'.cartao com max-width até 480px');
 if(document.body.clientWidth>mw+20)ok(Math.abs(parseFloat(cs(c,'margin-left'))-parseFloat(cs(c,'margin-right')))<1&&parseFloat(cs(c,'margin-left'))>0,'.cartao centralizado (margin: 0 auto)');}
ok(!/^"?Times/i.test(cs(document.body,'font-family')),'Fonte do body definida');`},

7:{t:'Navbar, cards e rodapé com Flexbox',files:['html','css'],intro:'O HTML está pronto. Resolva o layout só com Flexbox.',
req:['.topo: logo à esquerda, links à direita, alinhados ao centro na vertical','.links em linha e sem marcadores','.cards em linha com gap e os 3 cards da mesma largura','.rodape com o texto centralizado nos dois eixos'],
html:R`<nav class="topo">
  <span class="logo">Minha Estante</span>
  <ul class="links">
    <li><a href="#">Início</a></li>
    <li><a href="#">Livros</a></li>
    <li><a href="#">Contato</a></li>
  </ul>
</nav>
<section class="cards">
  <article class="card">Livro 1</article>
  <article class="card">Livro 2 com um título bem mais comprido</article>
  <article class="card">Livro 3</article>
</section>
<footer class="rodape">Feito com Flexbox</footer>
`,css:R`body { font-family: system-ui, sans-serif; margin: 0; }
.topo { padding: 12px 16px; background: #111; color: #fff; }
.topo a { color: #fff; }
.cards { padding: 16px; }
.card { background: #e8eefc; padding: 16px; border-radius: 8px; }
.rodape { height: 120px; background: #111; color: #fff; }
`,js:'',
test:R`const t=$('.topo'),l=$('.links'),c=$('.cards'),r=$('.rodape');
ok(cs(t,'display')==='flex','.topo com display: flex');ok(cs(t,'justify-content')==='space-between','.topo com justify-content: space-between');ok(cs(t,'align-items')==='center','.topo com align-items: center');
ok(cs(l,'display')==='flex','.links em linha com flex');ok(cs($('.links li'),'list-style-type')==='none','.links sem marcadores (list-style: none)');
ok(cs(c,'display')==='flex'&&parseFloat(cs(c,'column-gap'))>0,'.cards com flex e gap');
const w=$$('.card').map(e=>Math.round(e.getBoundingClientRect().width));ok(w.length===3&&Math.max(...w)-Math.min(...w)<=1,'Os 3 cards têm a mesma largura (dica: flex: 1)');
ok(cs(r,'display')==='flex'&&cs(r,'justify-content')==='center'&&cs(r,'align-items')==='center','.rodape centraliza com flex nos dois eixos');`},

8:{t:'Grade responsiva mobile-first',files:['html','css'],intro:'Faça a grade ter 1 coluna no celular, 2 a partir de 768 px e 3 a partir de 1024 px. Use os botões de largura da prévia para testar.',
req:['Estilo base para celular (1 coluna)','@media (min-width: 768px) → 2 colunas','@media (min-width: 1024px) → 3 colunas','Nada de max-width nas media queries','Sem rolagem horizontal'],
html:R`<main class="grade">
  <article class="card"><h3>Livro 1</h3><p>Resumo curto.</p></article>
  <article class="card"><h3>Livro 2</h3><p>Resumo curto.</p></article>
  <article class="card"><h3>Livro 3</h3><p>Resumo curto.</p></article>
  <article class="card"><h3>Livro 4</h3><p>Resumo curto.</p></article>
  <article class="card"><h3>Livro 5</h3><p>Resumo curto.</p></article>
  <article class="card"><h3>Livro 6</h3><p>Resumo curto.</p></article>
</main>
`,css:R`body { font-family: system-ui, sans-serif; margin: 0; padding: 16px; }
.card { background: #e8eefc; padding: 16px; border-radius: 8px; }
`,js:'',
test:R`const rules=[...document.styleSheets].flatMap(s=>[...s.cssRules]);const mq=rules.filter(r=>r.media).map(r=>r.conditionText||r.media.mediaText);
ok(mq.some(m=>/min-width:\s*768px/.test(m)),'Media query (min-width: 768px)');ok(mq.some(m=>/min-width:\s*1024px/.test(m)),'Media query (min-width: 1024px)');
ok(mq.length>0&&!mq.some(m=>/max-width/.test(m)),'Mobile-first: sem media queries com max-width');
const g=$('.grade');ok(['grid','flex'].includes(cs(g,'display')),'.grade usa grid ou flex');
const cards=$$('.card'),tops=new Set(cards.map(c=>Math.round(c.getBoundingClientRect().top)));const cols=Math.round(cards.length/tops.size);const Wd=innerWidth;const exp=Wd>=1024?3:Wd>=768?2:1;
ok(cols===exp,'Nesta largura ('+Wd+'px) devem ser '+exp+' coluna(s); agora: '+cols);
ok(document.documentElement.scrollWidth<=Wd+1,'Sem rolagem horizontal');`},

9:{t:'IMC e temperatura',files:['js'],intro:'Escreva funções que devolvem valores com return. Use o console para testar à vontade.',
req:['imc(peso, altura) → peso ÷ altura²','classificarImc(valor) → "Abaixo do peso" (< 18.5), "Normal" (< 25), "Sobrepeso" (< 30) ou "Obesidade"','celsiusParaF(c) → c × 9/5 + 32','Use const/let e ==='],
html:'',css:'',js:R`// Use return, não console.log, dentro das funções.
function imc(peso, altura) {

}

function classificarImc(valor) {

}

function celsiusParaF(c) {

}

// Teste aqui:
console.log(imc(70, 1.75));
`,
test:R`const a=fn('imc'),b=fn('classificarImc'),c=fn('celsiusParaF');
ok(typeof a==='function'&&Math.abs(a(70,1.75)-22.857)<0.01,'imc(70, 1.75) ≈ 22.86');
ok(typeof b==='function'&&b(17)==='Abaixo do peso','classificarImc(17) → "Abaixo do peso"');ok(typeof b==='function'&&b(18.5)==='Normal'&&b(24.9)==='Normal','classificarImc(18.5) e (24.9) → "Normal"');
ok(typeof b==='function'&&b(25)==='Sobrepeso'&&b(29.9)==='Sobrepeso','classificarImc(25) e (29.9) → "Sobrepeso"');ok(typeof b==='function'&&b(30)==='Obesidade','classificarImc(30) → "Obesidade"');
ok(typeof c==='function'&&c(0)===32&&c(100)===212&&c(-40)===-40,'celsiusParaF: 0→32, 100→212, -40→-40');
ok(!/\bvar\b/.test(__src),'Sem var (use const ou let)');ok(!/[^=!]==[^=]/.test(__src),'Usa === em vez de ==');`},

10:{t:'Tabuada, par e FizzBuzz',files:['js'],intro:'Funções com laços e uma arrow function.',
req:['tabuada(n) → array com 10 textos: "3 x 1 = 3" … "3 x 10 = 30"','ehPar(n) → true ou false','fizzBuzz(n) → array de 1 a n; múltiplos de 3 viram "Fizz", de 5 "Buzz", de ambos "FizzBuzz"','const dobro = arrow function que devolve n × 2'],
html:'',css:'',js:R`function tabuada(n) {

}

function ehPar(n) {

}

function fizzBuzz(n) {

}

// const dobro = ...

console.log(tabuada(3));
`,
test:R`const t=fn('tabuada'),p=fn('ehPar'),f=fn('fizzBuzz'),d=fn('dobro');
ok(typeof t==='function'&&Array.isArray(t(3))&&t(3).length===10,'tabuada(3) devolve array com 10 itens');
ok(typeof t==='function'&&Array.isArray(t(3))&&t(3)[0]==='3 x 1 = 3'&&t(3)[9]==='3 x 10 = 30','Formato "3 x 1 = 3" … "3 x 10 = 30"');
ok(typeof p==='function'&&p(4)===true&&p(7)===false&&p(0)===true,'ehPar: 4→true, 7→false, 0→true');
const r=typeof f==='function'?(f(15)||[]):[];ok(r.length===15,'fizzBuzz(15) devolve 15 itens');
ok(r[0]===1&&r[2]==='Fizz'&&r[4]==='Buzz'&&r[14]==='FizzBuzz','Números e "Fizz"/"Buzz"/"FizzBuzz" nas posições certas');
ok(typeof d==='function'&&d(21)===42,'dobro(21) → 42');ok(typeof d==='function'&&!('prototype' in d),'dobro é uma arrow function');`},

11:{t:'Estante com map, filter, find e reduce',files:['js'],intro:'Este array é a semente do projeto final. Escreva funções que não alteram o array original.',
req:['titulos(lista) → só os títulos (map)','naoLidos(lista) → livros com lido false (filter)','buscarPorTitulo(lista, termo) → primeiro cujo título contém o termo, ignorando maiúsculas (find)','totalLidos(lista) → quantidade de lidos (reduce)','doAutor(lista, autor) → títulos daquele autor (filter + map)'],
html:'',css:'',js:LIVROS6+R`

function titulos(lista) {

}

function naoLidos(lista) {

}

function buscarPorTitulo(lista, termo) {

}

function totalLidos(lista) {

}

function doAutor(lista, autor) {

}

console.log(titulos(livros));
`,
test:R`const L=[{titulo:'A',autor:'X',ano:1,lido:true},{titulo:'Bela Casa',autor:'Y',ano:2,lido:false},{titulo:'C',autor:'X',ano:3,lido:false}];const J=JSON.stringify;
const t=fn('titulos'),n=fn('naoLidos'),b=fn('buscarPorTitulo'),tl=fn('totalLidos'),da=fn('doAutor');const sv=J(L);
ok(typeof t==='function'&&J(t(L))==='["A","Bela Casa","C"]','titulos() devolve os títulos');
ok(typeof n==='function'&&Array.isArray(n(L))&&n(L).length===2&&n(L).every(x=>!x.lido),'naoLidos() devolve só os não lidos');
ok(typeof b==='function'&&b(L,'casa')&&b(L,'casa').titulo==='Bela Casa','buscarPorTitulo(lista, "casa") ignora maiúsculas');
ok(typeof b==='function'&&b(L,'zzz')===undefined,'buscarPorTitulo devolve undefined se não achar');
ok(typeof tl==='function'&&tl(L)===1&&tl([])===0,'totalLidos() conta os lidos (e dá 0 numa lista vazia)');
ok(typeof da==='function'&&J(da(L,'X'))==='["A","C"]','doAutor(lista, "X") → ["A","C"]');
ok(J(L)===sv,'As funções não alteram o array original');
ok(/reduce/.test(String(tl)),'totalLidos usa reduce');ok(/\.map\(/.test(String(t)),'titulos usa map');`},

12:{t:'Landing "Minha Estante"',files:['html','css','js'],intro:'Gere os cards a partir do array com map + join. Depois deixe bonito no CSS.',
req:['function render() que preenche #cards com um article por livro','Cada card mostra título e autor','Livros lidos ganham a classe "lido" (com estilo diferente)','Adicionar ao array e chamar render() cria o card novo, sem duplicar','#cards em grid ou flex'],
html:R`<header class="hero">
  <h1>Minha Estante</h1>
  <p>Os livros que li e os que quero ler.</p>
</header>
<main id="cards" class="cards"></main>
<footer>Feito por mim</footer>
`,css:R`body { font-family: system-ui, sans-serif; margin: 0; }
.hero { padding: 32px 16px; }
.cards { padding: 16px; }
`,js:LIVROS6+R`

function render() {
  const box = document.querySelector('#cards');
  // gere os cards com livros.map(...).join('')
}

render();
`,
test:R`const r=fn('render'),L=fn('livros');ok(typeof r==='function','Função render() existe');ok(Array.isArray(L),'Array livros existe');if(!Array.isArray(L)||typeof r!=='function')return;
const box=$('#cards');ok(box.querySelectorAll('article').length===L.length,'Um <article> por livro ('+L.length+')');
ok(box.querySelectorAll('article.lido').length===L.filter(x=>x.lido).length,'Livros lidos têm a classe "lido"');
ok([...box.querySelectorAll('article')].every((a,i)=>a.textContent.includes(L[i].titulo)&&a.textContent.includes(L[i].autor)),'Cada card mostra título e autor');
L.push({titulo:'Teste Automático',autor:'Robô',ano:2026,lido:false});r();ok(box.querySelectorAll('article').length===L.length,'Adicionar ao array + render() cria um card novo, sem duplicar');L.pop();r();
ok(['grid','flex'].includes(cs(box,'display')),'#cards usa grid ou flex');
const ld=$('#cards .lido'),nl=$('#cards article:not(.lido)');ok(ld&&nl&&(cs(ld,'opacity')!==cs(nl,'opacity')||cs(ld,'background-color')!==cs(nl,'background-color')||cs(ld,'border-top-color')!==cs(nl,'border-top-color')),'Card lido tem visual diferente');`},

13:{t:'renderizar() com createElement',files:['html','js'],intro:'Troque innerHTML por createElement + textContent. É mais seguro quando os dados vêm de fora.',
req:['renderizar(lista) limpa o #lista e cria um li por livro','Texto "Título — Autor" com textContent','Livro lido ganha a classe "lido" via classList','Chamar duas vezes não duplica'],
html:R`<h2>Minha lista</h2>
<ul id="lista"></ul>
`,css:'',js:R`const livros = [
  { titulo: 'Dom Casmurro', autor: 'Machado de Assis', lido: true },
  { titulo: 'Vidas Secas', autor: 'Graciliano Ramos', lido: false },
];

function renderizar(lista) {
  const ul = document.querySelector('#lista');
  // 1. limpe o ul
  // 2. para cada livro: document.createElement('li')
  // 3. li.textContent = ...
  // 4. se lido: li.classList.add('lido')
  // 5. ul.append(li)
}

renderizar(livros);
`,
test:R`const r=fn('renderizar');ok(typeof r==='function','Função renderizar existe');if(typeof r!=='function')return;
const ul=$('#lista');const L=[{titulo:'<b>Negrito?</b>',autor:'Ana',lido:true},{titulo:'Outro',autor:'Bia',lido:false}];
r(L);ok(ul.children.length===2,'Cria um <li> por livro');r(L);ok(ul.children.length===2,'Chamar de novo não duplica');
ok(ul.textContent.includes('<b>Negrito?</b>')&&!ul.querySelector('b'),'Usa textContent: "<b>…" aparece como texto, não como HTML');
ok(ul.children[0]&&ul.children[0].classList.contains('lido')&&!ul.children[1].classList.contains('lido'),'Classe "lido" só no livro lido');
ok(ul.children[0]&&ul.children[0].textContent.includes('Ana'),'Mostra o autor');ok(/createElement/.test(__src),'Usa document.createElement');`},

14:{t:'Formulário que adiciona + busca ao vivo',files:['html','css','js'],intro:'Ouça o submit e o input. Nada de recarregar a página.',
req:['No submit do #form-livro: preventDefault, adicionar o livro e chamar renderizar','Limpar os campos depois de adicionar','No input do #busca: mostrar só os livros cujo título ou autor contém o termo','A busca ignora maiúsculas'],
html:R`<form id="form-livro">
  <label for="titulo">Título</label>
  <input id="titulo" required>
  <label for="autor">Autor</label>
  <input id="autor" required>
  <button>Adicionar</button>
</form>

<label for="busca">Buscar</label>
<input id="busca" type="search">
<ul id="lista"></ul>
`,css:R`body { font-family: system-ui, sans-serif; }
form { display: grid; gap: 6px; max-width: 320px; margin-bottom: 16px; }
`,js:R`const livros = [];
const form = document.querySelector('#form-livro');
const busca = document.querySelector('#busca');
const lista = document.querySelector('#lista');

function renderizar() {
  // mostre os livros filtrados pelo termo de busca
}

form.addEventListener('submit', (event) => {
  // ...
});

busca.addEventListener('input', () => {
  // ...
});
`,
test:R`const f=$('#form-livro'),ti=$('#titulo'),au=$('#autor'),ul=$('#lista'),bu=$('#busca');
ti.value='Dom Casmurro';au.value='Machado de Assis';f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));
ok(window.__userPrevented===true,'O submit usa event.preventDefault()');
ok(ul.children.length===1&&ul.textContent.includes('Dom Casmurro'),'Enviar adiciona o livro na lista');ok(ti.value===''&&au.value==='','Os campos são limpos depois de adicionar');
ti.value='Vidas Secas';au.value='Graciliano Ramos';f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));ok(ul.children.length===2,'Um segundo livro também entra');
const vis=()=>[...ul.children].filter(li=>!li.hidden&&cs(li,'display')!=='none');
bu.value='MACHADO';bu.dispatchEvent(new Event('input',{bubbles:true}));ok(vis().length===1,'Buscar "MACHADO" mostra só 1 livro (ignora maiúsculas)');
bu.value='';bu.dispatchEvent(new Event('input',{bubbles:true}));ok(vis().length===2,'Busca vazia mostra todos');`},

15:{t:'Lido e Excluir com delegação',files:['html','css','js'],intro:'A lista já renderiza. Escreva UM listener de clique no #lista que resolva os dois botões. (confirm() não funciona aqui; use no seu projeto real.)',
req:['Um único addEventListener no #lista','Descobrir o botão com event.target.closest("button")','Pegar o id em closest("li").dataset.id','"lido" inverte livro.lido; "excluir" remove do array','Chamar render() no fim'],
html:R`<ul id="lista"></ul>
`,css:R`body { font-family: system-ui, sans-serif; }
.lido span { text-decoration: line-through; opacity: .6; }
li { margin: 6px 0; }
`,js:R`let livros = [
  { id: 'a1', titulo: 'Dom Casmurro', lido: false },
  { id: 'a2', titulo: 'Vidas Secas', lido: true },
  { id: 'a3', titulo: 'O Cortiço', lido: false },
];
const lista = document.querySelector('#lista');

function render() {
  lista.innerHTML = '';
  for (const l of livros) {
    const li = document.createElement('li');
    li.dataset.id = l.id;
    li.className = l.lido ? 'lido' : '';
    li.innerHTML = '<span></span> <button data-acao="lido">Lido</button> <button data-acao="excluir">Excluir</button>';
    li.querySelector('span').textContent = l.titulo;
    lista.append(li);
  }
}
render();

// Seu listener aqui:
`,
test:R`const L=()=>fn('livros');const btn=(id,a)=>$('#lista li[data-id="'+id+'"] button[data-acao="'+a+'"]');
ok(btn('a1','lido'),'A lista foi renderizada');if(!btn('a1','lido'))return;
btn('a1','lido').click();ok(L().find(x=>x.id==='a1').lido===true,'"Lido" marca o livro no array');ok($('#lista li[data-id="a1"]').classList.contains('lido'),'…e a tela é atualizada');
btn('a1','lido').click();ok(L().find(x=>x.id==='a1').lido===false,'Clicar de novo desmarca');
btn('a3','excluir').click();ok(!L().some(x=>x.id==='a3')&&!$('#lista li[data-id="a3"]'),'"Excluir" remove do array e da tela');
$('#lista li[data-id="a2"] span').click();ok(L().length===2,'Clicar fora dos botões não quebra nada');
ok((__src.match(/addEventListener/g)||[]).length===1,'Um único addEventListener (delegação)');`},

16:{t:'salvar() e carregar()',files:['js'],intro:'Aqui o localStorage é simulado e zera a cada execução; no seu projeto ele persiste de verdade.',
req:['salvar(lista) grava JSON na chave "estante"','carregar() devolve o array salvo','carregar() devolve [] se não houver nada','carregar() não quebra com JSON inválido (try/catch)'],
html:'',css:'',js:R`const CHAVE = 'estante';

function salvar(lista) {

}

function carregar() {

}

salvar([{ titulo: 'Dom Casmurro', lido: true }]);
console.log(carregar());
`,
test:R`const s=fn('salvar'),c=fn('carregar');localStorage.clear();
ok(typeof c==='function'&&Array.isArray(c())&&c().length===0,'carregar() devolve [] quando não há nada salvo');
const L=[{titulo:'Dom Casmurro',lido:true}];if(typeof s==='function')s(L);
ok(localStorage.getItem('estante')===JSON.stringify(L),'salvar() grava JSON na chave "estante"');
const back=typeof c==='function'?c():null;ok(Array.isArray(back)&&back[0]&&back[0].titulo==='Dom Casmurro'&&back[0].lido===true,'carregar() devolve o array salvo (JSON.parse)');
ok(back!==L,'carregar() devolve um array novo');
localStorage.setItem('estante','{quebrado');let crash=false,v;try{v=c()}catch(e){crash=true}ok(!crash&&Array.isArray(v),'Com JSON inválido, carregar() devolve [] sem quebrar');`},

17:{t:'Buscar livros com fetch',files:['html','js'],mock:'api',intro:'A Open Library aqui é simulada (a prévia não acessa a internet), mas responde no mesmo formato real. Tente os termos "falha" e "offline" para ver os erros.',
req:['async function buscarLivros(termo) que chama https://openlibrary.org/search.json?q=TERMO','Usa encodeURIComponent no termo','Devolve [{ titulo, autor, ano }] (autor "Desconhecido" se faltar)','Se response.ok for false, lança Error','O botão mostra "Carregando…", depois os resultados ou uma mensagem de erro'],
html:R`<input id="q" placeholder="Ex.: machado" aria-label="Termo de busca">
<button id="buscar">Buscar</button>
<p id="status"></p>
<ul id="resultados"></ul>
`,css:'',js:R`async function buscarLivros(termo) {
  // 1. monte a URL com encodeURIComponent(termo)
  // 2. const resp = await fetch(url)
  // 3. se !resp.ok, lance um Error
  // 4. const dados = await resp.json()
  // 5. devolva dados.docs convertidos para { titulo, autor, ano }
}

document.querySelector('#buscar').addEventListener('click', async () => {
  // mostre "Carregando…", chame buscarLivros e trate erros com try/catch
});
`,
test:R`const b=fn('buscarLivros');ok(typeof b==='function','Função buscarLivros existe');if(typeof b!=='function')return;
const p=b('machado');ok(p instanceof Promise,'buscarLivros é async');let r=[];try{r=await p}catch(e){}
ok(__calls.some(u=>u.includes('openlibrary.org/search.json')&&/q=machado/i.test(u)),'Chama openlibrary.org/search.json?q=...');
ok(Array.isArray(r)&&r.length===2,'"machado" devolve 2 livros');ok(r&&r[0]&&r[0].titulo==='Dom Casmurro'&&r[0].autor==='Machado de Assis'&&r[0].ano===1899,'Cada item vira { titulo, autor, ano }');
let s=[];try{s=await b('sem autor')}catch(e){}ok(s&&s[0]&&s[0].autor==='Desconhecido','Sem autor → "Desconhecido"');
let err=null;try{await b('falha')}catch(e){err=e}ok(err instanceof Error,'Resposta 500 lança Error');
ok(/encodeURIComponent|URLSearchParams/.test(__src),'Usa encodeURIComponent (ou URLSearchParams)');
const btn=$('#buscar'),q=$('#q'),st=$('#status');if(btn&&q&&st){q.value='vidas';btn.click();await sleep(20);ok(/carregando/i.test(st.textContent),'Mostra "Carregando…" durante a busca');await sleep(400);ok($$('#resultados li').length===1,'Mostra os resultados na lista');
q.value='offline';btn.click();await sleep(400);ok(st.textContent.trim().length>0&&!/carregando/i.test(st.textContent),'Sem internet, mostra mensagem de erro');}`},

18:{t:'Regras da Minha Estante',files:['js'],intro:'A lógica do mini-projeto, separada da tela. Funções puras são fáceis de testar.',
req:['paraLivro(doc) → { id: doc.key, titulo, autor (1º autor ou "Desconhecido"), ano (ou null), capa, lido: false, nota: null }','capa = https://covers.openlibrary.org/b/id/COVER-M.jpg, ou null se não houver cover_i','adicionarNaEstante(estante, livro) → novo array; ignora id repetido','avaliar(estante, id, nota) → novo array com a nota; fora de 1–5 lança Error','resumo(estante) → { total, lidos, media } (média das notas com 1 casa, ou null)'],
html:'',css:'',js:R`function paraLivro(doc) {

}

function adicionarNaEstante(estante, livro) {

}

function avaliar(estante, id, nota) {

}

function resumo(estante) {

}
`,
test:R`const p=fn('paraLivro'),a=fn('adicionarNaEstante'),av=fn('avaliar'),rs=fn('resumo');if([p,a,av,rs].some(f=>typeof f!=='function')){ok(false,'As 4 funções existem');return}
const d1={key:'/works/OL1W',title:'Dom Casmurro',author_name:['Machado de Assis','Outro'],first_publish_year:1899,cover_i:123},d2={key:'/works/OL9W',title:'Sem Nada'};
const l1=p(d1),l2=p(d2);ok(l1.id==='/works/OL1W'&&l1.titulo==='Dom Casmurro'&&l1.autor==='Machado de Assis'&&l1.ano===1899,'paraLivro converte id, título, autor e ano');
ok(l1.capa==='https://covers.openlibrary.org/b/id/123-M.jpg'&&l2.capa===null,'Capa montada a partir de cover_i (ou null)');ok(l2.autor==='Desconhecido'&&l2.ano===null&&l1.lido===false&&l1.nota===null,'Valores padrão: "Desconhecido", null, lido false, nota null');
const e0=[];const e1=a(e0,l1);ok(e0.length===0&&e1.length===1,'adicionarNaEstante devolve novo array');const e2=a(e1,l1);ok(e2.length===1,'Não adiciona o mesmo livro duas vezes');const e3=a(e2,l2);
const e4=av(e3,l1.id,5);ok(e4.find(x=>x.id===l1.id).nota===5&&e3.find(x=>x.id===l1.id).nota===null,'avaliar devolve novo array com a nota');
let er=null;try{av(e3,l1.id,7)}catch(x){er=x}ok(er instanceof Error,'Nota 7 lança Error');
const e5=av(e4,l2.id,4).map(x=>x.id===l1.id?{...x,lido:true}:x);const r=rs(e5);ok(r.total===2&&r.lidos===1&&r.media===4.5,'resumo → { total: 2, lidos: 1, media: 4.5 }');ok(rs([]).media===null,'Sem notas, media é null');`},

19:{t:'Listar livros do banco',files:['html','js'],mock:'sb',intro:'O cliente Supabase aqui é simulado: mesmos métodos e o mesmo retorno { data, error }, com 3 livros na tabela "livros".',
req:['listarLivros() faz db.from("livros").select("*")','Ordena por created_at do mais novo para o mais antigo','Se vier error, lança Error com error.message','mostrar() cria um li por livro no #lista'],
html:R`<h2>Minha estante</h2>
<ul id="lista"></ul>
`,css:'',js:DB0+R`
async function listarLivros() {
  // const { data, error } = await db.from('livros')...
}

async function mostrar() {
  const ul = document.querySelector('#lista');
  // chame listarLivros() e crie um <li> por livro
}

mostrar();
`,
test:R`await sleep(150);ok($$('#lista li').length===3,'mostrar() lista os 3 livros na página');const l=fn('listarLivros');if(typeof l!=='function'){ok(false,'Função listarLivros existe');return}
let r=null;try{r=await l()}catch(e){}ok(Array.isArray(r)&&r.length===3,'Devolve os 3 livros da tabela');
ok(Array.isArray(r)&&r.length===3&&r[0].created_at>r[2].created_at,'Ordenado do mais novo para o mais antigo');
ok(__sbLog.some(x=>x.op==='select'&&x.t==='livros'),'Usa db.from("livros").select()');
__sbFail('select');let e=null;try{await l()}catch(x){e=x}ok(e instanceof Error&&/simulado/.test(e.message),'Se o banco devolver error, lança Error com a mensagem dele');`},

20:{t:'Salvar no banco (insert)',files:['js'],mock:'sb',intro:'Valide antes de enviar e devolva o registro criado pelo banco.',
req:['adicionarLivro(livro): se o título estiver vazio, lança Error sem chamar o banco','insert com .select() e devolve o livro criado (com id)','Erro do banco vira Error'],
html:'',css:'',js:DB0+R`
async function adicionarLivro(livro) {

}

adicionarLivro({ titulo: 'Grande Sertão: Veredas', autor: 'Guimarães Rosa', ano: 1956 })
  .then((l) => console.log('criado:', l))
  .catch((e) => console.error(e.message));
`,
test:R`await sleep(150);const a=fn('adicionarLivro');if(typeof a!=='function'){ok(false,'Função adicionarLivro existe');return}
let e=null;const n0=__sbLog.length;try{await a({titulo:'   ',autor:'X'})}catch(x){e=x}ok(e instanceof Error,'Título vazio lança Error');ok(__sbLog.length===n0,'…sem chamar o banco');
let r=null;try{r=await a({titulo:'A Rosa do Povo',autor:'Drummond',ano:1945})}catch(x){}ok(r&&r.id&&r.titulo==='A Rosa do Povo','Devolve o livro criado, com o id do banco');
ok(__sbRows().some(x=>x.titulo==='A Rosa do Povo'),'O livro foi gravado na tabela');ok(__sbLog.some(x=>x.op==='insert'&&x.sel),'Usa .insert(...).select()');
__sbFail('insert');e=null;try{await a({titulo:'Falha'})}catch(x){e=x}ok(e instanceof Error,'Erro do banco vira Error');`},

21:{t:'Update e delete com filtro',files:['js'],mock:'sb',intro:'Ids dos livros na tabela: "l1", "l2" e "l3". O banco tem a regra check (nota entre 1 e 5).',
req:['marcarLido(id, lido) → update com .eq("id", id)','darNota(id, nota) → update; erro do banco vira Error','excluirLivro(id) → delete com .eq("id", id)','Nunca update/delete sem filtro'],
html:'',css:'',js:DB0+R`
async function marcarLido(id, lido) {

}

async function darNota(id, nota) {

}

async function excluirLivro(id) {

}
`,
test:R`const m=fn('marcarLido'),d=fn('darNota'),x=fn('excluirLivro');if([m,d,x].some(f=>typeof f!=='function')){ok(false,'As 3 funções existem');return}
try{await m('l1',true)}catch(e){}ok(__sbRows().find(r=>r.id==='l1').lido===true,'marcarLido grava no banco');
ok(__sbLog.some(r=>r.op==='update'&&r.f.some(f=>f[0]==='id')),'update filtrado com .eq("id", id)');
try{await d('l2',5)}catch(e){}ok(__sbRows().find(r=>r.id==='l2').nota===5,'darNota grava a nota');
let e=null;try{await d('l2',9)}catch(z){e=z}ok(e instanceof Error,'Nota 9 é rejeitada pelo banco e vira Error');ok(__sbRows().find(r=>r.id==='l2').nota===5,'…e a nota anterior continua');
try{await x('l3')}catch(z){}ok(!__sbRows().some(r=>r.id==='l3')&&__sbRows().length===2,'excluirLivro remove só aquela linha');
ok(!__sbLog.some(r=>(r.op==='update'||r.op==='delete')&&!r.f.length),'Nenhum update/delete sem filtro');`},

22:{t:'Login e RLS',files:['js'],mock:'sb-auth',intro:'Banco simulado com RLS ligado: cada livro tem user_id. Contas de teste: ana@teste.com / 123456 e beto@teste.com / abcdef.',
req:['entrar(email, senha) → signInWithPassword; erro vira Error; devolve o user','sair() → signOut','meusLivros() → select("*"): o RLS filtra sozinho','Deslogado, meusLivros() vem vazio'],
html:'',css:'',js:DB0+R`
async function entrar(email, senha) {

}

async function sair() {

}

async function meusLivros() {

}
`,
test:R`const en=fn('entrar'),sa=fn('sair'),me=fn('meusLivros');if([en,sa,me].some(f=>typeof f!=='function')){ok(false,'As 3 funções existem');return}
let m0=null;try{m0=await me()}catch(e){}ok(Array.isArray(m0)&&m0.length===0,'Deslogado: meusLivros() vem vazio (RLS)');
let e=null;try{await en('ana@teste.com','errada')}catch(x){e=x}ok(e instanceof Error,'Senha errada lança Error');
let u=null;try{u=await en('ana@teste.com','123456')}catch(x){}ok(u&&u.email==='ana@teste.com','entrar() devolve o usuário');
let m=[];try{m=await me()}catch(x){}ok(u&&m.length===2&&m.every(x=>x.user_id===u.id),'Ana vê só os 2 livros dela');
try{await sa()}catch(x){}let m2=null;try{m2=await me()}catch(x){}ok(Array.isArray(m2)&&m2.length===0,'Depois de sair(), nada aparece');
try{await en('beto@teste.com','abcdef')}catch(x){}let b=[];try{b=await me()}catch(x){}ok(b.length===2&&u&&b.every(x=>x.user_id!==u.id),'Beto não vê os livros da Ana');`},

23:{t:'Caça aos problemas de acessibilidade',files:['html','css'],intro:'Esta tela funciona, mas exclui quem usa leitor de tela ou teclado. Corrija o HTML e o CSS.',
req:['Topo em header e título em h1','main envolvendo o conteúdo','Toda img com alt (alt="" se for decorativa)','Campo de busca com label ou aria-label','Botões com texto ou aria-label','"Salvar" como button de verdade','Contraste do nome do autor ≥ 4.5:1'],
html:R`<div class="topo">
  <img src="logo.png">
  <span class="titulo">Minha Estante</span>
</div>
<div>
  <input id="busca" placeholder="Buscar livro">
  <button><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>
  <div class="card">
    <img src="capa.jpg">
    <b>Dom Casmurro</b>
    <span class="autor">Machado de Assis</span>
  </div>
  <div class="botao" onclick="console.log('salvo')">Salvar</div>
</div>
`,css:R`body { font-family: system-ui, sans-serif; }
.titulo { font-size: 32px; font-weight: bold; }
.autor { color: #bbb; }
.botao { display: inline-block; padding: 8px 16px; background: #111; color: #fff; cursor: pointer; }
`,js:'',
test:R`ok($('header'),'Topo virou <header>');ok($('h1')&&/Minha Estante/.test($('h1').textContent),'Título principal em <h1>');ok($('main'),'Conteúdo em <main>');
ok($$('img').every(i=>i.hasAttribute('alt')),'Toda <img> tem alt');
const inp=$('#busca');ok(inp&&($('label[for="busca"]')||(inp.getAttribute('aria-label')||'').trim()),'Busca com <label> ou aria-label');
ok($$('button').length&&$$('button').every(b=>b.textContent.trim()||(b.getAttribute('aria-label')||'').trim()),'Todo botão tem texto ou aria-label');
ok($$('button').some(b=>/salvar/i.test(b.textContent))&&!$$('div,span').some(x=>/^salvar$/i.test(x.textContent.trim())),'"Salvar" é um <button>');
const L=c=>{const v=c.match(/[\d.]+/g).slice(0,3).map(n=>{n/=255;return n<=.03928?n/12.92:((n+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const el=$$('body *').filter(x=>x.children.length===0&&/Machado de Assis/.test(x.textContent))[0];
if(el){let bg='rgb(255, 255, 255)',p=el;while(p){const b=cs(p,'background-color');if(b&&b!=='rgba(0, 0, 0, 0)'){bg=b;break}p=p.parentElement}const a=L(cs(el,'color')),b=L(bg);const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);ok(ratio>=4.5,'Contraste do autor ≥ 4.5:1 (agora: '+ratio.toFixed(1)+':1)')}else ok(false,'Mantenha o nome do autor na tela');`},

24:{t:'Estados da interface',files:['html','css','js'],intro:'Um app profissional mostra algo útil em todo momento: carregando, erro, vazio e com dados.',
req:['renderEstado({ status: "carregando" }) → "Carregando…"','status "erro" → p.erro com role="alert", a mensagem e um button#tentar','status "ok" sem livros → "Sua estante está vazia"','status "ok" com livros → ul com um li por título','Cada chamada substitui o estado anterior'],
html:R`<div id="app"></div>
`,css:'',js:R`function renderEstado(estado) {
  const app = document.querySelector('#app');

}

renderEstado({ status: 'carregando' });
setTimeout(() => renderEstado({ status: 'ok', livros: [{ titulo: 'Dom Casmurro' }] }), 800);
`,
test:R`const r=fn('renderEstado');if(typeof r!=='function'){ok(false,'Função renderEstado existe');return}const app=$('#app');
r({status:'carregando'});ok(/carregando/i.test(app.textContent),'Estado carregando');
r({status:'erro',mensagem:'Sem conexão'});const pe=app.querySelector('p.erro');ok(pe&&pe.textContent.includes('Sem conexão'),'Erro em p.erro com a mensagem');ok(pe&&pe.getAttribute('role')==='alert','Erro com role="alert"');ok(app.querySelector('button#tentar'),'Botão "Tentar de novo" (#tentar)');ok(!/carregando/i.test(app.textContent),'O estado anterior some');
r({status:'ok',livros:[]});ok(/estante está vazia/i.test(app.textContent),'Estante vazia');
r({status:'ok',livros:[{titulo:'A'},{titulo:'B'}]});ok(app.querySelectorAll('ul li').length===2&&!/vazia/i.test(app.textContent),'Lista com um <li> por livro');`},

livre:{t:'Playground livre',files:['html','css','js'],intro:'Espaço livre para experimentar, refazer exercícios ou trabalhar no desafio extra que o mentor passar.',req:[],
html:R`<h1>Olá, mundo!</h1>
`,css:R`body { font-family: system-ui, sans-serif; }
`,js:R`console.log('Bora codar!');
`}
};
