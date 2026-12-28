/* MINA Official • 2026-12-28. One explicitly opted-in stream, no automatic page views. */
(() => {
  'use strict';
  const host = 'https://djnaoyaman.github.io';
  const measurement = 'G-H8FLV1B8H1';
  const container = 'GTM-5C8NB8QH';
  const site = 'design_lineage', category = 'art_design', group = 'design_reference';
  // Fixed public paths only. Keep this list in sync with the published edition.
  const pages = new Set(["/design-lineage/", "/design-lineage/compare.html", "/design-lineage/compiler.html", "/design-lineage/entries/3d-clay-illustration.html", "/design-lineage/entries/africobra.html", "/design-lineage/entries/art-deco.html", "/design-lineage/entries/art-nouveau.html", "/design-lineage/entries/arts-and-crafts.html", "/design-lineage/entries/bauhaus.html", "/design-lineage/entries/bengal-school.html", "/design-lineage/entries/bento-layouts.html", "/design-lineage/entries/black-mountain-college.html", "/design-lineage/entries/brazilian-modernism.html", "/design-lineage/entries/brutalism.html", "/design-lineage/entries/china-new-woodcut.html", "/design-lineage/entries/collage.html", "/design-lineage/entries/critical-regionalism.html", "/design-lineage/entries/dada.html", "/design-lineage/entries/dansaekhwa.html", "/design-lineage/entries/de-stijl.html", "/design-lineage/entries/edo-kano.html", "/design-lineage/entries/esdi-rio.html", "/design-lineage/entries/first-nations-australia-design.html", "/design-lineage/entries/flat-design.html", "/design-lineage/entries/futurism.html", "/design-lineage/entries/generative-design.html", "/design-lineage/entries/glassmorphism.html", "/design-lineage/entries/grid-systems.html", "/design-lineage/entries/gutai.html", "/design-lineage/entries/hfg-ulm.html", "/design-lineage/entries/hideki-nakajima.html", "/design-lineage/entries/hurufiyya.html", "/design-lineage/entries/information-visualization.html", "/design-lineage/entries/international-style.html", "/design-lineage/entries/isotype.html", "/design-lineage/entries/ito-jakuchu.html", "/design-lineage/entries/jugendstil.html", "/design-lineage/entries/khartoum-school.html", "/design-lineage/entries/kinetic-typography.html", "/design-lineage/entries/kuwasawa-design-school.html", "/design-lineage/entries/maruyama-shijo.html", "/design-lineage/entries/material-design.html", "/design-lineage/entries/maximalist-web.html", "/design-lineage/entries/memphis.html", "/design-lineage/entries/metabolism.html", "/design-lineage/entries/mexican-muralism.html", "/design-lineage/entries/mid-century-modern.html", "/design-lineage/entries/mingei.html", "/design-lineage/entries/mono-ha.html", "/design-lineage/entries/nanga.html", "/design-lineage/entries/negritude-visual-culture.html", "/design-lineage/entries/neo-brutalism.html", "/design-lineage/entries/neoclassicism.html", "/design-lineage/entries/neumorphism.html", "/design-lineage/entries/new-bauhaus-chicago.html", "/design-lineage/entries/new-typography.html", "/design-lineage/entries/new-wave-typography.html", "/design-lineage/entries/nid-ahmedabad.html", "/design-lineage/entries/nsukka-school.html", "/design-lineage/entries/parametric-design.html", "/design-lineage/entries/photomontage.html", "/design-lineage/entries/pixel-art.html", "/design-lineage/entries/polish-poster-school.html", "/design-lineage/entries/postmodernism.html", "/design-lineage/entries/pre-raphaelites.html", "/design-lineage/entries/psychedelic-art.html", "/design-lineage/entries/punk-diy.html", "/design-lineage/entries/radical-design.html", "/design-lineage/entries/rinpa.html", "/design-lineage/entries/risograph.html", "/design-lineage/entries/rococo.html", "/design-lineage/entries/russian-avant-garde.html", "/design-lineage/entries/russian-constructivism.html", "/design-lineage/entries/santiniketan.html", "/design-lineage/entries/scandinavian-modern.html", "/design-lineage/entries/shiba-kokan.html", "/design-lineage/entries/shinkenchiku-kogei-gakuin.html", "/design-lineage/entries/shinko-shashin.html", "/design-lineage/entries/silkscreen.html", "/design-lineage/entries/skeuomorphism.html", "/design-lineage/entries/sosaku-hanga.html", "/design-lineage/entries/streamline-moderne.html", "/design-lineage/entries/supergraphics.html", "/design-lineage/entries/suprematism.html", "/design-lineage/entries/surrealism.html", "/design-lineage/entries/swiss-style.html", "/design-lineage/entries/taller-grafica-popular.html", "/design-lineage/entries/tropical-modernism.html", "/design-lineage/entries/tropicalismo.html", "/design-lineage/entries/typography-typesetting.html", "/design-lineage/entries/ukiyoe.html", "/design-lineage/entries/variable-font-expression.html", "/design-lineage/entries/vienna-secession.html", "/design-lineage/entries/vkhutemas.html", "/design-lineage/entries/wayo-graphic.html", "/design-lineage/entries/web-brutalism.html", "/design-lineage/entries/wiener-werkstaette.html", "/design-lineage/entries/y2k-revival.html", "/design-lineage/omochi-pop.html", "/design-lineage/timeline.html", "/design-lineage/works.html"]);
  const normalize = () => location.pathname.replace(/\/index\.html$/, '/');
  const path = normalize();
  if (location.origin !== host || !pages.has(path) || window.top !== window.self || window.__minaOfficial) return;
  const panel = document.querySelector('[data-mina-consent]');
  if (!panel || window.gtag || window.google_tag_manager ||
      document.querySelector('script[src*="googletagmanager.com/"]')) return;
  window.__minaOfficial = true;
  const consent = 'mina:consent:' + site + ':v1';
  const disable = 'ga-disable-' + measurement;
  const internal = ['mina:production','mina:opt-out','mina_internal','mina_analytics_disabled',
                    'mina.kpp.internal','kpp_internal','mina.kikizake.internal','buncho.analytics.qa'];
  const item = path.slice('/design-lineage/'.length).replace(/\.html$/,'').replace(/\/$/,'').replace(/\//g,'_') || 'index';
  const page = Object.freeze({
    site_id: site, site_category: category, content_group: group, content_id: item,
    page_location: host + path, page_title: 'DESIGN LINEAGE' + ' | ' + item, page_referrer: ''
  });
  let started = false, stopped = false, failed = false;
  const on = value => value === '1' || value === 'true';
  function choice() {
    try {
      const query = new URLSearchParams(location.search);
      if (query.has('q') || query.has('search')) return 'blocked';
      for (const field of ['a','b']) if (query.has(field) && query.get(field) !== '' &&
          !pages.has('/design-lineage/entries/' + query.get(field) + '.html')) return 'blocked';
      if (query.get('mina_no_track') === '1' || query.get('mina_internal') === '1') {
        localStorage.setItem('mina:production','1');
        return 'blocked';
      }
      if (location.origin !== host || normalize() !== path || navigator.webdriver || /CodexBrowser|HeadlessChrome/i.test(navigator.userAgent || '') ||
          navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1' ||
          window.minaOptOut || window.__MINA_INTERNAL__ || window['ga-disable-G-3HF3LB4BMR'] ||
          (window[disable] && !stopped) ||
          Object.keys(window).some(k => k.startsWith('ga-disable-') && k !== disable && window[k]) ||
          internal.some(k => on(localStorage.getItem(k)) || on(sessionStorage.getItem(k))) ||
          localStorage.getItem('analytics_consent') === 'denied' ||
          /(?:^|;\s*)(?:(?:mina_internal|mina_analytics_disabled|kpp_internal|mina:production|mina:opt-out)=(?:1|true)|analytics_consent=denied)(?:;|$)/.test(document.cookie) ||
          [...query.keys()].some(k => /^(?:(?:qa|debug|preview|test|analytics|release|mina_preview|mina_internal|mina_no_track)(?:$|[_-])|gtm_)/i.test(k)) ||
          query.get('via') === 'test' || /^#(?:preview|debug|qa|test|gtm_)/i.test(location.hash)) return 'blocked';
      return localStorage.getItem(consent) === 'granted' ? 'granted' : 'denied';
    } catch { return 'blocked'; }
  }
  function stop() {
    if (started) {
      window[disable] = true;
      stopped = true;
    }
  }
  // Explicit lists prevent raw search terms, names and arbitrary URLs entering events.
  const filterValues = {"category": ["all", "デザインシステム", "人物", "地域・実践", "学校・教育", "技法・方法", "様式・潮流", "歴史・運動", "歴史的な様式", "組織・工房", "近年トレンド"], "region": ["all", "アジア", "アフリカ", "オセアニア", "中南米", "北米", "国際", "日本", "欧州", "西アジア"], "field": ["all", "グラフィック", "テキスタイル", "デジタル", "プロダクト", "写真", "出版", "室内", "家具", "工芸", "建築", "彫刻", "情報設計", "教育", "書", "書籍", "版画", "絵画", "美術", "複合", "視覚伝達", "陶芸"], "period": ["all", "pre1900", "1900-1949", "1950-1999", "2000-", "unreviewed"]};
  const artworkIds = new Set(["klee_0", "klee_1", "klee_2"]);
  const isArticle = id => typeof id === 'string' && pages.has('/design-lineage/entries/' + id + '.html');
  function params(name, p) {
    if (name === 'share' && p.method === 'copy_link' && p.content_type === 'design_page')
      return {method:'copy_link', content_type:'design_page'};
    if (name === 'select_content' && p.content_type === 'design_entry' && isArticle(p.item_id))
      return {content_type:'design_entry', item_id:p.item_id};
    if (name === 'select_filter' && typeof p.filter_name === 'string' && typeof p.filter_value === 'string' && Object.hasOwn(filterValues,p.filter_name) &&
        filterValues[p.filter_name].includes(p.filter_value))
      return {filter_name:p.filter_name, filter_value:p.filter_value};
    if (name === 'compare_content' && p.item_count === 2 && p.content_id !== p.comparison_content_id) {
      const verify = p.content_type === 'design_entry' ? isArticle :
        p.content_type === 'artwork' ? id => artworkIds.has(id) : () => false;
      if (verify(p.content_id) && verify(p.comparison_content_id))
        return {content_type:p.content_type, compared_content_id:p.content_id,
          comparison_content_id:p.comparison_content_id, item_count:2};
    }
    return null;
  }
  function tag() { window.dataLayer.push(arguments); }
  function publish(name, fields) {
    if (stopped || failed || document.prerendering || choice() !== 'granted') {
      if (started && choice() !== 'granted') stop();
      return false;
    }
    tag('event', name, {...page, ...fields, send_to:measurement});
    return true;
  }
  window.minaTrack = (name, p = {}) => {
    try {
      if (!started || name === 'page_view') return false;
      const safe = params(name, p);
      return safe !== null && publish(name, safe);
    } catch { return false; }
  };
  function start() {
    if (started || stopped || failed || document.prerendering || choice() !== 'granted') return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    tag('consent','default',{analytics_storage:'granted', ad_storage:'denied',
      ad_user_data:'denied', ad_personalization:'denied', personalization_storage:'denied'});
    tag('set',{...page, send_page_view:false, allow_google_signals:false,
      allow_ad_personalization_signals:false, ads_data_redaction:true, url_passthrough:false});
    window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
    const tagScript = document.createElement('script');
    tagScript.async = true;
    tagScript.referrerPolicy = 'no-referrer';
    tagScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + container;
    tagScript.onerror = () => { failed = true; stop(); refresh(); };
    document.head.appendChild(tagScript);
    publish('page_view', {});
  }
  function button(label) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mina-choice';
    b.textContent = label;
    return b;
  }
  const toggle = button('アクセス解析の設定');
  const details = document.createElement('span');
  details.className = 'mina-details';
  details.hidden = true;
  details.id = 'mina-analytics-details';
  toggle.setAttribute('aria-controls',details.id);
  toggle.setAttribute('aria-expanded','false');
  const yes = button('許可する'), no = button('許可しない');
  details.append(' この作品の閲覧と操作を、サイト改善のためGoogle アナリティクスで集計します。許可するとCookieを使います。広告には利用しません。いつでも変更できます。 ',yes,' ',no);
  panel.append(toggle,details);
  function refresh() {
    const state = choice();
    if (state !== 'granted') stop();
    else try { start(); } catch { failed = true; stop(); }
    yes.disabled = state === 'blocked';
    toggle.setAttribute('aria-pressed',String(state === 'granted' && !failed && !stopped));
    toggle.textContent = 'アクセス解析の設定　' + (failed ? '読込失敗' : state !== 'granted' ? 'オフ' :
      stopped ? '次の表示からオン' : 'オン');
  }
  toggle.addEventListener('click', () => {
    details.hidden = !details.hidden;
    toggle.setAttribute('aria-expanded',String(!details.hidden));
    refresh();
  });
  function choose(value) {
    try {
      if (value === 'denied' || choice() !== 'blocked') localStorage.setItem(consent,value);
    } catch { stop(); }
    details.hidden = true;
    toggle.setAttribute('aria-expanded','false');
    refresh();
    toggle.focus();
  }
  yes.addEventListener('click', () => choose('granted'));
  no.addEventListener('click', () => choose('denied'));
  ['pageshow','storage','popstate','hashchange'].forEach(e => window.addEventListener(e,refresh));
  ['visibilitychange','prerenderingchange'].forEach(e => document.addEventListener(e,refresh));
  refresh();
})();
