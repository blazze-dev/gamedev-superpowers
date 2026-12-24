# Found by AI search

Also called: AI search, AI Overviews, generative engine optimization, GEO, answer engine, llms.txt, robots.txt, GPTBot, structured data.

Write your facts where a machine can read them, and expect fewer clicks. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/found-by-ai-search/

## Symptoms

- ChatGPT says our game has no co-op
- Google answers and nobody clicks our site
- should I add llms.txt
- an agency offers us GEO for a monthly fee
- AI recommends our competitors and not us
- should I block AI crawlers on our site

## Use it when

Once your game has a name, a store page and facts that people ask about. It matters most for questions with an exact answer: platforms, co-op, languages, length, controller support. Do it before a launch or a festival. Not as a replacement for videos, festivals and the store page.

## Not when

Do not promise a position or a mention in an assistant. Do not create pages for every phrasing of a question: Google's spam policy covers scaled content. Do not plant fake mentions, reviews or forum posts, hide text for bots, or add markup for facts that are not on the page. Do not change robots.txt on a live site without the person's approval.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- access: whether search bots may open the page
- form: facts as text, or locked in video and images
- freshness: a date and an update with each release
- agreement: site, store, press kit and wiki say the same
- other people's pages: reviews, wikis and forums that an answer may use instead
- originality: something only you can report
- question type: an exact fact, or "best cozy games"
- measurement: many runs and a share, or one lucky answer

## Shipping bar

What a shipped version does that a first working version leaves out: The page is indexed, eligible to show a snippet, open to crawling and included in generative AI features in Search Console; its facts are accurate and updated when something changes; it is written for people.

Signs of the first-try version, to look for in a render or a run:
- Separate pages for every way to ask the same question
- An llms.txt file while the facts page is missing or out of date
- Text rewritten or cut into pieces for machines
- Bought or invented mentions on other sites

From [Optimizing your website for generative AI features on Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## Targets and checks

Fetch the page with curl and confirm that each fact is in the HTML. Test robots.txt against each bot name listed. Run the JSON-LD through the Rich Results Test. Compare the page with the store listing and the current build: zero differences. Ask five fixed questions at least three times each in fresh sessions, log date, answer and cited source, and report the share of right answers, not a rank. In Search Console, check that the site is included in generative AI features.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Collect the public facts about the game from the project and its store page: players, modes, platforms, languages, length, release state, price if public, studio and press contact. List every place where two sources disagree and ask the person which is right. Draft one facts page in semantic HTML with the facts as text in the initial response, a visible last-updated date and links to the store, press kit and trailer. Check that the page returns 200, is not blocked by robots.txt or noindex, and reads without JavaScript. Look up current crawler names in each company's documentation, note the date, and propose separate robots.txt rules for search and for training. Offer SoftwareApplication JSON-LD for normal rich results, only with values visible on the page and never with an invented rating. The person decides on training access and publishes.

- **Unity:** Export the facts from Player Settings and build targets in a build step, so that version, platforms and languages on the page match the build.
- **Unreal:** Take version, platforms and staged cultures from the project and packaging settings and write them to a small JSON file that the site reads at build time.
- **Godot:** Read project.godot and export_presets.cfg in the release script and generate the facts block from them. A web export draws text on a canvas, so put the facts in the HTML around it.

## Traps

Facts that exist only in a trailer, an image or a Discord channel. Blocking every AI bot and expecting to be quoted. A store page, press kit and site that disagree about platforms or players. Asking one assistant one question, once, and calling the reply your rank. Paying for "AI visibility" before the page exists.

## In VR

State headsets, standalone or PC, play space, seated play, hand tracking and comfort options as text. Buyers ask about each of them.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Google users are less likely to click on links when an AI summary appears in the results](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) (Athena Chapekis, Anna Lieb, Pew Research Center, 2025). Real browsing by 900 people and 68,879 searches, with the method explained: clicks, summaries and which sites get cited.
- [How To Preserve the Online Information Ecosystem in the Presence of Google AI Overviews](https://www.promarket.org/2026/08/17/how-to-preserve-the-online-information-ecosystem-in-the-presence-of-google-ai-overviews/) (Saharsh Agarwal, Ananya Sen, 2026). The researchers describe their random experiment, which ties the drop in clicks to the summary itself.
- [Optimizing your website for generative AI features on Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (Google, 2026). How Google says its summaries find pages, and a list of popular tricks it calls unnecessary.
- [Overview of OpenAI Crawlers](https://developers.openai.com/api/docs/bots) (OpenAI). Separates OAI-SearchBot (search) from GPTBot (training), so you can allow one and block the other.
- [Does Anthropic crawl data from the web, and how can site owners block the crawler?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) (Anthropic, 2026). The three bots behind Claude and what you lose by blocking each one.
- [Perplexity Crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) (Perplexity). Names its search bot, and says that visits a user asks for generally ignore robots.txt.
- [We Analyzed 137K Sites: 97% of llms.txt Files Never Get Read](https://ahrefs.com/blog/llmstxt-study/) (Louise Linehan, Xibeijia Guan, Ahrefs, 2026). Request logs, from a seller of SEO tools, on who fetches the file and who does not.
- [NEW Research: AIs are highly inconsistent when recommending brands or products](https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/) (Rand Fishkin, SparkToro, 2026). 600 volunteers ran the same prompts 2,961 times: lists change on every run, while how often a name appears is steadier. Done with a founder in the tracking business.
- [Largest study of its kind shows AI assistants misrepresent news content 45% of the time](https://www.bbc.co.uk/mediacentre/2025/new-ebu-research-ai-assistants-news-content) (BBC and EBU, 2025). Journalists checked more than 3,000 answers about news and found serious sourcing problems in 31%: a reason to check what is said about you.
- [The state of AI app discovery: what 1,000 U.S. adults told us about how they find apps](https://www.apptweak.com/en/aso-blog/ai-app-discovery-survey) (Micah Motta, AppTweak, 2026). One of few numbers on assistants and app choice. It mixes apps with games and comes from a company that sells app store tools.
- [GameDiscoverCo: How Players of Different Ages Discover New Games](https://gamedevreports.substack.com/p/gamediscoverco-how-players-of-different) (Dmitriy Byshonkov, GameDev Reports, 2026). Where 16,152 Steam players say they find games, to keep AI search in proportion.
- [Software app (SoftwareApplication) structured data](https://developers.google.com/search/docs/appearance/structured-data/software-app) (Google). The markup Google documents for apps, with a game as the example, for rich results in normal search.
