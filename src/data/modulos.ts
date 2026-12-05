export type Ciclo = 1 | 2

export type Modulo = {
  slug: string
  titulo: string
  ciclo: Ciclo
  posicao: number
  paginas: number
  capa: string
  urlEditora: string
  descricao: string
  temas?: string[]
}

export const modulos: Modulo[] = [
  {
    "slug": "bibliologia",
    "titulo": "Bibliologia",
    "ciclo": 1,
    "posicao": 1,
    "paginas": 192,
    "capa": "ciclo-1-01-bibliologia",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-bibliologia/",
    "descricao": "Trata de assuntos relacionados à Bíblia – livro sagrado que é a base confiável da Teologia. O conteúdo desta disciplina leva o aluno a uma melhor compreensão das Sagradas Escrituras, como a Palavra de Deus revelada ao homem. Os temas abordados são:",
    "temas": [
      "Características sobrenaturais da Bíblia; A formação do cânon bíblico;",
      "Os períodos do AT e do NT;",
      "Os livros do AT e do NT, e seus respectivos autores e temas."
    ]
  },
  {
    "slug": "o-pentateuco",
    "titulo": "O Pentateuco",
    "ciclo": 1,
    "posicao": 2,
    "paginas": 192,
    "capa": "ciclo-1-02-o-pentateuco",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-o-pentateuco/",
    "descricao": "Nesta disciplina, o aluno estuda sobre a origem do Universo, do homem e de tudo o mais que Deus criou; a queda do homem; o Dilúvio e suas consequências; o surgimento do povo escolhido de Deus; a vida e a missão de José apresentado como um tipo de Cristo; a saída dos israelitas do Egito sob a liderança de Moisés; as instruções e leis que norteariam a vida do povo de Deus; e o culto religioso dos hebreus."
  },
  {
    "slug": "os-livros-historicos",
    "titulo": "Os Livros Históricos",
    "ciclo": 1,
    "posicao": 3,
    "paginas": 192,
    "capa": "ciclo-1-03-os-livros-historicos",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-os-livros-historicos/",
    "descricao": "Esta coleção de 12 obras registra 1.000 anos de história da nação de Israel que vão desde sua entrada na Terra Prometida até o seu retorno do cativeiro. Nesta disciplina, o aluno estuda temas fascinantes como: a conquista de Canaã, o período dos Juízes, o Reino unido sob a monarquia de Saul, Davi e Salomão, o Reino dividido, os 70 anos do cativeiro babilônico e o retorno dos israelitas à sua terra natal."
  },
  {
    "slug": "os-livros-poeticos",
    "titulo": "Os Livros Poéticos",
    "ciclo": 1,
    "posicao": 4,
    "paginas": 160,
    "capa": "ciclo-1-04-os-livros-poeticos",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-os-livros-poeticos/",
    "descricao": "Aborda cinco livros bíblicos do AT que também dividem-se em: Livros Devocionais (Jó, Salmos e Cantares) e Livros Didáticos (Provérbios e Eclesiastes), sendo que há ainda uma classificação para os livros de Jó, Provérbios e Eclesiastes como Livros de Sabedoria. Essas produções literárias bíblicas destacam questões relacionadas ao dia a dia da vida com Deus para uma caminhada vitoriosa de fé."
  },
  {
    "slug": "os-livros-profeticos-i",
    "titulo": "Os Livros Proféticos I",
    "ciclo": 1,
    "posicao": 5,
    "paginas": 184,
    "capa": "ciclo-1-05-os-livros-profeticos-i",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-os-livros-profeticos-i/",
    "descricao": "Os três “Profetas Maiores” estudados nesta matéria (Isaías, Jeremias e Ezequiel) tratam sobre: mensagens de santidade e juízo iminente do Senhor; falam não só de juízo e condenação, mas de esperança, anunciando a substituição da antiga aliança por uma firmada em novas bases de intimidade; apresentam duras mensagens de juízo a Israel e às demais nações, e de grande restauração de Israel por meio de um Remanescente Fiel."
  },
  {
    "slug": "os-livros-profeticos-ii",
    "titulo": "Os Livros Proféticos II",
    "ciclo": 1,
    "posicao": 6,
    "paginas": 192,
    "capa": "ciclo-1-06-os-livros-profeticos-ii",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-os-livros-profeticos-ii/",
    "descricao": "Os doze Profetas Menores estudados nesta disciplina compõem a última seção do AT. O aluno verá que este conjunto de livros proféticos representa raras pérolas da vasta literatura veterotestamentária, e seu conteúdo é recheado de termos como: o Dia do Senhor; o justo viverá pela fé; e a justiça de Deus, dentre outros, sendo extremamente profundo e relevante no estudo da história do povo de Deus."
  },
  {
    "slug": "os-evangelhos",
    "titulo": "Os Evangelhos",
    "ciclo": 1,
    "posicao": 7,
    "paginas": 204,
    "capa": "ciclo-1-07-os-evangelhos",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-os-evangelhos/",
    "descricao": "Esta matéria leva o aluno a viajar pelo tempo em que Jesus esteve exercendo o seu ministério na terra. Os quatro Evangelhos registram muito do que Cristo fez e ensinou enquanto esteve com Seus discípulos, como, por exemplo, os milagres que Ele operou, a forma como nos ensinou a orar, as lições que nos deixou, as curas que realizou e Suas palavras de ânimo para que vencêssemos nossas lutas diárias."
  },
  {
    "slug": "o-livro-de-atos",
    "titulo": "O Livro de Atos",
    "ciclo": 1,
    "posicao": 8,
    "paginas": 156,
    "capa": "ciclo-1-08-o-livro-de-atos",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-o-livro-de-atos/",
    "descricao": "A segunda obra literária escrita pelo Dr. Lucas tem como objetivo retratar o cumprimento da profecia sobre a descida do Espírito Santo e a capacitação dos discípulos de Cristo para testemunhar das boas novas da salvação. O aluno estuda nesta disciplina sobre o surgimento da Igreja, seus primeiros desafios, as expedições missionárias iniciais, e o avanço de um povo que crescia e se multiplicava por várias regiões do mundo de então."
  },
  {
    "slug": "as-epistolas-paulinas-i",
    "titulo": "As Epístolas Paulinas I",
    "ciclo": 1,
    "posicao": 9,
    "paginas": 160,
    "capa": "ciclo-1-09-as-epistolas-paulinas-i",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-as-epistolas-paulinas-i/",
    "descricao": "O aluno estuda sobre a justiça de Deus, a fé centralizada em Cristo, questões do pecados e a Lei, o plano divino para judeus e gentios, a justificação pela fé com foco no combate do ensino dos judaizantes; e a salvação pela graça, mediante a fé. Romanos e Gálatas se constituem no grande tratado teológico de Paulo, onde o apóstolo trabalha temas como: a justificação do crente pela fé e a liberdade em Cristo."
  },
  {
    "slug": "as-epistolas-paulinas-ii",
    "titulo": "As Epístolas Paulinas II",
    "ciclo": 1,
    "posicao": 10,
    "paginas": 176,
    "capa": "ciclo-1-10-as-epistolas-paulinas-ii",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-as-epistolas-paulinas-ii/",
    "descricao": "1 e 2 Coríntios são grandes intervenções de Paulo para corrigir práticas equivocadas em uma igreja local. Assim, esta disciplina trata sobre questões relacionadas a desvios comportamentais, problemas conjugais, questões de imoralidade, mau uso dos dons espirituais, e o sofrimento do apóstolo no exercício de suas atividades, dando ênfase à revelação do Evangelho que recebeu diretamente de Cristo."
  },
  {
    "slug": "as-epistolas-paulinas-iii",
    "titulo": "As Epístolas Paulinas III",
    "ciclo": 1,
    "posicao": 11,
    "paginas": 192,
    "capa": "ciclo-1-11-as-epistolas-paulinas-iii",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-as-epistolas-paulinas-iii/",
    "descricao": "Fala sobre o maior tratado eclesiológico do NT, destacando: a edificação do corpo de Cristo; atitudes de gratidão; compêndios de Cristologia; a segunda vinda de Cristo e a manifestação do Anticristo; o combate aos falsos ensinos; e, por fim, estímulo ao amor cristão e ao perdão. As epístolas estudadas nesta disciplina revelam muito da vontade de Deus para a vida do crente, de seus líderes e da igreja."
  },
  {
    "slug": "a-epistola-aos-hebreus",
    "titulo": "A Epístola aos Hebreus",
    "ciclo": 1,
    "posicao": 12,
    "paginas": 168,
    "capa": "ciclo-1-12-a-epistola-aos-hebreus",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-a-epistola-aos-hebreus/",
    "descricao": "Esta é uma carta profunda e confrontadora. Seu conteúdo é diferenciado, destacando a superioridade de Cristo em Seu sacerdócio e o confronto da mentalidade daqueles que estavam abandonando a vida cristã para se voltarem às práticas vazias do Judaísmo. A carta serve como ponte entre o AT e o NT, bem como a melhor base para a compreensão do Livro de Levítico e vice-versa."
  },
  {
    "slug": "as-epistolas-gerais",
    "titulo": "As Epístolas Gerais",
    "ciclo": 1,
    "posicao": 13,
    "paginas": 192,
    "capa": "ciclo-1-13-as-epistolas-gerais",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-as-epistolas-gerais/",
    "descricao": "Trata sobre instruções para o viver cristão diário; encorajamento para se enfrentar os desafios da vida; estímulo para viver como verdadeiros discípulos de Cristo; conceito de juízo e da necessidade de se combater os falsos ensinos e heresias; a importância da hospitalidade; o combate à arrogância espiritual; e o estímulo para que os crentes permaneçam firmes na fé, entre outros assuntos."
  },
  {
    "slug": "os-livros-escatologicos",
    "titulo": "Os Livros Escatológicos",
    "ciclo": 1,
    "posicao": 14,
    "paginas": 208,
    "capa": "ciclo-1-14-os-livros-escatologicos",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-os-livros-escatologicos/",
    "descricao": "Aborda os livros Daniel e Apocalipse, destacando pontos fascinantes como: os sonhos de Nabucodonosor; as visões de Daniel sobre o presente e o futuro; as cartas às sete igrejas da Ásia; a visão dos selos e das trombetas; o embate de Deus e Cristo contra Satanás; as profecias sobre a vinda de Cristo, incluindo os fatos que antecederão e sucederão tal evento; e os novos céus e a nova terra."
  },
  {
    "slug": "historia-eclesiastica-i",
    "titulo": "História Eclesiástica I",
    "ciclo": 1,
    "posicao": 15,
    "paginas": 200,
    "capa": "ciclo-1-15-historia-eclesiastica-i",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-historia-eclesiastica-i/",
    "descricao": "Contempla apenas a primeira parte do estudo (a segunda parte é estudada no Ciclo II), abrangendo desde o Pentecostes até a Reforma. Apresenta pontos como: as primeiras perseguições aos cristãos; as condições sociais e políticas da época; o surgimento dos movimentos heréticos; os chamados “Pais da Igreja”; os dias de Constantino; a Idade Média; e, finalmente, a Reforma Protestante iniciada por Martinho Lutero."
  },
  {
    "slug": "homiletica",
    "titulo": "Homilética",
    "ciclo": 1,
    "posicao": 16,
    "paginas": 168,
    "capa": "ciclo-1-16-homiletica",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-homiletica/",
    "descricao": "Trata sobre o significado da Homilética e suas principais regras; e mais: os fundamentos de um sermão e seus diferentes estilos; como preparar um sermão; como elaborar um tema para a mensagem; subsídios para a apresentação do sermão etc. Este assunto é importante para uma boa apresentação e uma comunicação eficaz entre o pregador e os ouvintes da Palavra de Deus."
  },
  {
    "slug": "religioes-mundiais",
    "titulo": "Religiões Mundiais",
    "ciclo": 1,
    "posicao": 17,
    "paginas": 176,
    "capa": "ciclo-1-17-religioes-mundiais",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-religioes-mundiais/",
    "descricao": "A origem e a história das principais religiões mundiais, bem como as refutações bíblicas são trabalhadas nesta disciplina, além dos pontos mais importantes do que pregam os maiores grupos religiosos, como: Catolicismo, Judaísmo, Islamismo, Budismo, Hinduísmo e Espiritismo. Com subsídios extraídos diretamente das Sagradas Escrituras é perfeitamente possível combater as práticas contrárias à Palavra de Deus."
  },
  {
    "slug": "evangelismo-missoes",
    "titulo": "Evangelismo & Missões",
    "ciclo": 1,
    "posicao": 18,
    "paginas": 192,
    "capa": "ciclo-1-18-evangelismo-missoes",
    "urlEditora": "https://sapalavra.com.br/ciclo-i-evangelismo-missoes/",
    "descricao": "Evangelização é o objetivo principal da Igreja na terra. Não há como pensar em outra atividade da Igreja sem, antes, cumprir o “ide” de Jesus. Nesta disciplina, o aluno estuda sobre a teologia do evangelismo, os motivos para se evangelizar e o evangelizador; a comunicação do Evangelho; métodos de evangelismo e a integração na igreja; evangelismo a distância e outros assuntos relacionados a essa nobre tarefa da Igreja."
  },
  {
    "slug": "teologia-biblica",
    "titulo": "Teologia Bíblica",
    "ciclo": 2,
    "posicao": 1,
    "paginas": 232,
    "capa": "ciclo-2-01-teologia-biblica",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-teologia-biblica/",
    "descricao": "Tem como objetivo levar o aluno a enxergar e entender as Sagradas Escrituras (AT & NT) como uma grande, única e abrangente narrativa revelada progressivamente por Deus, que contempla todas as dimensões da realidade e que conta a verdadeira história do nosso mundo. Isso é feito a partir dos tradicionais pilares da Teologia Bíblica, a saber: Criação, Queda, Redenção e Glorificação. O estudo desta disciplina ajudará o aluno a observar a nossa história na história de Deus, que começa em Gênesis, com céu e terra, e termina em Apocalipse, com novo céu e nova terra."
  },
  {
    "slug": "teontologia",
    "titulo": "Teontologia",
    "ciclo": 2,
    "posicao": 2,
    "paginas": 232,
    "capa": "ciclo-2-02-teontologia",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-teontologia/",
    "descricao": "Trata sobre Teontologia e Angelologia como duas importantes disciplinas da Teologia Sistemática. Teontologia fala sobre Deus a partir de Sua revelação (geral e específica), como veremos nas primeiras oito lições. As duas últimas lições tratam sobre Angelologia, i.e., o estudo dos anjos, como um assunto teológico distinto. A produção deste manual se baseou nas fontes de bons e grandes teólogos que por muitos anos têm trabalhado temas como os atributos de Deus, a Trindade e os anjos. Também foi de grande utilidade a Declaração de Fé das Assembleias de Deus no Brasil, que produziu uma síntese daquilo que os pentecostais clássicos defendem há mais de 100 anos."
  },
  {
    "slug": "cristologia",
    "titulo": "Cristologia",
    "ciclo": 2,
    "posicao": 3,
    "paginas": 220,
    "capa": "ciclo-2-03-cristologia",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-cristologia/",
    "descricao": "Trata sobre o estudo da Pessoa e da Obra de Cristo, doutrinas fundamentais da Teologia Sistemática subdividida em duas partes: a Pessoa de Cristo (quem Ele é, i.e., o Seu Ser) e a Obra de Cristo (Sua função, ou seja, o que Ele faz). Estudar a Doutrina de Cristo é mais que fascinante; ao adentrarmos as páginas das Sagradas Escrituras, estaremos nos deparando com o Sagrado e Eterno. O estudo desta disciplina mostra a preexistência de Cristo, o cumprimento das promessas bíblicas em Sua encarnação, a Sua dupla natureza (divina e humana), Sua vida e missão, Sua morte, ressurreição e ascensão, Seus ofícios, Seu ministério intercessório e, finalmente, as fases da Sua segunda vinda à terra."
  },
  {
    "slug": "pneumatologia",
    "titulo": "Pneumatologia",
    "ciclo": 2,
    "posicao": 4,
    "paginas": 224,
    "capa": "ciclo-2-04-pneumatologia",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-pneumatologia/",
    "descricao": "Objetiva apresentar a compreensão bíblica sobre o Espírito Santo por meio da Teologia Pentecostal Clássica. Desde Suas manifestações no AT, Sua Deidade, Suas representações e obras, a questão do Batismo no Espírito Santo, os dons espirituais, o poder para vencer o mal, entre outras abordagens. Nenhuma delas visa ser exaustiva, mas têm como finalidade proporcionar um caminho sólido para o aluno prosseguir em seus estudos. Há uma abundância de referências que ajudarão, de forma sadia, em suas pesquisas. Obviamente, os assuntos basilares para os pentecostais, como, por exemplo, o Batismo no Espírito Santo e os dons, entre outros, estão elaborados de acordo com a perspectiva da Teologia Pentecostal Clássica."
  },
  {
    "slug": "etica-crista",
    "titulo": "Ética Cristã",
    "ciclo": 2,
    "posicao": 5,
    "paginas": 200,
    "capa": "ciclo-2-05-etica-crista",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-etica-crista/",
    "descricao": "Apresenta uma tripla abordagem: teológica, histórica e filosófica sob a perspectiva de filósofos cristãos. O objetivo é fornecer ao aluno maior profundidade em cada tema e argumentos sólidos para viver a vida cristã, bem como uma compreensão dos princípios morais do AT, que norteavam a conduta do povo hebreu pela Torá, e do NT através dos exemplos deixados por Cristo diante dos conflitos éticos de Seu tempo. Esses exemplos são a base da conduta individual e coletiva do cristão, tanto na liderança do ministério como em questões cotidianas. Aborda também a problemática da ética cristã entre arminianos e calvinistas, visando ao aprofundamento da relação entre soberania de Deus e responsabilidade humana, além de reflexões sobre Determinismo e Livre-Arbítrio."
  },
  {
    "slug": "antropologia-e-hamartiologia",
    "titulo": "Antropologia e Hamartiologia",
    "ciclo": 2,
    "posicao": 6,
    "paginas": 224,
    "capa": "ciclo-2-06-antropologia-e-hamartiologia",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-antropologia-e-hamartiologia/",
    "descricao": "Discorre sobre o homem e o pecado, dentro da Teologia Sistemática, pela iluminação do Espírito Santo, através da Palavra de Deus, pois as teorias dos antropólogos e demais estudiosos não têm sido capazes de explicar suficientemente sua natureza, origem e propósito, nem sobre o problema do mal que assola a humanidade desde o princípio. A resposta para as perguntas sobre estes assuntos pode ser conhecida por todos aqueles que buscam e estudam com humildade e dedicação. Esta é a proposta: empenhar o tempo, a mente e o coração para entender e ser capaz de explicar a origem do homem, sua natureza e propósito, bem como dar a resposta devida para o problema do mal, a que as Sagradas Escrituras chamam de pecado."
  },
  {
    "slug": "hermeneutica-biblica",
    "titulo": "Hermenêutica Bíblica",
    "ciclo": 2,
    "posicao": 7,
    "paginas": 240,
    "capa": "ciclo-2-07-hermeneutica-biblica",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-hermeneutica-biblica/",
    "descricao": "Neste manual de Hermenêutica Bíblica, serão abordados alguns princípios gerais e especiais de interpretação e apresentados recursos e ferramentas que serão muito úteis para o estudante de Teologia. O aluno também verá etapas de um estudo bíblico e os quatro tipos mais comuns de abordagem, que lhe serão fundamentais durante sua pesquisa. As lições finais do manual têm um cunho mais apologético, catalogando alguns dos argumentos utilizados pelos que são céticos quanto à confiabilidade da Bíblia e dando um alerta sobre as hermenêuticas tendenciosas em suas interpretações da Palavra de Deus, para que o aluno possa ficar sempre atento."
  },
  {
    "slug": "soteriologia",
    "titulo": "Soteriologia",
    "ciclo": 2,
    "posicao": 8,
    "paginas": 204,
    "capa": "ciclo-2-08-soteriologia",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-soteriologia/",
    "descricao": "Destaca a doutrina-chave da Bíblia, a Salvação, apresentando sua origem e alcance, a origem do pecado e a liberdade humana, fé e arrependimento, os três estágios da salvação, sua exclusividade, as bases bíblicas que certificam essa exclusividade, e seus efeitos sobre os salvos, os perdidos e os infantes. Esta disciplina trabalha também a questão da apostasia e a perda da salvação, terminando com vislumbres sobre os salvos e a vida eterna. O conteúdo desta matéria está elaborado dentro da perspectiva da Teologia Pentecostal Clássica, esboçada na Declaração de Fé das Assembleias de Deus que é comparada, em alguns pontos, com a Soteriologia em Armínio."
  },
  {
    "slug": "eclesiologia",
    "titulo": "Eclesiologia",
    "ciclo": 2,
    "posicao": 9,
    "paginas": 224,
    "capa": "ciclo-2-09-eclesiologia",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-eclesiologia/",
    "descricao": "Trata sobre a Igreja de Cristo, um dos temas da Teologia Sistemática. Nesta disciplina, a Eclesiologia é abordada de modo simples e bíblico, porém aprofundando-se nos temas propostos em cada lição. O aluno estudará sobre a definição e a origem da Igreja, como ela é apresentada nos livros do NT, a Igreja como corpo e organização de Cristo, a Igreja e os seus membros, além de temas fascinantes como o governo e a liderança espiritual da Igreja, a missão e as ordenanças da Igreja, seu papel social, bem como os desafios que ela enfrenta até os dias hodiernos. E, na última lição deste manual, o aluno estudará, de forma sucinta, sobre como a Igreja de Deus é apresentada na Escatologia Bíblica."
  },
  {
    "slug": "historia-eclesiastica-ii",
    "titulo": "História Eclesiástica II",
    "ciclo": 2,
    "posicao": 10,
    "paginas": 232,
    "capa": "ciclo-2-10-historia-eclesiastica-ii",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-historia-eclesiastica-ii/",
    "descricao": "História Eclesiástica é uma disciplina que estuda o estabelecimento e o caminhar da Igreja, especificamente após a ressurreição de Cristo. Neste segundo manual sobre o tema, é dada continuidade à análise da Reforma Protestante e aos eventos e caminhos que sucederam o movimento do Século XVI, até chegarmos aos segmentos cristãos da atualidade. Maior ênfase é dada aos desdobramentos da igreja protestante e evangélica, embora sejam mencionados fatos ligados a outras vertentes cristãs. Ao término deste estudo, o aluno deverá ter uma compreensão clara sobre o mover de Deus na História, utilizando gente imperfeita para o cumprimento dos Seus grandes e nobres propósitos."
  },
  {
    "slug": "missiologia",
    "titulo": "Missiologia",
    "ciclo": 2,
    "posicao": 11,
    "paginas": 224,
    "capa": "ciclo-2-11-missiologia",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-missiologia/",
    "descricao": "Missiologia é o estudo da história e metodologia da missão cristã. Este manual de estudo foca em missões transculturais, analisando como o Evangelho se expandiu no mundo sob a ação do Espírito Santo, a situação atual da evangelização mundial, as diferentes estratégias de trabalho missionário, a situação atual da tradução da Bíblia para outras línguas, e os desafios atuais para a realização do evangelismo além fronteiras. O aluno também entrará em contato com temas relevantes como: por que devemos nos preocupar com missões, bases bíblicas para esta disciplina, sua história nos mais variados períodos da Era Cristã, comunicação transcultural e o Evangelho, e a responsabilidade do cristão diante da Grande Comissão."
  },
  {
    "slug": "movimento-pentecostal",
    "titulo": "Movimento Pentecostal",
    "ciclo": 2,
    "posicao": 12,
    "paginas": 216,
    "capa": "ciclo-2-12-movimento-pentecostal",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-movimento-pentecostal/",
    "descricao": "O Movimento Pentecostal, como a manifestação do Espírito Santo na vida da Igreja, pode ser considerado o reavivamento mais influente do Século XX. Poucos previram que as pretensões dos primeiros cristãos pentecostais sobre o ministério do Espírito Santo e a distribuição dos Seus dons acenderiam uma significativa chama expansiva e grande dispersão missionária. Nesta disciplina, o aluno terá uma visão geral sobre o tema e estudará o Movimento Pentecostal integral, hermenêutico, cristológico, missional, sociológico e experiencial, além de se debruçar sobre os cinco distintivos da pregação dos pentecostais, mostrando o batismo no Espírito Santo como um revestimento de poder para testemunhar ousadamente do Cristo ressuscitado e exaltado."
  },
  {
    "slug": "metodologia-exegetica",
    "titulo": "Metodologia Exegética",
    "ciclo": 2,
    "posicao": 13,
    "paginas": 264,
    "capa": "ciclo-2-13-metodologia-exegetica",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-metodologia-exegetica/",
    "descricao": "Teologia sem devoção pode nos tornar “inteligentes”, frios e estéreis. Devoção sem Teologia, porém, pode nos tornar “quentes”, tolos e histéricos. Nada melhor do que a devoção ancorada no conhecimento das Sagradas Escrituras. Nesse sentido, Metodologia Exegética é o tipo de disciplina que conduz nossa devoção nos trilhos da Palavra de Deus, afinal se trata de lidar com a interpretação do texto bíblico a partir de uma rigorosa análise histórica, linguística, literária e teológica. Os que se lançam sobre esta nobre atividade são os que manejarão bem a Palavra da verdade e serão instrumentos do Redentor, contribuindo para que a Igreja continue proclamando com justiça o importante lema: Sola Scriptura."
  },
  {
    "slug": "escatologia-biblica",
    "titulo": "Escatologia Bíblica",
    "ciclo": 2,
    "posicao": 14,
    "paginas": 216,
    "capa": "ciclo-2-14-escatologia-biblica",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-escatologia-biblica/",
    "descricao": "O objetivo desta disciplina da Teologia Sistemática é fazer uma análise escatológica (mesmo que resumida) sem a preocupação com dar nomes ou marcar datas. A intenção é que, com este estudo, o aluno encontre um caminho melhor definido para prosseguir sua caminhada de aprendizagem na Teologia. Os temas abordados neste manual são: A Escatologia Bíblica e suas correntes de estudo, métodos de interpretação de Apocalipse, o Dispensacionalismo e as dispensações, o Dispensacionalismo e as profecias do AT, as setenta semanas de Daniel, o tema das ressurreições, o Tribunal de Cristo e as Bodas do Cordeiro, a volta de Jesus e o arrebatamento da Igreja, a Grande Tribulação e a segunda vinda de Cristo, o Milênio e o Grande Trono Branco, entre outros."
  },
  {
    "slug": "integracao-discipulado",
    "titulo": "Integração & Discipulado",
    "ciclo": 2,
    "posicao": 15,
    "paginas": 216,
    "capa": "ciclo-2-15-integracao-discipulado",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-integracao-discipulado/",
    "descricao": "Apresenta a integração e o discipulado como duas áreas do ministério cristão que caminham juntas e exercem papel de extrema importância na permanência do novo convertido na igreja local; trabalha o tema integração como o ato de incorporar o novo converso no convívio da igreja. E o discipulado é estudado buscando resultados que produzirão crentes firmados na fé."
  },
  {
    "slug": "aconselhamento-cristao",
    "titulo": "Aconselhamento Cristão",
    "ciclo": 2,
    "posicao": 16,
    "paginas": 216,
    "capa": "ciclo-2-16-aconselhamento-cristao",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-aconselhamento-cristao/",
    "descricao": "Visa providenciar recursos para capacitar o cristão na área de aconselhamento. Trata das principais linhas entre os evangélicos, como: a interação entre oração, fé, cura e meios de tratamento; orientações práticas para o aconselhamento; problemas emocionais; e os diferentes tipos de conflitos interpessoais."
  },
  {
    "slug": "movimentos-contraditorios",
    "titulo": "Movimentos Contraditórios",
    "ciclo": 2,
    "posicao": 17,
    "paginas": 216,
    "capa": "ciclo-2-17-movimentos-contraditorios",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-movimentos-contraditorios/",
    "descricao": "Aborda a história e o que pregam movimentos heréticos mundiais, como: Testemunhas de Jeová, Adventismo, Mormonismo, Maçonaria etc., bem como apresenta refutações bíblicas aos ensinos dessas heresias. Com subsídios extraídos diretamente das Sagradas Escrituras, é perfeitamente possível combater seus ensinos e suas práticas que são totalmente contrários à Palavra de Deus."
  },
  {
    "slug": "filosofia-crista",
    "titulo": "Filosofia Cristã",
    "ciclo": 2,
    "posicao": 18,
    "paginas": 216,
    "capa": "ciclo-2-18-filosofia-crista",
    "urlEditora": "https://sapalavra.com.br/ciclo-ii-filosofia-crista/",
    "descricao": "Investiga sobre as questões relativas à estrutura da Criação a fim de explicitá-las, provendo conhecimento por meio da reflexão filosófica e satisfazendo o anseio pela busca da verdade. Tem como ponto de partida e de chegada o próprio Cristo, no qual estão ocultos os tesouros da sabedoria e do conhecimento."
  }
]

export const modulosDoCiclo = (ciclo: Ciclo) => modulos.filter((m) => m.ciclo === ciclo)
