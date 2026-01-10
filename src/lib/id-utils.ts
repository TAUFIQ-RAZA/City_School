/**
 * Utility to handle record IDs on the frontend.
 * Ensures consistent ID formatting and comparison.
 */
export const idUtils = {
    /**
     * Converts a potential ID string to a consistent format.
     */
    toId: (id: string | { toString: () => string }) => {
        return typeof id === 'string' ? id : id.toString();
    },

    /**
     * Safely compares two IDs.
     */
    isEqual: (id1: unknown, id2: unknown) => {
        if (!id1 || !id2) return false;
        return String(id1) === String(id2);
    },

    /**
     * Validates if a string is a valid record ID (24 hex characters).
     */
    isValidId: (id: string) => {
        return /^[0-9a-fA-F]{24}$/.test(id);
    }
};
