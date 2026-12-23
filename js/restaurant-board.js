/* 上海餐饮清洗数据 · 交互展板（TOP30） */
(function () {
  'use strict';

  var STATS = {
    stores: 64028,
    reviews: 1976.5,
    price: 71.2,
    districts: 17,
    categories: 28
  };

  var ROWS = [
    {"类别":"川菜","行政区":"黄浦区","点评数":38643,"口味":7.4,"环境":6.6,"服务":6.4,"人均消费":67,"Lng":121.4755795,"Lat":31.22903958},
    {"类别":"火锅","行政区":"浦东新区","点评数":35708,"口味":8.3,"环境":8,"服务":8.2,"人均消费":118,"Lng":121.5118218,"Lat":31.23174631},
    {"类别":"快餐","行政区":"黄浦区","点评数":33183,"口味":7.9,"环境":7.4,"服务":7.5,"人均消费":49,"Lng":121.4761655,"Lat":31.22878936},
    {"类别":"火锅","行政区":"虹口区","点评数":33146,"口味":8.7,"环境":8.6,"服务":8.6,"人均消费":123,"Lng":121.473874,"Lat":31.27243547},
    {"类别":"浙菜","行政区":"长宁区","点评数":32881,"口味":8.5,"环境":8.9,"服务":8.3,"人均消费":82,"Lng":121.4119972,"Lat":31.22097296},
    {"类别":"疆菜","行政区":"杨浦区","点评数":30859,"口味":8.8,"环境":8.5,"服务":8.4,"人均消费":91,"Lng":121.5088512,"Lat":31.30506634},
    {"类别":"火锅","行政区":"黄浦区","点评数":27893,"口味":9,"环境":8.3,"服务":8.8,"人均消费":144,"Lng":121.4762508,"Lat":31.22896353},
    {"类别":"南菜","行政区":"黄浦区","点评数":27861,"口味":8.4,"环境":8.8,"服务":8.6,"人均消费":95,"Lng":121.4712303,"Lat":31.23634004},
    {"类别":"海鲜","行政区":"虹口区","点评数":27604,"口味":8.6,"环境":8.5,"服务":8.4,"人均消费":112,"Lng":121.473874,"Lat":31.27243547},
    {"类别":"火锅","行政区":"卢湾区","点评数":27043,"口味":9.1,"环境":8.7,"服务":8.9,"人均消费":135,"Lng":121.4632161,"Lat":31.20856271},
    {"类别":"火锅","行政区":"徐汇区","点评数":26820,"口味":7.7,"环境":6.9,"服务":7.2,"人均消费":88,"Lng":121.4408209,"Lat":31.19893911},
    {"类别":"疆菜","行政区":"浦东新区","点评数":26159,"口味":9,"环境":8.7,"服务":8.6,"人均消费":93,"Lng":121.5232221,"Lat":31.22495837},
    {"类别":"亚菜","行政区":"黄浦区","点评数":25785,"口味":8.4,"环境":8.7,"服务":8.3,"人均消费":98,"Lng":121.480033,"Lat":31.23881685},
    {"类别":"料理","行政区":"黄浦区","点评数":25739,"口味":7.7,"环境":7.5,"服务":7.4,"人均消费":82,"Lng":121.4712303,"Lat":31.23634004},
    {"类别":"粤菜","行政区":"徐汇区","点评数":25365,"口味":7.7,"环境":7.7,"服务":7,"人均消费":99,"Lng":121.4534137,"Lat":31.2174025},
    {"类别":"美食","行政区":"静安区","点评数":25191,"口味":8.3,"环境":9,"服务":8.7,"人均消费":147,"Lng":121.4418056,"Lat":31.2274723},
    {"类别":"川菜","行政区":"静安区","点评数":24531,"口味":7.7,"环境":7.4,"服务":6.9,"人均消费":94,"Lng":121.461839,"Lat":31.22992406},
    {"类别":"浙菜","行政区":"静安区","点评数":24257,"口味":7.5,"环境":6.8,"服务":6.5,"人均消费":107,"Lng":121.4474087,"Lat":31.21978113},
    {"类别":"粤菜","行政区":"卢湾区","点评数":23589,"口味":7,"环境":6.2,"服务":6.1,"人均消费":81,"Lng":121.4616152,"Lat":31.22049291},
    {"类别":"粤菜","行政区":"徐汇区","点评数":23451,"口味":8.3,"环境":8.4,"服务":7.8,"人均消费":87,"Lng":121.4324799,"Lat":31.19893594},
    {"类别":"浙菜","行政区":"闸北区","点评数":23351,"口味":7.1,"环境":7.3,"服务":6.9,"人均消费":68,"Lng":121.4676279,"Lat":31.24498231},
    {"类别":"川菜","行政区":"浦东新区","点评数":23199,"口味":8.8,"环境":8.7,"服务":9.1,"人均消费":112,"Lng":121.5188691,"Lat":31.23079574},
    {"类别":"亚菜","行政区":"闸北区","点评数":23133,"口味":7.9,"环境":7.5,"服务":7.2,"人均消费":104,"Lng":121.4470248,"Lat":31.27636603},
    {"类别":"川菜","行政区":"黄浦区","点评数":22949,"口味":8,"环境":7.9,"服务":7.5,"人均消费":101,"Lng":121.4781395,"Lat":31.23751398},
    {"类别":"本菜","行政区":"长宁区","点评数":22853,"口味":9.1,"环境":9.1,"服务":9.1,"人均消费":364,"Lng":121.3994539,"Lat":31.20637148},
    {"类别":"浙菜","行政区":"徐汇区","点评数":22685,"口味":8.6,"环境":9,"服务":8.5,"人均消费":89,"Lng":121.4339899,"Lat":31.19704523},
    {"类别":"浙菜","行政区":"黄浦区","点评数":22075,"口味":8.3,"环境":8.3,"服务":8.1,"人均消费":68,"Lng":121.4662765,"Lat":31.23439653},
    {"类别":"浙菜","行政区":"黄浦区","点评数":21968,"口味":8.2,"环境":8.3,"服务":8.1,"人均消费":64,"Lng":121.4709423,"Lat":31.23706392},
    {"类别":"火锅","行政区":"黄浦区","点评数":21760,"口味":8.5,"环境":8.4,"服务":8.2,"人均消费":154,"Lng":121.4768449,"Lat":31.22845646},
    {"类别":"川菜","行政区":"杨浦区","点评数":21686,"口味":8.6,"环境":8.3,"服务":9,"人均消费":93,"Lng":121.5067532,"Lat":31.29984623}
  ];

  var COLUMNS = [
    { key: '排名', label: '排名', sortable: false },
    { key: '类别', label: '类别', sortable: true },
    { key: '行政区', label: '行政区', sortable: true },
    { key: '点评数', label: '点评数', sortable: true },
    { key: '口味', label: '口味', sortable: true },
    { key: '环境', label: '环境', sortable: true },
    { key: '服务', label: '服务', sortable: true },
    { key: '人均消费', label: '人均消费', sortable: true },
    { key: 'Lng', label: 'Lng', sortable: true },
    { key: 'Lat', label: 'Lat', sortable: true }
  ];

  function fmt(n) {
    return typeof n === 'number' ? n.toLocaleString('zh-CN') : n;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderBoard(board) {
    var categories = [];
    ROWS.forEach(function (r) {
      if (categories.indexOf(r['类别']) === -1) categories.push(r['类别']);
    });
    categories.sort(function (a, b) { return a.localeCompare(b, 'zh-CN'); });

    var opts = categories.map(function (c) {
      return '<option value="' + esc(c) + '">' + esc(c) + '</option>';
    }).join('');

    var heads = COLUMNS.map(function (c) {
      return '<th data-key="' + c.key + '"' + (c.sortable ? '' : ' style="cursor:default"') + '>' +
        c.label + (c.sortable ? '<span class="rb-arrow">↕</span>' : '') + '</th>';
    }).join('');

    board.innerHTML =
      '<h3 class="rb-title">上海餐饮清洗数据 · 人气 TOP30</h3>' +
      '<p class="rb-desc">数据源：《上海餐饮_清洗后.xlsx》｜共 ' + fmt(STATS.stores) + ' 条有效记录、9 个字段。下方可输入关键词、按类别筛选，或点击表头排序。</p>' +
      '<div class="rb-stats">' +
        '<div class="rb-stat"><span class="rb-stat-value">' + fmt(STATS.stores) + '</span><span class="rb-stat-label">门店记录</span></div>' +
        '<div class="rb-stat"><span class="rb-stat-value">' + STATS.reviews + ' 万</span><span class="rb-stat-label">点评总数</span></div>' +
        '<div class="rb-stat"><span class="rb-stat-value">¥' + STATS.price + '</span><span class="rb-stat-label">人均均值（非零）</span></div>' +
        '<div class="rb-stat"><span class="rb-stat-value">' + STATS.districts + ' / ' + STATS.categories + '</span><span class="rb-stat-label">行政区 / 品类</span></div>' +
      '</div>' +
      '<div class="rb-controls">' +
        '<input type="text" class="rb-search" placeholder="搜索类别或行政区，如：火锅 / 浦东" aria-label="搜索餐饮数据">' +
        '<select class="rb-category" aria-label="按类别筛选"><option value="">全部类别</option>' + opts + '</select>' +
        '<span class="rb-hint">点击表头排序 · 当前按点评数降序</span>' +
      '</div>' +
      '<div class="rb-table-wrap"><table><thead><tr>' + heads + '</tr></thead><tbody class="rb-body"></tbody></table></div>' +
      '<a class="rb-download" href="/files/上海餐饮_清洗后.xlsx" download>下载完整清洗表（64,028 行）</a>' +
      '<p class="rb-note">说明：人均消费 = 0 与点评数 = 0 多为清洗时的缺失占位，统计均值时已剔除；表中保留部分旧行政区划名称，口径来自较早年份。</p>';

    var body = board.querySelector('.rb-body');
    var search = board.querySelector('.rb-search');
    var category = board.querySelector('.rb-category');
    var hint = board.querySelector('.rb-hint');
    var state = { key: '点评数', dir: -1 };

    function draw() {
      var q = search.value.trim().toLowerCase();
      var cat = category.value;
      var list = ROWS.filter(function (r) {
        var matchQ = !q || (r['类别'] + ' ' + r['行政区']).toLowerCase().indexOf(q) !== -1;
        var matchC = !cat || r['类别'] === cat;
        return matchQ && matchC;
      });

      list.sort(function (a, b) {
        var x = a[state.key], y = b[state.key];
        if (typeof x === 'string') return x.localeCompare(y, 'zh-CN') * state.dir;
        return (x - y) * state.dir;
      });

      body.innerHTML = list.map(function (r, i) {
        return '<tr>' +
          '<td><span class="rb-rank">' + (i + 1) + '</span></td>' +
          '<td>' + esc(r['类别']) + '</td>' +
          '<td>' + esc(r['行政区']) + '</td>' +
          '<td>' + fmt(r['点评数']) + '</td>' +
          '<td>' + r['口味'] + '</td>' +
          '<td>' + r['环境'] + '</td>' +
          '<td>' + r['服务'] + '</td>' +
          '<td>' + fmt(r['人均消费']) + '</td>' +
          '<td>' + r['Lng'] + '</td>' +
          '<td>' + r['Lat'] + '</td>' +
          '</tr>';
      }).join('') || '<tr><td colspan="10" style="padding:22px;color:#8FA39C">没有匹配的数据</td></tr>';

      board.querySelectorAll('th[data-key]').forEach(function (th) {
        var active = th.getAttribute('data-key') === state.key;
        th.classList.toggle('rb-sorted', active);
        var arrow = th.querySelector('.rb-arrow');
        if (arrow) arrow.textContent = active ? (state.dir === -1 ? '↓' : '↑') : '↕';
      });
      hint.textContent = '按 ' + state.key + (state.dir === -1 ? ' 降序' : ' 升序') + ' · 点击表头切换';
    }

    search.addEventListener('input', draw);
    category.addEventListener('change', draw);
    board.querySelectorAll('th[data-key]').forEach(function (th) {
      th.addEventListener('click', function () {
        var key = th.getAttribute('data-key');
        if (state.key === key) state.dir = -state.dir;
        else { state.key = key; state.dir = -1; }
        draw();
      });
    });

    draw();
  }

  function init() {
    if (window.__rbInit) return;
    if (!ROWS.length) return;
    window.__rbInit = true;
    document.querySelectorAll('.restaurant-board[data-board]').forEach(renderBoard);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  document.addEventListener('pjax:complete', function () { window.__rbInit = false; init(); });
})();
