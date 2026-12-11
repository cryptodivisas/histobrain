// Run with Node 24 after npm run build. Exercise the actual public library snapshot.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { libraryReply, siteReply } from "../src/lib/brainy.ts";

const library = JSON.parse(readFileSync(".next/server/app/brainy/library.body", "utf8"));
const ask = (message, previous) => siteReply(message, previous) ?? libraryReply(message, library, previous?.link?.href);

assert.ok(library.topics.length > 0);
for (const { title, slug, summary } of library.topics) {
  assert.ok(summary.trim(), title);
  assert.equal(ask(title).link?.href, "/topics/" + slug, title);
  assert.ok(existsSync(".next/server/app/topics/" + slug + ".html"), slug);
}
assert.equal(Object.values(library.counts).reduce((sum, n) => sum + n, 0), library.questionCount);
for (const category of library.categories) {
  const reply = ask(category);
  assert.equal(reply.play, category);
  assert.equal(reply.link?.href, "/topics?category=" + encodeURIComponent(category));
  assert.ok(reply.text.includes(String(library.counts[category])));
}
assert.equal(ask("How do I play?").play, "classic");
assert.equal(ask("What’s new?").play, "latest");
assert.equal(ask("Can I play the new questions?").link.href, "/topics/big-ben");
assert.equal(ask("What is the daily challenge?").play, "daily");
assert.equal(ask("How does Endless work?").play, "endless");
assert.equal(ask("How do I play Music?").play, "Music");
assert.equal(ask("Tell me about Beyonce").link.href, "/topics/beyonce");
assert.equal(ask("Who painted the Mona Lisa?").link.href, "/topics/mona-lisa");
assert.match(ask("How do combos work?").text, /×5/);
assert.match(ask("What is the weather tomorrow?").text, /couldn’t match/);
const surprise = ask("Surprise me").link.href;
assert.ok(library.topics.some(t => t.article && surprise === "/topics/" + t.slug));
assert.notEqual(libraryReply("Another one", library, surprise).link.href, surprise);

const greeting = ask("Good morning, Brainy!");
assert.match(greeting.text, /Good morning/);
assert.equal(ask("👋🏽").followUp, "day");
assert.equal(ask("Hi Brainy, how do I play?").play, "classic");
assert.equal(ask("Hello there! Tell me about Beyoncé").link.href, "/topics/beyonce");
const trip = ask("I'm doing great!", greeting);
assert.equal(ask("Paris, 1889", trip).link.href, "/topics/eiffel-tower");
assert.equal(ask("The Moon, 1969", trip).link.href, "/topics/apollo-11-moon-landing");
const quiet = ask("I’ve had a rough day", greeting);
assert.equal(ask("Yes, please", quiet).link.href, "/topics/water-lilies");
assert.equal(ask("No thanks", quiet).link, undefined);
assert.equal(ask("Yes, please").link.href, "/topics");
const offer = ask("Good, how about you?", greeting);
const joke = ask("Yes, please", offer);
assert.equal(joke.jokeIndex, 0);
assert.equal(ask("Another one", ask("😂", joke)).jokeIndex, 1);
assert.equal(ask("Another one", joke).jokeIndex, 1);
assert.equal(ask("Thanks, Brainy!").link, undefined);
assert.match(ask("Goodbye").text, /next time/);

// Every quick reply must lead somewhere useful, including context-only choices.
const checked = new Set();
function checkSuggestions(reply) {
  if (checked.has(reply.text)) return;
  checked.add(reply.text);
  if (reply.link?.href.startsWith("/topics/"))
    assert.ok(existsSync(".next/server/app" + reply.link.href + ".html"), reply.link.href);
  for (const prompt of reply.suggestions ?? []) {
    const next = ask(prompt, reply);
    assert.doesNotMatch(next.text, /couldn’t match/, prompt);
    checkSuggestions(next);
  }
}
for (const prompt of ["Let’s chat", "How are you?", "Who are you?", "I lost", "I won",
  "What’s your favorite painting?", "I’m new here", "Nice to meet you", "Unknown request"]) {
  checkSuggestions(ask(prompt));
}
console.log("Brainy verified:", library.topics.length, "topic links,", library.categories.length, "categories, game help and conversational follow-ups.");
