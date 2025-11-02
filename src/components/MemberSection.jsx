export default function MembersSection({ members, isOwner, currentUserId, onRemove, onLeave }) {
    return (
        <div className="mb-4 sm:mb-6">
            <h2 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3">Members</h2>
            <div className="flex flex-wrap gap-2 sm:gap-3">
                {members.map(member => (
                    <div
                        key={member.id}
                        className="flex items-center gap-1 sm:gap-2 bg-gray-100 hover:bg-gray-200 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm transition-colors"
                    >
                        <span className="truncate max-w-[150px] sm:max-w-none">{member.username}</span>
                        {isOwner && member.id !== currentUserId && (
                            <button 
                                onClick={() => onRemove(member.id)} 
                                className="text-red-500 hover:text-red-700 ml-1 transition-colors font-bold text-base sm:text-lg leading-none flex-shrink-0"
                                aria-label="Remove member"
                            >
                                ×
                            </button>
                        )}
                        {!isOwner && member.id === currentUserId && (
                            <button 
                                onClick={onLeave} 
                                className="text-red-500 hover:text-red-700 ml-1 sm:ml-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                            >
                                Leave
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}