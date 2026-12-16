---
sidebar_position: 4
---

import Accordion from '@site/src/components/dobravel';
import { LinkRow } from '@site/src/components/tabela';
import StatusNotice from '@site/src/components/StatusNotice';

# Paineis e relatórios

## Situação das manifestações do SEOS/MG {#secao-bi}

<section className="bi-section">

  {/* AVISO PARA DISPOSITIVOS MOBILE */}
  <div className="bi-mobile-only">
    <StatusNotice
      icon="gridicons:notice-outline"
      title="Visualização em tela ampla recomendada"
      badge=""
      description="Para uma melhor experiência de visualização, recomendamos acessar este painel por um computador."
      compact={true}
    />
  </div>

  <div className="bi-mobile-scroll">
    <div className="bi-report-container">
      <iframe
        src="https://app.powerbi.com/view?r=eyJrIjoiMmQwOWRhZWUtZmRmYS00NjJhLTkxZDQtYTQyZGJkNzcxZmFiIiwidCI6IjUzMzU2OTg2LTY4OGMtNGNiOS1hZTNhLWU4ZGJmNjkxMWE0MyJ9&pageName=1f31c2184a0390c03010"
        title="BI Interno - Situação das manifestações do SEOS/MG"
        allowFullScreen
      />
    </div>
  </div>

  <p className="bi-dica-navegacao">
    <strong>
      Dica: você pode verificar os diferentes tipos de consultas e relatórios ao trocar as páginas do painel clicando nas setas ou no meio da barra inferior.
    </strong>
  </p>

</section>

<style>{`
  .bi-section {
    width: 100%;
    margin-bottom: 30px;
  }

  .bi-dica-navegacao {
    margin: 12px 0 0;
    text-align: center;
    font-size: 0.92rem;
    line-height: 1.45;
  }

  /* AVISO MOBILE: oculto no desktop */
  .bi-mobile-only {
    display: none;
  }

  /* CONTAINER DESKTOP: altura ajustada para reduzir espaço vazio embaixo */
  .bi-mobile-scroll {
    width: 100%;
    height: 540px;
    min-height: 460px;
    overflow: hidden;
    border: 1px solid var(--ifm-color-emphasis-300);
    border-radius: 8px;
    background: #fff;
    transition: height 0.22s ease;
  }

  .bi-report-container {
    width: 100%;
    height: 100%;
    position: relative;
  }

  .bi-report-container iframe {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none !important;
    border: none;
  }

  /* TABLETS E CELULARES */
  @media screen and (max-width: 768px) {
    .bi-mobile-only {
      display: block;
      margin-bottom: 0.75rem;
    }

    .bi-dica-navegacao {
      font-size: 0.86rem;
    }

    .bi-mobile-scroll {
      height: 600px;
      min-height: 600px;
      overflow-x: auto;
      overflow-y: auto;
      overscroll-behavior: contain;
      touch-action: pan-x pan-y;
      -webkit-overflow-scrolling: touch;
    }

    .bi-report-container {
      width: 900px !important;
      min-width: 900px !important;
      height: 600px;
    }

    .bi-report-container iframe {
      width: 900px !important;
      min-width: 900px !important;
      max-width: none !important;
      height: 600px !important;
    }
  }

  /* CELULARES PEQUENOS */
  @media screen and (max-width: 380px) {
    .bi-report-container,
    .bi-report-container iframe {
      width: 900px !important;
      min-width: 900px !important;
    }
  }
`}</style>

---

## Relatórios

### Trimestrais

<Accordion title="2026">
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <LinkRow 
      tema="1° Relatório trimestral 2026" 
      desc="Relatório 1º Trimestre 2026" 
      url="/seos/img/1° Relatório trimestral 2026.pdf" 
    />
    <LinkRow 
      tema="2° Relatório trimestral 2026" 
      desc="Relatório 2º Trimestre 2026" 
      url="/seos/img/2° Relatório trimestral 2026.pdf" 
    />
  </div>
</Accordion>

<Accordion title="2025">
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <LinkRow 
      tema="1° Relatório trimestral 2025" 
      desc="Relatório 1º Trimestre 2025" 
      url="/seos/img/1° Relatório trimestral 2025.pdf" 
    />
    <LinkRow 
      tema="2° Relatório trimestral 2025" 
      desc="Relatório 2º Trimestre 2025" 
      url="/seos/img/2° Relatório trimestral 2025.pdf" 
    />
    <LinkRow 
      tema="3° Relatório trimestral 2025" 
      desc="Relatório 3º Trimestre 2025" 
      url="/seos/img/3° Relatório trimestral 2025.pdf" 
    />
    <LinkRow 
      tema="4° Relatório trimestral 2025" 
      desc="Relatório 4º Trimestre 2025"
      url="/seos/img/4° Relatório Trimestral 2025.pdf" 
    />
  </div>
</Accordion>

<Accordion title="2024">
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <LinkRow 
      tema="1° Relatório trimestral 2024" 
      desc="Relatório 1º Trimestre 2024" 
      url="/seos/img/1° Relatório trimestral 2024.pdf" 
    />
    <LinkRow 
      tema="2° Relatório trimestral 2024" 
      desc="Relatório 2º Trimestre 2024" 
      url="/seos/img/2° Relatório trimestral 2024.pdf" 
    />
    <LinkRow 
      tema="3° Relatório trimestral 2024" 
      desc="Relatório 3º Trimestre 2024" 
      url="/seos/img/3° Relatório Trimestral 2024.pdf" 
    />
    <LinkRow 
      tema="4° Relatório trimestral 2024" 
      desc="Relatório 4º Trimestre 2024"
      url="/seos/img/4° Relatório Trimestral 2024.pdf" 
    />
  </div>
</Accordion>

### Anuais

<Accordion title="2025">
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <LinkRow 
      tema="Relatório Anual 2025" 
      desc="Relatório Anual 2025" 
      url="/seos/img/Relatório Anual 2025.pdf" 
    />
  </div>
</Accordion>

<Accordion title="2024">
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <LinkRow 
      tema="Relatório Anual 2024" 
      desc="Relatório Anual 2024" 
      url="/seos/img/Relatório Anual 2024.pdf" 
    />
  </div>
</Accordion>