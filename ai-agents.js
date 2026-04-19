const OpenAI = require("openai");
require('dotenv').config();

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
})

async function main() {
    const completion = await openai.chat.completions.create({
        model: "openai/gpt-oss-120b:free",
        messages: [
            { role: "user", content: "web developer best top skills?" }
        ],
    })

    console.log(completion.choices[0].message)
}
main();
