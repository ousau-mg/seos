import React, { useEffect, useMemo, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { Icon } from '@iconify/react';

function detectarSeparador(linhaCabecalho) {
  const linhaLimpa = linhaCabecalho.replace(/^\uFEFF/, '');
  const pontosVirgula = (linhaLimpa.match(/;/g) || []).length;
  const virgulas = (linhaLimpa.match(/,/g) || []).length;
  return pontosVirgula >= virgulas ? ';' : ',';
}

function parseLinhaCSV(linha, separador) {
  const colunas = [];
  let atual = '';
  let entreAspas = false;

  for (let i = 0; i < linha.length; i += 1) {
    const char = linha[i];
    const proximo = linha[i + 1];

    if (char === '"') {
      if (entreAspas && proximo === '"') {
        atual += '"';
        i += 1;
      } else {
        entreAspas = !entreAspas;
      }
    } else if (char === separador && !entreAspas) {
      colunas.push(atual.trim());
      atual = '';
    } else {
      atual += char;
    }
  }
  colunas.push(atual.trim());
  return colunas;
}

function limparChave(chave) {
  return String(chave || '')
    .replace(/^\uFEFF/, '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

function buscarCampo(raw, candidatos) {
  for (const cand of candidatos) {
    const chaveAlvo = limparChave(cand);
    if (raw[chaveAlvo] !== undefined && String(raw[chaveAlvo]).trim() !== '') {
      return String(raw[chaveAlvo]).trim();
    }
  }
  const entradas = Object.entries(raw);
  for (const cand of candidatos) {
    const chaveAlvo = limparChave(cand);
    const encontrada = entradas.find(
      ([k, v]) => k.includes(chaveAlvo) && String(v || '').trim() !== ''
    );
    if (encontrada) {
      return String(encontrada[1]).trim();
    }
  }
  return '';
}

function normalizarOuvidoria(raw, index) {
  const nome = buscarCampo(raw, [
    'ouvidoria',
    'nome da ouvidoria',
    'unidade',
    'municipio',
    'local',
  ]);
  const municipio = buscarCampo(raw, ['municipio', 'local / municipio', 'local']);
  const srs = buscarCampo(raw, ['regional de saude (srs)', 'srs', 'regional']);
  const categoria = buscarCampo(raw, [
    'tipo de ouvidoria',
    'tipo',
    'esfera',
    'categoria',
  ]);
  const situacao = buscarCampo(raw, ['situacao', 'status']);
  const pontoResposta = buscarCampo(raw, [
    'ponto de resposta',
    'pontos de resposta',
    'vinculo',
  ]);
  const contato = buscarCampo(raw, [
    'contato',
    'e-mail',
    'email',
    'telefone',
    'responsavel',
  ]);
  const observacoes = buscarCampo(raw, ['observacoes', 'observacao', 'link']);

  if (!nome && !municipio && !srs && !categoria) {
    return null;
  }

  const titulo =
    nome || (municipio ? `Ouvidoria — ${municipio}` : 'Ouvidoria SEOS/MG');

  const detalhes = [
    municipio && nome.toLowerCase() !== municipio.toLowerCase()
      ? `Município: ${municipio}`
      : '',
    srs ? `Regional/SRS: ${srs}` : '',
    pontoResposta ? `Ponto de resposta: ${pontoResposta}` : '',
  ]
    .filter(Boolean)
    .join(' · ');

  const link = observacoes.startsWith('http') ? observacoes : '';
  const complemento = contato || (!link ? observacoes : '');

  return {
    _id: index,
    titulo,
    categoria: categoria || 'Ouvidoria',
    situacao,
    detalhes,
    complemento,
    link,
  };
}

function parseCSV(texto) {
  const linhas = texto
    .replace(/^\uFEFF/, '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (linhas.length < 2) return [];

  let indiceCabecalho = 0;
  for (let i = 0; i < Math.min(linhas.length, 8); i += 1) {
    const sepTeste = detectarSeparador(linhas[i]);
    const cols = parseLinhaCSV(linhas[i], sepTeste).map(limparChave);
    if (
      cols.some((c) =>
        [
          'ouvidoria',
          'municipio',
          'regional',
          'srs',
          'tipo de ouvidoria',
          'situacao',
        ].includes(c)
      )
    ) {
      indiceCabecalho = i;
      break;
    }
  }

  const separador = detectarSeparador(linhas[indiceCabecalho]);
  const cabecalhos = parseLinhaCSV(linhas[indiceCabecalho], separador).map(
    limparChave
  );

  return linhas
    .slice(indiceCabecalho + 1)
    .map((linha, index) => {
      const valores = parseLinhaCSV(linha, separador);
      const item = {};
      cabecalhos.forEach((chave, idx) => {
        if (chave) item[chave] = valores[idx] || '';
      });
      return normalizarOuvidoria(item, index);
    })
    .filter(Boolean);
}

async function lerTextoComEncoding(response) {
  const buffer = await response.arrayBuffer();
  const textoUtf8 = new TextDecoder('utf-8', { fatal: false }).decode(buffer);
  if (textoUtf8.includes('\uFFFD')) {
    try {
      return new TextDecoder('windows-1252').decode(buffer);
    } catch {
      return textoUtf8;
    }
  }
  return textoUtf8;
}

export default function ListaOuvidorias({
  csvPath = '/img/Lista_Ouvidorias_SEOS.csv',
  limiteInicial = 12,
}) {
  const urlCsv = useBaseUrl(csvPath);
  const [itens, setItens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [busca, setBusca] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todos');
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);
  const [mostrarTodos, setMostrarTodos] = useState(false);

  useEffect(() => {
    let ativo = true;
    setCarregando(true);
    setErro('');

    fetch(urlCsv)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`Não foi possível carregar a planilha em: ${urlCsv}`);
        }
        return lerTextoComEncoding(res);
      })
      .then((texto) => {
        if (!ativo) return;
        const parsed = parseCSV(texto);
        if (parsed.length === 0) {
          throw new Error('Nenhum registro válido encontrado na planilha.');
        }
        setItens(parsed);
        setCarregando(false);
      })
      .catch((err) => {
        if (!ativo) return;
        setErro(err.message || 'Erro ao ler os dados.');
        setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [urlCsv]);

  const categoriasDisponiveis = useMemo(() => {
    const setCats = new Set();
    itens.forEach((item) => {
      if (item.categoria) setCats.add(item.categoria);
    });
    return ['Todos', ...Array.from(setCats)];
  }, [itens]);

  const itensFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return itens.filter((item) => {
      const bateCategoria =
        categoriaSelecionada === 'Todos' ||
        (item.categoria || '').toLowerCase() ===
          categoriaSelecionada.toLowerCase();

      if (!bateCategoria) return false;
      if (!termo) return true;

      const camposTexto = [
        item.titulo,
        item.categoria,
        item.situacao,
        item.detalhes,
        item.complemento,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return camposTexto.includes(termo);
    });
  }, [itens, busca, categoriaSelecionada]);

  const itensExibidos = useMemo(() => {
    if (mostrarTodos || busca.trim() || categoriaSelecionada !== 'Todos') {
      return itensFiltrados;
    }
    return itensFiltrados.slice(0, limiteInicial);
  }, [itensFiltrados, mostrarTodos, busca, categoriaSelecionada, limiteInicial]);

  if (carregando) {
    return (
      <div className="lista-ouvidorias-box">
        <p style={{ margin: 0 }}>Carregando lista de ouvidorias...</p>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="lista-ouvidorias-box lista-ouvidorias-erro">
        <p style={{ margin: 0 }}>{erro}</p>
      </div>
    );
  }

  const temMaisItens =
    !mostrarTodos &&
    !busca.trim() &&
    categoriaSelecionada === 'Todos' &&
    itensFiltrados.length > limiteInicial;

  return (
    <div className="lista-ouvidorias-wrapper">
      <div className="lista-ouvidorias-controles">
        <div className="lista-ouvidorias-busca">
          <Icon icon="mdi:magnify" className="lista-ouvidorias-busca-icone" />
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por ouvidoria, município, regional/SRS ou situação..."
            aria-label="Buscar ouvidorias"
            className="lista-ouvidorias-input"
          />
        </div>

        {categoriasDisponiveis.length > 1 && (
          <button
            type="button"
            onClick={() => setFiltrosAbertos((prev) => !prev)}
            aria-expanded={filtrosAbertos}
            className={`lista-ouvidorias-toggle-filtro ${
              filtrosAbertos || categoriaSelecionada !== 'Todos'
                ? 'is-destaque'
                : ''
            }`}
          >
            <Icon
              icon="mdi:filter-variant"
              style={{ verticalAlign: '-2px', marginRight: '6px' }}
            />
            {categoriaSelecionada !== 'Todos'
              ? `Filtro: ${categoriaSelecionada}`
              : 'Filtros'}
            <Icon
              icon={filtrosAbertos ? 'mdi:chevron-up' : 'mdi:chevron-down'}
              style={{ verticalAlign: '-2px', marginLeft: '4px' }}
            />
          </button>
        )}
      </div>

      {filtrosAbertos && categoriasDisponiveis.length > 1 && (
        <div className="lista-ouvidorias-painel-filtros">
          <div className="lista-ouvidorias-filtros">
            {categoriasDisponiveis.map((cat) => {
              const ativo = categoriaSelecionada === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategoriaSelecionada(cat);
                    setMostrarTodos(false);
                  }}
                  className={`lista-ouvidorias-chip ${ativo ? 'is-ativo' : ''}`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {categoriaSelecionada !== 'Todos' && (
            <button
              type="button"
              onClick={() => setCategoriaSelecionada('Todos')}
              className="lista-ouvidorias-limpar-filtro"
            >
              Limpar filtro
            </button>
          )}
        </div>
      )}

      {itensExibidos.length === 0 ? (
        <div className="lista-ouvidorias-box">
          <p style={{ margin: 0 }}>
            Nenhuma ouvidoria encontrada para o filtro selecionado.
          </p>
        </div>
      ) : (
        <>
          <div className="lista-ouvidorias-lista">
            {itensExibidos.map((item) => (
              <article key={item._id} className="lista-ouvidorias-card">
                <div>
                  <div className="lista-ouvidorias-card-topo">
                    {item.categoria && (
                      <span className="lista-ouvidorias-badge">
                        {item.categoria}
                      </span>
                    )}
                    {item.situacao && (
                      <span className="lista-ouvidorias-situacao">
                        {item.situacao}
                      </span>
                    )}
                  </div>

                  <h3 className="lista-ouvidorias-titulo">{item.titulo}</h3>

                  {item.detalhes && (
                    <p className="lista-ouvidorias-detalhes">{item.detalhes}</p>
                  )}
                </div>

                <div className="lista-ouvidorias-rodape">
                  {item.complemento ? (
                    <span className="lista-ouvidorias-complemento">
                      <Icon
                        icon="mdi:information-outline"
                        style={{ verticalAlign: '-2px', marginRight: '4px' }}
                      />
                      {item.complemento}
                    </span>
                  ) : (
                    <span />
                  )}

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lista-ouvidorias-link"
                    >
                      Acessar
                      <Icon
                        icon="mdi:open-in-new"
                        style={{ verticalAlign: '-2px', marginLeft: '5px' }}
                      />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {temMaisItens && (
            <div className="lista-ouvidorias-mais">
              <button
                type="button"
                onClick={() => setMostrarTodos(true)}
                className="lista-ouvidorias-btn-mais"
              >
                Ver todas as {itensFiltrados.length} ouvidorias
              </button>
            </div>
          )}

          {mostrarTodos && itensFiltrados.length > limiteInicial && (
            <div className="lista-ouvidorias-mais">
              <button
                type="button"
                onClick={() => setMostrarTodos(false)}
                className="lista-ouvidorias-btn-mais"
              >
                Mostrar menos ({limiteInicial} primeiras)
              </button>
            </div>
          )}
        </>
      )}

      <style>{`
        .lista-ouvidorias-wrapper {
          margin: 1.25rem 0 2rem;
        }

        .lista-ouvidorias-controles {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
        }

        .lista-ouvidorias-busca {
          position: relative;
          flex: 1 1 260px;
        }

        .lista-ouvidorias-busca-icone {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1.15rem;
          color: var(--ifm-color-emphasis-600);
          pointer-events: none;
        }

        .lista-ouvidorias-input {
          width: 100%;
          padding: 0.55rem 0.75rem 0.55rem 2.25rem;
          border-radius: 8px;
          border: 1px solid var(--ifm-color-emphasis-300);
          background: var(--ifm-background-surface-color);
          color: var(--ifm-font-color-base);
          font-size: clamp(0.9rem, 2vw, 0.98rem);
        }

        .lista-ouvidorias-input:focus {
          outline: 2px solid #245c3f;
          outline-offset: 1px;
        }

        .lista-ouvidorias-toggle-filtro {
          display: inline-flex;
          align-items: center;
          padding: 0.55rem 0.9rem;
          border-radius: 8px;
          border: 1px solid var(--ifm-color-emphasis-300);
          background: var(--ifm-background-surface-color);
          color: var(--ifm-font-color-base);
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
        }

        .lista-ouvidorias-toggle-filtro.is-destaque {
          border-color: #245c3f;
          color: #245c3f;
          background: rgba(36, 92, 63, 0.08);
        }

        .lista-ouvidorias-painel-filtros {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 0.85rem 1rem;
          margin-bottom: 1.25rem;
          border-radius: 10px;
          border: 1px solid var(--ifm-color-emphasis-200);
          background: var(--ifm-background-surface-color);
        }

        .lista-ouvidorias-filtros {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .lista-ouvidorias-chip {
          padding: 0.38rem 0.78rem;
          border-radius: 999px;
          border: 1px solid var(--ifm-color-emphasis-300);
          background: transparent;
          color: var(--ifm-font-color-base);
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .lista-ouvidorias-chip.is-ativo {
          background: #245c3f;
          border-color: #245c3f;
          color: #ffffff;
        }

        .lista-ouvidorias-limpar-filtro {
          border: none;
          background: transparent;
          color: #245c3f;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          text-decoration: underline;
        }

        .lista-ouvidorias-lista {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 14px;
        }

        .lista-ouvidorias-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border: 1px solid var(--ifm-color-emphasis-200);
          border-radius: 10px;
          padding: 1rem 1.15rem;
          background: var(--ifm-card-background-color, var(--ifm-background-surface-color));
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
        }

        .lista-ouvidorias-card-topo {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 0.65rem;
          flex-wrap: wrap;
        }

        .lista-ouvidorias-badge {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          padding: 0.22rem 0.58rem;
          border-radius: 6px;
          background: rgba(36, 92, 63, 0.12);
          color: #245c3f;
        }

        .lista-ouvidorias-situacao {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--ifm-color-emphasis-700);
        }

        .lista-ouvidorias-titulo {
          font-size: clamp(1rem, 2.5vw, 1.12rem);
          line-height: 1.35;
          margin: 0 0 0.55rem;
        }

        .lista-ouvidorias-detalhes {
          font-size: 0.86rem;
          line-height: 1.45;
          color: var(--ifm-color-content-secondary);
          margin: 0 0 0.85rem;
        }

        .lista-ouvidorias-rodape {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding-top: 0.75rem;
          border-top: 1px solid var(--ifm-color-emphasis-100);
          font-size: 0.85rem;
        }

        .lista-ouvidorias-complemento {
          color: var(--ifm-color-emphasis-700);
        }

        .lista-ouvidorias-link {
          font-weight: 600;
          color: #245c3f;
          text-decoration: none;
          white-space: nowrap;
        }

        .lista-ouvidorias-link:hover {
          text-decoration: underline;
        }

        .lista-ouvidorias-mais {
          display: flex;
          justify-content: center;
          margin-top: 1.25rem;
        }

        .lista-ouvidorias-btn-mais {
          padding: 0.55rem 1.2rem;
          border-radius: 8px;
          border: 1px solid #245c3f;
          background: transparent;
          color: #245c3f;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
        }

        .lista-ouvidorias-btn-mais:hover {
          background: #245c3f;
          color: #ffffff;
        }

        .lista-ouvidorias-box {
          padding: 1rem 1.25rem;
          border-radius: 8px;
          border: 1px solid var(--ifm-color-emphasis-200);
          background: var(--ifm-background-surface-color);
        }

        .lista-ouvidorias-erro {
          border-color: #c62828;
          color: #c62828;
        }

        @media screen and (max-width: 768px) {
          .lista-ouvidorias-lista {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .lista-ouvidorias-card {
            padding: 0.9rem;
          }
        }
      `}</style>
    </div>
  );
}