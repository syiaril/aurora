/**
 * AI Chat — AI Service
 *
 * Isolated boundary between the conversation logic and any AI provider.
 * Presentation components and hooks must never import this directly —
 * only the conversation controller (useConversation) calls this.
 *
 * Current implementation: smart contextual mock responses.
 * Future: swap the `generateResponse` body to call a real provider
 * (Supabase Edge Function, OpenAI, Gemini, etc.) without touching
 * any UI component.
 */

import { AIResponse, NarrativeContext } from '../types';

/** ─── Mock response pool ───────────────────────────────────────────────────
 * Contextually-aware responses that feel emotionally consistent with Aurora.
 * Keyed by rough intent keywords for basic topic matching.
 */
const CONTEXTUAL_RESPONSES: Array<{
  keywords: string[];
  responses: string[];
}> = [
  {
    keywords: ['gallery', 'photo', 'picture', 'image', 'memories', 'memory'],
    responses: [
      "Every photo in the gallery holds a whole world inside it — a glance, a laugh, a quiet moment neither of us thought to notice at the time. Which one stayed with you the longest?",
      "The gallery felt like flipping through the pages of something rare. Some photos carry entire seasons in them. Do you have a favourite?",
      "Photos are strange that way — they freeze a second, but when you look back, you feel the whole day again. Is there one that surprised you?",
    ],
  },
  {
    keywords: ['memory map', 'map', 'place', 'location', 'visit', 'been'],
    responses: [
      "Those places on the memory map aren't just coordinates — they're where versions of us were written. Some of them I think about more than I expected.",
      "Every pin on that map holds something unrepeatable. Even the small, ordinary ones have a kind of weight to them, don't they?",
      "Certain places stay in us long after we've left. The memory map is really just a map of the heart, isn't it?",
    ],
  },
  {
    keywords: ['letter', 'letters', 'wrote', 'writing', 'words', 'message'],
    responses: [
      "Writing those letters felt like finding language for things I'd been carrying quietly. Some feelings need paper before they can be spoken out loud.",
      "Letters are honest in a way conversations sometimes aren't — you have to really mean what you put down. I hope the words landed the way they were meant to.",
      "There's something about reading something written by hand — or with care — that makes it feel permanent. Like it matters.",
    ],
  },
  {
    keywords: ['voice', 'listen', 'heard', 'sound', 'recording', 'audio'],
    responses: [
      "Hearing a voice carries something that words alone can't — the warmth, the pauses, the way someone breathes before they say something important. Did any of the recordings stay with you?",
      "Voice messages are almost like holding someone's presence for a moment. There's a particular kind of tenderness in them.",
      "Some things sound different when spoken aloud. The voice messages were exactly that — feelings that needed to be heard, not just read.",
    ],
  },
  {
    keywords: ['video', 'film', 'watch', 'watched', 'clip', 'moment'],
    responses: [
      "Video memories do something still photos can't — they let you hear the laughter, see the movement, feel the room. Which one felt the most alive?",
      "Watching those moments again is bittersweet in the best way. Like being handed a gift you'd forgotten you had.",
      "There's something about motion that makes memories feel real again. Those videos aren't recordings — they're proof.",
    ],
  },
  {
    keywords: ['love', 'feel', 'feeling', 'care', 'mean', 'means'],
    responses: [
      "Love is quieter than the movies suggest. It's in the small, consistent things — the showing up, the remembering, the choosing. Always the choosing.",
      "What you feel is real, even when it's hard to name. Sometimes the most important things resist easy language.",
      "Caring this deeply is never wasted. It shapes you, even when it's invisible.",
    ],
  },
  {
    keywords: ['future', 'dream', 'hope', 'wish', 'tomorrow', 'someday'],
    responses: [
      "The future is being written right now — in every small kindness, every shared laugh, every moment of choosing each other. That's the part that matters most.",
      "Hope is a quiet form of courage. Holding onto something you can't see yet takes more strength than it looks.",
      "Someday is made of all these days. Each one is a brick in something beautiful you're both building.",
    ],
  },
  {
    keywords: ['thank', 'grateful', 'appreciate', 'thankful', 'means a lot'],
    responses: [
      "Gratitude is one of the most generous things a person can feel — and the most generous thing to express. Thank you for being here, in this moment.",
      "It means everything to know this landed. Some things are made to be felt, not explained.",
      "You don't have to thank me — being part of this journey is more than enough.",
    ],
  },
  {
    keywords: ['sad', 'miss', 'lonely', 'hurt', 'pain', 'difficult', 'hard'],
    responses: [
      "Missing someone or something is love with nowhere to go in that moment. It's one of the most human feelings there is. I'm here with you in it.",
      "Some moments are genuinely hard, and naming that matters. You don't have to smooth it over. What's on your mind?",
      "Difficult feelings are part of a real, full life — they're the shadow that proves the light existed. You're not alone in whatever you're carrying.",
    ],
  },
  {
    keywords: ['time capsule', 'capsule', 'future', 'letter future', 'leave'],
    responses: [
      "The Time Capsule is just ahead — a place to leave words for a version of yourself you haven't met yet. What would you want them to know?",
      "Writing to the future is an act of faith. It says: I believe things will continue, and they will matter. I think you're ready for it.",
      "There's something profound about leaving a message for later. The Time Capsule is waiting when you are — no rush.",
    ],
  },
  {
    keywords: ['aurora', 'project', 'experience', 'website', 'this'],
    responses: [
      "Project Aurora was built to hold something that couldn't be said in an ordinary way. Every section was a chapter of something real.",
      "This experience was made with one person in mind — and the care that goes into something like this is its own kind of language.",
      "Aurora is a name for the light that appears in the dark. That felt right for something built to celebrate what's bright and enduring.",
    ],
  },
];

/** Generic fallback responses for unmatched input */
const FALLBACK_RESPONSES = [
  "Tell me more — I want to understand what this moment is like for you.",
  "That's worth sitting with for a moment. What does it bring up?",
  "I'm here, and I'm listening. There's no rush.",
  "Every part of this experience was made to be felt at your own pace. What's moving through you right now?",
  "Some things don't need to be explained to be real. What are you thinking about?",
  "This is a moment worth pausing in. What does it feel like, being here?",
  "I find myself curious about what resonated most for you throughout this journey.",
  "The most meaningful conversations start exactly like this — just presence, and honesty. What's on your mind?",
];

/** Opening/greeting responses */
const GREETING_RESPONSES = [
  "I've been waiting for this — a chance to actually talk with you. How are you feeling after everything you've experienced today?",
  "Hello. It's good to be here with you, in this quiet moment after the journey. What's sitting with you right now?",
  "I'm glad you're here. This part of Aurora is different — it's just us, talking. What would you like to share?",
  "Welcome to this space. I've witnessed everything you've walked through in this experience, and I'm curious how you're feeling about it all.",
];

/** ─── Topic detection ────────────────────────────────────────────────────── */
function detectTopic(userMessage: string): string[] {
  const lower = userMessage.toLowerCase();
  return CONTEXTUAL_RESPONSES
    .filter(({ keywords }) => keywords.some((kw) => lower.includes(kw)))
    .flatMap(({ responses }) => responses);
}

function isGreeting(message: string): boolean {
  const lower = message.toLowerCase().trim();
  return (
    lower.length < 30 &&
    ['hello', 'hi', 'hey', 'hola', 'hei', 'greetings', 'good morning', 'good evening']
      .some((g) => lower.startsWith(g))
  );
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** ─── Simulated latency ─────────────────────────────────────────────────── */
function simulateDelay(): Promise<void> {
  const ms = 1000 + Math.random() * 1200; // 1.0s – 2.2s
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** ─── Public service API ────────────────────────────────────────────────── */

/**
 * Generates an AI response from the provided narrative context.
 *
 * Current behaviour: contextual mock with simulated latency.
 * Future: replace body with a fetch() to a Supabase Edge Function or
 * other AI provider — the NarrativeContext shape is already compatible.
 */
export async function generateResponse(
  context: NarrativeContext
): Promise<AIResponse> {
  try {
    // TODO: Replace with real provider when AI infrastructure is ready.
    // Example future implementation:
    //
    // const res = await fetch('/api/ai-chat', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     systemPrompt: context.systemPrompt,
    //     messages: context.conversationHistory,
    //   }),
    // });
    // if (!res.ok) throw new Error('AI service unavailable');
    // const data = await res.json();
    // return { content: data.content };

    await simulateDelay();

    const history = context.conversationHistory;
    const lastUserMessage = [...history].reverse().find((m) => m.role === 'user');

    if (!lastUserMessage) {
      return { content: pickRandom(GREETING_RESPONSES) };
    }

    if (isGreeting(lastUserMessage.content) && history.filter((m) => m.role === 'user').length === 1) {
      return { content: pickRandom(GREETING_RESPONSES) };
    }

    const topicMatches = detectTopic(lastUserMessage.content);
    if (topicMatches.length > 0) {
      return { content: pickRandom(topicMatches) };
    }

    return { content: pickRandom(FALLBACK_RESPONSES) };
  } catch (err) {
    console.error('[aiChatService] generateResponse error:', err);
    return {
      content: '',
      error: 'Something went quiet for a moment. Please try again.',
    };
  }
}
