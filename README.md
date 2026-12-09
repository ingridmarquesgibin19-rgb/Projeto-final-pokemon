REQUISITOS FUNCIONAIS 
RF01: O sistema precisará acessar a PokéAPI e mostrar ao menos seis
RF02: O site precisa ter um menu de navegação para chegar à página principal, às páginas dos tipos
elementares e à página da equipe.
RF03: Cada carta deverá incluir o nome do Pokémon, seu número de identificação, uma imagem,
tipos, altura, peso e pontos de vida (HP) ou características principais.
RF04: O sistema precisa procurar e mostrar automaticamente as imagens oficiais dos Pokémon
fornecidas pela API.
RF05: Os Pokémon devem ser classificados em quatro grupos: fogo, água, fada e elétrico.
RF06: O site deve ter uma página que mostre os membros da equipe, incluindo fotos, nomes, funções,
responsabilidades e links para os perfis do GitHub.

REQUISITOS NÃO FUNCIONAIS(RNF) 
RNF01: O portal deverá ser flexível, ajustando-se a desktops, tablets e celulares.
RNF02: O sistema precisará ter uma interface bem estruturada, fácil de entender e de utilizar.
RNF03: O site deve operar nos principais navegadores atuais, como Google Chrome e Microsoft Edge.
RNF04: O código precisa ser bem organizado, utilizando HTML5, CSS3 e JavaScript ES6, com
arquivos dispostos em pastas específicas.
RNF05: O carregamento das informações precisará ocorrer de forma assíncrona, utilizando async/
await e Promise.all para obter os dados dos Pokémon.

REGRAS DE NEGÓCIO (RN)
RN01: A medida de altura dos Pokémon deverá ser transformada de
decímetros para metros, enquanto o peso deve ser alterado de hectogramas para quilogramas,
realizando a divisão dos números por 10.
RN02: Cada página com temática elementar deverá conter, pelo menos, seis cartas de Pokémon que
sejam do tipo escolhido.
RN03: Os nomes dos Pokémon devem ser exibidos em letras maiúsculas nas cartas.
RN04: Se ocorrer algum erro ao acessar a API ou uma falha na conexão com
