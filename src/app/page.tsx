'use client';

import { useState, useCallback } from 'react';
import { convertToAllStyles, fontStyles } from '@/lib/fontMappings';

export default function Home() {
  const [inputText, setInputText] = useState('FancyText');
  const [results, setResults] = useState(() => convertToAllStyles('FancyText'));
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setInputText(text);
    setResults(convertToAllStyles(text));
  }, []);

  const copyToClipboard = useCallback(async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  }, []);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          ✨ FancyText 花式文字生成器
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          免费在线生成酷炫Unicode花式文字，一键复制粘贴到 Instagram、TikTok、Discord、Twitter 等社交平台！
        </p>
      </header>

      {/* Text Input */}
      <div className="mb-12 max-w-2xl mx-auto">
        <label htmlFor="text-input" className="block text-sm font-medium text-gray-700 mb-2">
          输入你的文字
        </label>
        <input
          id="text-input"
          type="text"
          value={inputText}
          onChange={handleInputChange}
          placeholder="输入文字，立即生成花式字体..."
          className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
        />
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 border border-gray-100"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{item.emoji}</span>
                <div>
                  <h3 className="font-semibold text-gray-900">{item.nameZh}</h3>
                  <p className="text-xs text-gray-500">{item.name}</p>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(item.result, item.id)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  copiedId === item.id
                    ? 'bg-green-500 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                {copiedId === item.id ? '✓ 已复制' : '复制'}
              </button>
            </div>
            <div className="mt-2 p-3 bg-gray-50 rounded-md">
              <p className="text-lg break-all font-mono">{item.result}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
        <p>© 2026 FancyText.app - 免费花式文字生成器 | 所有转换在浏览器本地完成，不上传任何数据</p>
      </footer>
    </main>
  );
}
