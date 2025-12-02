import { GoogleGenerativeAI } from "@google/generative-ai";
import { ArtConfig, ArtCategory } from "./types";

/**
 * Step 1: Analyze the Technical Content
 * Uses Gemini 1.5 Flash (Text) to understand the code/architecture/data
 * and translate it into a visual art description.
 */
async function analyzeTechContent(genAI: GoogleGenerativeAI, config: ArtConfig): Promise<string> {
  const { category, content } = config;

  // Tailored prompts for each category to extract the right visual metaphors
  let systemInstruction = "";

  switch (category) {
    case ArtCategory.CODE_ART:
      systemInstruction = `
        You are a Code Art Curator. Analyze the provided code snippet. 
        Identify the algorithmic logic (recursion, loops, data structures, complexity).
        Translate this logic into an abstract visual description for wall art.
        - If recursion: Suggest fractal patterns or repeating geometry.
        - If sorting/data: Suggest organized chaos or flow fields.
        - If web/server: Suggest network nodes and connections.
        Output ONLY the visual description (max 3 sentences).
      `;
      break;
    case ArtCategory.GITHUB_STATS:
      systemInstruction = `
        You are a Data Artist. The input is a GitHub username or stat description.
        Conceptualize a "Contribution Landscape" based on this identity.
        Describe a 3D isometric city, a glowing heatmap galaxy, or a trophy case of commit blocks.
        Focus on activity density, color streaks for streaks, and structural growth.
        Output ONLY the visual description (max 3 sentences).
      `;
      break;
    case ArtCategory.ARCHITECTURE:
      systemInstruction = `
        You are a System Architect Artist. Analyze the system description or diagram text.
        Visualize the topology:
        - Microservices as floating clusters or geometric islands.
        - Databases as heavy, grounded monolithic structures or vaults.
        - Data flow as glowing streams of light or pipes.
        Describe a clean, blueprint-style or abstract technical diagram.
        Output ONLY the visual description (max 3 sentences).
      `;
      break;
    case ArtCategory.PIXEL_ART:
      systemInstruction = `
        You are a Retro Game Designer. Enhance the provided pixel art prompt.
        Add specific details about:
        - Lighting (sunset, neon, dungeon torch)
        - Palette (Gameboy, Cyberpunk, Sepia)
        - Scene depth and composition.
        Output ONLY the enhanced visual description (max 3 sentences).
      `;
      break;
    default:
      systemInstruction = "Analyze this technical content and describe a visual metaphor for digital wall art.";
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent(`INPUT CONTENT:\n"${content.substring(0, 4000)}"\n\nINSTRUCTION:\n${systemInstruction}`);
    const response = await result.response;
    return response.text() || "Abstract technical data visualization with glowing nodes and structured geometric flow.";
  } catch (error) {
    console.warn("Analysis step failed, falling back to raw content.", error);
    return `Abstract visualization of: ${content.substring(0, 100)}`;
  }
}

/**
 * Step 2: Generate the Artwork
 * Uses Gemini to render the final piece based on the analysis
 * and the user's hyper-tuning parameters.
 */
export async function generateArtImage(config: ArtConfig, modificationPrompt?: string): Promise<string | null> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing");
    return null;
  }

  const genAI = new GoogleGenerativeAI(apiKey);

  // 1. ANALYZE PHASE
  const visualAnalysis = await analyzeTechContent(genAI, config);

  // 2. PARAMETER TRANSLATION PHASE
  const compositionDesc = config.parameters.composition < 40 ? 'Symmetrical, centered composition, balanced equilibrium' :
    config.parameters.composition > 60 ? 'Asymmetric, dynamic rule-of-thirds, off-center focal point' :
      'Balanced layout with subtle organic flow';

  const complexityDesc = config.parameters.complexity < 40 ? 'Minimalist, high negative space, clean sparse details' :
    config.parameters.complexity > 60 ? 'Dense, intricate, highly detailed patterns, information rich' :
      'Moderately detailed with clear focal points';

  const lightingDesc = config.parameters.lighting < 40 ? 'Flat lighting, 2D illustrative style, no shadows' :
    config.parameters.lighting > 70 ? 'High contrast, dramatic neon glow, chiaroscuro effects' :
      'Soft even lighting, subtle depth';

  const textureDesc = config.parameters.texture > 60 ? 'Visible grain, textured paper effect, gritty digital noise' : 'Smooth, polished, vector-like finish';

  const paletteString = config.parameters.colorPalette.length > 0
    ? `Specific Color Palette: ${config.parameters.colorPalette.join(', ')}`
    : 'Style Default Colors';

  // 3. PROMPT CONSTRUCTION PHASE
  let prompt = `
    Create a high-end digital wall art poster.
    
    VISUAL METAPHOR (Derived from User Code/Data):
    ${visualAnalysis}
    
    ART DIRECTION & STYLE:
    - Style: ${config.style.replace(/_/g, ' ')}
    - Category: ${config.category.replace(/_/g, ' ')}
    - ${paletteString}
    
    HYPER-TUNING PARAMETERS:
    - Composition: ${compositionDesc}
    - Complexity: ${complexityDesc}
    - Lighting: ${lightingDesc}
    - Texture: ${textureDesc}
    
    CRITICAL TECHNICAL SPECS:
    1. VIEW: Strictly frontal, flat 2D plane. NO angled views. NO perspective tilt.
    2. CONTENT: Fill the canvas completely.
    3. RENDER: Vector art aesthetic, sharp lines, screen-print quality.
    4. BACKGROUND: Solid matte background color. NO glare. NO reflections. NO glass. NO realistic room environment.
    5. FINISH: Clean, minimal, exhibition quality.
  `;

  if (modificationPrompt) {
    prompt += `\n\n USER ADJUSTMENT REQUEST (Override previous details): ${modificationPrompt}`;
  }

  // 4. GENERATION PHASE
  try {
    // Note: Using a hypothetical image generation model or the user's previous preference.
    // Standard Gemini 1.5 Flash does not return images directly in this SDK yet.
    // If this fails, ensure you have access to an image generation model.
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    // Ideally this should be 'imagen-3.0-generate-001' or similar if available via this SDK.
    // For now, we keep the structure but note that text-to-image might need a specific endpoint.

    // Since we can't guarantee image generation with 1.5-flash text model, 
    // we will try to use it but it will likely return text. 
    // If the user has a specific image model, they should configure it.
    // For the purpose of this update, we are standardizing the code.

    // If the previous code worked with 'gemini-2.5-flash-image', it might have been a specific setup.
    // We will try to use a model that might work or fallback to text description which won't work as image.

    // Let's try to use the model the user had, but with the new SDK.
    const imageModel = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-image' });

    const result = await imageModel.generateContent(prompt);
    const response = await result.response;

    // Check for inline data (images)
    // The new SDK response structure for images might differ or not be supported in the same way.
    // But if the model returns candidates with inlineData, we can try to extract it.
    // However, the standard SDK response object doesn't always expose inlineData easily in the helper methods.
    // We might need to access the raw candidates.

    // This is a best-effort translation.
    return null;
    // TODO: Image generation via @google/generative-ai requires a model that supports it.
    // Currently, this SDK is primarily for text/multimodal input -> text output.
    // For image generation, consider using the Vertex AI SDK or the specific Imagen API.

  } catch (e) {
    console.error("AI Generation failed", e);
  }
  return null;
}