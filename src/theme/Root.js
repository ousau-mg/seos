import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { useLocation } from '@docusaurus/router';
import { Icon } from '@iconify/react';
import Feedback from '@site/src/components/Feedback';

const ATALHOS_SECOES = [
  {
    titulo: 'Normas e diretrizes',
    icone: 'akar-icons:book',
    link: '/seos/docs/SEOS/Normas_Diretrizes',
  },
  {
    titulo: 'Painéis e relatórios',
    icone: 'arcticons:microsoft-power-bi',
    link: '/seos/docs/SEOS/Paineis#secao-bi',
  },
  {
    titulo: 'Agenda',
    icone: 'mdi:calendar-month-outline',
    link: '/seos/docs/Agenda',
  },
  {
    titulo: 'Lista de Ouvidorias',
    icone: 'mdi:format-list-bulleted',
    link: '/seos/docs/Lista_Ouvidorias',
  },
  {
    titulo: 'Modelos de texto',
    icone: 'andrsrxn:file-paper-clip',
    link: '/seos/docs/Guia_Respostas',
  },
  {
    titulo: 'Canais e sistemas',
    icone: 'cuida:headset-outline',
    link: '/seos/docs/Canais_Atendimento',
  },
];

export default function Root({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const rootsCriados = [];
    const containersMontados = new WeakSet();
    let rafId = null;
    let timerPosTransicao = null;

    const normalizarRota = (url) => {
      const semHash = String(url || '').split('#')[0].split('?')[0];
      return semHash.replace(/\/+$/, '').toLowerCase() || '/';
    };

    const itemEstaAtivo = (itemLink) => {
      const atual = normalizarRota(window.location.pathname || pathname);
      const alvo = normalizarRota(itemLink);

      if (atual === alvo) return true;
      if (alvo !== '/seos/trilhas' && atual.startsWith(`${alvo}/`)) return true;
      return false;
    };

    const atualizarEstadoAtivoIcones = () => {
      const links = document.querySelectorAll('.seos-item-icone-recolhido');
      links.forEach((linkEl) => {
        const href = linkEl.getAttribute('href') || '';
        const ativo = itemEstaAtivo(href);
        linkEl.classList.toggle('is-active', ativo);
        if (ativo) {
          linkEl.setAttribute('aria-current', 'page');
        } else {
          linkEl.removeAttribute('aria-current');
        }
      });
    };

    const montarIcone = (container, nomeIcone, tamanho = 18) => {
      if (!container || containersMontados.has(container)) return;
      containersMontados.add(container);

      const root = createRoot(container);
      root.render(
        <Icon
          icon={nomeIcone}
          color="currentColor"
          width={tamanho}
          height={tamanho}
          style={{
            width: `${tamanho}px`,
            height: `${tamanho}px`,
            display: 'block',
            flexShrink: 0,
          }}
        />
      );
      rootsCriados.push(root);
    };

    const obterSidebarContainer = () => {
      return document.querySelector(
        'aside[class*="docSidebarContainer"], .theme-doc-sidebar-container, aside[class*="docSidebarCollapsed"]'
      );
    };

    const paginaTemSidebar = () => {
      return Boolean(
        obterSidebarContainer() ||
          document.querySelector(
            'button[class*="collapseSidebarButton"], [class*="expandButton"]'
          )
      );
    };

    const removerPainel = () => {
      document.querySelectorAll('.seos-painel-recolhido').forEach((el) => el.remove());
    };

    const limparTudo = () => {
      document.documentElement.classList.remove('seos-sidebar-recolhida');
      removerPainel();
      document.querySelectorAll('.seos-btn-sidebar-fluido').forEach((el) => el.remove());
    };

    const clicarBotaoNativoSidebar = () => {
      const btnExpand = document.querySelector(
        '[class*="expandButton"], aside[class*="docSidebarCollapsed"] button, button[aria-label*="Expand sidebar"], button[title*="Expand sidebar"]'
      );
      const btnCollapse = document.querySelector(
        'button[class*="collapseSidebarButton"], button[aria-label*="Collapse sidebar"], button[title*="Collapse sidebar"]'
      );

      if (btnExpand && btnExpand.getBoundingClientRect().width > 0) {
        btnExpand.click();
        return;
      }
      if (btnCollapse) {
        btnCollapse.click();
      }
    };

    const sidebarEstaRecolhida = () => {
      const expandBtn = document.querySelector(
        '[class*="expandButton"], aside[class*="docSidebarCollapsed"] button'
      );
      if (expandBtn && expandBtn.getBoundingClientRect().width > 0) {
        return true;
      }

      const aside = obterSidebarContainer();
      if (!aside) return false;

      if (aside.className && /collapsed/i.test(aside.className)) {
        return true;
      }

      const nav = aside.querySelector('nav.menu');
      const asideRect = aside.getBoundingClientRect();
      const navRect = nav ? nav.getBoundingClientRect() : { width: 0, height: 0 };

      return asideRect.width <= 10 || navRect.width <= 10 || navRect.height <= 10;
    };

    const garantirPainelIcones = () => {
      if (document.querySelector('.seos-painel-recolhido')) {
        atualizarEstadoAtivoIcones();
        return;
      }

      const painel = document.createElement('aside');
      painel.className = 'seos-painel-recolhido';
      painel.setAttribute('aria-label', 'Atalhos rápidos das seções');

      const listaIcones = document.createElement('div');
      listaIcones.className = 'seos-lista-icones-recolhido';

      ATALHOS_SECOES.forEach((item) => {
        const ativo = itemEstaAtivo(item.link);
        const linkEl = document.createElement('a');
        linkEl.href = item.link;
        linkEl.title = item.titulo;
        linkEl.setAttribute('aria-label', item.titulo);
        linkEl.className = `seos-item-icone-recolhido${ativo ? ' is-active' : ''}`;
        if (ativo) linkEl.setAttribute('aria-current', 'page');

        const mountItem = document.createElement('span');
        mountItem.className = 'seos-icone-mount';
        linkEl.appendChild(mountItem);
        listaIcones.appendChild(linkEl);

        montarIcone(mountItem, item.icone, 19);
      });

      painel.appendChild(listaIcones);
      document.body.appendChild(painel);
    };

    const garantirBotaoUnico = () => {
      let btn = document.querySelector('.seos-btn-sidebar-fluido');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'seos-btn-sidebar-fluido';

        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          clicarBotaoNativoSidebar();
        });

        const mount = document.createElement('span');
        mount.className = 'seos-icone-mount';
        btn.appendChild(mount);

        document.body.appendChild(btn);
        montarIcone(mount, 'mdi:dock-left', 18);
      }
      return btn;
    };

    const posicionarBotao = (btn, recolhida) => {
      if (recolhida) {
        btn.style.top = '72px';
        btn.style.left = '11px';
        return;
      }

      // Alinha à esquerda do breadcrumb sem cobrir a casinha
      btn.style.top = '82px';
      const aside = obterSidebarContainer();
      const larguraSidebar = aside ? aside.getBoundingClientRect().width : 0;
      const baseLeft = larguraSidebar > 80 ? Math.round(larguraSidebar) : 245;
      btn.style.left = `${baseLeft + 8}px`;
    };

    const sincronizar = () => {
      if (window.innerWidth < 997 || !paginaTemSidebar()) {
        limparTudo();
        return;
      }

      const recolhida = sidebarEstaRecolhida();
      const btn = garantirBotaoUnico();

      document.documentElement.classList.toggle('seos-sidebar-recolhida', recolhida);
      btn.classList.toggle('is-recolhida', recolhida);
      btn.title = recolhida ? 'Expandir menu lateral' : 'Recolher menu lateral';
      btn.setAttribute('aria-label', btn.title);
      posicionarBotao(btn, recolhida);

      if (recolhida) {
        garantirPainelIcones();
        atualizarEstadoAtivoIcones();
      } else {
        removerPainel();
      }
    };

    const agendar = () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (timerPosTransicao) clearTimeout(timerPosTransicao);

      rafId = requestAnimationFrame(() => {
        sincronizar();
        timerPosTransicao = setTimeout(sincronizar, 280);
      });
    };

    agendar();

    const observer = new MutationObserver(agendar);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style'],
    });

    window.addEventListener('resize', agendar);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (timerPosTransicao) clearTimeout(timerPosTransicao);
      observer.disconnect();
      window.removeEventListener('resize', agendar);
      limparTudo();
      setTimeout(() => {
        rootsCriados.forEach((r) => {
          try {
            r.unmount();
          } catch {}
        });
      }, 0);
    };
  }, [pathname]);

  return (
    <>
      {children}
      <Feedback />
    </>
  );
}