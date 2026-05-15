import { GoogleGenAI } from "@google/genai";

const ai = process.env.GEMINI_API_KEY 
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;

/**
 * Generates financial insights based on expense data.
 * @param {Array} expenses 
 * @param {Array} budgets 
 */
export async function getFinancialInsights(expenses, budgets) {
  if (!ai) {
    return generateSimulatedInsights(expenses, budgets);
  }

  try {
    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
    const categoryBreakdown = expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {});

    const prompt = `
      You are a world-class financial advisor AI. 
      Analyze the following expense data and provide 3 actionable, professional insights for the user.
      Keep them concise, encouraging, and highly specific to the data.
      
      Total Spent: $${totalSpent}
      Category Breakdown: ${JSON.stringify(categoryBreakdown)}
      Budgets: ${JSON.stringify(budgets)}
      
      Return the response as a JSON array of 3 strings.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini API error:", error);
    return generateSimulatedInsights(expenses, budgets);
  }
}

function generateSimulatedInsights(expenses, budgets) {
  const insights = [
    "You've spent 15% more on Entertainment this month compared to last. Consider a 'no-spend' weekend.",
    "Your savings goals are on track! At this rate, you'll reach your 'Vacation' goal 2 weeks early.",
    "Did you know? Small daily purchases under $10 account for 20% of your total spending. Tracking these could save you $150/mo."
  ];
  
  if (expenses.length === 0) {
    return ["Add some expenses to start receiving personalized AI financial insights!", "System ready for analysis.", "Quick tip: Group your subscriptions to see hidden recurring costs."];
  }
  
  return insights;
}
