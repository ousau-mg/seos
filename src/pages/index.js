import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';
import Feedback from '@site/src/components/Feedback';
import InfoCard from '@site/src/components/InfoCard';
import VideoPlayer from '@site/src/components/VideoPlayer';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header
      className={clsx('hero hero--primary', styles.heroBanner, 'text--center')}
      style={{ padding: '2rem 1rem' }}
    >
      <div className="container">
        <Heading
          as="h1"
          className="hero__title"
          style={{ fontSize: 'clamp(1.6rem, 5vw, 2.5rem)', lineHeight: '1.2' }}
        >
          {siteConfig.title}
        </Heading>
        {siteConfig.tagline && (
          <p
            className="hero__subtitle"
            style={{ fontSize: 'clamp(0.9rem, 2vw, 1.2rem)', marginTop: '0.5rem' }}
          >
            {siteConfig.tagline}
          </p>
        )}
      </div>
    </header>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  const videoUrl = useBaseUrl('/img/SEOS-MG.mp4');
  const posterUrl = useBaseUrl('/img/SEOS2.png');

  return (
    <Layout
      title={`Início | ${siteConfig.title}`}
      description="Sistema Estadual de Ouvidorias de Saúde - SEOS/MG"
    >
      <HomepageHeader />

      <main>
        <div className="container margin-vert--lg">
          {/* SEÇÃO PRINCIPAL: TEXTO À ESQUERDA + VÍDEO À DIREITA */}
          <section
            className="home-hero-section"
            style={{ marginBottom: '2.5rem', marginTop: '0.75rem' }}
          >
            <div className="row" style={{ alignItems: 'flex-start' }}>
              {/* Coluna do Texto */}
              <div
                className="col col--6 home-text-col"
                style={{ paddingRight: '2rem', marginBottom: '1.25rem' }}
              >
                <Heading
                  as="h2"
                  style={{
                    fontSize: 'clamp(1.25rem, 3.5vw, 1.75rem)',
                    lineHeight: '1.25',
                    marginBottom: '3.0rem',
                    textAlign: 'left',
                  }}
                >
                  Bem-vindo ao portal do SEOS/MG
                </Heading>

                <p
                  style={{
                    fontSize: 'clamp(0.92rem, 1.6vw, 1rem)',
                    lineHeight: '1.50',
                    color: 'var(--ifm-color-content-secondary)',
                    marginBottom: '1.25rem',
                    textAlign: 'justify',
                  }}
                >
                  O Sistema Estadual de Ouvidorias de Saúde do SUS/MG (SEOS/MG) foi criado em 2017. Seu objetivo é organizar em rede as ouvidorias do SUS em Minas Gerais. A coordenação fica com a Ouvidoria de Saúde da Ouvidoria-Geral do Estado (OGE/MG). O sistema reúne as ouvidorias regionais, municipais e institucionais e as dos prestadores de serviço do SUS, cada uma ligada aos seus pontos de resposta. Ele também funciona de maneira articulada com a Ouvidoria-Geral do SUS, do Ministério da Saúde. Todas as ouvidorias do SEOS/MG devem utilizar o sistema OuvidorSUS para registrar, encaminhar e acompanhar as manifestações dos cidadãos. Assim, esses dados viram informação para a gestão da saúde.
                </p>

                <p
                  style={{
                    fontSize: 'clamp(0.92rem, 1.6vw, 1rem)',
                    lineHeight: '1.6',
                    color: 'var(--ifm-color-content-secondary)',
                    marginBottom: 0,
                    textAlign: 'justify',
                  }}
                >
                  Este portal reúne apoio técnico e capacitação para quem trabalha no SEOS/MG. Antes de começar a navegar, recomendamos a leitura dos Termos de Uso. Selecione uma das áreas abaixo para acessar:
                </p>
              </div>

              {/* Coluna do Vídeo alinhada ao topo do título */}
              <div className="col col--6" style={{ marginBottom: '1.25rem' }}>
                <p
                  style={{
                    fontSize: 'clamp(0.92rem, 1.6vw, 1rem)',
                    lineHeight: '1.25',
                    color: 'var(--ifm-color-emphasis-700)',
                    textAlign: 'left',
                    marginTop: 5,
                    marginBottom: '0.85rem',
                  }}
                >
                  <strong>Conheça o SEOS/MG:</strong> assista ao vídeo e veja, em um minuto, como o sistema está organizado.
                </p>
                <VideoPlayer url={videoUrl} poster={posterUrl} isLocal={true} />
              </div>
            </div>
          </section>

          {/* SEÇÃO: SUBMENUS (CARDS) */}
          <section
            className="home-cards-section"
            style={{
              marginBottom: '3rem',
              paddingTop: '1.75rem',
              borderTop: '1px solid var(--ifm-color-emphasis-200)',
            }}
          >
            <div className="home-cards-grid">
              <InfoCard
                iconName="akar-icons:book"
                title="Normas e diretrizes"
                description="Base legal, contexto, documentos e legislação do SEOS/MG."
                link="/seos/docs/SEOS/Normas_Diretrizes"
                linkText="Acessar"
              />
              <InfoCard
                iconName="pinhead:treasure-map"
                title="Trilhas de aprendizagem"
                description="Percursos formativos para quem atua no SEOS/MG."
                link="/seos/Trilhas"
                linkText="Acessar"
              />
              <InfoCard
                iconName="andrsrxn:file-paper-clip"
                title="Modelos de texto"
                description="Modelos de texto adaptáveis para uso em cada etapa o processo de tramitação de manifestações no SEOS/MG."
                link="/seos/docs/Guia_Respostas"
                linkText="Acessar"
              />
              <InfoCard
                iconName="mdi:format-list-bulleted"
                title="Lista de Ouvidorias"
                description="Situação das ouvidorias e pontos de resposta do SEOS/MG."
                link="/seos/docs/Lista_Ouvidorias"
                linkText="Acessar"
              />
              <InfoCard
                iconName="arcticons:microsoft-power-bi"
                title="Painéis e relatórios"
                description="Situação das manifestações do SEOS/MG."
                link="/seos/docs/SEOS/Paineis#secao-bi"
                linkText="Acessar"
              />
              <InfoCard
                iconName="mdi:calendar-month-outline"
                title="Agenda"
                description="Sensibilização, capacitações, reuniões e apresentações do SEOS/MG."
                link="/seos/docs/Agenda"
                linkText="Acessar"
              />
              <InfoCard
                iconName="cuida:headset-outline"
                title="Canais e sistemas"
                description="Sistemas oficiais e canais de atendimento do SEOS/MG."
                link="/seos/docs/Canais_Atendimento"
                linkText="Acessar"
              />
              <InfoCard
                iconName="mdi:file-document-outline"
                title="Termos de uso"
                description="Condições de acesso, uso dos materiais, privacidade e contato oficial do SEOS/MG."
                link="/seos/termos"
                linkText="Acessar"
              />
            </div>

            <style>{`
              .home-cards-grid {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 14px;
                align-items: stretch;
              }

              .home-cards-grid > * {
                min-width: 0;
                max-width: 100%;
              }

              @media screen and (max-width: 996px) {
                .home-cards-grid {
                  grid-template-columns: repeat(2, minmax(0, 1fr));
                  gap: 12px;
                }
              }

              @media screen and (max-width: 768px) {
                .hero.hero--primary {
                  padding: 1rem 0.75rem !important;
                }

                .home-hero-section {
                  margin-bottom: 1rem !important;
                  margin-top: 0.25rem !important;
                }

                .home-text-col {
                  padding-right: 12px !important;
                  padding-left: 12px !important;
                  margin-bottom: 1rem !important;
                }

                .home-text-col h2 {
                  margin-bottom: 0.75rem !important;
                  font-size: 1.35rem !important;
                }

                .home-text-col p {
                  text-align: left !important;
                  font-size: 0.9rem !important;
                  line-height: 1.5 !important;
                }

                .home-video-player {
                  margin: 0.75rem 0 0.5rem 0 !important;
                }

                .home-cards-section {
                  padding-top: 1.1rem !important;
                  margin-bottom: 2rem !important;
                }

                .home-cards-grid {
                  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
                  gap: 8px !important;
                }

                .home-cards-grid > * {
                  padding: 12px 10px !important;
                  border-radius: 8px !important;
                }

                .home-cards-grid h2,
                .home-cards-grid h3,
                .home-cards-grid h4,
                .home-cards-grid [class*='title'] {
                  font-size: 0.88rem !important;
                  line-height: 1.25 !important;
                  margin-bottom: 0.35rem !important;
                }

                .home-cards-grid p,
                .home-cards-grid [class*='description'] {
                  font-size: 0.76rem !important;
                  line-height: 1.35 !important;
                  margin-bottom: 0.6rem !important;
                }

                .home-cards-grid a,
                .home-cards-grid button {
                  padding: 0.35rem 0.75rem !important;
                  font-size: 0.8rem !important;
                }
              }

              @media screen and (max-width: 360px) {
                .home-cards-grid {
                  grid-template-columns: 1fr !important;
                }
              }
            `}</style>
          </section>

          <Feedback />
        </div>
      </main>
    </Layout>
  );
}