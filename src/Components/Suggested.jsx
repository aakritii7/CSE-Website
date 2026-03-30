import React from 'react'

export const Suggested = (remainingMembers) => {
    const suffled = [...remainingMembers]; //creating copy 

    for (let i = suffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i - 1));
        [suffled[j], suffled[i]] = [suffled[i], suffled[j]]
    }
    return suffled;
}
