'use client';

import { useState, useCallback, useMemo } from 'react';
import { convertToAllStyles, fontStyles, hasCjk } from '@/lib/fontMappings';

export default function Home() {
  const [inputText, setInputText] = useState('FancyText');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showCjkOnly, setShowCjkOnly] = useState(false);

  const results = useMemo(() => convertToAllStyles(inputText), [inputText]);
  const isCjk = useMemo(() => hasCjk(inputText), [inputText]);

  const filteredResults = useMemo(() => {
    if (showCjkOnly) {
      return results.filter(r => r.supportsCjk);
    }
    return results;
  }, [results, showCjkOnly]);

  const cjkCount = results.filter(r => r.supportsCjk).length;
  const nonCjkCount = results.length - cjkCount;

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setInputText(e.target.value);
  }, []);

  const copyToClipboard = useCallback(async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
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
      <div className="mb-8 max-w-2xl mx-auto">
        <label htmlFor="text-input" className="block text-sm font-medium text-gray-700 mb-2">
          输入你的文字
        </label>
        <input
          id="text-input"
          type="text"
          value={inputText}
          onChange={handleInputChange}
          placeholder="输入文字，立即生成花式字体...支持中文！"
          className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
        />
        {isCjk && (
          <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800">
            <span className="mr-1">🈶</span>
            检测到中文输入！以下样式支持中文显示，共 <strong>{cjkCount}</strong> 种可用。
            {nonCjkCount > 0 && (
              <span className="ml-1">
                （另有 <strong>{nonCjkCount}</strong> 种英文专属样式，中文输入时不变）
              </span>
            )}
          </div>
        )}
      </div>

      {/* Filter Toggle */}
      {isCjk && (
        <div className="mb-6 flex justify-center gap-2">
          <button
            onClick={() => setShowCjkOnly(false)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              !showCjkOnly
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            全部样式 ({results.length})
          </button>
          <button
            onClick={() => setShowCjkOnly(true)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              showCjkOnly
                ? 'bg-purple-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            ✅ 中文适配 ({cjkCount})
          </button>
        </div>
      )}

      {/* Quick Copy Templates */}
      {isCjk && !showCjkOnly && (
        <div className="mb-8 max-w-2xl mx-auto">
          <h3 className="text-sm font-medium text-gray-500 mb-3">💡 推荐中文样式（一键复制）</h3>
          <div className="flex flex-wrap gap-2">
            {results.filter(r => r.supportsCjk).slice(0, 6).map(item => (
              <button
                key={item.id}
                onClick={() => copyToClipboard(item.result, item.id)}
                className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm hover:border-purple-300 hover:bg-purple-50 transition-colors"
              >
                {item.nameZh}: <span className="font-mono">{item.result.substring(0, 8)}...</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResults.map((item) => (
          <div
            key={item.id}
            className={`rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 border ${
              isCjk && !item.supportsCjk
                ? 'bg-gray-50 border-gray-100 opacity-60'
                : 'bg-white border-gray-100'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{item.emoji}</span>
                <div>
                  <h3 className="font-semibold text-gray-900">{item.nameZh}</h3>
                  <p className="text-xs text-gray-500">{item.name}</p>
                </div>
              </div>
              {item.supportsCjk && (
                <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded">
                  中文✓
                </span>
              )}
            </div>
            <div className={`mt-2 p-3 rounded-md ${
              isCjk && !item.supportsCjk ? 'bg-gray-100' : 'bg-gray-50'
            }`}>
              <p className="text-lg break-all font-mono leading-relaxed">{item.result || '(无变化)'}</p>
            </div>
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => copyToClipboard(item.result, item.id)}
                className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  copiedId === item.id
                    ? 'bg-green-500 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                {copiedId === item.id ? '✓ 已复制' : '📋 复制'}
              </button>
            </div>
            {isCjk && !item.supportsCjk && (
              <p className="mt-1 text-xs text-gray-400 text-center">仅支持英文/数字</p>
            )}
          </div>
        ))}
      </div>

      {/* Social Presets */}
      <div className="mt-12 max-w-2xl mx-auto">
        <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">📱 社交平台预设模板</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { name: 'Instagram 用户名', template: (t: string) => results.find(r => r.id === 'bold')?.result || t },
            { name: 'TikTok 简介', template: (t: string) => results.find(r => r.id === 'cjk-decorated')?.result || t },
            { name: 'Discord 昵称', template: (t: string) => results.find(r => r.id === 'bold-script')?.result || t },
            { name: '微信昵称', template: (t: string) => results.find(r => r.id === 'cjk-circle')?.result || t },
          ].map((preset, i) => (
            <button
              key={i}
              onClick={() => {
                const result = preset.template(inputText);
                copyToClipboard(result, 'preset-' + i);
              }}
              className="p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-sm"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
        <p>© 2026 FancyText.app - 免费花式文字生成器 | 所有转换在浏览器本地完成，不上传任何数据</p>
        <p className="mt-1">支持英文、中文、数字混合输入 | Unicode 花式字体即时生成</p>
      </footer>
    </main>
  );
}
