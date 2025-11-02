import { MoreVertical, Trash2, Pencil } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function ItemRow({ item, onToggle, onDelete, onEdit }) {
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowMenu(false);
            }
        };

        if (showMenu) {
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [showMenu]);

    const handleEdit = () => {
        setShowMenu(false);
        onEdit();
    };

    const handleDelete = () => {
        setShowMenu(false);
        onDelete();
    };

    return (
        <div className={`flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg border transition-colors ${item.completed ? 'bg-gray-50 opacity-75' : 'bg-white hover:bg-gray-50'} mb-2 sm:mb-3 relative`}>
            <input 
                type="checkbox" 
                checked={item.completed} 
                onChange={onToggle} 
                className="w-4 h-4 sm:w-5 sm:h-5 cursor-pointer flex-shrink-0" 
            />
            <span className={`flex-1 text-sm sm:text-base break-words ${item.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                {item.name}
            </span>
            <div className="relative flex-shrink-0" ref={menuRef}>
                <button 
                    onClick={() => setShowMenu(!showMenu)}
                    className="text-gray-500 hover:text-gray-700 transition-colors p-1 sm:p-2"
                    aria-label="More options"
                >
                    <MoreVertical size={18} className="sm:w-5 sm:h-5" />
                </button>
                
                {showMenu && (
                    <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[120px] sm:min-w-[150px]">
                        <button
                            onClick={handleEdit}
                            className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-left text-sm sm:text-base text-gray-700 hover:bg-gray-100 flex items-center gap-2 sm:gap-3 transition-colors"
                        >
                            <Pencil size={16} className="sm:w-4 sm:h-4 text-green-500" />
                            <span>Edit</span>
                        </button>
                        <button
                            onClick={handleDelete}
                            className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-left text-sm sm:text-base text-red-500 hover:bg-red-50 flex items-center gap-2 sm:gap-3 transition-colors"
                        >
                            <Trash2 size={16} className="sm:w-4 sm:h-4" />
                            <span>Delete</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}