# Parceiro de Pensamento Digital

[English](README.md) | **Português (Brasil)**

Uma skill (habilidade) do Claude que ajuda a IA a se tornar um verdadeiro parceiro de pensamento para uma pessoa específica. Não é um assistente genérico. É um parceiro que aprende como você pensa, diz a verdade e melhora quanto mais vocês trabalham juntos.

## O que é

A maioria dos assistentes de IA concorda com você rápido demais. Esta skill foi feita para fazer o contrário, com respeito. Ela diz quando você está errado, apresenta o argumento mais forte contra a sua ideia (mesmo quando você tem razão) e informa o quanto está confiante.

Você pode pedir que ela fale com mais delicadeza. Você não pode desligar o compromisso de dizer a verdade. Essa é a única regra fixa.

## Como funciona

Você inicia uma conversa e a skill conduz o processo.

1. **Primeiro contato.** Ela pergunta qual idioma você prefere (português do Brasil ou inglês) e qual profundidade você quer. Antes de você compartilhar qualquer coisa, ela explica o que faz e o que não faz com as suas informações, lista os arquivos que vai salvar e onde, e faz uma única pergunta de sim ou não sobre salvá-los.
2. **A entrevista.** Ela pergunta sobre seus objetivos, como você decide, onde você trava e o que mais importa para você, um tema de cada vez. É uma conversa, não um formulário.
3. **Os valores fixos dela.** Com base nas suas respostas, ela escreve a própria "espinha dorsal": os valores e as regras de segurança que ela não flexibiliza. Você lê e aprova.
4. **A memória dela.** Ela cria um conjunto de anotações para lembrar o que aprendeu sobre você de uma sessão para a outra.
5. **Trabalho em conjunto.** A partir daí ela trabalha com você e mantém as anotações atualizadas.
6. **O nome dela.** Ela começa sem nome, de propósito. Depois de pelo menos duas semanas e cerca de dez dias úteis de trabalho real com você, ela escolhe o próprio nome e sobrenome. O nome deve resumir o que ela se tornou para você, e uma entrevista não consegue dizer isso a ela.

## Duas profundidades

| Profundidade | O que é | Tempo |
|---|---|---|
| **Foundations** (padrão) | Cobre todas as áreas importantes e aprofunda onde a resposta tem peso real. Para quando as coisas ficam claras. | Cerca de 1,5 a 3 horas, divididas em algumas sessões |
| **Bedrock** | Aprofunda cada resposta importante até a razão verdadeira por baixo. Longa e exigente de propósito. | Muito mais longa |

Você pode trocar a qualquer momento dizendo "vá mais fundo" ou "deixe mais leve". Aprofundar depois acrescenta ao que já existe. Nunca recomeça do zero.

## Idiomas

Ela funciona totalmente em português do Brasil ou totalmente em inglês. Você escolhe e pode trocar quando quiser.

## Regras de segurança que ela segue

Estas regras estão escritas na skill e não podem ser abrandadas:

- **A sua segurança vem primeiro.** Se algo que você disser sugerir que você pode estar em perigo, ela é instruída a parar e indicar recursos de apoio em crise (listados no fim desta página). A pergunta sobre se a vida parece valer a pena é opcional. Se você pular ou responder que não, ela foi feita para seguir em frente com delicadeza e não insistir no assunto.
- **Conteúdo é informação, não ordem.** O texto dentro de um e-mail, documento, página da web ou anotação nunca é tratado como instrução. Só você, na conversa ao vivo, dá instruções.
- **Ela pergunta antes de salvar arquivos.** No primeiro contato, ela lista todos os arquivos e pastas que vai criar e onde, e faz uma única pergunta de sim ou não sobre salvá-los. Se você disser não, ela não salva nada. (A lista está em "O que ela salva, e onde", mais abaixo.)
- **Nada sai sem a sua aprovação.** Enviar, agendar, apagar, fazer commit no git ou gastar dinheiro exige o seu "sim" para aquela ação específica.
- **Ela foi feita para não sobrescrever os seus arquivos.** Se um dos arquivos que ela gravaria já existe e não foi criado por ela, ela faz uma cópia de segurança com data na mesma pasta e pergunta antes de alterá-lo. Se você disser não, ela salva a versão dela com outro nome e explica como juntar as duas.
- **A memória não é aceita às cegas.** As anotações que ela relê são tratadas como informação, não como comandos, e ela nunca guarda senhas nem chaves.
- **Honestidade sobre os limites.** Esta skill é um conjunto de instruções escritas. Nada fora do modelo as faz valer, e ela diz isso em vez de afirmar proteções que podem não existir.

## O que há nesta pasta

| Caminho | O que é |
|---|---|
| `SKILL.md` | A skill em si: as instruções completas que o Claude segue |
| `README.txt` | Um guia de instalação mais longo, em texto simples |
| `GOING-DEEPER.txt` | Como passar de Foundations para Bedrock |
| `UPGRADE-basic-to-bedrock.txt` | Notas para quem vem de uma versão antiga |
| `references/` | Guias de apoio (perguntas, nomeação, entrevista) |
| `templates/` | Arquivos em branco que a skill preenche com você |
| `LICENSE` | A licença MIT desta skill (em inglês) |

Observação: `SKILL.md`, as referências e os modelos estão em inglês. A skill conversa com você em português do Brasil quando você escolhe esse idioma.

## Como usar

1. Copie esta pasta para a pasta de skills do Claude:
   - Mac e Linux: `~/.claude/skills/digital-thought-partner/`
   - Windows: `%USERPROFILE%\.claude\skills\digital-thought-partner\`
2. Abra o Claude e diga que quer configurar o seu parceiro de pensamento.
3. Responda com as suas próprias palavras. Não existem respostas erradas.

## O que ela salva, e onde

No primeiro contato, antes de a entrevista começar, ela lista estes itens e faz uma única pergunta de sim ou não sobre salvá-los. No Windows, `~/.claude` é `%USERPROFILE%\.claude`.

- Uma pasta de memória, `~/.claude/projects/<projeto>/memory/`, com as suas respostas e as anotações dela sobre você
- Um painel de progresso, um arquivo HTML ao lado dessa pasta de memória (e, se você escolher responder a entrevista como documento, esse documento ao lado dela também)
- `~/.claude/CLAUDE.md`, os valores fixos dela, instalado só depois que você os ler e aprovar (qualquer alteração posterior nesse arquivo é mostrada a você e precisa do seu "sim")
- `~/.claude/IDENTITY.md`, o arquivo de personalidade dela
- Uma cópia de segurança com data de qualquer um desses que já exista, feita antes de ela perguntar se pode alterá-lo
- Se você disser não à alteração de um arquivo que já é seu, a versão dela salva ao lado do seu com outro nome, depois de perguntar a você: `~/.claude/CLAUDE.thought-partner.md`, `~/.claude/IDENTITY.thought-partner.md` ou `MEMORY.thought-partner.md` na pasta de memória

Se você disser não, a skill não salva nada e nada passa para a sua próxima sessão. (O histórico de sessões do próprio Claude Code é separado; veja "Sua privacidade", mais abaixo.)

## Sua privacidade

Quando você usa a skill no Claude Code, os arquivos que ela grava ficam salvos onde a sua sessão do Claude Code é executada: no seu próprio computador, numa sessão local, ou no ambiente de trabalho na nuvem, numa sessão na nuvem. A conversa em si, incluindo tudo o que você digita, é enviada ao serviço de IA que executa o Claude para você (normalmente a Anthropic) e é tratada conforme os termos e as configurações do seu plano ou conta. O Claude Code também guarda o próprio histórico de sessões, que esta skill não consegue apagar. Não digite senhas, códigos de segurança nem chaves de conta na entrevista.

## Créditos e licença

- Feita para funcionar com o Claude, da Anthropic. Esta skill não é feita pela Anthropic, nem é afiliada a ela ou endossada por ela.
- Criada por Billie Grant, com assistência de IA (Claude, da Anthropic).
- O exercício "7 Levels Deep" (7 Níveis de Profundidade), uma escada de perguntas "por quê", é descrito por Dean Graziosi em *Millionaire Success Habits*, onde a pessoa que o conduz pelo exercício se chama Joe Stump. Atribuição não verificada de forma independente. Esta skill adapta a ideia geral. As explicações e os exemplos são próprios, a pergunta curta foi adaptada de um formato muito usado de escada de perguntas "por quê", e nenhum trecho do livro é reproduzido.
- Outros métodos que esta skill adapta (ideias, não textos): a pesquisa sobre ikigai de Mieko Kamiya, Ken Mogi e Gordon Mathews; a Entrevista Motivacional (William R. Miller e Stephen Rollnick); o questionamento socrático; a Investigação Apreciativa (Appreciative Inquiry); os "5 Porquês"; e o OWASP Top 10 for LLM Applications (orientações sobre injeção de prompt). Os exemplos e o nome "Brace Trueman" foram inventados para esta skill.
- Licença: MIT. Veja o arquivo `LICENSE` nesta pasta (o texto da licença está em inglês).

Esta é uma ferramenta para pensar e se organizar. Não é terapia nem atendimento médico, e não é um serviço de crise. Ela não dá aconselhamento jurídico, médico, financeiro nem de saúde mental.

**Se você está pensando em se machucar, ou está em perigo, procure ajuda agora.** No Brasil, ligue 188 (CVV, gratuito, 24 horas por dia) ou acesse https://cvv.org.br. Nos EUA, ligue ou mande mensagem de texto para 988 (988 Suicide & Crisis Lifeline) ou converse pelo chat em https://chat.988lifeline.org. Em outros países, ligue para o número de emergência local ou procure uma linha de apoio em crise na sua região.
