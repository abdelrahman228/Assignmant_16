
import { EventEmitter } from 'node:events'
export const emailEmitter = new EventEmitter()

emailEmitter.on("Confirm-Email", async (fn) => {
    try {
        await fn()
    
    } catch (error) {
      console.log(`Fail to send user email ${error}`);
        
    }
})