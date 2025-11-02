import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { initialList } from '../data/initialData';
import Header from '../components/Header';
import ItemRow from '../components/ItemRow';
import AddItemForm from '../components/AddItemForm';
import MembersSection from "../components/MemberSection.jsx";

export default function ListDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const currentUserId = 'user1';
    
    const [list, setList] = useState(null);
    const [loading, setLoading] = useState(true);

    // Функція для нормалізації списку (додає відсутні поля)
    const normalizeList = (listData) => {
        if (!listData) return null;
        return {
            ...listData,
            items: listData.items || [],
            members: listData.members || [],
        };
    };

    useEffect(() => {
        const loadList = () => {
            setLoading(true);
            
            // Спочатку перевіряємо localStorage
            const savedLists = localStorage.getItem('shoppingLists');
            if (savedLists) {
                try {
                    const lists = JSON.parse(savedLists);
                    const foundList = lists.find(l => l.id === id);
                    if (foundList) {
                        setList(normalizeList(foundList));
                        setLoading(false);
                        return;
                    }
                } catch (e) {
                    console.error('Error parsing saved lists:', e);
                }
            }
            
            // Якщо не знайдено в localStorage, перевіряємо initialList
            if (id === '1') {
                setList(normalizeList(initialList));
                setLoading(false);
            } else {
                // Якщо список не знайдено, перенаправляємо на сторінку списків
                navigate('/lists');
            }
        };

        loadList();
    }, [id, navigate]);

    useEffect(() => {
        if (list) {
            const savedLists = localStorage.getItem('shoppingLists');
            let updatedLists;
            
            if (savedLists) {
                try {
                    updatedLists = JSON.parse(savedLists);
                    const existingIndex = updatedLists.findIndex(l => l.id === list.id);
                    if (existingIndex >= 0) {
                        updatedLists[existingIndex] = list;
                    } else {
                        updatedLists.push(list);
                    }
                } catch (e) {
                    updatedLists = [list];
                }
            } else {
                updatedLists = [list];
            }
            
            localStorage.setItem('shoppingLists', JSON.stringify(updatedLists));
        }
    }, [list]);
    
    const [showCompleted, setShowCompleted] = useState(false);
    const [editingItemId, setEditingItemId] = useState(null);
    const [editingItemName, setEditingItemName] = useState('');

    if (loading || !list) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <p className="text-gray-500">Loading...</p>
            </div>
        );
    }

    const isOwner = list.ownerId === currentUserId;

    const updateName = (newName) => {
        if (!isOwner) return;
        setList({ ...list, name: newName });
    };

    const addItem = (name) => {
        const newItem = { id: Date.now().toString(), name, completed: false };
        setList({ ...list, items: [...(list.items || []), newItem] });
    };

    const toggleItem = (id) => {
        setList({
            ...list,
            items: (list.items || []).map(item =>
                item.id === id ? { ...item, completed: !item.completed } : item
            ),
        });
    };

    const deleteItem = (id) => {
        setList({
            ...list,
            items: (list.items || []).filter(item => item.id !== id),
        });
    };

    const editItem = (id) => {
        const item = (list.items || []).find(i => i.id === id);
        if (item) {
            setEditingItemId(id);
            setEditingItemName(item.name);
        }
    };

    const saveItemEdit = (id) => {
        if (editingItemName.trim()) {
            setList({
                ...list,
                items: (list.items || []).map(item =>
                    item.id === id ? { ...item, name: editingItemName.trim() } : item
                ),
            });
        }
        setEditingItemId(null);
        setEditingItemName('');
    };

    const cancelItemEdit = () => {
        setEditingItemId(null);
        setEditingItemName('');
    };

    const removeMember = (userId) => {
        if (!isOwner) return;
        setList({
            ...list,
            members: (list.members || []).filter(m => m.id !== userId),
        });
    };

    const leaveList = () => {
        if (isOwner) return;
        
        // Підтвердження перед виходом
        if (!window.confirm('Are you sure you want to leave this list?')) {
            return;
        }
        
        // Оновлюємо локальний стан
        const updatedMembers = (list.members || []).filter(m => m.id !== currentUserId);
        const updatedList = { ...list, members: updatedMembers };
        setList(updatedList);
        
        // Оновлюємо localStorage
        const savedLists = localStorage.getItem('shoppingLists');
        if (savedLists) {
            try {
                const lists = JSON.parse(savedLists);
                const updatedLists = lists.map(l => 
                    l.id === list.id ? updatedList : l
                );
                localStorage.setItem('shoppingLists', JSON.stringify(updatedLists));
            } catch (e) {
                console.error('Error updating lists:', e);
            }
        }
        
        // Перенаправляємо на сторінку списків
        navigate('/lists');
    };

    const filteredItems = showCompleted
        ? (list.items || [])
        : (list.items || []).filter(i => !i.completed);

    return (
        <div className="min-h-screen bg-gray-50">
            <Header title={list.name || 'Shopping List'} onTitleChange={updateName} isOwner={isOwner} />

            <div className="p-3 sm:p-4 md:p-6 max-w-2xl mx-auto w-full">
                <MembersSection
                    members={list.members || []}
                    isOwner={isOwner}
                    currentUserId={currentUserId}
                    onRemove={removeMember}
                    onLeave={leaveList}
                />

                <div className="flex justify-end mb-3 sm:mb-4">
                    <label className="flex items-center gap-2 text-xs sm:text-sm cursor-pointer hover:text-gray-700 transition-colors">
                        <input
                            type="checkbox"
                            checked={showCompleted}
                            onChange={e => setShowCompleted(e.target.checked)}
                            className="w-4 h-4 sm:w-5 sm:h-5 rounded border-gray-300 cursor-pointer text-green-500 focus:ring-2 focus:ring-green-500"
                        />
                        <span>Show completed</span>
                    </label>
                </div>

                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                    {filteredItems.length > 0 ? (
                        filteredItems.map(item => (
                            editingItemId === item.id ? (
                                <div key={item.id} className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg border bg-white mb-2 sm:mb-3">
                                    <input
                                        type="text"
                                        value={editingItemName}
                                        onChange={(e) => setEditingItemName(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                saveItemEdit(item.id);
                                            } else if (e.key === 'Escape') {
                                                cancelItemEdit();
                                            }
                                        }}
                                        onBlur={() => saveItemEdit(item.id)}
                                        className="flex-1 p-2 border rounded text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-green-500"
                                        autoFocus
                                    />
                                    <button
                                        onClick={() => saveItemEdit(item.id)}
                                        className="px-3 sm:px-4 py-2 bg-green-500 text-white rounded text-xs sm:text-sm hover:bg-green-600 transition-colors"
                                    >
                                        Save
                                    </button>
                                    <button
                                        onClick={cancelItemEdit}
                                        className="px-3 sm:px-4 py-2 bg-gray-300 text-gray-700 rounded text-xs sm:text-sm hover:bg-gray-400 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <ItemRow
                                    key={item.id}
                                    item={item}
                                    onToggle={() => toggleItem(item.id)}
                                    onDelete={() => deleteItem(item.id)}
                                    onEdit={() => editItem(item.id)}
                                />
                            )
                        ))
                    ) : (
                        <div className="text-center py-8 sm:py-12 text-gray-500 text-sm sm:text-base">
                            {showCompleted ? 'No items in this list' : 'No active items'}
                        </div>
                    )}
                </div>

                <AddItemForm onAdd={addItem} />
            </div>
        </div>
    );
}