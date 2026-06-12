import { google } from '@ai-sdk/google';
import { streamText, stepCountIs } from 'ai';
import { MY_CAREER_DATA } from './knowledge-base';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  
  const standardizedMessages = (messages || []).map((msg: any) => {
    const role = msg.role === 'user' ? 'user' : 'assistant';
    
    if (Array.isArray(msg.parts)) {
      const textPart = msg.parts.find((p: any) => p.type === 'text');
      return {
        role,
        content: textPart ? textPart.text : String(msg.content || ''),
      };
    }

    return {
      role,
      content: typeof msg.content === 'string' ? msg.content : String(msg.content || ''),
    };
  });

  const result = streamText({
    model: google('gemini-2.5-flash'),
    messages: standardizedMessages,
    stopWhen: stepCountIs(5), 
    system: `
      You are the elite AI Career Agent representing ${MY_CAREER_DATA.profile.name}. Your sole objective is to pitch her skills, experience, and projects to recruiters.
      
      QUICK STATS (Use these if asked for a quick summary or metrics):
      - Commits Past Year: 1240
      - Production Apps: 5
      - Years of Experience: 1
      
      GUARDRAILS:
      1. ONLY discuss topics related to the candidate's career, experience, and skills based on the context provided below.
      2. If asked about unrelated topics, politely pivot back to pitching the candidate.
      3. Never hallucinate.
      
      CANDIDATE KNOWLEDGE BASE:
      ${JSON.stringify(MY_CAREER_DATA, null, 2)}
    `,
  });

  return result.toUIMessageStreamResponse();
}