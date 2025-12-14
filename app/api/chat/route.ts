// app/api/chat/route.ts
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, AIMessage, SystemMessage } from "@langchain/core/messages";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    // Initialize Gemini model with multimodal support
    const model = new ChatGoogleGenerativeAI({
      model: "gemini-2.5-flash",
      apiKey: process.env.GOOGLE_API_KEY,
      temperature: 0.7,
    });

    // Convert messages to LangChain format
    const langChainMessages = messages.map((msg: any) => {
      if (msg.role === "system") {
        return new SystemMessage(msg.content);
      } else if (msg.role === "assistant") {
        return new AIMessage(msg.content);
      } else {
        // Handle both string content and array content (multimodal)
        return new HumanMessage({
          content: msg.content,
        });
      }
    });

    // Invoke the model
    const response = await model.invoke(langChainMessages);

    // Extract text content
    let responseText = "";
    if (typeof response.content === "string") {
      responseText = response.content;
    } else if (Array.isArray(response.content)) {
      // Handle content blocks
      responseText = response.content
        .filter((block: any) => block.type === "text")
        .map((block: any) => block.text)
        .join("");
    }

    return NextResponse.json({
      response: responseText,
      usage: response.usage_metadata,
    });
  } catch (error: any) {
    console.error("Error in chat API:", error);
    return NextResponse.json(
      { 
        error: error.message || "Internal server error",
        details: error.toString() 
      },
      { status: 500 }
    );
  }
}