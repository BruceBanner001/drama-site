//Fisher-Yates Shuffle Algorithm

export function shuffleItems(IDs){
    const copyOfIDs = [...IDs];

    for(let i = copyOfIDs.length -1; i > 0; i--){
        const randomIndex = Math.floor(Math.random() * (i+1));
        [copyOfIDs[i], copyOfIDs[randomIndex]] = [copyOfIDs[randomIndex], copyOfIDs[i]];
    }
    return copyOfIDs;
}