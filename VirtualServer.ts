
import { PlayerState, WorldData } from '../types';

// --- VIRTUAL AUTHORITATIVE SERVER ---
// Simulates the Python/Node backend logic
export class VirtualServer {
    private messageQueue: { sender: string, text: string }[] = [];

    constructor() {
        console.log(`[SERVER] Virtual Server Initialized.`);
    }

    handleChat(playerId: string, message: string) {
        // "Gaggle" / Security Filter Simulation
        const cleanMessage = this.filterProfanity(message);
        this.messageQueue.push({ sender: playerId, text: cleanMessage });
        
        // Keep queue small
        if (this.messageQueue.length > 50) this.messageQueue.shift();
    }

    getChatMessages() {
        return this.messageQueue;
    }

    private filterProfanity(text: string): string {
        const badWords = ['bad', 'evil']; 
        let clean = text;
        badWords.forEach(w => {
            const regex = new RegExp(w, 'gi');
            clean = clean.replace(regex, '****');
        });
        return clean;
    }
}
