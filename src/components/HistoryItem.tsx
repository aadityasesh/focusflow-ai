import React from 'react';
// 👇 NOTICE THE TWO DOTS (..). This means "Go up to src folder"
import { FocusFlowHistory } from '../types';
import { ICONS } from '../constants'; // <--- Added this to fix potential future error too

interface Props {
  item: FocusFlowHistory;
  onDelete: (id: string) => void;
  onCopy: (text: string) => void;
  onRestore: (item: FocusFlowHistory) => void;
}

const HistoryItem: React.FC<Props> = ({ item, onDelete, onCopy, onRestore }) => {
  return (
    <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-white/10 transition-all group">
      <div className="flex justify-between items-start mb-2">
        <span className="text-[9px] uppercase tracking-widest text-indigo-400 font-bold">
          {item.action.replace('_', ' ')}
        </span>
        <button onClick={() => onDelete(item.id)} className="text-slate-600 hover:text-red-400">×</button>
      </div>
      <p className="text-slate-400 text-xs line-clamp-2 cursor-pointer hover:text-slate-200" onClick={() => onRestore(item)}>
        {item.input}
      </p>
    </div>
  );
};

export default HistoryItem;