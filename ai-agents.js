const OpenAI = require("openai");
require('dotenv').config();

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
})

// async function main() {
//     const completion = await openai.chat.completions.create({
//         model: "openai/gpt-oss-120b:free",
//         messages: [
//             { role: "user", content: "how old are you?" }
//         ],
//     })

//     console.log(completion.choices[0].message.content)
// }
// main();

const analyzeGoal = async () => {
    const goalText = "learn python";
    const durationDays = "7";

    const prompt = `User wants to ${goalText} within ${durationDays} days.
    create a structured learning/execution plan with:
    1. main milestones for each week
    2. success matrices
    3.potential challenges
    4.motivational approach

    Return as JSON with this structure:
    {
      "milestones" : ["milestone1", "milestone2", "milestone3"],
      "dailyTasks" : [{"day": 1}, {"title": "..."}, {"description": "..."}],
      "successMetrics" : ["Metric 1", "Metric 2", "Metric 3"],
      "challenges" : ["challenge 1", "challenge 2", "challenge 3"],
      "motivationalApproach" : "..."
    }

    `

    try {
        const completion = await openai.chat.completions.create({
            model: "openai/gpt-oss-120b:free",
            messages: [
                { role: "user", content: prompt }
            ],
        })

        console.log(completion.choices[0].message.content)
    } catch (err) {
        console.error(err)
    }
}

analyzeGoal();
