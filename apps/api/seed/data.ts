import type { ContentItem, Course, Module, Unit } from '@directus-webapp/types';

type SeedContentItem = Omit<ContentItem, 'id' | 'module_id'>;
type SeedModule = Omit<Module, 'id' | 'unit_id' | 'content'> & { content: SeedContentItem[] };
type SeedUnit = Omit<Unit, 'id' | 'course_id' | 'modules'> & { modules: SeedModule[] };
type SeedCourse = Omit<Course, 'id' | 'units'> & { description: string; units: SeedUnit[] };

export const courses: SeedCourse[] = [
  {
    title: 'Introduzione a React',
    description: 'Un corso pratico per imparare React dalla A alla Z, con esempi reali e pattern moderni.',
    status: 'published',
    units: [
      {
        title: 'Fondamenti',
        sort: 1,
        modules: [
          {
            title: 'JSX e componenti',
            sort: 1,
            content: [
              {
                title: "Cos'è JSX",
                content_type: 'text',
                sort: 1,
                body: `## JSX

JSX è un'estensione della sintassi JavaScript che permette di scrivere markup simile a HTML direttamente nel codice JS.

\`\`\`jsx
function Greeting() {
  return <h1>Ciao, mondo!</h1>;
}
\`\`\`

Il browser non capisce JSX direttamente: Babel (o TypeScript) lo trasforma in chiamate a \`React.createElement\`.`
              },
              {
                title: 'Componenti funzionali',
                content_type: 'text',
                sort: 2,
                body: `## Componenti funzionali

Un componente è una funzione che restituisce JSX. Deve iniziare con la lettera maiuscola.

\`\`\`tsx
interface Props {
  name: string;
}

function Greeting({ name }: Props) {
  return <p>Ciao, {name}!</p>;
}
\`\`\``
              }
            ]
          },
          {
            title: 'Props e State',
            sort: 2,
            content: [
              {
                title: 'Passare le props',
                content_type: 'text',
                sort: 1,
                body: `## Props

Le props sono i parametri che passi a un componente dall'esterno. Sono **read-only**.

\`\`\`tsx
<Button label="Salva" onClick={handleSave} disabled={false} />
\`\`\`

Usa TypeScript per tipizzarle e avere controllo statico e autocompletamento.`
              },
              {
                title: 'useState',
                content_type: 'text',
                sort: 2,
                body: `## useState

Hook di base per lo stato locale del componente.

\`\`\`tsx
const [count, setCount] = useState(0);
\`\`\`

Ogni chiamata a \`setCount\` provoca un nuovo render.`
              }
            ]
          }
        ]
      },
      {
        title: 'Hooks',
        sort: 2,
        modules: [
          {
            title: 'useEffect',
            sort: 1,
            content: [
              {
                title: 'Side effects',
                content_type: 'text',
                sort: 1,
                body: `## useEffect

Usa \`useEffect\` per operazioni fuori dal render: fetch, listener, timer.

\`\`\`tsx
useEffect(() => {
  document.title = \`Hai \${count} messaggi\`;
}, [count]);
\`\`\`

L'array di dipendenze controlla quando l'effetto viene rieseguito.`
              },
              {
                title: 'Cleanup',
                content_type: 'text',
                sort: 2,
                body: `## Cleanup

Se l'effetto apre una risorsa, restituisci una funzione di cleanup.

\`\`\`tsx
useEffect(() => {
  const id = setInterval(() => tick(), 1000);
  return () => clearInterval(id);
}, []);
\`\`\`

React chiama il cleanup prima di rieseguire l'effetto e allo smontaggio.`
              }
            ]
          },
          {
            title: 'Hook personalizzati',
            sort: 2,
            content: [
              {
                title: 'Creare un custom hook',
                content_type: 'text',
                sort: 1,
                body: `## Custom hooks

Una funzione che inizia con \`use\` e chiama altri hook.

\`\`\`tsx
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handle = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handle);
    return () => window.removeEventListener('resize', handle);
  }, []);

  return width;
}
\`\`\`

Favorisce il riuso della logica senza duplicare codice.`
              }
            ]
          }
        ]
      },
      {
        title: 'Gestione form',
        sort: 3,
        modules: [
          {
            title: 'Input controllati',
            sort: 1,
            content: [
              {
                title: 'Input controllato vs non controllato',
                content_type: 'text',
                sort: 1,
                body: `## Input controllati

In un input **controllato** React è la fonte di verità.

\`\`\`tsx
const [email, setEmail] = useState('');

<input value={email} onChange={(e) => setEmail(e.target.value)} />
\`\`\`

In uno **non controllato** il DOM gestisce il proprio stato e leggi il valore tramite ref al submit.`
              },
              {
                title: 'Validazione al submit',
                content_type: 'text',
                sort: 2,
                body: `## Validazione

Pattern minimo per validare un form al submit.

\`\`\`tsx
const onSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  if (!email.includes('@')) {
    setError('Email non valida');
    return;
  }
  // invia...
};
\`\`\``
              }
            ]
          }
        ]
      }
    ]
  }
];
