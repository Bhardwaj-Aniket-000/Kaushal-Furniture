import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Palette, RotateCcw, Save, Check } from 'lucide-react';

const ThemeSettings = () => {
  const { themeColors, updateTheme, resetTheme } = useTheme();
  const [colors, setColors] = useState(themeColors);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleColorChange = (colorKey, value) => {
    setColors(prev => ({
      ...prev,
      [colorKey]: value
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    const result = await updateTheme(colors);
    setSaving(false);
    
    if (result.success) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    const result = await resetTheme();
    setSaving(false);
    
    if (result.success) {
      setColors({
        primary: '#2563EB',
        secondary: '#3B82F6',
        accent: '#60A5FA',
        dark: '#1E40AF',
        light: '#DBEAFE',
        headerBg: '#2563EB',
        footerBg: '#1e293b',
        bannerOverlay: '#2563EB'
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const presetThemes = [
    {
      name: 'Blue (Default)',
      colors: {
        primary: '#2563EB',
        secondary: '#3B82F6',
        accent: '#60A5FA',
        dark: '#1E40AF',
        light: '#DBEAFE'
      }
    },
    {
      name: 'Green',
      colors: {
        primary: '#059669',
        secondary: '#10B981',
        accent: '#34D399',
        dark: '#047857',
        light: '#D1FAE5'
      }
    },
    {
      name: 'Purple',
      colors: {
        primary: '#7C3AED',
        secondary: '#8B5CF6',
        accent: '#A78BFA',
        dark: '#6D28D9',
        light: '#EDE9FE'
      }
    },
    {
      name: 'Orange',
      colors: {
        primary: '#EA580C',
        secondary: '#F97316',
        accent: '#FB923C',
        dark: '#C2410C',
        light: '#FFEDD5'
      }
    },
    {
      name: 'Red',
      colors: {
        primary: '#DC2626',
        secondary: '#EF4444',
        accent: '#F87171',
        dark: '#B91C1C',
        light: '#FEE2E2'
      }
    },
    {
      name: 'Teal',
      colors: {
        primary: '#0D9488',
        secondary: '#14B8A6',
        accent: '#2DD4BF',
        dark: '#0F766E',
        light: '#CCFBF1'
      }
    }
  ];

  const applyPreset = (preset) => {
    setColors({
      ...preset.colors,
      headerBg: preset.colors.primary,
      footerBg: '#1e293b',
      bannerOverlay: preset.colors.primary
    });
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Palette className="text-blue-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-800">Theme Settings</h1>
        </div>
        <p className="text-gray-600">Customize your website's color scheme. Changes will apply instantly across the entire website.</p>
      </div>

      {saved && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-2">
          <Check size={20} />
          <span className="font-medium">Theme saved successfully! Changes are live on the website.</span>
        </div>
      )}

      {/* Preset Themes */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Presets</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {presetThemes.map((preset, index) => (
            <button
              key={index}
              onClick={() => applyPreset(preset)}
              className="group relative overflow-hidden rounded-lg border-2 border-gray-200 hover:border-gray-400 transition-all duration-300 hover:scale-105"
            >
              <div className="p-4">
                <div className="flex gap-1 mb-2">
                  <div 
                    className="w-8 h-8 rounded" 
                    style={{ backgroundColor: preset.colors.primary }}
                  />
                  <div 
                    className="w-8 h-8 rounded" 
                    style={{ backgroundColor: preset.colors.secondary }}
                  />
                  <div 
                    className="w-8 h-8 rounded" 
                    style={{ backgroundColor: preset.colors.accent }}
                  />
                </div>
                <p className="text-sm font-semibold text-gray-700">{preset.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Colors */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Custom Colors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Primary Color */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Primary Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={colors.primary}
                onChange={(e) => handleColorChange('primary', e.target.value)}
                className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={colors.primary}
                  onChange={(e) => handleColorChange('primary', e.target.value)}
                  className="input-field"
                  placeholder="#2563EB"
                />
                <p className="text-xs text-gray-500 mt-1">Main brand color</p>
              </div>
            </div>
          </div>

          {/* Secondary Color */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Secondary Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={colors.secondary}
                onChange={(e) => handleColorChange('secondary', e.target.value)}
                className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={colors.secondary}
                  onChange={(e) => handleColorChange('secondary', e.target.value)}
                  className="input-field"
                  placeholder="#3B82F6"
                />
                <p className="text-xs text-gray-500 mt-1">Lighter shade</p>
              </div>
            </div>
          </div>

          {/* Accent Color */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Accent Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={colors.accent}
                onChange={(e) => handleColorChange('accent', e.target.value)}
                className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={colors.accent}
                  onChange={(e) => handleColorChange('accent', e.target.value)}
                  className="input-field"
                  placeholder="#60A5FA"
                />
                <p className="text-xs text-gray-500 mt-1">Highlight color</p>
              </div>
            </div>
          </div>

          {/* Dark Color */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Dark Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={colors.dark}
                onChange={(e) => handleColorChange('dark', e.target.value)}
                className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={colors.dark}
                  onChange={(e) => handleColorChange('dark', e.target.value)}
                  className="input-field"
                  placeholder="#1E40AF"
                />
                <p className="text-xs text-gray-500 mt-1">Dark shade</p>
              </div>
            </div>
          </div>

          {/* Light Color */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Light Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={colors.light}
                onChange={(e) => handleColorChange('light', e.target.value)}
                className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={colors.light}
                  onChange={(e) => handleColorChange('light', e.target.value)}
                  className="input-field"
                  placeholder="#DBEAFE"
                />
                <p className="text-xs text-gray-500 mt-1">Background tint</p>
              </div>
            </div>
          </div>

          {/* Header Background Color */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Header Background
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={colors.headerBg || colors.primary}
                onChange={(e) => handleColorChange('headerBg', e.target.value)}
                className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={colors.headerBg || colors.primary}
                  onChange={(e) => handleColorChange('headerBg', e.target.value)}
                  className="input-field"
                  placeholder="#2563EB"
                />
                <p className="text-xs text-gray-500 mt-1">Top bar color</p>
              </div>
            </div>
          </div>

          {/* Footer Background Color */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Footer Background
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={colors.footerBg || '#1e293b'}
                onChange={(e) => handleColorChange('footerBg', e.target.value)}
                className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={colors.footerBg || '#1e293b'}
                  onChange={(e) => handleColorChange('footerBg', e.target.value)}
                  className="input-field"
                  placeholder="#1e293b"
                />
                <p className="text-xs text-gray-500 mt-1">Footer base color</p>
              </div>
            </div>
          </div>

          {/* Banner Overlay Color */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Banner Overlay
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={colors.bannerOverlay || colors.primary}
                onChange={(e) => handleColorChange('bannerOverlay', e.target.value)}
                className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={colors.bannerOverlay || colors.primary}
                  onChange={(e) => handleColorChange('bannerOverlay', e.target.value)}
                  className="input-field"
                  placeholder="#2563EB"
                />
                <p className="text-xs text-gray-500 mt-1">Hero banner accent</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Preview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Buttons Preview */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Buttons</h3>
            <div className="space-y-3">
              <button 
                className="px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: colors.primary }}
              >
                Primary Button
              </button>
              <button 
                className="px-6 py-3 rounded-lg font-semibold border-2 transition-all duration-300 hover:scale-105"
                style={{ 
                  borderColor: colors.primary, 
                  color: colors.primary,
                  backgroundColor: 'transparent'
                }}
              >
                Secondary Button
              </button>
            </div>
          </div>

          {/* Cards Preview */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Card</h3>
            <div 
              className="p-4 rounded-lg"
              style={{ backgroundColor: colors.light }}
            >
              <h4 
                className="font-bold text-lg mb-2"
                style={{ color: colors.primary }}
              >
                Sample Card
              </h4>
              <p className="text-gray-600 text-sm mb-3">
                This is how your cards will look with the new theme colors.
              </p>
              <button 
                className="px-4 py-2 rounded text-white text-sm font-semibold"
                style={{ backgroundColor: colors.secondary }}
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary flex items-center gap-2"
        >
          <Save size={20} />
          {saving ? 'Saving...' : 'Save Theme'}
        </button>
        <button
          onClick={handleReset}
          disabled={saving}
          className="btn-secondary flex items-center gap-2"
        >
          <RotateCcw size={20} />
          Reset to Default
        </button>
      </div>
    </div>
  );
};

export default ThemeSettings;
