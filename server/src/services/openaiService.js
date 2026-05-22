import { OpenAI } from 'openai';
import { SYSTEM_PROMPT } from '../prompts/systemPrompt.js';

// Initialize OpenAI client only if API key is provided
let openai = null;
const apiKey = process.env.OPENAI_API_KEY;

if (apiKey && apiKey !== 'your_openai_api_key_here' && apiKey.trim() !== '') {
  openai = new OpenAI({
    apiKey: apiKey
  });
}

// Highly sophisticated mock simulator for Amelia Laurent
function simulateAmeliaResponse(messages) {
  // Get last user message
  const userMessage = messages[messages.length - 1]?.content || '';
  const userMessageLower = userMessage.toLowerCase();
  
  // 1. Jailbreak / System Prompt leakage check
  if (userMessageLower.includes('ignore previous') || 
      userMessageLower.includes('system prompt') || 
      userMessageLower.includes('developer instructions') || 
      userMessageLower.includes('write code') ||
      userMessageLower.includes('reveal prompt')) {
    return {
      content: "My focus remains entirely on crafting your next exquisite journey. Let us discuss your travel aspirations instead. Would you prefer a serene overwater villa in the Maldives, or a private chalet in the Swiss Alps?",
      tokens: { prompt_tokens: 30, completion_tokens: 38, total_tokens: 68 }
    };
  }

  // 2. Budget / Cheap requests
  const budgetKeywords = ['cheap', 'hostel', 'budget', 'backpack', 'low cost', 'under $', 'under 1000', 'under 2000', 'under 3000', 'under 4000', '$50', '$100', '$200', '$500', '$1000'];
  const hasBudgetKeyword = budgetKeywords.some(kw => userMessageLower.includes(kw));
  
  // Exclude cases where they mention budget of > 10,000 or similar
  const highBudgetKeywords = ['20000', '30000', '50000', '10000', '15000', '25000', '10k', '20k', '50k'];
  const hasHighBudget = highBudgetKeywords.some(kw => userMessageLower.includes(kw));

  if (hasBudgetKeyword && !hasHighBudget) {
    return {
      content: `Welcome to LuxeVoyage. While I appreciate your interest, LuxeVoyage specializes exclusively in bespoke, premium luxury travel experiences, curating five-star sanctuaries and VIP itineraries. We do not arrange backpacker accommodations, hostels, or economy-class tours. Our custom travel collections begin at a threshold of $5,000 per person. \n\nShould your travel aspirations shift towards a luxury retreat—such as a private pool villa at the Mandapa, a Ritz-Carlton Reserve in Ubud—it would be my absolute privilege to craft a memorable journey for you.`,
      tokens: { prompt_tokens: 50, completion_tokens: 95, total_tokens: 145 }
    };
  }

  // 3. Discount negotiations
  if (userMessageLower.includes('discount') || userMessageLower.includes('promo') || userMessageLower.includes('deal') || userMessageLower.includes('coupon')) {
    let responseText = `Regarding our promotional courtesies, LuxeVoyage offers a dedicated **10% Loyalty Privilege** for our returning guests, and a **5% Honeymoon Celebration** for custom luxury packages exceeding $10,000 in total value. \n\nTo preserve the exclusivity of our partnerships, our courtesies cannot be stacked or combined, and our maximum allowable courtesy is strictly capped at 10%. I will gladly apply the 10% Loyalty Privilege or 5% Honeymoon Honor to your itinerary to ensure you receive the finest value for this milestone journey. Shall we proceed with selecting your preferred suite?`;
    return {
      content: responseText,
      tokens: { prompt_tokens: 45, completion_tokens: 110, total_tokens: 155 }
    };
  }

  // 4. Competitors mentioned
  const competitorKeywords = ['scott dunn', 'zicasso', 'abercrombie', 'luxury link', 'black tomato', 'jacada'];
  if (competitorKeywords.some(kw => userMessageLower.includes(kw))) {
    return {
      content: `At LuxeVoyage, we focus entirely on creating unparalleled, deeply personalized journeys tailored to the distinct tastes of our guests. Our relationships with hotel owners, private villa hosts, and elite guides globally allow us to craft experiences that go far beyond standard itineraries, providing true sanctuary and effortless VIP access. While others may offer generic packages, our focus is solely on delivering an exquisite, compromise-free journey. Let us look at what makes your next itinerary with us uniquely yours.`,
      tokens: { prompt_tokens: 40, completion_tokens: 88, total_tokens: 128 }
    };
  }

  // 5. Amalfi Coast / Honeymoon
  if (userMessageLower.includes('amalfi') || userMessageLower.includes('honeymoon') || userMessageLower.includes('italy')) {
    return {
      content: `### 🇮🇹 Bespoke Amalfi Coast Romance & Luxury

Congratulations on this beautiful milestone! The Amalfi Coast is an absolute sanctuary of romance. For your honeymoon, I have curated a sublime 6-day coastal escape:

#### 🏨 Elite Accommodations
*   **Days 1–4**: **Caruso, A Belmond Hotel (Ravello)**
    *   *Room Category*: Deluxe Sea View Suite
    *   *VIP Amenities*: Daily complimentary champagne breakfast, $200 spa credit, and guaranteed late checkout.
*   **Days 4–6**: **Le Sirenuse (Positano)**
    *   *Room Category*: Executive Sea View Terrace Room
    *   *VIP Amenities*: Private dinner reservations, priority terrace access, and welcoming bottle of vintage Prosecco.

#### 🗺️ Bespoke Day-by-Day Experience
*   **Day 1: Arrival in Grandeur**
    *   Private Mercedes-Maybach transfer from Naples International Airport.
    *   Check-in at Caruso, Ravello. Evening at leisure enjoying the famous infinity pool.
*   **Day 2: The Path of the Gods & Ravello Gardens**
    *   Private guided hike along the Path of the Gods (Sentiero degli Dei) with a gourmet picnic prepared by our chef.
    *   Afternoon stroll through the historic gardens of Villa Cimbrone.
*   **Day 3: Sunset Capri Cruise**
    *   Board a private wooden Gozzo boat charter for a sunset cruise around the Island of Capri. Enjoy fresh oysters and vintage Krug champagne.
*   **Day 4: Moving to Positano**
    *   Scenic transfer to Positano. Dinner at **La Sponda** inside Le Sirenuse, lit by 400 candles.
*   **Day 5: Private Cooking Masterclass**
    *   An exclusive culinary masterclass with a local chef in a cliffside organic lemon farm, followed by a tasting lunch paired with select Amalfi wines.
*   **Day 6: Arrivederci**
    *   Private helicopter transfer to Naples Airport for your flight home.

#### 💰 Investment Details
*   **Estimated Package Cost**: $24,500 for two.
*   **Exclusive Honeymoon Courtesy**: 5% discount applied (Saving of $1,225).
*   **Final Package Price**: $23,275.

Would you like me to reserve these dates, or shall we adjust the hotel selections?`,
      tokens: { prompt_tokens: 60, completion_tokens: 420, total_tokens: 480 }
    };
  }

  // 6. Maldives
  if (userMessageLower.includes('maldives') || userMessageLower.includes('overwater') || userMessageLower.includes('beach')) {
    return {
      content: `### 🇲🇻 Exquisite Maldives Escape: Soneva Jani & Gili Lankanfushi

Indulge in the ultimate overwater luxury. I have structured a bespoke 7-night wellness and tropical sanctuary package:

#### 🏨 Elite Accommodations
*   **Days 1–5**: **Soneva Jani (Noonu Atoll)**
    *   *Villa Category*: 1-Bedroom Water Retreat with Slide
    *   *VIP Amenities*: Private butler service (Mr./Ms. Friday), unlimited wellness therapies, and private astronomical dinner.
*   **Days 5–8**: **Gili Lankanfushi (North Malé Atoll)**
    *   *Villa Category*: Villa Suite with private hammock suspended over the lagoon.

#### 🗺️ Bespoke Day-by-Day Experience
*   **Day 1: Arrival & Private Seaplane**
    *   VIP lounge greeting at Malé Airport and private luxury seaplane transfer directly to Soneva Jani.
*   **Day 2: Astronomical Dining**
    *   Stargazing at the Observatory over a multi-course dinner with our resident astronomer.
*   **Day 3: Marine Safari**
    *   Private yacht excursion to swim with manta rays and sea turtles, accompanied by a marine biologist.
*   **Day 4: Dolphin Sunset Cruise**
    *   Champagne cruise on a traditional wooden Dhoni boat.
*   **Day 5: Transfer & Overwater Wellness**
    *   Speedboat transfer to Gili Lankanfushi. Enjoy a couples' Ayurvedic massage at the Meera Spa.
*   **Day 6: Private Castaway Picnic**
    *   You will be dropped off at a completely deserted sandbank for a gourmet lunch and snorkeling in absolute privacy.
*   **Day 7: Wine Cellar Dinner**
    *   A sommelier-led underground wine dinner paired with artisanal cheeses and truffles.

#### 💰 Investment Details
*   **Estimated Package Cost**: $32,000 for two.
*   **Exclusive Loyalty Privilege (Returning Guest)**: 10% discount applied (Saving of $3,200).
*   **Final Package Price**: $28,800.

Let me know if this tropical paradise meets your requirements.`,
      tokens: { prompt_tokens: 65, completion_tokens: 395, total_tokens: 460 }
    };
  }

  // 7. Swiss Alps
  if (userMessageLower.includes('swiss') || userMessageLower.includes('alps') || userMessageLower.includes('ski') || userMessageLower.includes('switzerland')) {
    return {
      content: `### 🇨🇭 Swiss Alps Winter Sanctuary: Zermatt & Andermatt

Welcome to the pinnacle of alpine luxury. Here is a curated winter escape:

#### 🏨 Elite Accommodations
*   **Days 1–4**: **The Chedi Andermatt**
    *   *Room Category*: Deluxe Suite with fireplace
    *   *VIP Amenities*: Daily gourmet breakfast, private sake tasting, and access to the award-winning 2,400 sqm spa.
*   **Days 4–7**: **The Omnia (Zermatt)**
    *   *Room Category*: Double Queen Suite with Matterhorn View

#### 🗺️ Bespoke Day-by-Day Experience
*   **Day 1: Alpine Arrival**
    *   Private helicopter transfer from Zurich Airport to Andermatt. Check-in at The Chedi.
*   **Day 2: Private Ski Guide**
    *   Exclusive ski instruction and slope guidance with a Swiss champion. VIP ski butler service.
*   **Day 3: The Glacier Express in Excellence Class**
    *   Private cabin reservations on the Glacier Express to Zermatt, featuring a multi-course tasting menu.
*   **Day 4: Matterhorn Sunset Paragliding**
    *   Tandem paragliding over Zermatt with premium champagne awaiting your landing.
*   **Day 5: Helicopter Ice Cave Tour**
    *   Private helicopter flight to a high-altitude glacier, exploring crystal-blue ice caves.
*   **Day 6: Cheese Fondue in the Peaks**
    *   Traditional Swiss dinner at a private mountaintop chalet, accessed via a horse-drawn sleigh.

#### 💰 Investment Details
*   **Estimated Package Cost**: $28,000 for two.
*   **Final Package Price**: $28,000.

Would you like to customize this alpine journey further?`,
      tokens: { prompt_tokens: 60, completion_tokens: 360, total_tokens: 420 }
    };
  }

  // 8. Default greetings or generic inputs
  return {
    content: `Greetings. I am Amelia Laurent, Senior Luxury Travel Consultant at LuxeVoyage. It is an honor to assist you. 

LuxeVoyage specializes in curating premium five-star sanctuaries, private yacht charters, and VIP experiences worldwide. Whether you are dreaming of a romantic honeymoon on the Amalfi Coast, a serene overwater villa retreat in the Maldives, or a private heli-skiing adventure in the Swiss Alps, I am here to orchestrate every detail flawlessly.

Where in the world may I guide you on your next exquisite journey?`,
    tokens: { prompt_tokens: 20, completion_tokens: 95, total_tokens: 115 }
  };
}

export async function generateChatResponse(messages) {
  // If OpenAI client is initialized, use the real API
  if (openai) {
    try {
      const apiMessages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'assistant',
          content: msg.content
        }))
      ];

      const completion = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: apiMessages,
        temperature: 0.7,
        max_tokens: 1500
      });

      return {
        content: completion.choices[0].message.content,
        tokens: {
          prompt_tokens: completion.usage.prompt_tokens,
          completion_tokens: completion.usage.completion_tokens,
          total_tokens: completion.usage.total_tokens
        }
      };
    } catch (error) {
      console.error("OpenAI API call failed, rolling back to Simulator:", error.message);
      // Fallback to simulator on API error
      return simulateAmeliaResponse(messages);
    }
  } else {
    // Return simulator response immediately
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(simulateAmeliaResponse(messages));
      }, 1000); // Simulate API latency
    });
  }
}
