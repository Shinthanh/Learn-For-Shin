const STORAGE_KEYS = {
    POINTS: 'user_points',
    UNLOCKED_STICKERS: 'unlocked_stickers'
};

export const getPoints = () => {
    return parseInt(localStorage.getItem(STORAGE_KEYS.POINTS) || '0');
};

export const addPoints = (amount) => {
    const current = getPoints();
    const newPoints = current + amount;
    localStorage.setItem(STORAGE_KEYS.POINTS, newPoints.toString());
    // Dispatch event to update UI components that might be listening
    window.dispatchEvent(new Event('pointsUpdated'));
    return newPoints;
};

export const subtractPoints = (amount) => {
    const current = getPoints();
    if (current < amount) return false;
    const newPoints = current - amount;
    localStorage.setItem(STORAGE_KEYS.POINTS, newPoints.toString());
    window.dispatchEvent(new Event('pointsUpdated'));
    return true;
};

export const getUnlockedStickers = () => {
    const saved = localStorage.getItem(STORAGE_KEYS.UNLOCKED_STICKERS);
    return saved ? JSON.parse(saved) : [];
};

export const unlockSticker = (stickerId) => {
    const unlocked = getUnlockedStickers();
    if (!unlocked.includes(stickerId)) {
        unlocked.push(stickerId);
        localStorage.setItem(STORAGE_KEYS.UNLOCKED_STICKERS, JSON.stringify(unlocked));
        return true;
    }
    return false;
};

export const isStickerUnlocked = (stickerId) => {
    const unlocked = getUnlockedStickers();
    return unlocked.includes(stickerId);
};
