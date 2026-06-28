import axios from "axios";

const GEMINI_MODEL = "gemini-3.1-flash-lite";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

export interface WordData {
	germanWord: string;
	englishTranslation: string;
	exampleSentence: string;
}

export const fetchWordData = async (
	word: string,
	instructions?: string
): Promise<WordData | null> => {
	const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
	if (!apiKey) {
		console.error("Gemini API key is not set.");
		return null;
	}

	const prompt = `
Please provide the following information for the German word "${word}":
1. The word in its dictionary form, including its article if applicable (so if it's a noun, e.g. "die Katze").
2. The English translation of the word.
3. An example sentence in German using the word.

${instructions ? `Additional instructions: ${instructions}` : ""}

Format your response in JSON as follows:
{
    "germanWord": "...",
    "englishTranslation": "...",
    "exampleSentence": "..."
}
`;

	try {
		const response = await axios.post(
			GEMINI_API_URL,
			{
				contents: [
					{
						role: "user",
						parts: [{ text: prompt }],
					},
				],
				generationConfig: {
					responseMimeType: "application/json",
					responseSchema: {
						type: "object",
						properties: {
							germanWord: { type: "string" },
							englishTranslation: { type: "string" },
							exampleSentence: { type: "string" },
						},
						required: [
							"germanWord",
							"englishTranslation",
							"exampleSentence",
						],
					},
					maxOutputTokens: 150,
				},
			},
			{
				headers: {
					"Content-Type": "application/json",
					"x-goog-api-key": apiKey,
				},
			}
		);

		const content =
			response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
		if (!content) {
			console.error(
				"Unexpected Gemini API response format:",
				response.data
			);
			return null;
		}

		try {
			const wordData: WordData = JSON.parse(content);
			return wordData;
		} catch (parseError) {
			console.error("Error parsing Gemini response:", parseError);
			return null;
		}
	} catch (error) {
		if (axios.isAxiosError(error)) {
			console.error(
				"Gemini API request failed:",
				error.response?.data || error.message
			);
		} else {
			console.error("Error fetching data from Gemini API:", error);
		}
		return null;
	}
};
