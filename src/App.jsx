// Import useState hook from React to manage state
import { useState } from 'react';

// Import Google Generative AI SDK
import { GoogleGenerativeAI } from "@google/generative-ai";

// Import CSS file for styling
import './App.css';

// Initialize Gemini AI with API key from environment variables
const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY // Securely load API key
);

// Main App component
function App() {

  // State to store user's question
  const [question, setQuestion] = useState('');

  // State to store AI's answer
  const [answer, setAnswer] = useState('');

  // State to track loading status
  const [loading, setLoading] = useState(false);

  // Function to handle asking question to AI
  const askQuestion = async () => {

    // If input is empty, do nothing
    if (!question) return;

    // Set loading state to true
    setLoading(true);

    // Clear previous answer
    setAnswer('');

    try {
      // Get Gemini model instance
      const model = genAI.getGenerativeModel({
        model: "gemini-flash-latest" // Fast response model
      });

      // Send user's question to AI model
      const result = await model.generateContent(question);

      // Extract response object
      const response = await result.response;

      // Set AI-generated text to answer state
      setAnswer(response.text());

    } catch (error) {
      // Log error in console for debugging
      console.error("Gemini Error:", error);

      // Show user-friendly error message
      setAnswer("Error: Check API key or configuration.");
    } finally {
      // Stop loading regardless of success or failure
      setLoading(false);
    }
  };

  // JSX UI rendering
  return (

    // Main container with flex layout and dark background
    <div className="flex flex-col items-center justify-center h-screen bg-zinc-900 text-white">

      {/* Wrapper with max width */}
      <div className="w-full max-w-xl p-4">

        {/* Answer display box */}
        <div className="mb-10 p-4 bg-zinc-800 rounded-lg min-h-[100px] border border-zinc-700">
          {
            // Show loading text or answer or default message
            loading
              ? "Thinking..."
              : answer || "The AI response will appear here."
          }
        </div>

        {/* Input section */}
        <div className="flex gap-2 bg-zinc-800 p-2 rounded-full border border-zinc-700">

          {/* Input field for user question */}
          <input
            type="text"
            className="flex-1 bg-transparent outline-none px-4"
            placeholder="Ask a question..."
            value={question} // Bind input value to state
            onChange={(e) => setQuestion(e.target.value)} // Update state on typing
          />

          {/* Button to trigger AI request */}
          <button
            onClick={askQuestion} // Call function on click
            className="bg-blue-600 px-6 py-2 rounded-full font-bold hover:bg-blue-500 transition-all"
            disabled={loading} // Disable button while loading
          >
            Ask
          </button>

        </div>

      </div>
    </div>
  );
}

// Export App component for use in project
export default App;