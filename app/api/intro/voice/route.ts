import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';
import { INTRO_ACTS_CONFIG } from '@/lib/intro/actsConfig';

// Module-scope v1beta audio client per @google/genai TTS guidance.
const audioAi = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Process-level WAV cache: each whitelisted Intro act is synthesized at most once.
const wavCache = new Map<number, Buffer>();

export async function GET(request: NextRequest) {
  const actParam = request.nextUrl.searchParams.get('act');
  const actIndex = Number.parseInt(actParam ?? '', 10);

  if (
    !Number.isInteger(actIndex) ||
    actIndex < 0 ||
    actIndex >= INTRO_ACTS_CONFIG.length
  ) {
    return NextResponse.json(
      { error: 'Invalid act index. Expected integer between 0 and 11.' },
      { status: 400 }
    );
  }

  const cached = wavCache.get(actIndex);
  if (cached) {
    return new NextResponse(new Uint8Array(cached), {
      status: 200,
      headers: {
        'Content-Type': 'audio/wav',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  }

  if (!audioAi) {
    return NextResponse.json(
      { error: 'Voice synthesis service is not configured.' },
      { status: 503 }
    );
  }

  const act = INTRO_ACTS_CONFIG[actIndex];

  try {
    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: act.voiceScript,
          annotations: [
            {
              type: 'speech_metadata',
              style: act.voiceStyle,
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: 'en-US',
            voice: 'Charon',
          },
        ],
      },
      store: false,
    });

    const audio = (
      interaction as unknown as {
        output_audio?: { data?: string; mime_type?: string };
      }
    ).output_audio;

    if (!audio?.data) {
      return NextResponse.json(
        { error: 'TTS response did not contain audio bytes.' },
        { status: 502 }
      );
    }

    const wavBuffer = Buffer.from(audio.data, 'base64');
    wavCache.set(actIndex, wavBuffer);

    return new NextResponse(new Uint8Array(wavBuffer), {
      status: 200,
      headers: {
        'Content-Type': audio.mime_type || 'audio/wav',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch (error) {
    console.error('[intro/voice] Gemini TTS failed:', error);
    return NextResponse.json(
      { error: 'Unable to synthesize intro voiceover.' },
      { status: 502 }
    );
  }
}
