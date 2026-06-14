// Unicode Font Mappings Engine
// Maps plain text to fancy Unicode text styles
// Supports: Latin A-Z a-z 0-9 + Chinese CJK characters

export interface FontStyle {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  descriptionZh: string;
  emoji: string;
  supportsCjk: boolean;
  cjkNote?: string; // Additional note when CJK detected
}

export const fontStyles: FontStyle[] = [
  // ===== Latin-only mathematical styles =====
  { id: 'bold', name: 'Bold', nameZh: '粗体', description: 'Mathematical Bold', descriptionZh: '数学粗体（仅英文）', emoji: '𝐖', supportsCjk: false },
  { id: 'italic', name: 'Italic', nameZh: '斜体', description: 'Mathematical Italic', descriptionZh: '数学斜体（仅英文）', emoji: '𝐼', supportsCjk: false },
  { id: 'bold-italic', name: 'Bold Italic', nameZh: '粗斜体', description: 'Mathematical Bold Italic', descriptionZh: '数学粗斜体（仅英文）', emoji: '𝑊', supportsCjk: false },
  { id: 'script', name: 'Script', nameZh: '手写体', description: 'Mathematical Script', descriptionZh: '数学手写体（仅英文）', emoji: '𝒲', supportsCjk: false },
  { id: 'bold-script', name: 'Bold Script', nameZh: '粗手写体', description: 'Mathematical Bold Script', descriptionZh: '数学粗手写体（仅英文）', emoji: '𝓦', supportsCjk: false },
  { id: 'fraktur', name: 'Fraktur', nameZh: '哥特体', description: 'Mathematical Fraktur', descriptionZh: '数学哥特体（仅英文）', emoji: '𝔚', supportsCjk: false },
  { id: 'double-struck', name: 'Double Struck', nameZh: '双线体', description: 'Mathematical Double-Struck', descriptionZh: '数学双线体（仅英文）', emoji: '𝕎', supportsCjk: false },
  { id: 'monospace', name: 'Monospace', nameZh: '等宽体', description: 'Mathematical Monospace', descriptionZh: '数学等宽体（仅英文）', emoji: '𝚆', supportsCjk: false },
  { id: 'sans-serif', name: 'Sans Serif', nameZh: '无衬线体', description: 'Mathematical Sans-Serif', descriptionZh: '数学无衬线体（仅英文）', emoji: '𝖶', supportsCjk: false },
  { id: 'sans-serif-bold', name: 'Sans Serif Bold', nameZh: '无衬线粗体', description: 'Math Sans-Serif Bold', descriptionZh: '无衬线粗体（仅英文）', emoji: '𝗪', supportsCjk: false },

  // ===== Enclosed styles (Latin + digits) =====
  { id: 'circled', name: 'Circled', nameZh: '带圈', description: 'Enclosed Alphanumerics', descriptionZh: '带圈字母数字（仅英文数字）', emoji: 'Ⓦ', supportsCjk: false },
  { id: 'squared', name: 'Squared', nameZh: '带框', description: 'Negative Squared Latin', descriptionZh: '带框大写字母（仅英文）', emoji: '🅐', supportsCjk: false },
  { id: 'parenthesized', name: 'Parenthesized', nameZh: '括号包裹', description: 'Parenthesized Latin', descriptionZh: '括号字母（仅英文）', emoji: 'Ⓐ', supportsCjk: false },

  // ===== Small / position styles (Latin limited) =====
  { id: 'subscript', name: 'Subscript', nameZh: '下标', description: 'Unicode Subscript', descriptionZh: '下标（部分字符）', emoji: 'ₓ', supportsCjk: false },
  { id: 'superscript', name: 'Superscript', nameZh: '上标', description: 'Unicode Superscript', descriptionZh: '上标（部分字符）', emoji: 'ˣ', supportsCjk: false },
  { id: 'small-caps', name: 'Small Caps', nameZh: '小型大写', description: 'Small Capitals', descriptionZh: '小型大写（仅小写英文）', emoji: 'ᴡ', supportsCjk: false },

  // ===== Universal / CJK-compatible styles =====
  { id: 'fullwidth', name: 'Fullwidth', nameZh: '全角', description: 'Fullwidth Forms (Latin→全角, CJK unchanged)', descriptionZh: '英文数字转全角，中文不变', emoji: 'Ｗ', supportsCjk: true },
  { id: 'spaced', name: 'Spaced', nameZh: '宽间距', description: 'Characters separated by spaces', descriptionZh: '字符间加空格', emoji: 'Ｗ　', supportsCjk: true },

  // Combining-char based — ONLY works well with Latin, NOT CJK!
  // Marked as supportsCjk:false because they render as garbage (囙等) on CJK chars
  { id: 'strikethrough', name: 'Strikethrough', nameZh: '删除线', description: 'Combining Long Stroke Overlay (Latin only)', descriptionZh: '组合删除线（⚠️ 中文会乱码，仅推荐英文）', emoji: 'W̶', supportsCjk: false },
  { id: 'underline', name: 'Underline', nameZh: '下划线', description: 'Combining Low Line (Latin only)', descriptionZh: '组合下划线（⚠️ 中文会乱码）', emoji: 'W̲', supportsCjk: false },
  { id: 'double-underline', name: 'Double Underline', nameZh: '双下划线', description: 'Double Combining Underline (Latin only)', descriptionZh: '双下划线（⚠️ 中文会乱码）', emoji: 'W̳', supportsCjk: false },
  { id: 'zalgo', name: 'Zalgo', nameZh: '混乱文字', description: 'Combining Diacritical Marks (Latin only)', descriptionZh: '混乱效果（⚠️ 中文会乱码）', emoji: 'Ŵ̢', supportsCjk: false },
  { id: 'glitch', name: 'Glitch', nameZh: '故障效果', description: 'Random combining overlay (Latin only)', descriptionZh: '故障特效（⚠️ 中文可能异常）', emoji: 'W̵', supportsCjk: false },

  // ===== Chinese/CJK-native styles (truly compatible) =====
  { id: 'cjk-circle', name: 'CJK Circle', nameZh: '中文带圈', description: 'Circled CJK characters', descriptionZh: '每个字加圈圈效果', emoji: '㊮', supportsCjk: true },
  { id: 'cjk-square', name: 'CJK Square', nameZh: '中文带框', description: 'Squared/boxed CJK', descriptionZh: '每个字加方框效果', emoji: '🈲', supportsCjk: true },
  { id: 'decorated', name: 'Decorated', nameZh: '装饰文字', description: 'Floral decoration wrap', descriptionZh: '✿花饰包裹每个字✿', emoji: '✿', supportsCjk: true },
  { id: 'sparkle', name: 'Sparkle', nameZh: '闪亮文字', description: 'Sparkle emoji wrap', descriptionZh: '✨闪亮装饰✨', emoji: '✨', supportsCjk: true },
  { id: 'bracketed', name: 'Bracketed', nameZh: '括号文字', description: 'Angle bracket wrap', descriptionZh: '〈可爱括号〉包裹', emoji: '〈〉', supportsCjk: true },
  { id: 'star-wrap', name: 'Star Wrapped', nameZh: '星星文字', description: 'Star emoji wrap', descriptionZh: '⭐星星包裹⭐', emoji: '⭐', supportsCjk: true },
  { id: 'heart-wrap', name: 'Heart Wrapped', nameZh: '爱心文字', description: 'Heart emoji wrap', descriptionZh: '❤️爱心装饰❤️', emoji: '❤️', supportsCjk: true },
  { id: 'arrow-wrap', name: 'Arrow Wrapped', nameZh: '箭头文字', description: 'Arrow symbol wrap', descriptionZh: '➤箭头指向➤', emoji: '➤', supportsCjk: true },
  { id: 'diamond-wrap', name: 'Diamond Wrapped', nameZh: '钻石文字', description: 'Diamond symbol wrap', descriptionZh: '◆钻石点缀◆', emoji: '◆', supportsCjk: true },
  { id: 'flower-power', name: 'Flower Power', nameZh: '花朵文字', description: 'Flower emoji wrap', descriptionZh: '🌸樱花装饰🌸', emoji: '🌸', supportsCjk: true },
  { id: 'music-wrap', name: 'Music Wrapped', nameZh: '音符文字', description: 'Music note wrap', descriptionZh: '🎵音符环绕🎵', emoji: '🎵', supportsCjk: true },
  { id: 'cross-out', name: 'Cross Out', nameZh: '叉号删除', description: 'X-mark cross out (works on all scripts)', descriptionZh: '用X号划掉（中英通用）', emoji: 'X̶', supportsCjk: true },
  { id: 'dotted-under', name: 'Dotted Under', nameZh: '点线下划', description: 'Dot underline (visual, works on CJK)', descriptionZh: '点式下划线（中英通用）', emoji: 'W̳', supportsCjk: true },
  { id: 'wavy-deco', name: 'Wavy Decorated', nameZh: '波浪装饰', description: 'Tilde wave decoration', descriptionZh: '〰波浪线装饰〰', emoji: '〰', supportsCjk: true },
  { id: 'inverted', name: 'Inverted', nameZh: '倒立文字', description: 'RTL mirrored text effect', descriptionZh: '左右镜像翻转效果', emoji: 'ꟻ', supportsCjk: true },
];

// Helper: detect if text contains CJK characters
export function hasCjk(text: string): boolean {
  return /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/.test(text);
}

// ============================================================
// Latin-only conversion functions (Mathematical Alphanumeric Symbols)
// ============================================================

function toBold(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D3BF);
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D3B9);
    return char;
  }).join('');
}

function toItalic(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D3F3);
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D3ED);
    return char;
  }).join('');
}

function toBoldItalic(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D437);
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D431);
    return char;
  }).join('');
}

function toScript(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D49C - 'A'.codePointAt(0)!);
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D4B6 - 'a'.codePointAt(0)!);
    return char;
  }).join('');
}

function toBoldScript(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D4D0 - 'A'.codePointAt(0)!);
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D4EA - 'a'.codePointAt(0)!);
    return char;
  }).join('');
}

function toFraktur(text: string): string {
  const upperMap: Record<string, number> = {
    'A': 0x1D504, 'B': 0x1D505, 'C': 0x212D, 'D': 0x1D507, 'E': 0x1D508,
    'F': 0x1D509, 'G': 0x1D50A, 'H': 0x210C, 'I': 0x2111, 'J': 0x1D50D,
    'K': 0x1D50E, 'L': 0x1D50F, 'M': 0x1D510, 'N': 0x1D511, 'O': 0x1D512,
    'P': 0x1D513, 'Q': 0x1D514, 'R': 0x211C, 'S': 0x1D516, 'T': 0x1D517,
    'U': 0x1D518, 'V': 0x1D519, 'W': 0x1D51A, 'X': 0x1D51B, 'Y': 0x1D51C,
    'Z': 0x2128,
  };
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') return upperMap[char] ? String.fromCodePoint(upperMap[char]) : char;
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D51E - 'a'.codePointAt(0)!);
    return char;
  }).join('');
}

function toDoubleStruck(text: string): string {
  const upperMap: Record<string, number> = {
    'A': 0x1D538, 'B': 0x1D539, 'C': 0x2102, 'D': 0x1D53B, 'E': 0x1D53C,
    'F': 0x1D53D, 'G': 0x1D53E, 'H': 0x210D, 'I': 0x1D540, 'J': 0x1D541,
    'K': 0x1D542, 'L': 0x1D543, 'M': 0x1D544, 'N': 0x2115, 'O': 0x1D546,
    'P': 0x2119, 'Q': 0x211A, 'R': 0x211D, 'S': 0x1D54A, 'T': 0x1D54B,
    'U': 0x1D54C, 'V': 0x1D54D, 'W': 0x1D54E, 'X': 0x1D54F, 'Y': 0x1D550,
    'Z': 0x2124,
  };
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') return upperMap[char] ? String.fromCodePoint(upperMap[char]) : char;
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D552 - 'a'.codePointAt(0)!);
    return char;
  }).join('');
}

function toMonospace(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D670 - 'A'.codePointAt(0)!);
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D68A - 'a'.codePointAt(0)!);
    return char;
  }).join('');
}

function toSansSerif(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D5A0 - 'A'.codePointAt(0)!);
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D5BA - 'a'.codePointAt(0)!);
    return char;
  }).join('');
}

function toSansSerifBold(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D5D4 - 'A'.codePointAt(0)!);
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(char.codePointAt(0)! + 0x1D5EE - 'a'.codePointAt(0)!);
    return char;
  }).join('');
}

function toCircled(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') return String.fromCodePoint(0x24B6 + char.charCodeAt(0) - 65);
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(0x24D0 + char.charCodeAt(0) - 97);
    if (char >= '0' && char <= '9') {
      const n = parseInt(char);
      return n === 0 ? String.fromCodePoint(0x24EA) : String.fromCodePoint(0x2460 + n - 1);
    }
    return char;
  }).join('');
}

function toSquared(text: string): string {
  const map: Record<string, number> = {
    'A': 0x1F130, 'B': 0x1F131, 'C': 0x1F132, 'D': 0x1F133, 'E': 0x1F134,
    'F': 0x1F135, 'G': 0x1F136, 'H': 0x1F137, 'I': 0x1F138, 'J': 0x1F139,
    'K': 0x1F13A, 'L': 0x1F13B, 'M': 0x1F13C, 'N': 0x1F13D, 'O': 0x1F13E,
    'P': 0x1F13F, 'Q': 0x1F140, 'R': 0x1F141, 'S': 0x1F142, 'T': 0x1F143,
    'U': 0x1F144, 'V': 0x1F145, 'W': 0x1F146, 'X': 0x1F147, 'Y': 0x1F148,
    'Z': 0x1F149,
  };
  return text.split('').map(char => map[char] ? String.fromCodePoint(map[char]) : char).join('');
}

function toParenthesized(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') return String.fromCodePoint(0x1F110 + char.charCodeAt(0) - 65);
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(0x249C + char.charCodeAt(0) - 97);
    return char;
  }).join('');
}

function toFullwidth(text: string): string {
  return text.split('').map(char => {
    if (char >= '!' && char <= '~') return String.fromCodePoint(char.codePointAt(0)! + 0xFEE0);
    return char; // CJK chars already fullwidth, pass through
  }).join('');
}

function toSubscript(text: string): string {
  const m: Record<string, string> = {
    '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉',
    'a':'ₐ','e':'ₑ','h':'ₕ','i':'ᵢ','j':'ⱼ','k':'ₖ','l':'ₗ','m':'ₘ','n':'ₙ','o':'ₒ',
    'p':'ₚ','r':'ᵣ','s':'ₛ','t':'ₜ','u':'ᵤ','v':'ᵥ','x':'ₓ',
  };
  return text.split('').map(char => m[char] || char).join('');
}

function toSuperscript(text: string): string {
  const m: Record<string, string> = {
    '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹',
    'a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'቉','f':'ᶠ','g':'ᵍ','h':'ʰ','i':'ⁱ','j':'ʲ',
    'k':'ᵏ','l':'ˡ','m':'ᵐ','n':'ⁿ','o':'ᵒ','p':'ᵖ','q':'۹','r':'ʳ','s':'ˢ','t':'ᵗ',
    'u':'ᵘ','v':'ᵛ','w':'ʷ','x':'ˣ','y':'ʸ','z':'ᶻ',
    '+':'⁺','-':'⁻','=':'⁼','(':'⁽',')':'⁾',
  };
  return text.split('').map(char => m[char] || char).join('');
}

function toSmallCaps(text: string): string {
  const m: Record<string, string> = {
    'a':'ᴀ','b':'ʙ','c':'ᴄ','d':'ᴅ','e':'ᴇ','f':'ꜰ','g':'ɢ','h':'ʜ','i':'ɪ','j':'ᴊ',
    'k':'ᴋ','l':'ʟ','m':'ᴍ','n':'ɴ','o':'ᴏ','p':'ᴘ','q':'ǫ','r':'ʀ','s':'ꜱ','t':'ᴛ',
    'u':'ᴜ','v':'ᴠ','w':'ᴡ','x':'x','y':'ʏ','z':'ᴢ',
  };
  return text.split('').map(char => m[char.toLowerCase()] || char).join('');
}

// ============================================================
// Combining-character styles (Latin only! Garbage on CJK!)
// ============================================================

function toStrikethrough(text: string): string {
  return text.split('').map(char => char + '\u0336').join('');
}

function toUnderline(text: string): string {
  return text.split('').map(char => char + '\u0332').join('');
}

function toDoubleUnderline(text: string): string {
  return text.split('').map(char => char + '\u0333').join('');
}

function toZalgo(text: string): string {
  const dia = ['\u0300','\u0301','\u0302','\u0303','\u0304','\u0305','\u0306','\u0307','\u0308','\u0309','\u030A','\u030B','\u030C','\u030D','\u030E','\u030F'];
  return text.split('').map(char => {
    let r = char;
    for (let i = 0; i < Math.floor(Math.random() * 5) + 3; i++) r += dia[Math.floor(Math.random() * dia.length)];
    return r;
  }).join('');
}

function toGlitch(text: string): string {
  const g = ['\u0336','\u0335','\u0337','\u0338','\u0333','\u0321'];
  return text.split('').map(char => Math.random() > 0.7 ? char + g[Math.floor(Math.random() * g.length)] : char).join('');
}

function toSpaced(text: string): string {
  return text.split('').join('\u2003'); // em-space for better visibility
}

// ============================================================
// CJK-compatible wrapper styles (work perfectly with Chinese!)
// ============================================================

// CJK Circle: use Unicode Enclosed CJK Letters and Months block (U+3200–U+32FF)
// Has ~38 common circled CJK chars. Fallback to visual wrap.
const CJK_CIRCLE_MAP: Record<string, number> = {
  // Unicode Enclosed CJK (U+3200–U+32FF) — deduplicated, unique keys only
  '日':0x3230,'月':0x3229,'火':0x322B,'水':0x322C,'木':0x322D,'金':0x322E,'土':0x322F,
  '有':0x3232,'無':0x3233,'営':0x3234,'特':0x3236,'財':0x3237,'申':0x3238,'協':0x3239,
  '免':0x323A,'注':0x323C,'項':0x323D,'優':0x323E,'勧':0x323F,'取':0x3240,'会':0x3241,
  '前':0x3242,'則':0x3243,'再':0x3244,'別':0x3245,'検':0x3247,'法':0x3248,'略':0x3249,
  '秘':0x324A,'医':0x324B,'職':0x324C,'個':0x3246,'修':0x3251,'望':0x3258,
};

function toCjkCircle(text: string): string {
  return text.split('').map(char => {
    // Check if there's a dedicated circled codepoint
    if (CJK_CIRCLE_MAP[char]) return String.fromCodePoint(CJK_CIRCLE_MAP[char]);
    // For digits 0-9
    if (char >= '0' && char <= '9') {
      const n = parseInt(char);
      return n === 0 ? String.fromCodePoint(0x24EA) : String.fromCodePoint(0x2460 + n - 1);
    }
    // For Latin letters
    if (char >= 'A' && char <= 'Z') return String.fromCodePoint(0x24B6 + char.charCodeAt(0) - 65);
    if (char >= 'a' && char <= 'z') return String.fromCodePoint(0x24D0 + char.charCodeAt(0) - 97);
    // Fallback: use enclosing circle combining character (U+20DD)
    // This works on many modern systems for CJK chars
    try {
      return char + '\u20DD';
    } catch {
      return '◯' + char + '◯'; // Ultimate fallback
    }
  }).join('');
}

function toCjkSquare(text: string): string {
  return text.split('').map(char => {
    // Use CJK Compatibility Ideographs-F (squared forms) range where applicable
    // Most common approach: 【】 wrapping (widely supported, clean rendering)
    return '【' + char + '】';
  }).join('');
}

function toDecorated(text: string): string {
  const decos = ['✿','❀','🌸','💮'];
  return text.split('').map((ch, i) => decos[i % decos.length] + ch + decos[i % decos.length]).join('');
}

function toSparkle(text: string): string {
  return text.split('').map(ch => '✨' + ch + '✨').join('');
}

function toBracketed(text: string): string {
  return text.split('').map(ch => '〈' + ch + '〉').join('');
}

function toStarWrap(text: string): string {
  return text.split('').map(ch => '⭐' + ch + '⭐').join('');
}

function toHeartWrap(text: string): string {
  return text.split('').map(ch => '❤' + ch + '❤').join('');
}

function toArrowWrap(text: string): string {
  return text.split('').map(ch => '➤' + ch + '➤').join('');
}

function toDiamondWrap(text: string): string {
  return text.split('').map(ch => '◆' + ch + '◆').join('');
}

function toFlowerPower(text: string): string {
  return text.split('').map((ch, i) => ['🌸','🌺','🌼','🏵'][i % 4] + ch + ['🌸','🌺','🌼','🏵'][i % 4]).join('');
}

function toMusicWrap(text: string): string {
  return text.split('').map(ch => '🎵' + ch + '🎵').join('');
}

// Cross Out: X before each char (visual strikethrough that WORKS on CJK)
function toCrossOut(text: string): string {
  return text.split('').map(ch => 'X' + ch).join(' ');
}

// Dotted Under: dots under each char (visual underline that WORKS on CJK)
function toDottedUnder(text: string): string {
  return text.split('').map(ch => ch + '·').join(' ');
}

// Wavy Decoration: tilde waves around
function toWavyDeco(text: string): string {
  return '〰' + text.split('').map(ch => '~' + ch + '~').join('') + '〰';
}

// Inverted / Mirrored text using RTL override
function toInverted(text: string): string {
  // Use Right-to-Left Override (U+202E) then reverse the string
  return '\u202E' + text.split('').reverse().join('') + '\u202D';
}

// ============================================================
// Main dispatcher
// ============================================================

export function convertText(text: string, styleId: string): string {
  switch (styleId) {
    case 'bold': return toBold(text);
    case 'italic': return toItalic(text);
    case 'bold-italic': return toBoldItalic(text);
    case 'script': return toScript(text);
    case 'bold-script': return toBoldScript(text);
    case 'fraktur': return toFraktur(text);
    case 'double-struck': return toDoubleStruck(text);
    case 'monospace': return toMonospace(text);
    case 'sans-serif': return toSansSerif(text);
    case 'sans-serif-bold': return toSansSerifBold(text);
    case 'circled': return toCircled(text);
    case 'squared': return toSquared(text);
    case 'parenthesized': return toParenthesized(text);
    case 'fullwidth': return toFullwidth(text);
    case 'subscript': return toSubscript(text);
    case 'superscript': return toSuperscript(text);
    case 'small-caps': return toSmallCaps(text);
    case 'strikethrough': return toStrikethrough(text);
    case 'underline': return toUnderline(text);
    case 'double-underline': return toDoubleUnderline(text);
    case 'zalgo': return toZalgo(text);
    case 'glitch': return toGlitch(text);
    case 'spaced': return toSpaced(text);
    case 'cjk-circle': return toCjkCircle(text);
    case 'cjk-square': return toCjkSquare(text);
    case 'decorated': return toDecorated(text);
    case 'sparkle': return toSparkle(text);
    case 'bracketed': return toBracketed(text);
    case 'star-wrap': return toStarWrap(text);
    case 'heart-wrap': return toHeartWrap(text);
    case 'arrow-wrap': return toArrowWrap(text);
    case 'diamond-wrap': return toDiamondWrap(text);
    case 'flower-power': return toFlowerPower(text);
    case 'music-wrap': return toMusicWrap(text);
    case 'cross-out': return toCrossOut(text);
    case 'dotted-under': return toDottedUnder(text);
    case 'wavy-deco': return toWavyDeco(text);
    case 'inverted': return toInverted(text);
    default: return text;
  }
}

// Batch convert to all styles
export function convertToAllStyles(text: string): Array<{ id: string; name: string; nameZh: string; result: string; emoji: string; supportsCjk: boolean }> {
  return fontStyles.map(style => ({
    id: style.id,
    name: style.name,
    nameZh: style.nameZh,
    emoji: style.emoji,
    supportsCjk: style.supportsCjk,
    result: convertText(text, style.id),
  }));
}
