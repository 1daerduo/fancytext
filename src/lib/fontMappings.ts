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
  supportsCjk: boolean; // Whether this style works for Chinese/CJK characters
}

export const fontStyles: FontStyle[] = [
  { id: 'bold', name: 'Bold', nameZh: '粗体', description: 'Mathematical Bold', descriptionZh: '数学粗体（仅支持英文）', emoji: '𝐖', supportsCjk: false },
  { id: 'italic', name: 'Italic', nameZh: '斜体', description: 'Mathematical Italic', descriptionZh: '数学斜体（仅支持英文）', emoji: '𝐼', supportsCjk: false },
  { id: 'bold-italic', name: 'Bold Italic', nameZh: '粗斜体', description: 'Mathematical Bold Italic', descriptionZh: '数学粗斜体（仅支持英文）', emoji: '𝑊', supportsCjk: false },
  { id: 'script', name: 'Script', nameZh: '手写体', description: 'Mathematical Script', descriptionZh: '数学手写体（仅支持英文）', emoji: '𝒲', supportsCjk: false },
  { id: 'bold-script', name: 'Bold Script', nameZh: '粗手写体', description: 'Mathematical Bold Script', descriptionZh: '数学粗手写体（仅支持英文）', emoji: '𝓦', supportsCjk: false },
  { id: 'fraktur', name: 'Fraktur', nameZh: '哥特体', description: 'Mathematical Fraktur', descriptionZh: '数学哥特体（仅支持英文）', emoji: '𝔚', supportsCjk: false },
  { id: 'double-struck', name: 'Double Struck', nameZh: '双线体', description: 'Mathematical Double-Struck', descriptionZh: '数学双线体（仅支持英文）', emoji: '𝕎', supportsCjk: false },
  { id: 'monospace', name: 'Monospace', nameZh: '等宽体', description: 'Mathematical Monospace', descriptionZh: '数学等宽体（仅支持英文）', emoji: '𝚆', supportsCjk: false },
  { id: 'sans-serif', name: 'Sans Serif', nameZh: '无衬线体', description: 'Mathematical Sans-Serif', descriptionZh: '数学无衬线体（仅支持英文）', emoji: '𝖶', supportsCjk: false },
  { id: 'sans-serif-bold', name: 'Sans Serif Bold', nameZh: '无衬线粗体', description: 'Mathematical Sans-Serif Bold', descriptionZh: '数学无衬线粗体（仅支持英文）', emoji: '𝗪', supportsCjk: false },
  { id: 'circled', name: 'Circled', nameZh: '带圈文字', description: 'Enclosed Alphanumerics', descriptionZh: '带圈字母（仅支持英文数字）', emoji: 'Ⓦ', supportsCjk: false },
  { id: 'squared', name: 'Squared', nameZh: '带框文字', description: 'Negative Squared', descriptionZh: '带框文字（仅支持英文）', emoji: '🆆', supportsCjk: false },
  { id: 'fullwidth', name: 'Fullwidth', nameZh: '全角文字', description: 'Fullwidth Forms', descriptionZh: '全角形式（英文数字→全角）', emoji: 'Ｗ', supportsCjk: true },
  { id: 'subscript', name: 'Subscript', nameZh: '下标', description: 'Unicode Subscript', descriptionZh: 'Unicode下标（仅支持英文）', emoji: 'ₓ', supportsCjk: false },
  { id: 'superscript', name: 'Superscript', nameZh: '上标', description: 'Unicode Superscript', descriptionZh: 'Unicode上标（仅支持英文）', emoji: 'ˣ', supportsCjk: false },
  { id: 'small-caps', name: 'Small Caps', nameZh: '小型大写', description: 'Small Capitals', descriptionZh: '小型大写（仅支持英文）', emoji: 'ᴡ', supportsCjk: false },
  { id: 'strikethrough', name: 'Strikethrough', nameZh: '删除线', description: 'Combining Long Stroke Overlay', descriptionZh: '组合删除线（支持中文）', emoji: 'W̶', supportsCjk: true },
  { id: 'underline', name: 'Underline', nameZh: '下划线', description: 'Combining Low Line', descriptionZh: '组合下划线（支持中文）', emoji: 'W̲', supportsCjk: true },
  { id: 'double-underline', name: 'Double Underline', nameZh: '双下划线', description: 'Double Underline', descriptionZh: '双下划线（支持中文）', emoji: 'W̳', supportsCjk: true },
  { id: 'zalgo', name: 'Zalgo', nameZh: '混乱文字', description: 'Combining Diacritical Marks', descriptionZh: '混乱效果（支持中文）', emoji: 'Ŵ̢', supportsCjk: true },
  { id: 'glitch', name: 'Glitch', nameZh: '故障效果', description: 'Glitch Effect', descriptionZh: '故障效果（支持中文）', emoji: 'W̵', supportsCjk: true },
  { id: 'spaced', name: 'Spaced', nameZh: '宽间距', description: 'Spaced Out Characters', descriptionZh: '字符间加空格（支持中文）', emoji: 'W  ', supportsCjk: true },
  { id: 'cjk-circle', name: 'CJK Circle', nameZh: '中文带圈', description: 'CJK Enclosed Circle', descriptionZh: '中文带圈效果', emoji: '㊮', supportsCjk: true },
  { id: 'cjk-square', name: 'CJK Square', nameZh: '中文带框', description: 'CJK Enclosed Square', descriptionZh: '中文带框效果', emoji: '🈲', supportsCjk: true },
  { id: 'cjk-decorated', name: 'Decorated', nameZh: '装饰文字', description: 'Decorative Wrapping', descriptionZh: '装饰包裹效果（支持中文）', emoji: '✿', supportsCjk: true },
  { id: 'cjk-sparkle', name: 'Sparkle', nameZh: '闪亮文字', description: 'Sparkle Wrapping', descriptionZh: '闪亮装饰效果（支持中文）', emoji: '✨', supportsCjk: true },
  { id: 'cjk-bracket', name: 'Bracketed', nameZh: '括号文字', description: 'Bracket Wrapping', descriptionZh: '可爱括号包裹（支持中文）', emoji: '〈〉', supportsCjk: true },
  { id: 'cjk-star', name: 'Star Wrapped', nameZh: '星星文字', description: 'Star Wrapping', descriptionZh: '星星包裹效果（支持中文）', emoji: '⭐', supportsCjk: true },
];

// Helper: detect if text contains CJK characters
export function hasCjk(text: string): boolean {
  return /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/.test(text);
}

// Unicode mapping functions (Latin only)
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
    if (char >= 'A' && char <= 'Z') {
      const offset = 0x1D49C - 'A'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    if (char >= 'a' && char <= 'z') {
      const offset = 0x1D4B6 - 'a'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    return char;
  }).join('');
}

function toBoldScript(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') {
      const offset = 0x1D4D0 - 'A'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    if (char >= 'a' && char <= 'z') {
      const offset = 0x1D4EA - 'a'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    return char;
  }).join('');
}

function toFraktur(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') {
      const map: Record<string, number> = {
        'A': 0x1D504, 'B': 0x1D505, 'C': 0x212D, 'D': 0x1D507, 'E': 0x1D508,
        'F': 0x1D509, 'G': 0x1D50A, 'H': 0x210C, 'I': 0x2111, 'J': 0x1D50D,
        'K': 0x1D50E, 'L': 0x1D50F, 'M': 0x1D510, 'N': 0x1D511, 'O': 0x1D512,
        'P': 0x1D513, 'Q': 0x1D514, 'R': 0x211C, 'S': 0x1D516, 'T': 0x1D517,
        'U': 0x1D518, 'V': 0x1D519, 'W': 0x1D51A, 'X': 0x1D51B, 'Y': 0x1D51C,
        'Z': 0x2128,
      };
      return map[char] ? String.fromCodePoint(map[char]) : char;
    }
    if (char >= 'a' && char <= 'z') {
      const offset = 0x1D51E - 'a'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    return char;
  }).join('');
}

function toDoubleStruck(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') {
      const map: Record<string, number> = {
        'A': 0x1D538, 'B': 0x1D539, 'C': 0x2102, 'D': 0x1D53B, 'E': 0x1D53C,
        'F': 0x1D53D, 'G': 0x1D53E, 'H': 0x210D, 'I': 0x1D540, 'J': 0x1D541,
        'K': 0x1D542, 'L': 0x1D543, 'M': 0x1D544, 'N': 0x2115, 'O': 0x1D546,
        'P': 0x2119, 'Q': 0x211A, 'R': 0x211D, 'S': 0x1D54A, 'T': 0x1D54B,
        'U': 0x1D54C, 'V': 0x1D54D, 'W': 0x1D54E, 'X': 0x1D54F, 'Y': 0x1D550,
        'Z': 0x2124,
      };
      return map[char] ? String.fromCodePoint(map[char]) : char;
    }
    if (char >= 'a' && char <= 'z') {
      const offset = 0x1D552 - 'a'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    return char;
  }).join('');
}

function toMonospace(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') {
      const offset = 0x1D670 - 'A'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    if (char >= 'a' && char <= 'z') {
      const offset = 0x1D68A - 'a'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    return char;
  }).join('');
}

function toSansSerif(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') {
      const offset = 0x1D5A0 - 'A'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    if (char >= 'a' && char <= 'z') {
      const offset = 0x1D5BA - 'a'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    return char;
  }).join('');
}

function toSansSerifBold(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') {
      const offset = 0x1D5D4 - 'A'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    if (char >= 'a' && char <= 'z') {
      const offset = 0x1D5EE - 'a'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    return char;
  }).join('');
}

function toCircled(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') {
      const offset = 0x24B6 - 'A'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    if (char >= 'a' && char <= 'z') {
      const offset = 0x24D0 - 'a'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    if (char >= '0' && char <= '9') {
      const num = parseInt(char);
      return num === 0 ? String.fromCodePoint(0x24EA) : String.fromCodePoint(0x2460 + num - 1);
    }
    return char;
  }).join('');
}

function toSquared(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') {
      const map: Record<string, number> = {
        'A': 0x1F130, 'B': 0x1F131, 'C': 0x1F132, 'D': 0x1F133, 'E': 0x1F134,
        'F': 0x1F135, 'G': 0x1F136, 'H': 0x1F137, 'I': 0x1F138, 'J': 0x1F139,
        'K': 0x1F13A, 'L': 0x1F13B, 'M': 0x1F13C, 'N': 0x1F13D, 'O': 0x1F13E,
        'P': 0x1F13F, 'Q': 0x1F140, 'R': 0x1F141, 'S': 0x1F142, 'T': 0x1F143,
        'U': 0x1F144, 'V': 0x1F145, 'W': 0x1F146, 'X': 0x1F147, 'Y': 0x1F148,
        'Z': 0x1F149,
      };
      return map[char] ? String.fromCodePoint(map[char]) : char;
    }
    return char;
  }).join('');
}

function toFullwidth(text: string): string {
  return text.split('').map(char => {
    if (char >= '!' && char <= '~') {
      return String.fromCodePoint(char.codePointAt(0)! + 0xFEE0);
    }
    return char;
  }).join('');
}

function toSubscript(text: string): string {
  const subMap: Record<string, string> = {
    '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
    '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
    'a': 'ₐ', 'e': 'ₑ', 'h': 'ₕ', 'i': 'ᵢ', 'j': 'ⱼ',
    'k': 'ₖ', 'l': 'ₗ', 'm': 'ₘ', 'n': 'ₙ', 'o': 'ₒ',
    'p': 'ₚ', 'r': 'ᵣ', 's': 'ₛ', 't': 'ₜ', 'u': 'ᵤ',
    'v': 'ᵥ', 'x': 'ₓ',
  };
  return text.split('').map(char => subMap[char] || char).join('');
}

function toSuperscript(text: string): string {
  const superMap: Record<string, string> = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    'a': 'ᵃ', 'b': 'ᵇ', 'c': 'ᶜ', 'd': 'ᵈ', 'e': 'ᵉ',
    'f': 'ᶠ', 'g': 'ᵍ', 'h': 'ʰ', 'i': 'ⁱ', 'j': 'ʲ',
    'k': 'ᵏ', 'l': 'ˡ', 'm': 'ᵐ', 'n': 'ⁿ', 'o': 'ᵒ',
    'p': 'ᵖ', 'q': '۹', 'r': 'ʳ', 's': 'ˢ', 't': 'ᵗ',
    'u': 'ᵘ', 'v': 'ᵛ', 'w': 'ʷ', 'x': 'ˣ', 'y': 'ʸ',
    'z': 'ᶻ',
    '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
  };
  return text.split('').map(char => superMap[char] || char).join('');
}

function toSmallCaps(text: string): string {
  const smallCapMap: Record<string, string> = {
    'a': 'ᴀ', 'b': 'ʙ', 'c': 'ᴄ', 'd': 'ᴅ', 'e': 'ᴇ',
    'f': 'ꜰ', 'g': 'ɢ', 'h': 'ʜ', 'i': 'ɪ', 'j': 'ᴊ',
    'k': 'ᴋ', 'l': 'ʟ', 'm': 'ᴍ', 'n': 'ɴ', 'o': 'ᴏ',
    'p': 'ᴘ', 'q': 'ǫ', 'r': 'ʀ', 's': 'ꜱ', 't': 'ᴛ',
    'u': 'ᴜ', 'v': 'ᴠ', 'w': 'ᴡ', 'x': 'x', 'y': 'ʏ',
    'z': 'ᴢ',
  };
  return text.split('').map(char => {
    const lower = char.toLowerCase();
    return smallCapMap[lower] || char;
  }).join('');
}

function toParenthesized(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') {
      const offset = 0x1F110 - 'A'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    if (char >= 'a' && char <= 'z') {
      const offset = 0x249C - 'a'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    return char;
  }).join('');
}

function toNegativeCircled(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') {
      const offset = 0x1F150 - 'A'.codePointAt(0)!;
      return String.fromCodePoint(char.codePointAt(0)! + offset);
    }
    return char;
  }).join('');
}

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
  const diacritics = ['\u0300', '\u0301', '\u0302', '\u0303', '\u0304', '\u0305', '\u0306', '\u0307', '\u0308', '\u0309', '\u030A', '\u030B', '\u030C', '\u030D', '\u030E', '\u030F'];
  return text.split('').map(char => {
    const count = Math.floor(Math.random() * 5) + 3;
    let result = char;
    for (let i = 0; i < count; i++) {
      result += diacritics[Math.floor(Math.random() * diacritics.length)];
    }
    return result;
  }).join('');
}

function toGlitch(text: string): string {
  const glitchChars = ['\u0336', '\u0335', '\u0337', '\u0338', '\u0333', '\u0321'];
  return text.split('').map(char => {
    if (Math.random() > 0.7) {
      return char + glitchChars[Math.floor(Math.random() * glitchChars.length)];
    }
    return char;
  }).join('');
}

function toSpaced(text: string): string {
  return text.split('').join(' ');
}

// CJK-compatible styles

// CJK Circle: wrap each char with combining enclosing circle (U+20DD)
// Note: combining characters go AFTER the base character
function toCjkCircle(text: string): string {
  return text.split('').map(char => {
    // For Latin: use enclosed alphanumerics
    if (char >= 'A' && char <= 'Z') {
      // U+24B6 = Ⓐ
      return String.fromCodePoint(0x24B6 + char.charCodeAt(0) - 'A'.charCodeAt(0));
    }
    if (char >= 'a' && char <= 'z') {
      // U+24D0 = ⓐ
      return String.fromCodePoint(0x24D0 + char.charCodeAt(0) - 'a'.charCodeAt(0));
    }
    if (char >= '0' && char <= '9') {
      const n = parseInt(char);
      return n === 0 ? String.fromCodePoint(0x24EA) : String.fromCodePoint(0x2460 + n - 1);
    }
    // For CJK: wrap with circle emoji ◉ on each side (visual approximation)
    // True Unicode combining enclose (U+20DD) has limited renderer support
    return '◉' + char + '◉';
  }).join('');
}

// CJK Square: wrap each char with box drawing
function toCjkSquare(text: string): string {
  return text.split('').map(char => {
    if (char >= 'A' && char <= 'Z') {
      // Negative Squared: U+1F150 = 🅐
      return String.fromCodePoint(0x1F150 + char.charCodeAt(0) - 'A'.charCodeAt(0));
    }
    // For all other chars including CJK: wrap with 【】
    return '【' + char + '】';
  }).join('');
}

// Decorated: wrap each char with floral/hearty decorations
function toCjkDecorated(text: string): string {
  const decorations = ['✿', '❀', '🌸', '💮', '🏵️'];
  return text.split('').map((char, i) => {
    const d = decorations[i % decorations.length];
    return d + char + d;
  }).join('');
}

// Sparkle: wrap text with sparkles
function toCjkSparkle(text: string): string {
  return text.split('').map(char => '✨' + char + '✨').join('');
}

// Bracketed: cute brackets around each char
function toCjkBracket(text: string): string {
  return text.split('').map(char => '〈' + char + '〉').join('');
}

// Star wrapped: star emojis around each char
function toCjkStar(text: string): string {
  return text.split('').map(char => '⭐' + char + '⭐').join('');
}

// Main conversion function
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
    case 'cjk-decorated': return toCjkDecorated(text);
    case 'cjk-sparkle': return toCjkSparkle(text);
    case 'cjk-bracket': return toCjkBracket(text);
    case 'cjk-star': return toCjkStar(text);
    default: return text;
  }
}

// Convert text to all styles
export function convertToAllStyles(text: string): Array<{ id: string; name: string; nameZh: string; result: string; emoji: string; supportsCjk: boolean }> {
  const hasChinese = hasCjk(text);
  return fontStyles.map(style => {
    const result = convertText(text, style.id);
    return {
      id: style.id,
      name: style.name,
      nameZh: style.nameZh,
      emoji: style.emoji,
      supportsCjk: style.supportsCjk,
      result: hasChinese && !style.supportsCjk ? result : result,
    };
  });
}
