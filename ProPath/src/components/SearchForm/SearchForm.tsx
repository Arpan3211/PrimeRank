import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import type { SearchFormData } from '../../types/player';
import { logger } from '../../services/logger';
import Button from '../ui/Button';

interface SearchFormProps {
  onSearch: (data: SearchFormData) => void;
  loading: boolean;
}

const STORAGE_KEY = "search_history";

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, loading }) => {
  const [formData, setFormData] = useState<SearchFormData>({
    username: '',
    tag: ''
  });

  const [history, setHistory] = useState<SearchFormData[]>([]);
  const [collapsed, setCollapsed] = useState(false);

  // ✅ Load previous search history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  // ✅ Check query params on first load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const username = params.get("username") || "";
    const tag = params.get("tag") || "";

    if (username && tag) {
      const initialData = { username, tag };
      setFormData(initialData);
      logger.info('USER_ACTION', `Fetching from query params: ${username}#${tag}`);
      onSearch(initialData);
      setCollapsed(true); // auto-collapse on reload with params
    }
  }, [onSearch]);

  const handleInputChange = (field: keyof SearchFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (value) {
      logger.info('USER_ACTION', `${field} field updated`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.username.trim() || !formData.tag.trim()) {
      logger.warn('USER_ACTION', 'Search attempted with empty fields', formData);
      return;
    }

    logger.info('USER_ACTION', `User searching for player: ${formData.username}#${formData.tag}`);
    onSearch(formData);

    // ✅ Update URL query params
    const params = new URLSearchParams(window.location.search);
    params.set("username", formData.username);
    params.set("tag", formData.tag);
    window.history.replaceState({}, "", `?${params.toString()}`);

    // ✅ Save to history (avoid duplicates)
    setHistory(prev => {
      const updated = [
        formData,
        ...prev.filter(h => h.username !== formData.username || h.tag !== formData.tag),
      ].slice(0, 10);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });

    setCollapsed(true); // collapse after search
  };

  const isValid = formData.username.trim() && formData.tag.trim();

  return (
    <div className="w-full mb-6 sm:mb-8">
      {/* Collapse/Expand container */}
      <div
        className={`bg-gray-800/50 backdrop-blur rounded-lg border border-gray-700 transition-all duration-500 overflow-hidden ${
          collapsed ? "max-h-14" : "max-h-[600px]"
        }`}
      >
        {/* Header with toggle */}
        <div className="flex justify-between items-center px-4 sm:px-6 py-3 cursor-pointer" onClick={() => setCollapsed(!collapsed)}>
          <p className="text-gray-300 text-sm sm:text-base lg:text-lg">
            Enter your gaming details to view your statistics
          </p>
          {collapsed ? (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          )}
        </div>

        {/* Search Form */}
        {!collapsed && (
          <form onSubmit={handleSubmit} className="px-4 sm:px-6 pb-4">
            <div className="flex flex-col gap-4 sm:gap-4 lg:flex-row w-full">
              
              {/* Username Field */}
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium mb-2 text-gray-200">
                  Game Username
                </label>
                <input
                  type="text"
                  list="username-options"
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  placeholder="Enter your Valorant username"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-200"
                />
                <datalist id="username-options">
                  {history.map((h, idx) => (
                    <option key={idx} value={h.username} />
                  ))}
                </datalist>
              </div>
              
              {/* Tag Field */}
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium mb-2 text-gray-200">
                  Tag
                </label>
                <input
                  type="text"
                  list="tag-options"
                  value={formData.tag}
                  onChange={(e) => handleInputChange('tag', e.target.value)}
                  placeholder="Enter your tag (e.g., NA1)"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-200"
                />
                <datalist id="tag-options">
                  {history.map((h, idx) => (
                    <option key={idx} value={h.tag} />
                  ))}
                </datalist>
              </div>
              
              {/* Search Button */}
              <div className="flex items-end lg:items-end w-full lg:w-auto">
                <Button
                  disabled={!isValid}
                  loading={loading}
                  icon={<Search className="w-4 h-4 sm:w-5 sm:h-5" />}
                  className="w-full lg:w-auto justify-center lg:justify-start min-w-[120px]"
                >
                  <span className="text-sm sm:text-base">Search</span>
                </Button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default SearchForm;
