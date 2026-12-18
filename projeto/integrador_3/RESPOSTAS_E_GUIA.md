# Passo a passo – Exercício Integrador 03 (CRUD de Pessoas em React)

## 1. Criar o projeto
```bash
npm create vite@latest crud-pessoas -- --template react
cd crud-pessoas
npm install
npm install react-router-dom antd @ant-design/icons dayjs
```

## 2. Colocar o código
1. Apague a pasta `src/` do projeto e **copie a pasta `src/` deste zip** no lugar.
2. Confira o `src/main.jsx` (deve importar `App.jsx`):
```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(<StrictMode><App /></StrictMode>);
```
3. Rode: `npm run dev`

## 3. Ordem em que o código foi construído (e como validar)
| Etapa | Arquivos | O que testar |
|---|---|---|
| 1. Domínio | `objetos/pessoas/*.mjs` | Setters retornam `true`/`false` |
| 2. Novos atributos | `PF`: `dataNascimento`, `profissao` · `PJ`: `razaoSocial`, `nomeFantasia` | Valores inválidos retornam `false` |
| 3. Persistência | `objetos/dao/PFDAOLocal.mjs`, `PJDAOLocal.mjs` | Chaves `pessoasFisicas` e `pessoasJuridicas` no localStorage |
| 4. Formulários | `EnderecoFormEX`, `TelefoneListOO`, `PFForm`, `PJForm`, `PessoaFormOO` | Cadastrar PF e PJ, CEP preenchendo sozinho |
| 5. Consulta | `ListaPessoas`, `VisualizaPessoa` | Filtro, paginação, visualizar, editar, excluir |
| 6. Layout/rotas | `MainLayout`, `AppRoutes`, `App` | `/` vai para `/cadastrar`; menu vira Drawer no celular |

## 4. Roteiro de testes
1. Cadastre 2 PF e 2 PJ (CEP válido, vários telefones, Título/IE, novos atributos).
   - CPF de teste: `529.982.247-25` · CNPJ de teste: `11.222.333/0001-81`
   - Título de eleitor: 12 dígitos · IE: 8 a 14 dígitos
2. F12 → Application → Local Storage: confira `id` e os novos atributos.
3. `/listar`: alterne PF/PJ e filtre por nome.
4. Visualize um PF e um PJ.
5. Edite um PF e um PJ (mude os novos atributos).
6. Exclua: cancele no `Popconfirm`, depois confirme.

**Desafio extra** (já feito): `ListaPessoas.jsx` mostra Profissão/Nascimento (PF) e Razão social/Nome fantasia (PJ).

## 5. Respostas das questões teóricas
1. **Camadas.** *Apresentação:* componentes React/Ant Design (formulários, tabela, telas). *Navegação:* React Router (`BrowserRouter`, `Routes`, `Outlet`) decide qual tela aparece em cada URL. *Domínio:* classes `Pessoa`, `PF`, `PJ`, etc., com encapsulamento e validação. *Persistência:* DAOs que leem e gravam no `localStorage`.
2. **`toPlain()`.** Os atributos privados (`#`) e os getters não são serializados pelo `JSON.stringify`, então o objeto precisa virar um objeto simples antes de salvar. Ao recuperar com `JSON.parse()`, volta só um objeto comum com dados: **os métodos e a ligação com a classe se perdem** (não é mais instância de `PF`).
3. **Cadastro ou edição.** Pelo `useParams()`: se existe `id` na URL (`/editar/:tipo/:id`) é edição e os dados são carregados com `form.setFieldsValue()`; sem `id` (`/cadastrar`) é cadastro. Na hora de salvar, chama `dao.atualizar()` ou `dao.salvar()`.
4. **`filter()` x `find()`.** `filter()` devolve um **array** com todos os itens que atendem à condição (pode ser vazio). `find()` devolve **o primeiro item** que atende, ou `undefined`.
5. **Caminho de um novo atributo** (ex.: `profissao`): digitação no `<Input name="profissao">` do `PFForm` → `onFinish(values)` do `PessoaFormOO` → `pf.setProfissao()` valida → `PFDAOLocal.toPlain()` inclui `profissao` → `JSON.stringify` salva no `localStorage` → `listar()` recupera com `JSON.parse` → `VisualizaPessoa` acha o registro com `find()` e mostra em `Descriptions.Item`. Na edição, o caminho inverso usa `setFieldsValue()`.
6. **`<Outlet />`.** É o espaço no `MainLayout` onde o React Router renderiza a rota filha da URL atual. Assim cabeçalho, menu e rodapé ficam fixos e só o conteúdo central troca, sem recarregar a página (SPA).
