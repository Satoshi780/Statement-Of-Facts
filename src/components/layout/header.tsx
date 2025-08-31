import { Waves } from 'lucide-react';

export function Header() {
  return (
    <header className="py-4 border-b border-blue-200/40 bg-white/80 backdrop-blur-sm">
      <div className="container flex items-center gap-3 mx-auto px-4">
        <div className="flex items-center space-x-2">
          <Waves className="w-7 h-7 text-blue-600" />
          <span className="text-xl font-bold text-gray-800">
            EventFlow
          </span>
        </div>
        <div className="ml-auto">
          <span className="text-sm text-gray-500 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            AI-Powered Event Extraction
          </span>
        </div>
      </div>
    </header>
  );
}
