const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.XAI_API_KEY,
  baseURL: "https://api.x.ai/v1"
});

exports.reviewCode = async (code) => {
  try {
    const response = await client.chat.completions.create({
      model: "grok-2",
      messages: [
        {
          role: "system",
          content: "You are an expert coding reviewer."
        },
        {
          role: "user",
          content: `
Analyze the following code:

${code}

Provide:
1. Time Complexity
2. Space Complexity
3. Optimization Suggestions
4. Code Quality Feedback

Keep the answer structured and concise.
`
        }
      ],
      temperature: 0.3
    });

    return response.choices?.[0]?.message?.content || "No response";

  } catch (error) {
    console.error("AI Error:", error.response?.data || error.message);
    return "AI analysis failed";
  }
};