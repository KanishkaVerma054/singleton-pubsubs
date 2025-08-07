
interface Game {
    id: string;
    whitePlayerName: string;
    blackPlayerName: string;
    moves: string[]
}

// export const games: Game[] = [];

// Class + singleton Pattern

// singleton pattern


export class GameManager {
    // attributes (e.g. games) are associated to objects and not associated to class
    games: Game[] = []

    // Singleton pattern step3: to make sure only one instance is created
    private static instance: GameManager;


    // Singleton pattern Step1: how to enforce that no one can make the game manager class -> make constructor private
    private constructor() {
        this.games = []
    }

    // Singleton pattern Step2: static variable
    static getInstance() {
        //create a single instance of GameManager and return it
        if (GameManager.instance) {
            return GameManager.instance
        }
        GameManager.instance = new GameManager();
        return GameManager.instance;
    }

    addMove(gameId: string, move: string) {
        console.log(`Adding move ${move} to game ${gameId}`)
        const game = this.games.find(game => game.id === gameId)
        game?.moves.push(move)
    }
    addGame(gameId: string) {
        const game = {
            id: gameId,
            whitePlayerName: 'Alice',
            blackPlayerName: 'Denzel',
            moves: []
        }
        this.games.push(game);
    }

    log() {
        console.log(this.games)
    }
}

// exporting here to avoid circular dependencies
// export const gameManager = new GameManager();
