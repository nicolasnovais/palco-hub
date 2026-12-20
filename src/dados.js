/* Edição pública: identidade, textos e dados de exemplo. Tudo aqui é fictício. */
const APP={pub:true,imgs:['p1','p2','p3','p4','p5','p6'],name:'Palco Hub',handle:'@seuperfil',people:['Apresentação','Apoio'],segs:['all','fit','fila'],lede:{}};
const base=[];
const SETUP=['Celular 100% e carregador do lado','Não perturbe ligado','Internet testada com um vídeo de 10 segundos','Câmera na altura dos olhos','Luz na frente do rosto','Fundo limpo','Água por perto','Produtos na ordem da fila','Preços conferidos na vitrine da live','Título e capa escolhidos'];
const POSTS=['1 vídeo curto com produto marcado','1 Reels','1 Story com o link'];
const THEMES=['Recap e perguntas','Achado da semana','Teste ao vivo: funciona?','Abrindo a caixa','Dois produtos, qual você leva?','Bastidores e convite para a live','Review depois de uma semana de uso'];
const HOOKS=['Eu não esperava isso por R$ [preço].','Comprei para ver se funciona mesmo.','Testei por uma semana. Olha como ficou.','Se você tem [problema], para aqui.','Três achados que custam menos que um lanche.','Vocês pediram, eu testei.'];
const OBJ=[['Tá caro','Divida o preço pelo número de usos ou de peças do kit.'],['É original?','Mostre o nome da loja e a nota do produto. Só confirme o que você conferiu.'],['Serve em mim?','Leia a tabela de medidas do anúncio. Não chute tamanho.'],['Chega quando?','O prazo aparece no app pelo CEP, antes de pagar.'],['Funciona mesmo?','Conte o que você viu ao usar. Não prometa resultado.'],['E se eu não gostar?','Mostre onde fica a opção de devolução no pedido.']];
const GIRO={nome:'Giro de produtos',blocos:[
{t:'0 – 5 min',h:'Abertura com preço',p:'Diga o produto mais barato e o preço nos primeiros 15 segundos. Quem passa decide rápido.',frases:['Hoje tem achado a partir de R$ [preço]. Fica que eu testo todos aqui.']},
{t:'5 – 45 min',h:'Giro 1: fila inteira',p:'Cerca de 8 minutos por produto, na ordem da fila.',ul:['Frase de abertura','Demonstração na câmera','Preço e número do produto na sacolinha','Duas perguntas do chat']},
{t:'45 – 55 min',h:'Chat escolhe',p:'Coloque dois produtos lado a lado e peça voto.',frases:['Comenta 1 ou 2: qual eu mostro de novo?']},
{t:'55 – 95 min',h:'Giro 2: ordem trocada',p:'O público já mudou. Comece pelo mais vendido, com outra demonstração.'},
{t:'95 – 120 min',h:'Só os 2 campeões',p:'Olhe o contador e insista nos dois que mais venderam.'},
{t:'120 min +',h:'Encerramento',p:'Agradeça, diga o horário da próxima live e peça para seguir.'}]};
const ROTEIROS=[
{nome:'Perguntas e respostas',blocos:[
{t:'0 – 10 min',h:'Abertura',p:'Explique que hoje o chat manda: cada pergunta puxa uma resposta ou um produto.'},
{t:'10 – 70 min',h:'Ciclo de perguntas',p:'Leia, responda e mostre o produto na hora, se fizer sentido.',frases:['Manda sua dúvida que eu leio e respondo agora.']},
{t:'70 – 90 min',h:'Melhor pergunta',p:'Escolha a melhor pergunta da live e responda com uma demonstração completa.'},
{t:'90 min +',h:'Fechamento',p:'Recapitule as melhores perguntas e avise o horário da próxima live.'}]},
{nome:'Unboxing ao vivo',blocos:[
{t:'0 – 10 min',h:'Abertura',p:'Mostre as caixas fechadas e diga o que vai abrir primeiro.'},
{t:'10 – 40 min',h:'Abre o produto 1',p:'Reação sincera: acabamento, textura, primeira impressão.'},
{t:'40 – 70 min',h:'Teste na hora',p:'Use o produto ao vivo e narre o que está vendo.',frases:['Vamos ver juntos se isso funciona.']},
{t:'70 min +',h:'Comparação e fechamento',p:'Coloque os produtos lado a lado e diga para quem cada um serve.'}]},
{nome:'Live com marca',blocos:[
{t:'0 – 5 min',h:'Abertura e aviso de publi',p:'Diga que a live é uma parceria paga e apresente a marca.',frases:['Essa live é uma parceria com a [marca].']},
{t:'5 – 35 min',h:'Demonstração principal',p:'Siga os pontos do briefing com as suas palavras.'},
{t:'35 – 55 min',h:'Perguntas sobre a marca',p:'Responda só o que você conferiu. Anote o resto para a marca responder.'},
{t:'55 min +',h:'Cupom e fechamento',p:'Repita o cupom, a validade real e onde comprar.'}]}];

/* Dados de exemplo, criados na primeira visita. */
function SEED(){
  const now=new Date(), at=(d,h=20)=>new Date(now.getFullYear(),now.getMonth(),now.getDate()-d,h).getTime(), key=d=>ymd(new Date(at(d)));
  const p=[['p1','Sérum facial 30 ml','Marca Aurora',39.9,15,4200,60,'drop','live',1,'Duas gotas e olha a textura na luz.','Aplique no dorso da mão, bem perto da câmera.'],
  ['p2','Luminária de mesa dobrável','Casa Clara',54.9,12,3100,35,'lamp','live',2,'Minha mesa antes e depois dessa luz.','Apague a luz do quarto e ligue os três níveis.'],
  ['p3','Camiseta básica de algodão','Ateliê Norte',34.9,10,2750,50,'shirt','live',3,'A básica que não fica transparente.','Coloque a mão por dentro do tecido e mostre a costura.'],
  ['p4','Caneca térmica 350 ml','Casa Clara',29.9,14,2300,40,'cup','live',4,'Café quente até o fim da live. Vamos testar?','Encha no começo e meça de novo no encerramento.'],
  ['p5','Kit com 8 pincéis','Marca Aurora',44.9,18,1900,70,'brush','live',5,'Oito pincéis e eu vou usar todos agora.','Faça meio rosto e compare os dois lados.'],
  ['p6','Suporte de celular para live','TecFácil',24.9,12,1500,55,'phone','pedida',0,'O suporte que eu uso nesta live.','Gire na vertical e mostre que não balança.']];
  const products=Object.fromEntries(p.map(([id,name,brand,price,lo,s7,live,ico,status,o,hook,demo])=>[id,{name,brand,price,max:price,lo,hi:lo,s7,live,ico,status,hook,demo,...(o?{ord:o,fit:o}:{})}]));
  const L=[[1,[5,3,4,2,3],118],[3,[4,2,2,3,2],95],[5,[3,4,1,2,1],102],[8,[2,2,3,1,2],88],[11,[3,1,2,2,1],90],[15,[1,2,1,2,1],75],[20,[2,1,1,1,0],60]], goals=[14,13,13,12,10,8,6];
  const lives=Object.fromEntries(L.map(([d,q,min],n)=>{const items=q.map((x,i)=>({id:p[i][0],name:p[i][1],q:x,price:p[i][3],c:+(p[i][3]*p[i][4]/100).toFixed(4)})).filter(i=>i.q),units=items.reduce((a,i)=>a+i.q,0),s=k=>+items.reduce((a,i)=>a+i.q*i[k],0).toFixed(2);return ['ex-'+n,{ts:at(d),units,items,goal:goals[n],hit:units>=goals[n],min,revenue:s('price'),commission:s('c'),obs:n?'':'O sérum vendeu mais depois do teste na mão.'}]}));
  const deals={d1:{brand:'Marca Aurora',what:'1 Reels e 3 Stories',ch:'Instagram',value:1200,due:key(-3),st:'producao',note:'Mostrar a textura nos primeiros 3 segundos.'},d2:{brand:'Casa Clara',what:'Live de 1 hora',ch:'Live',value:1800,due:key(-9),st:'fechada'},d3:{brand:'TecFácil',what:'2 vídeos curtos',ch:'TikTok',value:900,due:key(-14),st:'conversa'},d4:{brand:'Ateliê Norte',what:'1 vídeo com provador',ch:'TikTok',value:750,due:key(6),st:'publicada',paid:true,paidAt:now.getTime()}};
  const tasks={t1:{t:'Pedir amostra do suporte de celular',who:'Apoio',done:false,ts:at(1)},t2:{t:'Enviar roteiro do Reels para aprovação',who:'Apresentação',done:false,ts:at(1)},t3:{t:'Separar os produtos da fila',who:'Apoio',done:true,ts:at(2)}};
  const content={c1:{date:key(0),kind:'TikTok',title:'Teste do sérum em 15 segundos',pid:'p1',done:true},c2:{date:key(-1),kind:'Reels',title:'Mesa arrumada: antes e depois',pid:'p2',done:false},c3:{date:key(-2),kind:'Story',title:'Enquete: qual produto abre a live?',pid:'',done:false}};
  return {products,lives,deals,tasks,content,session:{},days:{[ymd()]:{setup:{0:true,1:true,2:true,3:true},posts:{0:true}}},config:{app:{demo:true,name:'Palco Hub',handle:'@seuperfil',people:['Apresentação','Apoio'],month:3000,goal:{meta:14,ts:at(2)},kit:{niche:'casa, beleza e achados',tt:48200,ig:21500,views:12400,aud:180,pv:600,pl:1500,mail:'contato@exemplo.com'}}}};
}
