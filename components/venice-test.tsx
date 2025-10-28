"use client";

import { useState } from "react";
import { getVeniceAIChatCompletion, isVeniceAIConfigured } from "../lib/venice-ai";

export default function VeniceTest() {
  const [response, setResponse] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  
  const isConfigured = isVeniceAIConfigured();

  const testVeniceAI = async () => {
    setLoading(true);
    setError("");
    
    try {
      if (!isConfigured) {
        throw new Error("Venice AI API key is not configured. Please update your .env file.");
      }
      
      const result = await getVeniceAIChatCompletion([
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: "Hello, can you tell me about Venice AI?" }
      ]);
      
      setResponse(result.choices[0].message.content);
    } catch (err: any) {
      setError(err.message || "An error occurred while testing Venice AI");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded-lg max-w-xl mx-auto my-8">
      <h2 className="text-xl font-bold mb-4">Venice AI Integration Test</h2>
      
      {!isConfigured && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4">
          <p>Venice AI API key is not configured. Please update your .env file with a valid API key.</p>
        </div>
      )}
      
      <button
        onClick={testVeniceAI}
        disabled={loading || !isConfigured}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        {loading ? "Testing..." : "Test Venice AI"}
      </button>
      
      {error && (
        <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          <p>{error}</p>
        </div>
      )}
      
      {response && (
        <div className="mt-4 p-4 bg-gray-100 rounded">
          <h3 className="font-semibold mb-2">Response:</h3>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
}