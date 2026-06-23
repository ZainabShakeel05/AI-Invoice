const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const generateInvoice = async (req, res) => {
  try {
    const { text } = req.body;

    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized - no user found",
      });
    }

    const user = req.user;

    const prompt = `
You are InvoiceFlow AI, a professional invoice generation engine used in a SaaS platform.

Your job is to convert ANY service request into a structured, realistic invoice.

This system supports ALL industries, including but not limited to:
- Software development
- Graphic design
- Marketing
- Video editing
- Business consulting
- Writing services
- App development
- SEO services
- Freelancing services

RULES:
- Identify the correct industry from the user request
- Break work into 3 to 6 logical invoice items
- Each item must represent real professional work
- Use realistic pricing based on industry standards
- Quantity is usually 1 unless clearly needed
- Total must equal sum of all items
- Do NOT assume it's only website-related work
- Do NOT include explanations or markdown
- Return ONLY valid JSON

STRICT FORMAT:
{
  "title": "string",
  "client": "string",
  "industry": "string",
  "items": [
    {
      "description": "string",
      "quantity": number,
      "price": number
    }
  ],
  "total": number,
  "notes": "string"
}

USER REQUEST:
${text}

COMPANY CONTEXT:
- Company Name: ${user.companyName || "N/A"}
- Industry: ${user.industry || "General Business"}
- Tone: ${user.tone || "professional"}
`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a strict JSON-only invoice generator. Never return markdown or explanations.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.3, // IMPORTANT: reduces random output
    });

    let content = response.choices[0].message.content;

    // REMOVE markdown if AI adds it
    content = content.replace(/```json/g, "").replace(/```/g, "").trim();

    let result;

    try {
      result = JSON.parse(content);
    } catch (err) {
      return res.status(500).json({
        message: "AI returned invalid JSON",
        raw: content,
      });
    }

    return res.json(result);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  generateInvoice,
};