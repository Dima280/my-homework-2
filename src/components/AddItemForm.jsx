import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
    const [name, setName] = useState('');

    const submit = () => {
        if (name.trim()) {
            onAdd(name.trim());
            setName('');
        }
    };

    return (
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <input
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submit()}
                placeholder="Add new item..."
                className="flex-1 p-3 sm:p-4 border rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <button
                onClick={submit}
                className="bg-green-500 hover:bg-green-600 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg font-medium text-sm sm:text-base transition-colors whitespace-nowrap"
            >
                Add
            </button>
        </div>
    );
}