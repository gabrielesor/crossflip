const keys = [
  'instructions', 'language', 'help', 'mode', 'easy', 'medium', 'hard', 'daily',
  'moves', 'best', 'new', 'reset', 'undo', 'hint', 'howToPlay', 'rules',
  'installTitle', 'install', 'close', 'update', 'boardLabel', 'cell', 'on', 'off',
  'win', 'hintStatus', 'resetStatus', 'newStatus', 'undoStatus',
  'installApple', 'installAndroid', 'installDesktop', 'installed', 'description',
  'dailyStatus', 'gameStatus', 'updateError', 'settings',
];

const messages = {
  en: [
    'Tap a tile to flip it and its neighbors above, below, left and right. Turn every light off.',
    'Language', 'Help', 'Puzzle', 'Easy', 'Medium', 'Hard', 'Daily',
    'Moves', 'Best', 'New puzzle', 'Reset', 'Undo', 'Hint', 'How to play',
    'Tap any tile to flip it and the tiles directly above, below, left and right. Turn all the lights off to win. Your best score is the fewest moves used on this puzzle. The daily puzzle changes at midnight UTC.',
    'Install CrossFlip', 'Install', 'Close', 'Update available · Reload', 'Puzzle board',
    'Row {row}, column {column}: {state}', 'on', 'off',
    'All lights out in {moves}!', 'Try row {row}, column {column}.',
    'Puzzle reset.', 'New puzzle ready.', 'Move undone.',
    'In Safari, tap Share (you may need to open the More menu), then Add to Home Screen.',
    'Open your browser menu and choose Install app or Add to Home screen.',
    'Look for the install icon in the address bar or the install option in your browser menu.',
    'CrossFlip is running as an installed app.', 'A five-by-five puzzle. Flip tiles and turn off every light.',
    'Today’s puzzle is ready.', '{count} lights on.', 'Update could not start. Try again.', 'Settings',
  ],
  it: [
    'Tocca una casella per invertire il suo stato e quello delle caselle sopra, sotto, a sinistra e a destra. Spegni tutte le luci.',
    'Lingua', 'Aiuto', 'Schema', 'Facile', 'Medio', 'Difficile', 'Del giorno',
    'Mosse', 'Record', 'Nuovo schema', 'Ricomincia', 'Annulla', 'Suggerimento', 'Come si gioca',
    'Tocca una casella per accendere o spegnere quella casella e quelle subito sopra, sotto, a sinistra e a destra. Spegni tutte le luci per vincere. Il record è il minor numero di mosse per questo schema. Lo schema del giorno cambia a mezzanotte UTC.',
    'Installa CrossFlip', 'Installa', 'Chiudi', 'Aggiornamento disponibile · Ricarica', 'Griglia di gioco',
    'Riga {row}, colonna {column}: {state}', 'accesa', 'spenta',
    'Hai spento tutte le luci in {moves} mosse!', 'Prova riga {row}, colonna {column}.',
    'Schema ripristinato.', 'Nuovo schema pronto.', 'Mossa annullata.',
    'In Safari tocca Condividi (potrebbe essere necessario aprire il menu Altro), poi Aggiungi alla schermata Home.',
    'Apri il menu del browser e scegli Installa app o Aggiungi a schermata Home.',
    'Cerca l’icona di installazione nella barra degli indirizzi o la voce di installazione nel menu del browser.',
    'CrossFlip è aperto come app installata.', 'Un rompicapo di cinque caselle per lato. Inverti le caselle e spegni tutte le luci.',
    'Lo schema del giorno è pronto.', 'Luci accese: {count}.', 'Impossibile avviare l’aggiornamento. Riprova.', 'Impostazioni',
  ],
  es: [
    'Toca una casilla para cambiarla junto con las de arriba, abajo, a la izquierda y a la derecha. Apaga todas las luces.',
    'Idioma', 'Ayuda', 'Tablero', 'Fácil', 'Medio', 'Difícil', 'Del día',
    'Movimientos', 'Récord', 'Nuevo tablero', 'Reiniciar', 'Deshacer', 'Pista', 'Cómo se juega',
    'Toca una casilla para encender o apagar esa casilla y las que están justo arriba, abajo, a la izquierda y a la derecha. Apaga todas las luces para ganar. Tu récord es el menor número de movimientos en este tablero. El tablero del día cambia a medianoche UTC.',
    'Instalar CrossFlip', 'Instalar', 'Cerrar', 'Actualización disponible · Recargar', 'Tablero de juego',
    'Fila {row}, columna {column}: {state}', 'encendida', 'apagada',
    '¡Has apagado todas las luces en {moves} movimientos!', 'Prueba en la fila {row}, columna {column}.',
    'Tablero reiniciado.', 'Nuevo tablero listo.', 'Movimiento deshecho.',
    'En Safari, toca Compartir (puede que esté en el menú Más) y luego Añadir a pantalla de inicio.',
    'Abre el menú del navegador y elige Instalar aplicación o Añadir a pantalla de inicio.',
    'Busca el icono de instalación en la barra de direcciones o la opción de instalación en el menú del navegador.',
    'CrossFlip está abierto como aplicación instalada.', 'Un rompecabezas de cinco por cinco. Cambia las casillas y apaga todas las luces.',
    'El tablero del día está listo.', 'Luces encendidas: {count}.', 'No se pudo iniciar la actualización. Inténtalo de nuevo.', 'Ajustes',
  ],
  sl: [
    'Dotakni se polja, da preklopiš njega in polja nad, pod, levo in desno od njega. Ugasni vse luči.',
    'Jezik', 'Pomoč', 'Uganka', 'Lahka', 'Srednja', 'Težka', 'Dnevna',
    'Poteze', 'Rekord', 'Nova uganka', 'Ponastavi', 'Razveljavi', 'Namig', 'Kako igrati',
    'Dotakni se polja, da prižgeš ali ugasneš njega in polja neposredno nad, pod, levo in desno od njega. Za zmago ugasni vse luči. Tvoj rekord je najmanjše število potez pri tej uganki. Dnevna uganka se zamenja ob polnoči po UTC.',
    'Namesti CrossFlip', 'Namesti', 'Zapri', 'Na voljo je posodobitev · Znova naloži', 'Igralna mreža',
    'Vrstica {row}, stolpec {column}: {state}', 'prižgano', 'ugasnjeno',
    'Vse luči so ugasnjene! Število potez: {moves}.', 'Poskusi polje v vrstici {row} in stolpcu {column}.',
    'Uganka je ponastavljena.', 'Nova uganka je pripravljena.', 'Poteza je razveljavljena.',
    'V Safariju tapni Deli (morda moraš odpreti meni Več), nato Dodaj na začetni zaslon.',
    'Odpri meni brskalnika in izberi Namesti aplikacijo ali Dodaj na začetni zaslon.',
    'Poišči ikono za namestitev v naslovni vrstici ali možnost namestitve v meniju brskalnika.',
    'CrossFlip je odprt kot nameščena aplikacija.', 'Uganka na mreži pet krat pet. Preklapljaj polja in ugasni vse luči.',
    'Dnevna uganka je pripravljena.', 'Prižgane luči: {count}.', 'Posodobitve ni bilo mogoče začeti. Poskusi znova.', 'Nastavitve',
  ],
  zh: [
    '点击一个格子，切换它和上下左右格子的亮灭状态。熄灭所有灯。',
    '语言', '帮助', '关卡', '简单', '中等', '困难', '每日挑战',
    '步数', '最佳', '新关卡', '重置', '撤销', '提示', '玩法',
    '点击任意格子，可同时切换它和正上、正下、正左、正右格子的亮灭状态。熄灭所有灯即可获胜。最佳成绩是完成本关的最少步数。每日挑战在协调世界时（UTC）零点更新。',
    '安装 CrossFlip', '安装', '关闭', '有更新 · 重新加载', '游戏棋盘',
    '第 {row} 行，第 {column} 列：{state}', '亮', '灭',
    '用 {moves} 步熄灭了所有灯！', '试试第 {row} 行、第 {column} 列。',
    '关卡已重置。', '新关卡已就绪。', '已撤销上一步。',
    '在 Safari 中，点击“分享”（可能需要先打开“更多”菜单），再选择“添加到主屏幕”。',
    '打开浏览器菜单，选择“安装应用”或“添加到主屏幕”。',
    '在地址栏查找安装图标，或在浏览器菜单中查找安装选项。',
    'CrossFlip 正作为已安装的应用运行。', '五乘五益智游戏。切换格子，熄灭所有灯。',
    '今日挑战已就绪。', '还有 {count} 盏灯亮着。', '无法开始更新。请重试。', '设置',
  ],
  ko: [
    '칸을 누르면 그 칸과 상하좌우 칸의 불이 바뀝니다. 모든 불을 끄세요.',
    '언어', '도움말', '퍼즐', '쉬움', '보통', '어려움', '오늘의 퍼즐',
    '이동 수', '최고 기록', '새 퍼즐', '다시 시작', '되돌리기', '힌트', '게임 방법',
    '칸을 누르면 그 칸과 바로 위, 아래, 왼쪽, 오른쪽 칸의 불이 켜지거나 꺼집니다. 모든 불을 끄면 성공입니다. 최고 기록은 이 퍼즐을 푸는 데 사용한 최소 이동 수입니다. 오늘의 퍼즐은 UTC 자정에 바뀝니다.',
    'CrossFlip 설치', '설치', '닫기', '업데이트 있음 · 새로고침', '퍼즐 보드',
    '{row}행 {column}열: {state}', '켜짐', '꺼짐',
    '{moves}번 만에 모든 불을 껐습니다!', '{row}행 {column}열을 눌러 보세요.',
    '퍼즐을 초기화했습니다.', '새 퍼즐이 준비되었습니다.', '이전 이동을 되돌렸습니다.',
    'Safari에서 공유를 누른 뒤(더 보기 메뉴에 있을 수 있습니다) 홈 화면에 추가를 선택하세요.',
    '브라우저 메뉴를 열고 앱 설치 또는 홈 화면에 추가를 선택하세요.',
    '주소 표시줄에서 설치 아이콘을 찾거나 브라우저 메뉴에서 설치 옵션을 선택하세요.',
    'CrossFlip이 설치된 앱으로 실행 중입니다.', '5×5 퍼즐입니다. 칸의 불을 바꾸어 모든 불을 끄세요.',
    '오늘의 퍼즐이 준비되었습니다.', '켜진 불: {count}개.', '업데이트를 시작하지 못했습니다. 다시 시도하세요.', '설정',
  ],
};

export const languages = Object.keys(messages);
export const translations = Object.fromEntries(Object.entries(messages).map(([locale, values]) => [
  locale, Object.fromEntries(keys.map((key, index) => [key, values[index]])),
]));

export function detectLanguage(preferences) {
  return preferences.map(value => value.toLowerCase().split('-')[0])
    .find(value => languages.includes(value)) ?? 'en';
}

export function translate(locale, key, values = {}) {
  const format = new Intl.NumberFormat(locale);
  const template = translations[locale]?.[key] ?? translations.en[key];
  return template.replace(/\{(\w+)\}/g, (_, field) => (
    typeof values[field] === 'number' ? format.format(values[field]) : values[field]
  ));
}
