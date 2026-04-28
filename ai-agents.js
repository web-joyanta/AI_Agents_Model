const OpenAI = require("openai");
require('dotenv').config();

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
})

const analyzeGoal = async (goalText, durationDays) => {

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
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "You are an expert personal productivity coach an learning specialist. Create actionable, structure plans."
                },
                { role: "user", content: prompt }
            ],
            temperature: 0.7
        })

        console.log(completion.choices[0].message.content)
        const content = completion.choices[0].message.content;
        const jsonMatch = content.match(/\{[\s\S]*}/);
        return JSON.parse(jsonMatch)
    } catch (err) {
        console.error(err)
    }
}

module.exports = {
    analyzeGoal
}
