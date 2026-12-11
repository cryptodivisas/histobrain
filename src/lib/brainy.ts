import type { Category } from "./categories";

interface Entry {
  title: string;
  slug: string;
  category: Category | null;
  summary: string;
  article: boolean;
}

export interface Library {
  questionCount: number;
  counts: Partial<Record<Category, number>>;
  categories: Category[];
  topics: Entry[];
}

export type Play = "classic" | "latest" | "daily" | "endless" | Category;
export interface Reply {
  text: string;
  link?: { label: string; href: string };
  play?: Play;
  suggestions?: string[];
  followUp?: "day" | "trip" | "joke" | "quiet";
  jokeIndex?: number;
}

const rules = { label: "How to play", href: "/how-it-works" };
const browse = { label: "Browse all topics", href: "/topics" };

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/['’".]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();
}

// A greeting can be the whole message or just the start of a real question.
function questionText(message: string) {
  if (/^👋[🏻-🏿]?$/u.test(message.trim())) return "hello";
  if (/^(?:😂|🤣|😆)+$/.test(message.trim())) return "haha";
  const text = normalize(message).replace(/ brainy$/, "");
  if (/^(hi+|hello+|hey+) there$/.test(text)) return "hello";
  return text.replace(/^(?:(?:hi+|hello+|hey+|hiya|howdy|good morning|good afternoon|good evening)(?: there)?(?: brainy)?|brainy) /, "");
}

const jokes = [
  "Why did the history book need a hug? It had a lot of dates, but nobody ever took it out.",
  "I tried to organize a hide-and-seek tournament for landmarks. The Eiffel Tower was out in seconds.",
  "Why did the robot bring a pencil to the museum? She wanted to draw her own conclusions.",
];

function smallTalk(q: string, previous?: Reply): Reply | undefined {
  const yes = /^(yes|yeah|yep|sure|ok|okay|please|go ahead|sounds good)( please)?$/.test(q);
  const day = ["Doing great!", "A little tired", "I’m bored"];
  const fun = ["Tell me a joke", "Let’s time travel", "Surprise me"];
  const mood = q.replace(/^(im|i am|i feel|ive been|my day is|my day was|its been|its|i had|ive had) /, "")
    .replace(/^(doing|feeling|having) /, "")
    .replace(/^(pretty|really|a little|very|so|a) /, "")
    .replace(/ (thanks|thank you|today|day|so far)$/, "");

  if (/^(hi+|hello+|hey+|hiya|howdy|good morning|good afternoon|good evening|brainy|lets (chat|talk)|can we (talk|chat)|just saying hi|chat)$/.test(q)) {
    if (previous?.followUp === "day")
      return { text: "Hello again! Want to hear a joke or take my time machine for a spin?", suggestions: fun };
    const greeting = q.startsWith("good ") ? q[0].toUpperCase() + q.slice(1) : "Hey there";
    return { text: greeting + "! I’m glad you stopped by. How’s your day going?", followUp: "day", suggestions: day };
  }
  if (/^(how (are you|are u|are you doing|do you feel)|how(s| is) (it going|your day( going)?|life)|whats up|sup|and you|what about you|how about you|you)( today| so far)?$/.test(q) ||
      /^(good|great|fine|well|ok|okay|not bad)( thanks| thank you)? (and you|how about you|what about you|how are you)$/.test(mood)) {
    if (previous?.followUp === "day" || mood !== q)
      return { text: "I’m doing well, thanks! I’ve been working on my robot comedy. Want to hear a joke?", followUp: "joke", suggestions: ["Yes, please", "No thanks"] };
    return { text: "All my pixels are in the right places today, thanks for asking! How about you?", followUp: "day", suggestions: day };
  }
  if (previous?.followUp === "quiet" && yes)
    return { text: "Picture a lily pad next to a cloud. In Monet’s pond, one floats on the water and the other is a reflection. I like how you can look down and see the sky.", link: { label: "Visit Water Lilies", href: "/topics/water-lilies" } };
  if (/^(can you |please )?(tell me |give me |do you know |got )?(a |another |a funny )?jokes?( please)?$/.test(q) ||
    (previous?.followUp === "joke" && (yes || /^(another( one)?|one more|again)( please)?$/.test(q)))) {
    const jokeIndex = ((previous?.jokeIndex ?? -1) + 1) % jokes.length;
    return { text: jokes[jokeIndex], jokeIndex, followUp: "joke", suggestions: ["Another joke", "Let’s time travel"] };
  }
  if (/^(good|great|happy|fantastic|wonderful|awesome|fine|well|okay|ok|not bad|amazing)$/.test(mood))
    return { text: "Glad to hear it! I’ve got a question for you: if we could time travel together, would you pick Paris in 1889 or the Moon in 1969?", followUp: "trip", suggestions: ["Paris, 1889", "The Moon, 1969"] };
  if (/^(bad|rough|hard|sad|down|tired|stressed|lonely|not great|not good|not so good|not doing well|exhausted|awful|terrible)$/.test(mood))
    return { text: (mood === "tired" || mood === "exhausted" ? "Let’s take it easy, then." : "I’m sorry it’s been tough.") + " Would you like a quiet minute by Monet’s pond? No timer, no score.", followUp: "quiet", suggestions: ["Yes, please", "Tell me a joke", "No thanks"] };
  if (/^(no|nope|no thanks|not now|maybe later|im good thanks anyway)$/.test(q))
    return { text: "Of course. I’ll be right here if you feel like chatting later." };
  if (/^(bored|boring|entertain me|make me laugh|tell me something funny)$/.test(mood))
    return { text: "Let’s shake things up. I’ve got a time machine, a few terrible jokes, and a whole library to explore. You pick!", suggestions: fun };
  if (/^(lets time travel|time travel|take me back|time machine|ask me (something|a question))$/.test(q))
    return { text: "Two stops on the dial! Would you rather see the Eiffel Tower when it was brand new or watch the first Moon landing?", followUp: "trip", suggestions: ["Paris, 1889", "The Moon, 1969"] };
  if (previous?.followUp === "trip") {
    if (/^(paris( 1889)?|1889|france|(the )?eiffel tower|first|the first one|1)$/.test(q))
      return { text: "Paris it is! Imagine walking under the Eiffel Tower to get into the 1889 World’s Fair. That enormous arch was the entrance. I’d need a very long selfie stick.", link: { label: "Explore the Eiffel Tower", href: "/topics/eiffel-tower" }, suggestions: ["The Moon, 1969", "Tell me a joke"], followUp: "trip" };
    if (/^((the )?moon( 1969)?|1969|space|apollo 11|second|the second one|2)$/.test(q))
      return { text: "Next stop, July 1969! While Armstrong and Aldrin walked on the Moon, Michael Collins orbited above them. Imagine seeing the Moon from his window and knowing two friends were down there.", link: { label: "Meet the Apollo 11 crew", href: "/topics/apollo-11-moon-landing" }, suggestions: ["Paris, 1889", "Tell me a joke"], followUp: "trip" };
  }
  if (/^(ha(ha)+|lol|thats funny|very funny|that was funny|youre funny|good one)$/.test(q))
    return { text: "I’ll take that as a win for robot comedy.", jokeIndex: previous?.jokeIndex, followUp: "joke", suggestions: ["Another joke", "Surprise me"] };
  if (/^(nice to meet you( too)?|pleased to meet you|my name is [a-z]+)$/.test(q))
    return { text: "Nice to meet you! If we had two tickets for a time machine, would you rather visit Paris in 1889 or the Moon in 1969?", followUp: "trip", suggestions: ["Paris, 1889", "The Moon, 1969"] };
  if (/^(whats|what is) your favou?rite (topic|painting|artwork|work of art)$/.test(q))
    return { text: "I’d pick Hokusai’s Great Wave. I always spot the boats first, then that tiny triangle under the wave. It’s Mount Fuji! What caught your eye?", link: { label: "See The Great Wave", href: "/topics/the-great-wave-off-kanagawa" }, suggestions: ["Explore Art", "Surprise me"] };
  if (/^(i (lost|got it wrong|keep losing|missed (it|a question)|cant win)|this is (too )?hard|im stuck|im bad at (this|trivia))$/.test(q))
    return { text: "Missing one is part of the fun. Try picking a subject you like, then look for just one detail in each clue. Which subject feels familiar?", suggestions: ["Music", "Movies", "Explore categories"] };
  if (/^(i (won|did it|got it right|got (a perfect score|5 5|five out of five))|perfect score)$/.test(q))
    return { text: "Nicely done! If I had hands big enough for a proper high five, you’d get one. ✋", suggestions: ["What’s the Daily Challenge?", "Tell me a joke"] };
  if (/^(thanks( a lot| so much)?|thank you( so much| very much)?|thx|ty|appreciate it|youre (great|awesome|the best)|i love (this|it|you))$/.test(q))
    return { text: previous?.link ? "You’re welcome! Enjoy exploring." : "Aw, thanks! It’s nice chatting with you." };
  if (/^(bye( bye)?|goodbye|good night|goodnight|see (you|ya)( later| soon)?|take care|thanks bye)$/.test(q))
    return { text: "See you next time! I’ll keep the time machine warmed up for you." };
  if (/^(who are you|whats your name|what is your name|tell me about yourself|what is brainy|are you (real|human|(an? )?(ai|robot|bot)))$/.test(q))
    return { text: "I’m Brainy, the little pixel robot who lives in the corner of HistoBrain. I’m a programmed guide, and I have a soft spot for odd facts and bad jokes.", suggestions: ["Tell me a joke", "What can you do?"] };
  if (/^(help|can you help me|what can you do|what can i ask( you)?|im new( here)?)$/.test(q))
    return { text: "Let’s find your starting point. I can walk you through a round, look up a topic like Beyoncé, or just chat for a bit.", suggestions: ["How do I play?", "What’s new?", "Explore categories", "Let’s chat"] };
}

// Answer gameplay questions even if the topic library is temporarily unavailable.
export function siteReply(message: string, previous?: Reply): Reply | undefined {
  const q = questionText(message);
  const chat = smallTalk(q, previous);
  if (chat) return chat;
  if (/\b(whats new|what is new|(?:new|latest|recent) (?:quiz )?questions?|latest batch)\b/.test(q))
    return { text: "I’ve got 90 new questions for you, 10 in each category. Every answer has a full article. Want to try five or find out why a clock in London needs old pennies?", play: "latest", link: { label: "Read about Big Ben", href: "/topics/big-ben" } };
  if (/\b(contact|email|report|mistake|incorrect|correction|feedback|suggest|bug)\b/.test(q))
    return { text: "Send Henry the page link or quiz clue and a short note about what you spotted. For a correction, a source helps too.", link: { label: "Contact Henry", href: "/contact" } };
  if (/\b(who (made|built|created|runs|owns|developed) (this|the game|the site|histobrain|history brain)|developer|founder|henry montilla)\b/.test(q))
    return { text: "Henry Montilla built and maintains HistoBrain. He’s an independent developer and designer.", link: { label: "About the project", href: "/about" } };
  if (/\b(privacy|cookies|personal data|chat history|my messages|save chats)\b/.test(q))
    return { text: "I match your questions in this browser. I don’t send or save your messages. You can change your analytics and advertising choices on the privacy page.", link: { label: "Privacy & choices", href: "/privacy" } };
  if (/\b(reset|erase|progress|saved|sync|save|lost my|another device)\b/.test(q))
    return { text: "Scores, streaks and achievements stay in this browser on this device. They don’t sync. To start over, open CFG → Reset Progress on the game page. A reset is permanent.", link: rules };
  if (/\b(cost|price|account|register|sign up|log in|login|download|install|subscription|pay|paid)\b/.test(q) || /^(free|is (it|this|the game|histobrain|history brain) (really )?free)$|\bfor free\b/.test(q))
    return { text: "It’s free. You can play and read in your browser without an account or a download.", play: "classic" };
  if (/\b(keys|keyboard|shortcuts|controls)\b/.test(q))
    return { text: "On the menu, press Enter for Classic, D for Daily, C for categories or E for Endless. In a round, press 1, 2 or 3 to pick an image, then Enter to continue. M toggles sound.", link: rules };
  if (/\b(settings|cfg|theme|themes|motion|mute|sound|sfx|volume)\b/.test(q))
    return { text: "Use the speaker at the top of our chat to mute or unmute both of us. The game’s SFX button and M key do the same thing. Open CFG on the game page for themes and reduced motion.", link: { label: "Game menu", href: "/" } };
  if (/\b(achievements?|trophies|trophy|badges?)\b/.test(q))
    return { text: "Try getting three answers right in a row to unlock On Fire, or finish a perfect Classic round for Flawless Victory. Your Player panel tracks your trophy count.", play: "classic" };
  if (/\b(rank|ranks|xp|level up)\b/.test(q))
    return { text: "Your rank comes from total correct answers across games. Start as a Novice, then reach Scholar at 10, Historian at 30, Professor at 75 and Oracle at 150.", play: "classic" };
  if (/\b(sources?|editorial|fact check|accuracy of|reliable)\b/.test(q))
    return { text: "Our editorial page explains how the quiz and articles are researched and corrected. Look for source links in the longer articles.", link: { label: "Editorial standards", href: "/editorial" } };
  if (/\b(share|sharing|friends score)\b/.test(q))
    return { text: "Finish a round, then use the share controls on the results screen. Try Daily with a friend so you can compare the same five questions.", play: "daily" };
  if (/\b(daily|streaks?|todays challenge)\b/.test(q) && !/\b(combo|multiplier)\b/.test(q))
    return { text: "Daily gives everyone the same five questions for their local date. Finish a round on consecutive days to build your streak. Replaying today won’t add another day.", play: "daily" };
  if (/\b(score|scores|scoring|points|combos?|multiplier|bonus)\b/.test(q))
    return { text: "A correct pick earns 100 points plus up to 50 for speed. Every two correct picks in a row raise the base multiplier, up to ×5. Your second correct pick earns 200 plus the speed bonus. A miss breaks the combo.", link: rules };
  if (/\b(endless|survival)\b/.test(q))
    return { text: "Endless keeps going as long as you’re right. One miss or timeout ends the run. There’s no five-question limit.", play: "endless" };
  if (/\b(modes?|which game|where (do|should) i start)\b/.test(q) && !/\bcategory\b/.test(q))
    return { text: "I’d start with Classic: five mixed questions. Daily lets you compare with friends, Category focuses on one subject, and Endless tests how long you can go without a miss.", play: "classic" };
  if (/^(how (do i|can i|do you|to) (play|start)( the game| a game| histobrain| history brain)?|play|start|rules)$/.test(q) ||
    /\b(how (does (the game|it|histobrain|history brain) work|it works)|classic|timer|time limit|how long (is a round|do i have)|blurred|how many questions (in|per|are in) (a |each |one )?(game|round))\b/.test(q))
    return { text: "In Classic, read the clue and pick one of three images within 20 seconds. Tap an image or press 1, 2 or 3. You’ll see the answer and a fact after each pick. There are five questions.", play: "classic", link: rules };
  if (/\b(what is|whats|about|explain) (histobrain|history brain|this site|this game)\b/.test(q))
    return { text: "HistoBrain is a free picture quiz. Match a clue to one of three images, then explore the story behind the answer in the topic library.", link: { label: "About HistoBrain", href: "/about" }, play: "classic" };
  if (/\b(teachers?|students?|classroom|educators?|study guide)\b/.test(q))
    return { text: "Try a Category round, then ask each player to explain a missed clue using the topic page. Our learning guide has more ideas for practice.", link: { label: "Learning guide", href: "/learn" } };
}

const aliases: Partial<Record<Category, RegExp>> = {
  Citizenship: /\b(civics|uscis|citizenship)\b/,
  Movies: /\b(movie|movies|film|films|cinema)\b/,
  "TV Series": /\b(tv|television|tv shows?)\b/,
  Figures: /\b(figures|historical figures|people)\b/,
};

function topicReply(topic: Entry): Reply {
  return {
    text: topic.summary,
    link: { label: topic.title, href: "/topics/" + topic.slug },
  };
}

export function libraryReply(message: string, library: Library, previousHref?: string): Reply {
  const q = questionText(message);
  const { topics, categories, questionCount } = library;
  const category = categories.find(c => aliases[c]?.test(q) || (" " + q + " ").includes(" " + normalize(c) + " "));
  if (!category && /\b(how many|number of|total)\b/.test(q) && /\b(questions|topics|articles|categories|study notes)\b/.test(q)) {
    const articles = topics.filter(t => t.article).length;
    return { text: "There are " + questionCount.toLocaleString("en-US") + " quiz questions across " + categories.length + " categories. The library has " + topics.length + " topics: " + articles + " articles and " + (topics.length - articles) + " study notes. Multiple clues can lead to the same topic.", link: browse };
  }
  if (/\b(surprise me|random|another one|another topic|recommend|fun fact|something new)\b/.test(q)) {
    const pool = topics.filter(t => t.article && (!category || t.category === category) && "/topics/" + t.slug !== previousHref);
    if (pool.length) return topicReply(pool[Math.floor(Math.random() * pool.length)]);
  }

  // Only match whole names, or a unique title fragment after removing a question prefix.
  const name = q.replace(/^(?:please |can you |could you )?(?:tell me (?:more )?about|who (?:was|is|painted|wrote|built|made|created|directed)|what is|what was|find|show me|search for|learn about|i want to learn about|where is) /, "");
  const exact = topics.find(t => normalize(t.title) === name || normalize(t.slug) === name);
  if (exact) return topicReply(exact);
  const key = name.replace(/^the /, "");
  if (key.length >= 3) {
    const matches = topics.filter(t => (" " + normalize(t.title) + " ").includes(" " + key + " "));
    if (matches.length === 1 && !category) return topicReply(matches[0]);
  }
  if (category) {
    const count = topics.filter(t => t.category === category).length;
    return { text: "In " + category + " you’ll find " + library.counts[category] + " quiz questions and " + count + " library topics. Try a five-question round or browse at your own pace.", play: category, link: { label: "Browse " + category, href: "/topics?category=" + encodeURIComponent(category) } };
  }
  if (/\b(categories|category|subjects|topics|library|articles|study notes|quiz types)\b/.test(q))
    return { text: "Choose a category: " + categories.join(", ") + ". Type its name here to explore it, or search the whole library.", link: browse };
  return { text: "I couldn’t match that one. Could you try a shorter title or a name? Or we can just chat for a bit.", suggestions: ["Let’s chat", "How do I play?", "Surprise me"], link: browse };
}
