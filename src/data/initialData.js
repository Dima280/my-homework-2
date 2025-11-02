export const initialList = {
    id: '1',
    name: 'Weekly Groceries',
    ownerId: 'user1',
    members: [
        { id: 'user1', username: 'Jan (owner)', isOwner: true },
        { id: 'user2', username: 'Anna', isOwner: false },
    ],
    items: [
        { id: '1', name: 'Milk', completed: false },
        { id: '2', name: 'Bread', completed: true },
        { id: '3', name: 'Eggs', completed: false },
    ],
};