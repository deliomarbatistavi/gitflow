# Git e Gitflow

Este repositório contém um formulário de cadastro para praticar Git e Gitflow. Para testar o formulário, abra `index.html` no navegador. Os dados são validados na página e não são enviados a um servidor.

## Clonar e consultar o repositório

```bash
git clone https://github.com/deliomarbatistavi/gitflow.git
cd gitflow
git remote -v
git status
git log --oneline --graph --all
git diff
git diff --staged
```

`git diff` mostra alterações que ainda não estão na área de preparação. `git diff --staged` mostra o conteúdo preparado para o próximo commit.

## Criar, trocar e publicar branches

```bash
git switch main
git pull --ff-only origin main
git switch -c feature/cadastro
git branch -a
git add index.html
git commit -m "push 1: estrutura base"
git push -u origin feature/cadastro
```

Use `git switch nome-da-branch` para trocar de branch e `git push` para publicar os próximos commits da branch depois de configurar seu destino com `-u`. No GitHub, abra um pull request da branch de trabalho para a branch de destino e revise as alterações antes de integrá-las.

## Corrigir alterações e commits

| Situação | Comando |
| --- | --- |
| Retirar um arquivo da área de preparação e manter a edição | `git restore --staged index.html` |
| Corrigir a mensagem do último commit local | `git commit --amend -m "nova mensagem"` |
| Incluir uma edição que faltou no último commit local | `git add index.html` e depois `git commit --amend --no-edit` |
| Desfazer um commit já publicado preservando o histórico | `git revert HASH_DO_COMMIT` e depois `git push` |
| Continuar uma mesclagem após resolver conflitos | `git add arquivo-resolvido` e depois `git merge --continue` |

Use `git log --oneline` para encontrar o hash do commit. Reserve `--amend` para commits locais, pois o comando cria um novo hash.

## Praticar Gitflow

No Gitflow, `main` recebe as versões publicadas e `develop` reúne o trabalho da próxima versão. Caso `develop` ainda não exista, crie-a uma vez a partir de `main` atualizada.

```bash
git switch main
git pull --ff-only origin main
git switch -c develop
git push -u origin develop
```

| Branch | Origem | Destino |
| --- | --- | --- |
| `feature/cadastro` | `develop` | `develop` |
| `release/1.0.0` | `develop` | `main` e `develop` |
| `hotfix/1.0.1` | `main` | `main` e `develop` |

Por exemplo, para iniciar uma funcionalidade, atualize `develop`, crie a branch e publique-a após fazer os commits.

```bash
git switch develop
git pull --ff-only origin develop
git switch -c feature/cadastro
git push -u origin feature/cadastro
```

Para integrar a funcionalidade no GitHub, abra um pull request com `develop` como destino. Em um exercício local, a integração equivalente pode ser feita com `git switch develop` e `git merge --no-ff feature/cadastro`. Após integrar uma release em `main`, marque o commit da versão com `git tag -a v1.0.0 -m "Versão 1.0.0"` e publique a tag com `git push origin v1.0.0`.
