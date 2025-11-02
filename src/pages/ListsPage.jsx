import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Settings, User, Users, MoreVertical, Pencil, Trash2 } from 'lucide-react';

export default function ListsPage() {
    const navigate = useNavigate();
    const currentUserId = 'user1';
    const [activeTab, setActiveTab] = useState('shared');
    const [showCreateMenu, setShowCreateMenu] = useState(false);
    const menuRef = useRef(null);
    const [lists, setLists] = useState([]);
    const [openMenuId, setOpenMenuId] = useState(null);
    const [editingListId, setEditingListId] = useState(null);
    const [editingListName, setEditingListName] = useState('');
    const menuRefs = useRef({});

    const saveListsToStorage = (updatedLists) => {
        localStorage.setItem('shoppingLists', JSON.stringify(updatedLists));
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowCreateMenu(false);
            }
            
            // Перевіряємо всі меню списків
            let clickedOutside = true;
            Object.values(menuRefs.current).forEach(ref => {
                if (ref && ref.contains(event.target)) {
                    clickedOutside = false;
                }
            });
            
            if (clickedOutside) {
                setOpenMenuId(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [showCreateMenu, openMenuId]);

    const createPersonalList = () => {
        const newList = {
            id: Date.now().toString(),
            name: `Personal List ${lists.filter(l => !l.isShared).length + 1}`,
            ownerId: currentUserId,
            isShared: false,
            frequency: 'One time',
            members: [
                { id: currentUserId, username: 'You', isOwner: true },
            ],
            items: [],
        };
        const updatedLists = [...lists, newList];
        setLists(updatedLists);
        saveListsToStorage(updatedLists);
        setShowCreateMenu(false);
        navigate(`/lists/${newList.id}`);
    };

    const createSharedList = () => {
        const newList = {
            id: Date.now().toString(),
            name: `Shared List ${lists.filter(l => l.isShared).length + 1}`,
            ownerId: currentUserId,
            isShared: true,
            frequency: 'One time',
            members: [
                { id: currentUserId, username: 'You', isOwner: true },
            ],
            items: [],
        };
        const updatedLists = [...lists, newList];
        setLists(updatedLists);
        saveListsToStorage(updatedLists);
        setShowCreateMenu(false);
        navigate(`/lists/${newList.id}`);
    };

    useEffect(() => {
        const savedLists = localStorage.getItem('shoppingLists');
        if (savedLists) {
            const parsedLists = JSON.parse(savedLists);
            setLists(parsedLists);
        } else {
            const initialLists = [
                {
                    id: '1',
                    name: 'Weekly Groceries',
                    ownerId: 'user1',
                    isShared: true,
                    frequency: 'Every 2 weeks',
                    members: [
                        { id: 'user1', username: 'Jan', isOwner: true },
                        { id: 'user2', username: 'Anna', isOwner: false },
                    ],
                },
                {
                    id: '2',
                    name: 'Essentials',
                    ownerId: 'user1',
                    isShared: true,
                    frequency: 'Every month',
                    members: [
                        { id: 'user1', username: 'Jan', isOwner: true },
                        { id: 'user2', username: 'Anna', isOwner: false },
                    ],
                },
                {
                    id: '3',
                    name: 'Sunday Dinner',
                    ownerId: 'user2',
                    isShared: true,
                    frequency: 'One time',
                    members: [
                        { id: 'user2', username: 'Anna', isOwner: true },
                    ],
                },
                {
                    id: '4',
                    name: 'My Personal List',
                    ownerId: 'user1',
                    isShared: false,
                    frequency: 'One time',
                    members: [
                        { id: 'user1', username: 'Jan', isOwner: true },
                    ],
                },
            ];
            setLists(initialLists);
            saveListsToStorage(initialLists);
        }
    }, []);

    const deleteList = (listId) => {
        if (window.confirm('Are you sure you want to delete this list?')) {
            const updatedLists = lists.filter(l => l.id !== listId);
            setLists(updatedLists);
            saveListsToStorage(updatedLists);
            setOpenMenuId(null);
        }
    };

    const startEditList = (list) => {
        setEditingListId(list.id);
        setEditingListName(list.name);
        setOpenMenuId(null);
    };

    const saveListEdit = (listId) => {
        if (editingListName.trim()) {
            const updatedLists = lists.map(l =>
                l.id === listId ? { ...l, name: editingListName.trim() } : l
            );
            setLists(updatedLists);
            saveListsToStorage(updatedLists);
        }
        setEditingListId(null);
        setEditingListName('');
    };

    const cancelListEdit = () => {
        setEditingListId(null);
        setEditingListName('');
    };

    const filteredLists = lists.filter(list => 
        activeTab === 'personal' ? !list.isShared : list.isShared
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow-sm p-3 sm:p-4 flex items-center justify-between">
                <h1 className="text-xl sm:text-2xl font-bold">Lists</h1>
                <div className="flex items-center gap-2 sm:gap-3">
                    <button className="text-gray-600 hover:text-gray-800 transition-colors p-1 sm:p-2">
                        <Settings size={20} className="sm:w-6 sm:h-6" />
                    </button>
                    <div className="relative" ref={menuRef}>
                        <button
                            onClick={() => setShowCreateMenu(!showCreateMenu)}
                            className="bg-green-500 hover:bg-green-600 text-white rounded-full p-2 sm:p-2.5 transition-colors"
                            aria-label="Create new list"
                        >
                            <Plus size={20} className="sm:w-6 sm:h-6" />
                        </button>
                        {showCreateMenu && (
                            <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[200px] sm:min-w-[240px]">
                                <button
                                    onClick={createPersonalList}
                                    className="w-full px-4 py-3 text-left text-sm sm:text-base text-gray-700 hover:bg-gray-100 flex items-center gap-3 transition-colors"
                                >
                                    <User size={20} className="text-green-500" />
                                    <span>New Personal List</span>
                                </button>
                                <button
                                    onClick={createSharedList}
                                    className="w-full px-4 py-3 text-left text-sm sm:text-base text-gray-700 hover:bg-gray-100 flex items-center gap-3 transition-colors"
                                >
                                    <Users size={20} className="text-green-500" />
                                    <span>New Shared List</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div className="p-3 sm:p-4 md:p-6 max-w-2xl mx-auto w-full">
                <div className="flex items-center gap-4 mb-4 sm:mb-6">
                    <button
                        onClick={() => setActiveTab('personal')}
                        className={`text-sm sm:text-base font-medium transition-colors ${
                            activeTab === 'personal' ? 'text-green-500' : 'text-gray-500'
                        }`}
                    >
                        Personal
                    </button>
                    <button
                        onClick={() => setActiveTab('shared')}
                        className={`text-sm sm:text-base font-medium transition-colors ${
                            activeTab === 'shared' ? 'text-green-500' : 'text-gray-500'
                        }`}
                    >
                        Shared
                    </button>
                </div>

                <div className="space-y-3 sm:space-y-4">
                    {filteredLists.length > 0 ? (
                        filteredLists.map(list => (
                            <div
                                key={list.id}
                                className="bg-white rounded-lg border p-4 sm:p-5 hover:shadow-md transition-shadow"
                            >
                                {editingListId === list.id ? (
                                    <div className="flex items-center gap-2 sm:gap-3">
                                        <input
                                            type="text"
                                            value={editingListName}
                                            onChange={(e) => setEditingListName(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    saveListEdit(list.id);
                                                } else if (e.key === 'Escape') {
                                                    cancelListEdit();
                                                }
                                            }}
                                            onBlur={() => saveListEdit(list.id)}
                                            className="flex-1 p-2 border rounded text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-green-500"
                                            autoFocus
                                        />
                                        <button
                                            onClick={() => saveListEdit(list.id)}
                                            className="px-3 sm:px-4 py-2 bg-green-500 text-white rounded text-xs sm:text-sm hover:bg-green-600 transition-colors"
                                        >
                                            Save
                                        </button>
                                        <button
                                            onClick={cancelListEdit}
                                            className="px-3 sm:px-4 py-2 bg-gray-300 text-gray-700 rounded text-xs sm:text-sm hover:bg-gray-400 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex items-start justify-between">
                                        <div 
                                            className="flex-1 cursor-pointer"
                                            onClick={() => navigate(`/lists/${list.id}`)}
                                        >
                                            <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">
                                                {list.name}
                                            </h3>
                                            <p className="text-gray-500 text-xs sm:text-sm mb-2 sm:mb-3">
                                                {list.frequency}
                                            </p>
                                            {list.isShared && list.members && list.members.length > 0 && (
                                                <div className="flex items-center gap-2">
                                                    {list.members.slice(0, 3).map((member, idx) => (
                                                        <div
                                                            key={member.id}
                                                            className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gray-300 flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700"
                                                            style={{ marginLeft: idx > 0 ? '-8px' : '0' }}
                                                        >
                                                            {member.username.charAt(0)}
                                                        </div>
                                                    ))}
                                                    {list.members.length > 3 && (
                                                        <span className="text-xs sm:text-sm text-gray-500 ml-2">
                                                            +{list.members.length - 3}
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                        <div className="relative" ref={el => menuRefs.current[list.id] = el}>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setOpenMenuId(openMenuId === list.id ? null : list.id);
                                                }}
                                                className="text-gray-400 hover:text-gray-600 transition-colors p-1 sm:p-2"
                                            >
                                                <MoreVertical size={18} className="sm:w-5 sm:h-5" />
                                            </button>
                                            {openMenuId === list.id && (
                                                <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[140px] sm:min-w-[160px]">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            startEditList(list);
                                                        }}
                                                        className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-left text-sm sm:text-base text-gray-700 hover:bg-gray-100 flex items-center gap-2 sm:gap-3 transition-colors"
                                                    >
                                                        <Pencil size={16} className="sm:w-4 sm:h-4 text-green-500" />
                                                        <span>Edit name</span>
                                                    </button>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            deleteList(list.id);
                                                        }}
                                                        className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-left text-sm sm:text-base text-red-500 hover:bg-red-50 flex items-center gap-2 sm:gap-3 transition-colors"
                                                    >
                                                        <Trash2 size={16} className="sm:w-4 sm:h-4" />
                                                        <span>Delete</span>
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 text-gray-500 text-sm sm:text-base">
                            No {activeTab} lists yet
                        </div>
                    )}
                </div>

                {activeTab === 'shared' && (
                    <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-gray-500 text-center">
                        Shared lists can be viewed, accessed, and edited by you and others you've invited to collaborate
                    </p>
                )}
            </div>
        </div>
    );
}

