import { Pencil } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header({ title, onTitleChange, isOwner }) {
    const navigate = useNavigate();
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(title || '');
    
    useEffect(() => {
        setName(title || '');
    }, [title]);

    const save = () => {
        onTitleChange(name);
        setEditing(false);
    };

    return (
        <header className="bg-white shadow-sm p-3 sm:p-4 flex items-center justify-between gap-2">
            <button 
                onClick={() => navigate('/lists')}
                className="text-blue-600 text-xl sm:text-2xl hover:opacity-70 transition-opacity flex-shrink-0"
            >
                ←
            </button>

            {editing && isOwner ? (
                <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    onBlur={save}
                    onKeyDown={e => e.key === 'Enter' && save()}
                    className="text-lg sm:text-xl md:text-2xl font-bold border-b-2 border-blue-500 outline-none flex-1 mx-1 sm:mx-2 min-w-0"
                    autoFocus
                />
            ) : (
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold flex-1 mx-1 sm:mx-2 truncate">{title || 'Shopping List'}</h1>
            )}

            {isOwner && !editing && (
                <button 
                    onClick={() => setEditing(true)} 
                    className="text-gray-600 hover:text-blue-600 transition-colors flex-shrink-0 p-1"
                    aria-label="Edit title"
                >
                    <Pencil size={20} className="sm:w-5 sm:h-5" />
                </button>
            )}
        </header>
    );
}