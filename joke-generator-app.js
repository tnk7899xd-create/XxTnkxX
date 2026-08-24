/**
 * Random Joke Generator - Node.js/Deno Version
 * Fetches jokes from the Official Joke API
 * API Documentation: https://official-joke-api.appspot.com/
 */

// For Node.js - uncomment if using Node.js
// const fetch = require('node-fetch');

// For Deno - no need to import fetch, it's built-in

class JokeGenerator {
    constructor() {
        this.baseUrl = 'https://official-joke-api.appspot.com';
        this.jokeTypes = ['general', 'programming', 'knock-knock'];
    }

    /**
     * Fetch a random joke of a specific type
     * @param {string} type - Type of joke ('general', 'programming', 'knock-knock')
     * @returns {Promise<Object>} Joke object with setup and punchline/delivery
     */
    async getJoke(type = 'general') {
        if (!this.jokeTypes.includes(type)) {
            throw new Error(`Invalid joke type. Choose from: ${this.jokeTypes.join(', ')}`);
        }

        let url;
        if (type === 'general') {
            url = `${this.baseUrl}/random_joke`;
        } else {
            url = `${this.baseUrl}/jokes/${type}/random`;
        }

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            
            // Handle both single joke and array responses
            return Array.isArray(data) ? data[0] : data;
        } catch (error) {
            throw new Error(`Failed to fetch joke: ${error.message}`);
        }
    }

    /**
     * Fetch multiple random jokes
     * @param {number} count - Number of jokes to fetch
     * @returns {Promise<Array>} Array of joke objects
     */
    async getMultipleJokes(count = 5) {
        const url = `${this.baseUrl}/jokes/random/${count}`;

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            throw new Error(`Failed to fetch jokes: ${error.message}`);
        }
    }

    /**
     * Format a joke for display
     * @param {Object} joke - Joke object
     * @returns {string} Formatted joke string
     */
    formatJoke(joke) {
        const punchline = joke.delivery || joke.punchline;
        return `${joke.setup}\n\n${punchline}`;
    }

    /**
     * Display a random joke in the console
     * @param {string} type - Type of joke
     */
    async displayJoke(type = 'general') {
        try {
            const joke = await this.getJoke(type);
            console.log('\n' + '='.repeat(50));
            console.log('😂 JOKE TIME! 😂');
            console.log('='.repeat(50));
            console.log(this.formatJoke(joke));
            console.log('='.repeat(50) + '\n');
        } catch (error) {
            console.error(`Error: ${error.message}`);
        }
    }

    /**
     * Display multiple random jokes
     * @param {number} count - Number of jokes
     */
    async displayMultipleJokes(count = 5) {
        try {
            const jokes = await this.getMultipleJokes(count);
            console.log('\n' + '='.repeat(50));
            console.log(`😂 ${count} RANDOM JOKES! 😂`);
            console.log('='.repeat(50));

            jokes.forEach((joke, index) => {
                console.log(`\n[${index + 1}] ${this.formatJoke(joke)}`);
            });

            console.log('\n' + '='.repeat(50) + '\n');
        } catch (error) {
            console.error(`Error: ${error.message}`);
        }
    }
}

// Example usage
async function main() {
    const generator = new JokeGenerator();

    // Example 1: Get a general joke
    console.log('Example 1: General Joke');
    await generator.displayJoke('general');

    // Example 2: Get a programming joke
    console.log('Example 2: Programming Joke');
    await generator.displayJoke('programming');

    // Example 3: Get a knock-knock joke
    console.log('Example 3: Knock-Knock Joke');
    await generator.displayJoke('knock-knock');

    // Example 4: Get 5 random jokes
    console.log('Example 4: 5 Random Jokes');
    await generator.displayMultipleJokes(5);
}

// Run examples if this is the main module
if (typeof module !== 'undefined' && require.main === module) {
    main().catch(console.error);
}

// Export for use in other modules (Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = JokeGenerator;
}
