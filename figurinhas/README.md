# Biblioteca de figurinhas

Os pacotes desta pasta aparecem na página **Biblioteca** do site, prontos para baixar. Para cada pacote:

| Arquivo | O que é |
|---|---|
| `gatos.zip` | O pacote, como sai do criador de figurinhas. É o que a pessoa baixa |
| `gatos.json` | O que aparece **só no site**: a descrição e as tags. O programa cria em branco, e você preenche |
| `gatos.png` | A capa (opcional; também pode ser `.webp` ou `.jpg`). Sem ela, a página mostra as primeiras figurinhas |

1. Ponha aqui o `.zip` (e a capa, se quiser).
2. Na pasta principal do repositório, rode `python3 tools/figurinhas-prontas.py`.
3. Preencha o `.json` que ele criou e rode de novo:

```json
{
 "description": { "pt": "Gatos preguiçosos para uma leitura tranquila.", "en": "Lazy cats for a quiet read." },
 "tags": { "pt": ["fofo", "animais"], "en": ["cute", "animals"] }
}
```

O programa refaz o `index.json` (a lista) e a pasta `miniaturas/`. Não mexa nesses dois à mão.
Para tirar um pacote, apague os arquivos dele e rode de novo. Sem nenhum pacote, o site não mostra a Biblioteca.

**Só entra pacote com autoria e licença** (o criador de figurinhas põe as duas no `.zip`). Autoria desconhecida não é
permissão: o programa para e avisa. Depois que um pacote sair, não mude o nome da pasta nem o das figurinhas: as notas
procuram por esses nomes.
