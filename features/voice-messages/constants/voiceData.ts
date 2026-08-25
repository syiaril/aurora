import { VoiceMessage } from '../types';

export const VOICE_MESSAGES: VoiceMessage[] = [
  {
    id: 'voice-1',
    title: 'Late Night Laughter',
    speaker: 'Mu',
    date: '2025-03-14',
    duration: 92,
    audioUrl: '/audio/voice/late-night-laughter.mp3',
    transcript: `Hey... it's me. I know it's late but I just had to record this because I was laughing so hard thinking about today.\n\nDo you remember what happened at the café? When the waiter brought the wrong order three times and we just kept laughing instead of being annoyed?\n\nI was watching you laugh and I thought — this. This is my favorite version of life.\n\nOkay. Goodnight. Sweet dreams.`,
    emotionalTone: 'joyful',
    order: 1,
  },
  {
    id: 'voice-2',
    title: 'Rainy Sunday Morning',
    speaker: 'Mu',
    date: '2025-05-11',
    duration: 118,
    audioUrl: '/audio/voice/rainy-sunday.mp3',
    transcript: `It's raining outside. The kind of rain that makes everything feel quiet and close.\n\nI've been sitting by the window with coffee, thinking about you. About how you make even the ordinary days feel like they mean something.\n\nI don't say this enough, but I'm grateful. For every quiet Sunday. For every late-night conversation. For every moment I get to spend in a world where you exist.\n\nThat's all. Just... thank you for being you.`,
    emotionalTone: 'intimate',
    order: 2,
  },
  {
    id: 'voice-3',
    title: 'A Note For You',
    speaker: 'Mu',
    date: '2025-08-01',
    duration: 105,
    audioUrl: '/audio/voice/a-note-for-you.mp3',
    transcript: `I recorded this because I wanted you to hear my voice saying it — not just read it.\n\nYou are the warmest thing that has ever happened to me.\n\nI hope you know that. I hope on the days when everything feels heavy, you remember this voice, and you remember that somewhere out there someone is thinking of you and smiling.\n\nI love you. More than any letter or message can carry.\n\nHappy birthday, Cimay.`,
    emotionalTone: 'warm',
    order: 3,
  },
];
