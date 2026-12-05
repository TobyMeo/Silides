/* =========================================================
   SILIDES — Liquid Glass Presentation Editor + i18n
   ========================================================= */
'use strict';

const uid = () => Math.random().toString(36).slice(2, 10);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

/* =========================================================
   i18n
   ========================================================= */
const I18N = {
    vi: {
        'top.new': 'Tạo mới', 'top.import': 'Nhập', 'top.import_title': 'Nhập file JSON',
        'top.export': 'Xuất', 'top.export_title': 'Xuất file JSON',
        'top.present': 'Trình chiếu', 'top.present_title': 'Trình chiếu (F5)',
        'top.untitled': 'Bài thuyết trình chưa đặt tên', 'top.lang_switch': 'Đổi ngôn ngữ',
        'side.slides': 'Trang', 'side.add': 'Thêm trang', 'side.delete': 'Xoá trang này',
        'tb.text': 'Văn bản', 'tb.text_title': 'Thêm văn bản',
        'tb.shape': 'Hình khối', 'tb.shape_title': 'Thêm hình khối',
        'tb.image': 'Ảnh', 'tb.image_title': 'Thêm ảnh',
        'tb.draw': 'Vẽ', 'tb.draw_title': 'Vẽ tay (P)',
        'tb.undo': 'Hoàn tác (Ctrl+Z)', 'tb.redo': 'Làm lại (Ctrl+Y)',
        'tb.dup': 'Nhân bản (Ctrl+D)', 'tb.del': 'Xoá (Delete)',
        'draw.color': 'Màu', 'draw.size': 'Cỡ', 'draw.done': 'Xong',
        'ins.properties': 'Thuộc tính', 'ins.bg_title': 'Nền trang',
        'ins.bg_label': 'Màu nền / Gradient', 'ins.bg_presets': 'Bảng màu gợi ý',
        'ins.transition': 'Hiệu ứng chuyển trang',
        'ins.transition_hint': 'Hiệu ứng áp dụng khi chuyển sang trang này trong chế độ <b>Trình chiếu</b>.',
        'ins.tips': 'Gợi ý thao tác',
        'ins.tips_content': '• Nhấn đúp vào văn bản để sửa<br>• Ctrl+Z / Ctrl+Y: hoàn tác / làm lại<br>• Ctrl+D: nhân bản • Delete: xoá<br>• Phím mũi tên di chuyển • Shift+→ bước 10px<br>• P: bật/tắt vẽ tay • F5: trình chiếu',
        'type.text': 'Văn bản', 'type.shape': 'Hình khối', 'type.image': 'Hình ảnh', 'type.draw': 'Nét vẽ',
        'ins.content': 'Nội dung', 'ins.font': 'Phông chữ', 'ins.size': 'Cỡ chữ', 'ins.color': 'Màu chữ',
        'ins.weight': 'Độ đậm', 'ins.weight_normal': 'Thường', 'ins.weight_medium': 'Vừa', 'ins.weight_bold': 'Đậm',
        'ins.align_text': 'Căn chữ trong khung',
        'ins.shape_title': 'Hình dạng', 'ins.fill': 'Màu tô', 'ins.radius': 'Bo góc',
        'ins.change_img': 'Thay ảnh', 'ins.pick_img': 'Chọn ảnh khác', 'ins.fit': 'Chế độ hiển thị',
        'ins.fit_cover': 'Phủ kín (cover)', 'ins.fit_contain': 'Vừa khung (contain)', 'ins.fit_fill': 'Kéo giãn (fill)',
        'ins.draw_color': 'Màu nét vẽ', 'ins.draw_width': 'Độ dày',
        'ins.align_page': 'Căn chỉnh với trang',
        'ins.align_h_left': 'Căn trái', 'ins.align_h_center': 'Căn giữa ngang', 'ins.align_h_right': 'Căn phải',
        'ins.align_v_top': 'Căn trên', 'ins.align_v_middle': 'Căn giữa dọc', 'ins.align_v_bottom': 'Căn dưới',
        'ins.pos': 'Vị trí & Kích thước', 'ins.pos_x': 'X', 'ins.pos_y': 'Y', 'ins.pos_w': 'Rộng', 'ins.pos_h': 'Cao',
        'ins.rotate': 'Xoay', 'ins.layer': 'Sắp xếp', 'ins.layer_front': 'Lên trên', 'ins.layer_back': 'Xuống dưới',
        'shape.rect': 'Chữ nhật', 'shape.pill': 'Viên thuốc', 'shape.circle': 'Tròn', 'shape.triangle': 'Tam giác',
        'shape.diamond': 'Kim cương', 'shape.star': 'Ngôi sao', 'shape.hexagon': 'Lục giác', 'shape.pentagon': 'Ngũ giác',
        'shape.arrow': 'Mũi tên', 'shape.line': 'Đường',
        'trans.fade': 'Mờ dần', 'trans.slide-left': 'Trượt sang trái', 'trans.slide-right': 'Trượt sang phải',
        'trans.slide-up': 'Trượt lên', 'trans.slide-down': 'Trượt xuống', 'trans.zoom-in': 'Phóng to',
        'trans.zoom-out': 'Thu nhỏ', 'trans.flip': 'Lật 3D', 'trans.cube': 'Khối lập phương',
        'present.prev': 'Trước', 'present.next': 'Sau', 'present.exit': 'Thoát (Esc)',
        'toast.undo': '↶ Đã hoàn tác', 'toast.redo': '↷ Đã làm lại',
        'toast.last_slide': 'Phải còn ít nhất 1 trang', 'toast.slide_deleted': 'Đã xoá trang',
        'toast.exported': '✓ Đã xuất file', 'toast.imported': '✓ Đã nhập file',
        'toast.invalid_file': '⚠ File không hợp lệ', 'toast.img_error': '⚠ Không đọc được ảnh',
        'toast.img_replaced': '✓ Đã thay ảnh', 'toast.new_deck': 'Đã tạo mới',
        'toast.effect_set': '✓ Đã đặt hiệu ứng:',
        'confirm.new': 'Tạo mới sẽ xoá toàn bộ nội dung hiện tại. Tiếp tục?',
        'sample.subtitle': 'Trình chiếu phong cách Liquid Glass',
        'sample.features_title': 'Tính năng nổi bật',
        'sample.features_content': '• Kéo thả, thu phóng, xoay đối tượng\n• 10 hình khối, đổi màu tuỳ ý\n• Vẽ tay với bút màu tuỳ chỉnh\n• Căn chỉnh khung với trang\n• 17 font chữ • 28 màu nền\n• 9 hiệu ứng chuyển trang'
    },
    en: {
        'top.new': 'New', 'top.import': 'Import', 'top.import_title': 'Import JSON',
        'top.export': 'Export', 'top.export_title': 'Export JSON',
        'top.present': 'Present', 'top.present_title': 'Present (F5)',
        'top.untitled': 'Untitled presentation', 'top.lang_switch': 'Switch language',
        'side.slides': 'Slides', 'side.add': 'Add slide', 'side.delete': 'Delete this slide',
        'tb.text': 'Text', 'tb.text_title': 'Add text',
        'tb.shape': 'Shape', 'tb.shape_title': 'Add shape',
        'tb.image': 'Image', 'tb.image_title': 'Add image',
        'tb.draw': 'Draw', 'tb.draw_title': 'Free draw (P)',
        'tb.undo': 'Undo (Ctrl+Z)', 'tb.redo': 'Redo (Ctrl+Y)',
        'tb.dup': 'Duplicate (Ctrl+D)', 'tb.del': 'Delete (Delete)',
        'draw.color': 'Color', 'draw.size': 'Width', 'draw.done': 'Done',
        'ins.properties': 'Properties', 'ins.bg_title': 'Slide background',
        'ins.bg_label': 'Background / Gradient', 'ins.bg_presets': 'Preset colors',
        'ins.transition': 'Slide transition',
        'ins.transition_hint': 'Applies when entering this slide in <b>Present</b> mode.',
        'ins.tips': 'Tips',
        'ins.tips_content': '• Double-click text to edit<br>• Ctrl+Z / Ctrl+Y: undo / redo<br>• Ctrl+D: duplicate • Delete: remove<br>• Arrow keys move • Shift+→ 10px step<br>• P: toggle draw • F5: present',
        'type.text': 'Text', 'type.shape': 'Shape', 'type.image': 'Image', 'type.draw': 'Stroke',
        'ins.content': 'Content', 'ins.font': 'Font', 'ins.size': 'Size', 'ins.color': 'Color',
        'ins.weight': 'Weight', 'ins.weight_normal': 'Normal', 'ins.weight_medium': 'Medium', 'ins.weight_bold': 'Bold',
        'ins.align_text': 'Text alignment',
        'ins.shape_title': 'Shape', 'ins.fill': 'Fill color', 'ins.radius': 'Corner radius',
        'ins.change_img': 'Change image', 'ins.pick_img': 'Pick another image', 'ins.fit': 'Fit mode',
        'ins.fit_cover': 'Cover', 'ins.fit_contain': 'Contain', 'ins.fit_fill': 'Fill (stretch)',
        'ins.draw_color': 'Stroke color', 'ins.draw_width': 'Stroke width',
        'ins.align_page': 'Align to slide',
        'ins.align_h_left': 'Align left', 'ins.align_h_center': 'Align center (horizontal)', 'ins.align_h_right': 'Align right',
        'ins.align_v_top': 'Align top', 'ins.align_v_middle': 'Align center (vertical)', 'ins.align_v_bottom': 'Align bottom',
        'ins.pos': 'Position & Size', 'ins.pos_x': 'X', 'ins.pos_y': 'Y', 'ins.pos_w': 'Width', 'ins.pos_h': 'Height',
        'ins.rotate': 'Rotate', 'ins.layer': 'Arrange', 'ins.layer_front': 'Bring to front', 'ins.layer_back': 'Send to back',
        'shape.rect': 'Rectangle', 'shape.pill': 'Pill', 'shape.circle': 'Circle', 'shape.triangle': 'Triangle',
        'shape.diamond': 'Diamond', 'shape.star': 'Star', 'shape.hexagon': 'Hexagon', 'shape.pentagon': 'Pentagon',
        'shape.arrow': 'Arrow', 'shape.line': 'Line',
        'trans.fade': 'Fade', 'trans.slide-left': 'Slide from right', 'trans.slide-right': 'Slide from left',
        'trans.slide-up': 'Slide up', 'trans.slide-down': 'Slide down', 'trans.zoom-in': 'Zoom in',
        'trans.zoom-out': 'Zoom out', 'trans.flip': '3D Flip', 'trans.cube': 'Cube',
        'present.prev': 'Previous', 'present.next': 'Next', 'present.exit': 'Exit (Esc)',
        'toast.undo': '↶ Undone', 'toast.redo': '↷ Redone',
        'toast.last_slide': 'At least 1 slide is required', 'toast.slide_deleted': 'Slide deleted',
        'toast.exported': '✓ File exported', 'toast.imported': '✓ File imported',
        'toast.invalid_file': '⚠ Invalid file', 'toast.img_error': '⚠ Cannot read image',
        'toast.img_replaced': '✓ Image replaced', 'toast.new_deck': 'New deck created',
        'toast.effect_set': '✓ Effect set:',
        'confirm.new': 'Create new deck will erase all current content. Continue?',
        'sample.subtitle': 'Liquid Glass style presentation',
        'sample.features_title': 'Key features',
        'sample.features_content': '• Drag, resize, rotate any object\n• 10 shapes with custom fill color\n• Free drawing with custom brush\n• Align frames to slide edges\n• 17 fonts • 28 background presets\n• 9 slide transitions'
    }
};

let LANG = localStorage.getItem('silides-lang') || 'vi';
const t = key => (I18N[LANG] && I18N[LANG][key]) || I18N.vi[key] || key;

function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.innerHTML = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.title = t(el.dataset.i18nTitle);
    });
    document.querySelectorAll('[data-i18n-value]').forEach(el => {
        const key = el.dataset.i18nValue;
        if (el.value === I18N.vi[key] || el.value === I18N.en[key]) el.value = t(key);
    });

    const b = $('btnLang');
    if (b) {
        b.textContent = LANG === 'vi' ? 'VI' : 'EN';
        b.title = LANG === 'vi' ? 'Chuyển sang tiếng Anh' : 'Switch to Vietnamese';
    }
    document.documentElement.lang = LANG;
}

function setLang(lang) {
    LANG = lang;
    localStorage.setItem('silides-lang', lang);
    applyI18n();
    if (typeof renderInspector === 'function') renderInspector();
    if ($('present').classList.contains('show') && typeof renderPresent === 'function') renderPresent(false);
    const toast = $('toast'); if (toast) toast.classList.remove('show');
}

function toggleLang() { setLang(LANG === 'vi' ? 'en' : 'vi'); }

/* =========================================================
   CONSTANTS
   ========================================================= */
const SW = 960, SH = 540;
const THUMB_W = 162, THUMB_K = THUMB_W / SW;

const SHAPE_CLIPS = {
    triangle: 'polygon(50% 0%, 100% 100%, 0% 100%)',
    diamond: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
    star: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
    hexagon: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
    pentagon: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
    arrow: 'polygon(0% 30%, 60% 30%, 60% 0%, 100% 50%, 60% 100%, 60% 70%, 0% 70%)'
};

const SHAPE_ICONS = {
    rect: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/></svg>',
    pill: '<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="8" rx="4"/></svg>',
    circle: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>',
    triangle: '<svg viewBox="0 0 24 24"><path d="M12 4 L21 20 L3 20 Z"/></svg>',
    diamond: '<svg viewBox="0 0 24 24"><path d="M12 3 L21 12 L12 21 L3 12 Z"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 3 L14.6 9.2 L21 9.8 L16.2 14.1 L17.6 20.5 L12 17.2 L6.4 20.5 L7.8 14.1 L3 9.8 L9.4 9.2 Z"/></svg>',
    hexagon: '<svg viewBox="0 0 24 24"><path d="M6 3 L18 3 L22 12 L18 21 L6 21 L2 12 Z"/></svg>',
    pentagon: '<svg viewBox="0 0 24 24"><path d="M12 2 L22 9 L18 21 L6 21 L2 9 Z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M2 9 L14 9 L14 3 L22 12 L14 21 L14 15 L2 15 Z"/></svg>',
    line: '<svg viewBox="0 0 24 24"><rect x="3" y="10.5" width="18" height="3" rx="1.5"/></svg>'
};

const SHAPE_NAMES = {
    rect: 'shape.rect', pill: 'shape.pill', circle: 'shape.circle', triangle: 'shape.triangle',
    diamond: 'shape.diamond', star: 'shape.star', hexagon: 'shape.hexagon',
    pentagon: 'shape.pentagon', arrow: 'shape.arrow', line: 'shape.line'
};

const FONTS = ['Inter', 'Poppins', 'Montserrat', 'Playfair Display', 'Oswald', 'Raleway',
    'Merriweather', 'Lora', 'Bebas Neue', 'Roboto',
    'Georgia', 'Arial', 'Verdana', 'Courier New', 'Times New Roman', 'Impact', 'Comic Sans MS'];

const BG_PRESETS = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    'linear-gradient(135deg, #5ee7df 0%, #b490ca 100%)',
    'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    'linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)',
    'linear-gradient(135deg, #2af598 0%, #009efd 100%)',
    'linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)',
    'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    'linear-gradient(135deg, #141e30, #243b55)',
    'linear-gradient(135deg, #232526, #414345)',
    'radial-gradient(circle at 30% 30%, #667eea, #764ba2)',
    'radial-gradient(circle at 70% 70%, #f093fb, #f5576c)',
    '#0a0a0a', '#1a1a2e', '#ffffff', '#f5f5f7',
    '#ffe66d', '#ff6b6b', '#4ecdc4', '#1a535c'
];

const TRANSITIONS = [
    { id: 'fade', key: 'trans.fade' }, { id: 'slide-left', key: 'trans.slide-left' },
    { id: 'slide-right', key: 'trans.slide-right' }, { id: 'slide-up', key: 'trans.slide-up' },
    { id: 'slide-down', key: 'trans.slide-down' }, { id: 'zoom-in', key: 'trans.zoom-in' },
    { id: 'zoom-out', key: 'trans.zoom-out' }, { id: 'flip', key: 'trans.flip' },
    { id: 'cube', key: 'trans.cube' }
];

/* =========================================================
   STATE
   ========================================================= */
const state = { slides: [], current: 0, selected: null };
let viewScale = 1;
let presentIndex = 0;
let replaceTarget = null;
let drawMode = false;
let drawColor = '#ffffff';
let drawWidth = 4;
let drawState = null;
let transitionTimer = null;

let history = [];
let hIdx = -1;
let commitTimer = null;

const snap = () => JSON.stringify(state.slides);

function pushHistory() {
    const s = snap();
    if (history[hIdx] === s) return;
    history = history.slice(0, hIdx + 1);
    history.push(s);
    if (history.length > 120) history.shift();
    hIdx = history.length - 1;
}

function commit() {
    clearTimeout(commitTimer);
    pushHistory();
    renderStage();
    renderThumbs();
    saveLocal();
    updateToolbarState();
}
function commitDebounced() { clearTimeout(commitTimer); commitTimer = setTimeout(commit, 400); }

function undo() {
    if (hIdx <= 0) return;
    hIdx--;
    state.slides = JSON.parse(history[hIdx]);
    if (state.current >= state.slides.length) state.current = state.slides.length - 1;
    state.selected = null;
    renderAll(); saveLocal();
    toast(t('toast.undo'));
}
function redo() {
    if (hIdx >= history.length - 1) return;
    hIdx++;
    state.slides = JSON.parse(history[hIdx]);
    if (state.current >= state.slides.length) state.current = state.slides.length - 1;
    state.selected = null;
    renderAll(); saveLocal();
    toast(t('toast.redo'));
}

/* =========================================================
   FACTORY
   ========================================================= */
function newSlide(bg) {
    return {
        id: uid(), bg: bg || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        transition: 'fade', elements: []
    };
}
function newText(content) {
    return {
        id: uid(), type: 'text', x: 90, y: 220, w: 780, h: 100, rotation: 0,
        content: content || 'Text',
        style: {
            fontSize: 48, color: '#ffffff', fontWeight: '700',
            fontFamily: 'Inter', textAlign: 'center'
        }
    };
}
function newShape(shape) {
    return {
        id: uid(), type: 'shape', x: 380, y: 190, w: 200, h: 160, rotation: 0,
        style: { shape: shape || 'rect', fill: '#ffffff', radius: 20 }
    };
}
function newImage(src) {
    return {
        id: uid(), type: 'image', x: 330, y: 150, w: 300, h: 240, rotation: 0,
        src, style: { fit: 'cover' }
    };
}

/* =========================================================
   HELPERS
   ========================================================= */
const curSlide = () => state.slides[state.current];
function getSelected() {
    if (!state.selected) return null;
    return curSlide().elements.find(e => e.id === state.selected) || null;
}
function pointsToPath(points) {
    if (!points || !points.length) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) d += ` L ${points[i].x} ${points[i].y}`;
    return d;
}

/* =========================================================
   RENDER STAGE
   ========================================================= */
function renderStage() {
    const stage = $('stage');
    const content = $('stageContent');
    const slide = curSlide();
    if (!slide) return;
    stage.style.background = slide.bg;
    content.innerHTML = '';
    slide.elements.forEach(e => content.appendChild(buildElement(e, { interactive: true })));
}

function buildElement(e, opts = {}) {
    const interactive = opts.interactive !== false;
    const el = document.createElement('div');
    el.className = 'el';
    el.dataset.id = e.id;
    el.style.left = e.x + 'px';
    el.style.top = e.y + 'px';
    el.style.width = e.w + 'px';
    el.style.height = e.h + 'px';
    el.style.transform = `rotate(${e.rotation || 0}deg)`;

    if (e.type === 'text') {
        const inner = document.createElement('div');
        inner.className = 'inner';
        inner.textContent = e.content;
        inner.style.fontSize = e.style.fontSize + 'px';
        inner.style.color = e.style.color;
        inner.style.fontWeight = e.style.fontWeight;
        inner.style.fontFamily = e.style.fontFamily;
        inner.style.textAlign = e.style.textAlign;
        el.appendChild(inner);
        el.style.justifyContent =
            e.style.textAlign === 'center' ? 'center' :
                e.style.textAlign === 'right' ? 'flex-end' : 'flex-start';
    } else if (e.type === 'shape') {
        el.style.padding = '0';
        const s = e.style.shape || 'rect';
        if (s === 'circle') { el.style.borderRadius = '50%'; el.style.background = e.style.fill; }
        else if (s === 'pill') { el.style.borderRadius = '999px'; el.style.background = e.style.fill; }
        else if (s === 'line') { el.style.background = e.style.fill; el.style.borderRadius = '99px'; }
        else if (s === 'rect') { el.style.background = e.style.fill; el.style.borderRadius = (e.style.radius || 0) + 'px'; }
        else if (SHAPE_CLIPS[s]) { el.style.clipPath = SHAPE_CLIPS[s]; el.style.background = e.style.fill; }
    } else if (e.type === 'image') {
        el.style.padding = '0';
        const img = document.createElement('img');
        img.src = e.src;
        img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;';
        img.style.objectFit = e.style.fit || 'cover';
        img.draggable = false;
        el.appendChild(img);
    } else if (e.type === 'draw') {
        el.style.padding = '0';
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', `0 0 ${e.w} ${e.h}`);
        svg.setAttribute('preserveAspectRatio', 'none');
        svg.style.cssText = 'width:100%;height:100%;display:block;';
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', pointsToPath(e.points));
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', e.style.color);
        path.setAttribute('stroke-width', e.style.width);
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('stroke-linejoin', 'round');
        path.setAttribute('vector-effect', 'non-scaling-stroke');
        svg.appendChild(path);
        el.appendChild(svg);
    }

    if (interactive) {
        if (state.selected === e.id) { el.classList.add('selected'); addHandles(el, e); }
        el.addEventListener('pointerdown', onElPointerDown);
        el.addEventListener('dblclick', onElDblClick);
    }
    return el;
}

function addHandles(el, e) {
    ['nw', 'ne', 'sw', 'se'].forEach(pos => {
        const h = document.createElement('div');
        h.className = 'handle ' + pos;
        h.addEventListener('pointerdown', ev => startResize(ev, e, pos));
        el.appendChild(h);
    });
    const rot = document.createElement('div');
    rot.className = 'rotator';
    rot.addEventListener('pointerdown', ev => startRotate(ev, e));
    el.appendChild(rot);
}

function selectElement(id) {
    state.selected = id;
    $$('#stageContent .el').forEach(el => {
        const isSel = !!id && el.dataset.id === id;
        el.classList.toggle('selected', isSel);
        el.querySelectorAll('.handle, .rotator').forEach(h => h.remove());
        if (isSel) {
            const e = curSlide().elements.find(x => x.id === id);
            if (e) addHandles(el, e);
        }
    });
    renderInspector();
    updateToolbarState();
}

/* =========================================================
   DRAG / RESIZE / ROTATE
   ========================================================= */
function onElPointerDown(ev) {
    if (drawMode) return;
    if (ev.button !== 0) return;
    const el = ev.currentTarget;
    if (ev.target.classList.contains('handle') || ev.target.classList.contains('rotator')) return;
    if (el.querySelector('[contenteditable="true"]')) return;
    const e = curSlide().elements.find(x => x.id === el.dataset.id);
    if (!e) return;
    ev.stopPropagation();
    if (state.selected !== e.id) selectElement(e.id);

    const sx = ev.clientX, sy = ev.clientY;
    const ox = e.x, oy = e.y;
    let moved = false;
    const move = ev2 => {
        const dx = (ev2.clientX - sx) / viewScale;
        const dy = (ev2.clientY - sy) / viewScale;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) moved = true;
        e.x = Math.round(ox + dx);
        e.y = Math.round(oy + dy);
        const node = document.querySelector(`#stageContent .el[data-id="${e.id}"]`);
        if (node) { node.style.left = e.x + 'px'; node.style.top = e.y + 'px'; }
    };
    const up = () => {
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
        if (moved) { commit(); renderInspector(); }
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
}

function startResize(ev, e, pos) {
    ev.preventDefault(); ev.stopPropagation();
    const sx = ev.clientX, sy = ev.clientY;
    const o = { x: e.x, y: e.y, w: e.w, h: e.h };
    const node = document.querySelector(`#stageContent .el[data-id="${e.id}"]`);
    const move = ev2 => {
        const dx = (ev2.clientX - sx) / viewScale;
        const dy = (ev2.clientY - sy) / viewScale;
        let { x, y, w, h } = o;
        if (pos.includes('e')) w = Math.max(24, o.w + dx);
        if (pos.includes('s')) h = Math.max(24, o.h + dy);
        if (pos.includes('w')) { w = Math.max(24, o.w - dx); x = o.x + (o.w - w); }
        if (pos.includes('n')) { h = Math.max(24, o.h - dy); y = o.y + (o.h - h); }
        e.x = Math.round(x); e.y = Math.round(y);
        e.w = Math.round(w); e.h = Math.round(h);
        if (node) {
            node.style.left = e.x + 'px';
            node.style.top = e.y + 'px';
            node.style.width = e.w + 'px';
            node.style.height = e.h + 'px';
        }
    };
    const up = () => {
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
        commit(); renderInspector();
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
}

function startRotate(ev, e) {
    ev.preventDefault(); ev.stopPropagation();
    const stageRect = $('stage').getBoundingClientRect();
    const cx = stageRect.left + (e.x + e.w / 2) * viewScale;
    const cy = stageRect.top + (e.y + e.h / 2) * viewScale;
    const node = document.querySelector(`#stageContent .el[data-id="${e.id}"]`);
    const move = ev2 => {
        const ang = Math.atan2(ev2.clientY - cy, ev2.clientX - cx) * 180 / Math.PI + 90;
        e.rotation = Math.round(ang) % 360;
        if (node) node.style.transform = `rotate(${e.rotation}deg)`;
    };
    const up = () => {
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
        commit(); renderInspector();
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
}

function onElDblClick(ev) {
    if (drawMode) return;
    const el = ev.currentTarget;
    const e = curSlide().elements.find(x => x.id === el.dataset.id);
    if (!e || e.type !== 'text') return;
    if (el.querySelector('[contenteditable="true"]')) return;
    ev.stopPropagation();
    el.querySelectorAll('.handle, .rotator').forEach(h => h.remove());
    const inner = el.querySelector('.inner');
    inner.contentEditable = 'true';
    inner.focus();
    const range = document.createRange();
    range.selectNodeContents(inner);
    const sel = window.getSelection();
    sel.removeAllRanges(); sel.addRange(range);
    const onBlur = () => {
        inner.contentEditable = 'false';
        inner.removeEventListener('blur', onBlur);
        e.content = inner.innerText;
        commit();
    };
    inner.addEventListener('blur', onBlur);
    inner.addEventListener('keydown', ke => {
        if (ke.key === 'Escape') { ke.preventDefault(); inner.blur(); }
        ke.stopPropagation();
    });
}

/* =========================================================
   DRAW
   ========================================================= */
function toggleDrawMode() {
    drawMode = !drawMode;
    $('tbDraw').classList.toggle('active', drawMode);
    $('drawPanel').classList.toggle('hidden', !drawMode);
    $('stage').classList.toggle('draw-mode', drawMode);
    if (drawMode) selectElement(null);
}
function onDrawStart(ev) {
    if (!drawMode) return;
    ev.preventDefault();
    const rect = $('stage').getBoundingClientRect();
    const x = (ev.clientX - rect.left) / viewScale;
    const y = (ev.clientY - rect.top) / viewScale;
    const tempPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    tempPath.setAttribute('fill', 'none');
    tempPath.setAttribute('stroke', drawColor);
    tempPath.setAttribute('stroke-width', drawWidth);
    tempPath.setAttribute('stroke-linecap', 'round');
    tempPath.setAttribute('stroke-linejoin', 'round');
    tempPath.setAttribute('d', `M ${x} ${y}`);
    $('drawCanvas').appendChild(tempPath);
    drawState = { points: [{ x, y }], tempPath };
    ev.target.setPointerCapture(ev.pointerId);
}
function onDrawMove(ev) {
    if (!drawState) return;
    ev.preventDefault();
    const rect = $('stage').getBoundingClientRect();
    const x = (ev.clientX - rect.left) / viewScale;
    const y = (ev.clientY - rect.top) / viewScale;
    const pts = drawState.points;
    const last = pts[pts.length - 1];
    if (Math.hypot(x - last.x, y - last.y) < 1.5) return;
    pts.push({ x, y });
    drawState.tempPath.setAttribute('d', pointsToPath(pts));
}
function onDrawEnd() {
    if (!drawState) return;
    const pts = drawState.points;
    drawState.tempPath.remove();
    drawState = null;
    if (pts.length < 2) return;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const p of pts) {
        if (p.x < minX) minX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.x > maxX) maxX = p.x;
        if (p.y > maxY) maxY = p.y;
    }
    const pad = drawWidth / 2 + 2;
    minX -= pad; minY -= pad; maxX += pad; maxY += pad;
    const rel = pts.map(p => ({ x: p.x - minX, y: p.y - minY }));
    const el = {
        id: uid(), type: 'draw',
        x: Math.round(minX), y: Math.round(minY),
        w: Math.max(8, Math.round(maxX - minX)),
        h: Math.max(8, Math.round(maxY - minY)),
        rotation: 0, points: rel,
        style: { color: drawColor, width: drawWidth }
    };
    curSlide().elements.push(el);
    state.selected = el.id;
    commit(); renderAll();
}

/* =========================================================
   THUMBNAILS
   ========================================================= */
function renderThumbs() {
    const list = $('slideList');
    list.innerHTML = '';
    $('slideCount').textContent = state.slides.length;
    state.slides.forEach((s, i) => {
        const item = document.createElement('div');
        item.className = 'thumb' + (i === state.current ? ' active' : '');
        item.style.height = (THUMB_W * 9 / 16) + 'px';
        const canvas = document.createElement('div');
        canvas.className = 'thumb-canvas';
        canvas.style.background = s.bg;
        s.elements.forEach(e => canvas.appendChild(buildMini(e)));
        const num = document.createElement('div');
        num.className = 'thumb-num';
        num.textContent = i + 1;
        const del = document.createElement('button');
        del.className = 'thumb-del';
        del.textContent = '×';
        del.title = t('side.delete');
        del.addEventListener('click', ev => { ev.stopPropagation(); deleteSlide(i); });
        item.appendChild(canvas);
        item.appendChild(num);
        item.appendChild(del);
        item.addEventListener('click', () => {
            state.current = i; state.selected = null; renderAll();
        });
        list.appendChild(item);
    });
}

function buildMini(e) {
    const div = document.createElement('div');
    div.style.position = 'absolute';
    div.style.left = (e.x * THUMB_K) + 'px';
    div.style.top = (e.y * THUMB_K) + 'px';
    div.style.width = (e.w * THUMB_K) + 'px';
    div.style.height = (e.h * THUMB_K) + 'px';
    div.style.transform = `rotate(${e.rotation || 0}deg)`;
    div.style.overflow = 'hidden';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    if (e.type === 'text') {
        div.textContent = e.content;
        div.style.fontSize = Math.max(2, e.style.fontSize * THUMB_K) + 'px';
        div.style.color = e.style.color;
        div.style.fontWeight = e.style.fontWeight;
        div.style.fontFamily = e.style.fontFamily;
        div.style.textAlign = e.style.textAlign;
        div.style.justifyContent =
            e.style.textAlign === 'center' ? 'center' :
                e.style.textAlign === 'right' ? 'flex-end' : 'flex-start';
        div.style.lineHeight = '1.2';
        div.style.padding = '1px 2px';
        div.style.whiteSpace = 'pre-wrap';
        div.style.wordBreak = 'break-word';
    } else if (e.type === 'shape') {
        const s = e.style.shape || 'rect';
        div.style.background = e.style.fill;
        if (s === 'circle') div.style.borderRadius = '50%';
        else if (s === 'pill') div.style.borderRadius = '999px';
        else if (s === 'line') div.style.borderRadius = '99px';
        else if (s === 'rect') div.style.borderRadius = Math.max(0, (e.style.radius || 0) * THUMB_K) + 'px';
        else if (SHAPE_CLIPS[s]) div.style.clipPath = SHAPE_CLIPS[s];
    } else if (e.type === 'image') {
        const img = document.createElement('img');
        img.src = e.src;
        img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
        img.style.objectFit = e.style.fit || 'cover';
        div.appendChild(img);
    } else if (e.type === 'draw') {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', `0 0 ${e.w} ${e.h}`);
        svg.setAttribute('preserveAspectRatio', 'none');
        svg.style.cssText = 'width:100%;height:100%;display:block;';
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', pointsToPath(e.points));
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', e.style.color);
        path.setAttribute('stroke-width', e.style.width);
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('stroke-linejoin', 'round');
        path.setAttribute('vector-effect', 'non-scaling-stroke');
        svg.appendChild(path);
        div.appendChild(svg);
    }
    return div;
}

/* =========================================================
   INSPECTOR
   ========================================================= */
function renderInspector() {
    const box = $('insBody');
    const head = $('insHead');
    const sel = getSelected();

    if (!sel) {
        head.textContent = t('ins.bg_title');
        const slide = curSlide();
        box.innerHTML = `
      <div class="field">
        <label>${t('ins.bg_label')}</label>
        <input type="text" id="inBg" value="${esc(slide.bg)}" spellcheck="false">
      </div>
      <div class="sec-title">${t('ins.bg_presets')}</div>
      <div class="swatches" id="bgSwatches"></div>
      <div class="sec-title">${t('ins.transition')}</div>
      <select id="slideTransition">
        ${TRANSITIONS.map(tr => `<option value="${tr.id}" ${(slide.transition || 'fade') === tr.id ? 'selected' : ''}>${t(tr.key)}</option>`).join('')}
      </select>
      <div class="hint">${t('ins.transition_hint')}</div>
      <div class="sec-title">${t('ins.tips')}</div>
      <div class="hint">${t('ins.tips_content')}</div>
    `;
        const sw = box.querySelector('#bgSwatches');
        BG_PRESETS.forEach(p => {
            const b = document.createElement('button');
            b.className = 'swatch'; b.style.background = p; b.title = p;
            b.addEventListener('click', () => {
                curSlide().bg = p;
                const inp = $('inBg'); if (inp) inp.value = p;
                commit();
            });
            sw.appendChild(b);
        });
        $('inBg').addEventListener('input', ev => {
            curSlide().bg = ev.target.value;
            renderStage(); saveLocal(); commitDebounced();
        });
        $('slideTransition').addEventListener('change', ev => {
            curSlide().transition = ev.target.value;
            saveLocal();
            const tr = TRANSITIONS.find(x => x.id === ev.target.value);
            toast(t('toast.effect_set') + ' ' + (tr ? t(tr.key) : ev.target.value));
        });
        return;
    }

    head.textContent = t('type.' + sel.type);

    let html = '';

    if (sel.type === 'text') {
        html += `
      <div class="field"><label>${t('ins.content')}</label><textarea id="pContent">${esc(sel.content)}</textarea></div>
      <div class="field"><label>${t('ins.font')}</label>
        <select id="pFont">${FONTS.map(f => `<option value="${f}" ${sel.style.fontFamily === f ? 'selected' : ''}>${f}</option>`).join('')}</select>
      </div>
      <div class="row">
        <div class="field"><label>${t('ins.size')}</label><input type="number" id="pSize" value="${sel.style.fontSize}" min="8" max="220"></div>
        <div class="field"><label>${t('ins.color')}</label><input type="color" id="pColor" value="${sel.style.color}"></div>
      </div>
      <div class="field"><label>${t('ins.weight')}</label>
        <div class="seg" id="pWeight">
          <button data-w="400" class="${sel.style.fontWeight === '400' ? 'on' : ''}">${t('ins.weight_normal')}</button>
          <button data-w="600" class="${sel.style.fontWeight === '600' ? 'on' : ''}">${t('ins.weight_medium')}</button>
          <button data-w="700" class="${sel.style.fontWeight === '700' ? 'on' : ''}">${t('ins.weight_bold')}</button>
        </div>
      </div>
      <div class="field"><label>${t('ins.align_text')}</label>
        <div class="seg" id="pAlign">
          <button data-a="left" class="${sel.style.textAlign === 'left' ? 'on' : ''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h10M4 18h14"/></svg></button>
          <button data-a="center" class="${sel.style.textAlign === 'center' ? 'on' : ''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M7 12h10M5 18h14"/></svg></button>
          <button data-a="right" class="${sel.style.textAlign === 'right' ? 'on' : ''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M10 12h10M6 18h14"/></svg></button>
        </div>
      </div>
    `;
    } else if (sel.type === 'shape') {
        html += `
      <div class="sec-title">${t('ins.shape_title')}</div>
      <div class="shape-grid" id="pShapeGrid"></div>
      <div class="field" style="margin-top:12px"><label>${t('ins.fill')}</label><input type="color" id="pFill" value="${sel.style.fill}"></div>
      <div class="swatches" id="shapeSwatches"></div>
      ${sel.style.shape === 'rect' ? `<div class="field" style="margin-top:12px"><label>${t('ins.radius')}: ${sel.style.radius || 0}px</label><input type="range" id="pRadius" min="0" max="120" value="${sel.style.radius || 0}"></div>` : ''}
    `;
    } else if (sel.type === 'image') {
        html += `
      <div class="field"><label>${t('ins.change_img')}</label><button class="btn sm" id="pChangeImg" style="width:100%">${t('ins.pick_img')}</button></div>
      <div class="field"><label>${t('ins.fit')}</label>
        <select id="pFit">
          <option value="cover" ${sel.style.fit === 'cover' ? 'selected' : ''}>${t('ins.fit_cover')}</option>
          <option value="contain" ${sel.style.fit === 'contain' ? 'selected' : ''}>${t('ins.fit_contain')}</option>
          <option value="fill" ${sel.style.fit === 'fill' ? 'selected' : ''}>${t('ins.fit_fill')}</option>
        </select>
      </div>
    `;
    } else if (sel.type === 'draw') {
        html += `
      <div class="field"><label>${t('ins.draw_color')}</label><input type="color" id="pDrawColor" value="${sel.style.color}"></div>
      <div class="field"><label>${t('ins.draw_width')}: ${sel.style.width}px</label><input type="range" id="pDrawWidth" min="1" max="20" value="${sel.style.width}"></div>
    `;
    }

    html += `
    <div class="sec-title">${t('ins.align_page')}</div>
    <div class="seg" id="pAlignH">
      <button data-h="left" title="${t('ins.align_h_left')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4v16M8 8h12M8 16h8"/></svg></button>
      <button data-h="center" title="${t('ins.align_h_center')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v18M6 8h12M8 16h8"/></svg></button>
      <button data-h="right" title="${t('ins.align_h_right')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 4v16M4 8h12M8 16h8"/></svg></button>
    </div>
    <div class="seg" id="pAlignV" style="margin-top:6px">
      <button data-v="top" title="${t('ins.align_v_top')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 3h16M8 8v12M16 8v8"/></svg></button>
      <button data-v="middle" title="${t('ins.align_v_middle')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12h18M8 6v12M16 8v8"/></svg></button>
      <button data-v="bottom" title="${t('ins.align_v_bottom')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 21h16M8 4v12M16 8v8"/></svg></button>
    </div>
    <div class="sec-title">${t('ins.pos')}</div>
    <div class="row">
      <div class="field"><label>${t('ins.pos_x')}</label><input type="number" id="pX" value="${sel.x}"></div>
      <div class="field"><label>${t('ins.pos_y')}</label><input type="number" id="pY" value="${sel.y}"></div>
    </div>
    <div class="row">
      <div class="field"><label>${t('ins.pos_w')}</label><input type="number" id="pW" value="${sel.w}" min="10"></div>
      <div class="field"><label>${t('ins.pos_h')}</label><input type="number" id="pH" value="${sel.h}" min="10"></div>
    </div>
    <div class="field"><label>${t('ins.rotate')}: ${sel.rotation || 0}°</label><input type="range" id="pRot" min="-180" max="180" value="${sel.rotation || 0}"></div>
    <div class="sec-title">${t('ins.layer')}</div>
    <div class="seg" id="pLayer">
      <button data-l="front">${t('ins.layer_front')}</button>
      <button data-l="back">${t('ins.layer_back')}</button>
    </div>
  `;

    box.innerHTML = html;
    const refresh = () => { renderStage(); renderThumbs(); saveLocal(); };

    if (sel.type === 'text') {
        $('pContent').addEventListener('input', ev => {
            sel.content = ev.target.value;
            const inner = document.querySelector(`#stageContent .el[data-id="${sel.id}"] .inner`);
            if (inner) inner.textContent = sel.content;
            saveLocal(); commitDebounced();
        });
        $('pFont').addEventListener('change', ev => { sel.style.fontFamily = ev.target.value; commit(); renderInspector(); });
        $('pSize').addEventListener('input', ev => { sel.style.fontSize = parseInt(ev.target.value) || 12; refresh(); commitDebounced(); });
        $('pColor').addEventListener('input', ev => { sel.style.color = ev.target.value; refresh(); commitDebounced(); });
        $$('#pWeight button').forEach(btn => btn.addEventListener('click', () => {
            sel.style.fontWeight = btn.dataset.w;
            $$('#pWeight button').forEach(b => b.classList.toggle('on', b === btn));
            refresh(); commit();
        }));
        $$('#pAlign button').forEach(btn => btn.addEventListener('click', () => {
            sel.style.textAlign = btn.dataset.a;
            $$('#pAlign button').forEach(b => b.classList.toggle('on', b === btn));
            refresh(); commit();
        }));
    }

    if (sel.type === 'shape') {
        const grid = $('pShapeGrid');
        Object.keys(SHAPE_ICONS).forEach(id => {
            const b = document.createElement('button');
            b.className = 'shape-btn' + (sel.style.shape === id ? ' on' : '');
            b.title = t(SHAPE_NAMES[id]);
            b.innerHTML = SHAPE_ICONS[id];
            b.addEventListener('click', () => { sel.style.shape = id; commit(); renderInspector(); });
            grid.appendChild(b);
        });
        $('pFill').addEventListener('input', ev => { sel.style.fill = ev.target.value; refresh(); commitDebounced(); });
        const swBox = $('shapeSwatches');
        ['#ffffff', '#000000', '#ff6b6b', '#ffd93d', '#6bcB77', '#4d96ff', '#b06bff', '#6ea8ff', '#ff8fab', '#2ecc71', '#f39c12', '#e74c3c'].forEach(c => {
            const b = document.createElement('button');
            b.className = 'swatch'; b.style.background = c; b.title = c;
            b.addEventListener('click', () => { sel.style.fill = c; $('pFill').value = c; refresh(); commit(); });
            swBox.appendChild(b);
        });
        const pR = $('pRadius');
        if (pR) pR.addEventListener('input', ev => {
            sel.style.radius = parseInt(ev.target.value) || 0;
            refresh(); commitDebounced();
            const lbl = pR.previousElementSibling;
            if (lbl) lbl.textContent = t('ins.radius') + ': ' + sel.style.radius + 'px';
        });
    }

    if (sel.type === 'image') {
        $('pChangeImg').addEventListener('click', () => { replaceTarget = sel; $('fileImgReplace').click(); });
        $('pFit').addEventListener('change', ev => { sel.style.fit = ev.target.value; commit(); });
    }

    if (sel.type === 'draw') {
        $('pDrawColor').addEventListener('input', ev => { sel.style.color = ev.target.value; refresh(); commitDebounced(); });
        $('pDrawWidth').addEventListener('input', ev => {
            sel.style.width = parseInt(ev.target.value) || 1;
            const lbl = ev.target.previousElementSibling;
            if (lbl) lbl.textContent = t('ins.draw_width') + ': ' + sel.style.width + 'px';
            refresh(); commitDebounced();
        });
    }

    $$('#pAlignH button').forEach(btn => btn.addEventListener('click', () => {
        const h = btn.dataset.h;
        if (h === 'left') sel.x = 0;
        else if (h === 'center') sel.x = Math.round((SW - sel.w) / 2);
        else if (h === 'right') sel.x = SW - sel.w;
        commit(); renderInspector();
    }));
    $$('#pAlignV button').forEach(btn => btn.addEventListener('click', () => {
        const v = btn.dataset.v;
        if (v === 'top') sel.y = 0;
        else if (v === 'middle') sel.y = Math.round((SH - sel.h) / 2);
        else if (v === 'bottom') sel.y = SH - sel.h;
        commit(); renderInspector();
    }));

    $('pX').addEventListener('input', ev => {
        sel.x = parseInt(ev.target.value) || 0;
        const n = document.querySelector(`#stageContent .el[data-id="${sel.id}"]`);
        if (n) n.style.left = sel.x + 'px';
        saveLocal(); commitDebounced();
    });
    $('pY').addEventListener('input', ev => {
        sel.y = parseInt(ev.target.value) || 0;
        const n = document.querySelector(`#stageContent .el[data-id="${sel.id}"]`);
        if (n) n.style.top = sel.y + 'px';
        saveLocal(); commitDebounced();
    });
    $('pW').addEventListener('input', ev => {
        sel.w = Math.max(10, parseInt(ev.target.value) || 10);
        const n = document.querySelector(`#stageContent .el[data-id="${sel.id}"]`);
        if (n) n.style.width = sel.w + 'px';
        saveLocal(); commitDebounced();
    });
    $('pH').addEventListener('input', ev => {
        sel.h = Math.max(10, parseInt(ev.target.value) || 10);
        const n = document.querySelector(`#stageContent .el[data-id="${sel.id}"]`);
        if (n) n.style.height = sel.h + 'px';
        saveLocal(); commitDebounced();
    });
    $('pRot').addEventListener('input', ev => {
        sel.rotation = parseInt(ev.target.value) || 0;
        const n = document.querySelector(`#stageContent .el[data-id="${sel.id}"]`);
        if (n) n.style.transform = `rotate(${sel.rotation}deg)`;
        const lbl = ev.target.previousElementSibling;
        if (lbl) lbl.textContent = t('ins.rotate') + ': ' + sel.rotation + '°';
        saveLocal(); commitDebounced();
    });
    $$('#pLayer button').forEach(btn => btn.addEventListener('click', () => {
        const arr = curSlide().elements;
        const idx = arr.findIndex(e => e.id === sel.id);
        if (idx < 0) return;
        if (btn.dataset.l === 'front') arr.push(arr.splice(idx, 1)[0]);
        else arr.unshift(arr.splice(idx, 1)[0]);
        commit(); selectElement(sel.id);
    }));
}

function updateToolbarState() {
    $('tbUndo').disabled = hIdx <= 0;
    $('tbRedo').disabled = hIdx >= history.length - 1;
    $('tbDel').disabled = !state.selected;
    $('tbDup').disabled = !state.selected;
}

/* =========================================================
   SLIDE MANAGEMENT
   ========================================================= */
function addSlide() {
    state.slides.push(newSlide());
    state.current = state.slides.length - 1;
    state.selected = null;
    commit(); renderAll();
}
function deleteSlide(i) {
    if (state.slides.length <= 1) { toast(t('toast.last_slide')); return; }
    state.slides.splice(i, 1);
    if (state.current >= state.slides.length) state.current = state.slides.length - 1;
    if (state.current > i) state.current--;
    state.selected = null;
    commit(); renderAll();
    toast(t('toast.slide_deleted'));
}

function addText() {
    const el = newText();
    el.y = Math.round((SH - el.h) / 2);
    curSlide().elements.push(el);
    state.selected = el.id;
    commit(); selectElement(el.id); renderAll();
}
function addShape() {
    const el = newShape();
    el.x = Math.round((SW - el.w) / 2);
    el.y = Math.round((SH - el.h) / 2);
    curSlide().elements.push(el);
    state.selected = el.id;
    commit(); selectElement(el.id); renderAll();
}
function addImageFromDataURL(src, w, h) {
    const el = newImage(src);
    el.w = w; el.h = h;
    el.x = Math.round((SW - w) / 2);
    el.y = Math.round((SH - h) / 2);
    curSlide().elements.push(el);
    state.selected = el.id;
    commit(); selectElement(el.id); renderAll();
}
function deleteSelected() {
    if (!state.selected) return;
    const idx = curSlide().elements.findIndex(e => e.id === state.selected);
    if (idx < 0) return;
    curSlide().elements.splice(idx, 1);
    state.selected = null;
    commit(); renderAll();
}
function duplicateSelected() {
    const sel = getSelected();
    if (!sel) return;
    const copy = JSON.parse(JSON.stringify(sel));
    copy.id = uid();
    copy.x += 24; copy.y += 24;
    curSlide().elements.push(copy);
    state.selected = copy.id;
    commit(); selectElement(copy.id); renderAll();
}

function renderAll() {
    if (state.selected) {
        const exists = curSlide() && curSlide().elements.some(e => e.id === state.selected);
        if (!exists) state.selected = null;
    }
    renderStage();
    renderThumbs();
    renderInspector();
    updateToolbarState();
    scaleStage();
}

function scaleStage() {
    const wrap = $('stageWrap');
    if (!wrap) return;
    const w = wrap.clientWidth, h = wrap.clientHeight;
    const s = Math.min(w / SW, h / SH);
    viewScale = s;
    const stage = $('stage');
    stage.style.transform = `scale(${s})`;
    stage.style.left = ((w - SW * s) / 2) + 'px';
    stage.style.top = ((h - SH * s) / 2) + 'px';
}

/* =========================================================
   PRESENT
   ========================================================= */
function enterPresent() {
    presentIndex = state.current;
    $('present').classList.add('show');
    renderPresent(false);
    fitPresentStage();
}
function exitPresent() { $('present').classList.remove('show'); }
function fitPresentStage() {
    const s = Math.min(window.innerWidth / SW, window.innerHeight / SH);
    const stage = $('presentStage');
    stage.style.transform = `scale(${s})`;
    stage.style.left = ((window.innerWidth - SW * s) / 2) + 'px';
    stage.style.top = ((window.innerHeight - SH * s) / 2) + 'px';
}
function renderPresent(animate = true) {
    const s = state.slides[presentIndex];
    if (!s) return;
    const content = $('presentContent');
    const newSlide = document.createElement('div');
    newSlide.className = 'present-slide';
    newSlide.style.background = s.bg;
    s.elements.forEach(e => newSlide.appendChild(buildElement(e, { interactive: false })));
    content.appendChild(newSlide);
    if (animate && s.transition) newSlide.classList.add('trans-' + s.transition);
    clearTimeout(transitionTimer);
    transitionTimer = setTimeout(() => {
        while (content.children.length > 1) content.removeChild(content.firstChild);
    }, 800);
    $('presentCount').textContent = (presentIndex + 1) + ' / ' + state.slides.length;
    $('presentProgress').style.width = ((presentIndex + 1) / state.slides.length * 100) + '%';
}
function nextSlide() { if (presentIndex < state.slides.length - 1) { presentIndex++; renderPresent(true); } }
function prevSlide() { if (presentIndex > 0) { presentIndex--; renderPresent(true); } }

/* =========================================================
   SAVE / LOAD
   ========================================================= */
function saveLocal() {
    try {
        localStorage.setItem('silides', JSON.stringify({
            title: $('deckTitle').value,
            slides: state.slides,
            current: state.current
        }));
    } catch (e) { }
}
function loadLocal() {
    // ─── migrate key cũ 'glaso' → 'silides' + thay chữ "Glaso" → "Silides" ───
    try {
        const oldRaw = localStorage.getItem('glaso');
        if (oldRaw) {
            const data = JSON.parse(oldRaw);
            if (data.slides) {
                data.slides.forEach(slide => {
                    (slide.elements || []).forEach(el => {
                        if (el.type === 'text' && el.content === 'Glaso') el.content = 'Silides';
                    });
                });
            }
            localStorage.setItem('silides', JSON.stringify(data));
            localStorage.removeItem('glaso');
        }
    } catch (e) { }

    try {
        const raw = localStorage.getItem('silides');
        if (!raw) return false;
        const data = JSON.parse(raw);
        if (!data.slides || !data.slides.length) return false;
        $('deckTitle').value = data.title || t('top.untitled');
        state.slides = data.slides.map(s => ({ transition: 'fade', ...s }));
        state.current = Math.min(data.current || 0, state.slides.length - 1);

        // ─── dọn sạch chữ "Glaso" còn sót trong dữ liệu đã migrate trước đó ───
        let changed = false;
        state.slides.forEach(slide => {
            slide.elements.forEach(el => {
                if (el.type === 'text' && el.content === 'Glaso') {
                    el.content = 'Silides';
                    changed = true;
                }
            });
        });
        if (changed) saveLocal();

        return true;
    } catch (e) { return false; }
}

let toastTimer;
function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

/* =========================================================
   INIT STATE
   ========================================================= */
function initState() {
    const s1 = newSlide('linear-gradient(135deg, #667eea 0%, #764ba2 100%)');
    s1.elements.push({
        id: uid(), type: 'text', x: 100, y: 180, w: 760, h: 130, rotation: 0,
        content: 'Silides',
        style: { fontSize: 96, color: '#ffffff', fontWeight: '700', fontFamily: 'Inter', textAlign: 'center' }
    });
    s1.elements.push({
        id: uid(), type: 'text', x: 100, y: 320, w: 760, h: 60, rotation: 0,
        content: t('sample.subtitle'),
        style: { fontSize: 26, color: 'rgba(255,255,255,.9)', fontWeight: '400', fontFamily: 'Inter', textAlign: 'center' }
    });
    const s2 = newSlide('linear-gradient(135deg, #0f0c29, #302b63, #24243e)');
    s2.elements.push({
        id: uid(), type: 'text', x: 80, y: 70, w: 800, h: 80, rotation: 0,
        content: t('sample.features_title'),
        style: { fontSize: 52, color: '#ffffff', fontWeight: '700', fontFamily: 'Inter', textAlign: 'left' }
    });
    s2.elements.push({
        id: uid(), type: 'text', x: 80, y: 190, w: 800, h: 280, rotation: 0,
        content: t('sample.features_content'),
        style: { fontSize: 24, color: 'rgba(255,255,255,.9)', fontWeight: '400', fontFamily: 'Inter', textAlign: 'left' }
    });
    state.slides = [s1, s2];
    state.current = 0;
    state.selected = null;
}

/* =========================================================
   BIND EVENTS
   ========================================================= */
function bindEvents() {
    $('tbText').addEventListener('click', addText);
    $('tbShape').addEventListener('click', addShape);
    $('tbImage').addEventListener('click', () => $('fileImg').click());
    $('tbDraw').addEventListener('click', toggleDrawMode);
    $('tbUndo').addEventListener('click', undo);
    $('tbRedo').addEventListener('click', redo);
    $('tbDup').addEventListener('click', duplicateSelected);
    $('tbDel').addEventListener('click', deleteSelected);

    const colors = ['#ffffff', '#000000', '#ff6b81', '#ffd93d', '#6bcB77', '#6ea8ff', '#b06bff'];
    const colorBox = $('drawColors');
    colors.forEach((c, i) => {
        const b = document.createElement('button');
        b.style.background = c; b.title = c;
        if (i === 0) b.classList.add('on');
        b.addEventListener('click', () => {
            drawColor = c;
            colorBox.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
        });
        colorBox.appendChild(b);
    });
    $('drawWidth').addEventListener('input', ev => {
        drawWidth = parseInt(ev.target.value) || 1;
        $('drawWidthVal').textContent = drawWidth;
    });
    $('drawDone').addEventListener('click', () => toggleDrawMode());

    const dc = $('drawCanvas');
    dc.addEventListener('pointerdown', onDrawStart);
    dc.addEventListener('pointermove', onDrawMove);
    dc.addEventListener('pointerup', onDrawEnd);
    dc.addEventListener('pointercancel', onDrawEnd);

    $('btnAddSlide').addEventListener('click', addSlide);
    $('btnPresent').addEventListener('click', enterPresent);
    $('btnLang').addEventListener('click', toggleLang);

    $('btnNew').addEventListener('click', () => {
        if (!confirm(t('confirm.new'))) return;
        initState();
        $('deckTitle').value = t('top.untitled');
        history = []; hIdx = -1; pushHistory();
        renderAll(); saveLocal();
        toast(t('toast.new_deck'));
    });

    $('btnExport').addEventListener('click', () => {
        const data = { title: $('deckTitle').value, slides: state.slides };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = (data.title || 'silides') + '.json';
        a.click();
        URL.revokeObjectURL(url);
        toast(t('toast.exported'));
    });

    $('btnImport').addEventListener('click', () => $('fileJson').click());
    $('fileJson').addEventListener('change', ev => {
        const f = ev.target.files[0]; if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const data = JSON.parse(reader.result);
                if (!data.slides || !Array.isArray(data.slides)) throw new Error('Invalid');
                $('deckTitle').value = data.title || t('top.untitled');
                state.slides = data.slides.map(s => ({ transition: 'fade', ...s }));
                state.current = 0; state.selected = null;
                history = []; hIdx = -1; pushHistory();
                renderAll(); saveLocal();
                toast(t('toast.imported'));
            } catch (e) { toast(t('toast.invalid_file')); }
        };
        reader.readAsText(f);
        ev.target.value = '';
    });

    $('fileImg').addEventListener('change', ev => {
        const f = ev.target.files[0]; if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                const maxW = 420, maxH = 360;
                let w = img.width, h = img.height;
                const ratio = Math.min(maxW / w, maxH / h, 1);
                w = Math.round(w * ratio); h = Math.round(h * ratio);
                addImageFromDataURL(reader.result, w, h);
            };
            img.onerror = () => toast(t('toast.img_error'));
            img.src = reader.result;
        };
        reader.readAsDataURL(f);
        ev.target.value = '';
    });

    $('fileImgReplace').addEventListener('change', ev => {
        const f = ev.target.files[0];
        if (!f || !replaceTarget) { replaceTarget = null; return; }
        const target = replaceTarget; replaceTarget = null;
        const reader = new FileReader();
        reader.onload = () => {
            target.src = reader.result;
            commit(); renderAll();
            toast(t('toast.img_replaced'));
        };
        reader.readAsDataURL(f);
        ev.target.value = '';
    });

    const deselectIfBg = ev => {
        if (drawMode) return;
        if (ev.target === $('stage') || ev.target === $('stageWrap') || ev.target === $('stageContent')) {
            selectElement(null);
        }
    };
    $('stageWrap').addEventListener('pointerdown', deselectIfBg);
    $('deckTitle').addEventListener('input', saveLocal);

    $('pPrev').addEventListener('click', prevSlide);
    $('pNext').addEventListener('click', nextSlide);
    $('presentExit').addEventListener('click', exitPresent);

    window.addEventListener('resize', () => {
        scaleStage();
        if ($('present').classList.contains('show')) fitPresentStage();
    });

    document.addEventListener('keydown', ev => {
        if ($('present').classList.contains('show')) {
            if (ev.key === 'Escape') { exitPresent(); ev.preventDefault(); }
            else if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(ev.key)) { ev.preventDefault(); nextSlide(); }
            else if (['ArrowLeft', 'ArrowUp', 'Backspace', 'PageUp'].includes(ev.key)) { ev.preventDefault(); prevSlide(); }
            else if (ev.key === 'Home') { presentIndex = 0; renderPresent(true); ev.preventDefault(); }
            else if (ev.key === 'End') { presentIndex = state.slides.length - 1; renderPresent(true); ev.preventDefault(); }
            return;
        }
        if (ev.target.isContentEditable) {
            if (ev.key === 'Escape') ev.target.blur();
            return;
        }
        const tag = ev.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

        if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z') {
            ev.preventDefault();
            if (ev.shiftKey) redo(); else undo();
        } else if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'y') {
            ev.preventDefault(); redo();
        } else if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'd') {
            ev.preventDefault(); duplicateSelected();
        } else if (ev.key === 'Delete' || ev.key === 'Backspace') {
            if (state.selected) { ev.preventDefault(); deleteSelected(); }
        } else if (ev.key === 'F5') {
            ev.preventDefault(); enterPresent();
        } else if (ev.key === 'Escape') {
            if (drawMode) toggleDrawMode(); else selectElement(null);
        } else if ((ev.key === 'p' || ev.key === 'P') && !ev.ctrlKey && !ev.metaKey) {
            ev.preventDefault(); toggleDrawMode();
        } else if (ev.key.startsWith('Arrow') && state.selected) {
            const sel = getSelected(); if (!sel) return;
            const step = ev.shiftKey ? 10 : 1;
            if (ev.key === 'ArrowLeft') sel.x -= step;
            if (ev.key === 'ArrowRight') sel.x += step;
            if (ev.key === 'ArrowUp') sel.y -= step;
            if (ev.key === 'ArrowDown') sel.y += step;
            ev.preventDefault();
            const node = document.querySelector(`#stageContent .el[data-id="${sel.id}"]`);
            if (node) { node.style.left = sel.x + 'px'; node.style.top = sel.y + 'px'; }
            saveLocal(); commitDebounced();
        }
    });
}

/* =========================================================
   INIT
   ========================================================= */
function init() {
    if (!loadLocal()) initState();
    history = []; hIdx = -1; pushHistory();
    applyI18n();
    renderAll();
    bindEvents();
    requestAnimationFrame(scaleStage);
}
document.addEventListener('DOMContentLoaded', init);