# Inclui+ — Acessibilidade Urbana

Aplicativo web responsivo desenvolvido para o projeto de metodologia Kanban.

## Funcionalidades

- Cadastro de pessoa com deficiência
- Login e logout
- Persistência local com LocalStorage
- Painel personalizado conforme o tipo de deficiência
- Rotas acessíveis
- Equipamentos urbanos
- Tema claro/escuro
- Notificações
- Atualização assíncrona das informações
- Lazy loading do componente de perfil
- Página de testes

## Tipos de deficiência

- Visual
- Auditiva
- Físico-motora
- Intelectual
- Múltipla

## Como executar

1. Baixe/clique na pasta do projeto.
2. Abra `index.html` em um navegador moderno.
3. Para usar o lazy loading do módulo de perfil, recomenda-se executar por um servidor local (por exemplo, Live Server no VS Code), porque navegadores podem bloquear `import()` de módulos quando o arquivo é aberto diretamente com `file://`.
4. Abra `tests.html` para visualizar os testes básicos.

## Tecnologias

HTML5, CSS3, JavaScript ES Modules e LocalStorage.

## Observação

Este é um protótipo acadêmico. A autenticação e os dados são locais e não devem ser usados como mecanismo de segurança em produção. Em uma versão real, senhas devem ser tratadas por um backend seguro e as informações de acessibilidade devem vir de fontes confiáveis/atualizadas.
