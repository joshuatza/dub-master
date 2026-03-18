// Server-side AI generation endpoint
// Uses Synthetic API key from Cloudflare secrets (secure)

import { json } from '@sveltejs/kit';

const API_BASE_URL = 'https://api.synthetic.new/anthropic';
const DEFAULT_MODEL = 'hf:zai-org/GLM-4.7';

export async function POST({ platform, request }) {
  try {
    // Get Synthetic API key from Cloudflare secrets
    const apiKey = platform?.env?.SYNTHETIC_API_KEY;

    if (!apiKey) {
      return json({
        error: 'Synthetic API key not configured',
        message: 'Set SYNTHETIC_API_KEY using: wrangler secret put SYNTHETIC_API_KEY'
      }, { status: 500 });
    }

    const { prompt, psyMode = false, duration = 'medium' } = await request.json();

    if (!prompt || !prompt.trim()) {
      return json({ error: 'Prompt is required' }, { status: 400 });
    }

    const systemPrompt = `Expert music producer. Generate track params for dub/psybient music. Respond with JSON only.`;

    const userPrompt = `Create a song based on this description: "${prompt}"

${psyMode ? 'Use psybient/psy dub style with atmospheric, psychedelic elements.' : 'Use classic dub reggae style with heavy delay and reverb.'}

Generate detailed parameters for a ${duration === 'short' ? '1-2 minute' : duration === 'long' ? '4-6 minute' : '2-4 minute'} track.`;

    // Call Synthetic API
    const response = await fetch(`${API_BASE_URL}/v1/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'x-api-key': apiKey
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        max_tokens: 1500,
        system: systemPrompt,
        messages: [
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.8,
        top_p: 0.95
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return json({
        error: 'AI API request failed',
        details: errorData.error?.message || `HTTP ${response.status}`
      }, { status: 502 });
    }

    const data = await response.json();

    // Debug: log the response structure
    console.log('AI Response:', JSON.stringify(data, null, 2).substring(0, 500));

    // Try multiple response formats (Anthropic/Synthetic API variants)
    let content = null;

    // Log full content for debugging
    console.log('Content:', JSON.stringify(data.content).substring(0, 500));

    if (Array.isArray(data.content)) {
      // Handle thinking blocks - extract from thinking if no text
      const textBlock = data.content.find(c => c.type === 'text');
      const thinkingBlock = data.content.find(c => c.type === 'thinking');
      content = textBlock?.text || thinkingBlock?.thinking || data.content[0]?.text;
    } else if (typeof data.content === 'string') {
      content = data.content;
    } else if (data.content?.text) {
      content = data.content.text;
    } else if (data.choices?.[0]?.message?.content) {
      // OpenAI format
      content = data.choices[0].message.content;
    }

    // If content is still empty or just whitespace, check if it's in thinking format
    if (!content || !content.trim()) {
      console.error('Empty content, checking raw response');
      content = JSON.stringify(data.content);
    }

    if (!content) {
      return json({
        error: 'Empty response from AI',
        debug: { responseKeys: Object.keys(data) }
      }, { status: 502 });
    }

    // Parse JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('No JSON found in AI response. Content:', content.substring(0, 200));
      // Return a valid track config instead of error - let client use fallback
      return json({
        success: true,
        track: {
          name: 'AI Generated Track',
          key: psyMode ? 'D' : 'C',
          mode: psyMode ? 'dorian' : 'aeolian',
          bpm: psyMode ? 85 : 75,
          character: psyMode ? 'psychedelic' : 'hazy',
          bassStyle: 'sub',
          drumDensity: 0.5,
          delayFb: 0.7,
          reverbSize: 0.8
        },
        aiGenerated: false,
        fallback: true
      });
    }

    let songParams;
    try {
      songParams = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      // Return default config
      return json({
        success: true,
        track: {
          name: 'AI Generated Track',
          key: psyMode ? 'D' : 'C',
          mode: psyMode ? 'dorian' : 'aeolian',
          bpm: psyMode ? 85 : 75,
          character: psyMode ? 'psychedelic' : 'hazy',
          bassStyle: 'sub',
          drumDensity: 0.5,
          delayFb: 0.7,
          reverbSize: 0.8
        },
        aiGenerated: false,
        fallback: true
      });
    }

    // Validate required fields
    const requiredFields = ['name', 'key', 'mode', 'bpm', 'character'];
    for (const field of requiredFields) {
      if (!songParams[field]) {
        songParams[field] = getDefaultValue(field, psyMode);
      }
    }

    return json({
      success: true,
      track: songParams,
      aiGenerated: true
    });

  } catch (error) {
    console.error('AI Generation Error:', error);
    return json({
      error: 'Failed to generate track',
      message: error.message
    }, { status: 500 });
  }
}

function getDefaultValue(field, psyMode) {
  const defaults = {
    name: 'Untitled Track',
    key: 'C',
    mode: psyMode ? 'dorian' : 'aeolian',
    bpm: psyMode ? 85 : 75,
    character: psyMode ? 'psychedelic' : 'hazy',
    bassStyle: 'sub',
    drumDensity: 0.5,
    delayFb: 0.7,
    reverbSize: 0.8
  };
  return defaults[field];
}
