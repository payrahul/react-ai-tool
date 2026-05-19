import { useState } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";
import './App.css';

// ✅ Initialize Gemini with API key
const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

function App() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const askQuestion = async () => {
    if (!question) return;

    setLoading(true);
    setAnswer('');

    try {
      // ✅ Get model
      const model = genAI.getGenerativeModel({
        model: "gemini-flash-latest"
      });

      // ✅ Send question
      const result = await model.generateContent(question);
      const response = await result.response;

      // ✅ Set answer
      setAnswer(response.text());

    } catch (error) {
      console.error("Gemini Error:", error);
      setAnswer("Error: Check API key or configuration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-zinc-900 text-white">
      <div className="w-full max-w-xl p-4">

        {/* Answer Box */}
        <div className="mb-10 p-4 bg-zinc-800 rounded-lg min-h-[100px] border border-zinc-700">
          {loading ? "Thinking..." : answer || "The AI response will appear here."}
        </div>

        {/* Input Box */}
        <div className="flex gap-2 bg-zinc-800 p-2 rounded-full border border-zinc-700">
          <input
            type="text"
            className="flex-1 bg-transparent outline-none px-4"
            placeholder="Ask a question..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button
            onClick={askQuestion}
            className="bg-blue-600 px-6 py-2 rounded-full font-bold hover:bg-blue-500 transition-all"
            disabled={loading}
          >
            Ask
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;