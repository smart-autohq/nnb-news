import { config } from "dotenv";
import { eq } from "drizzle-orm";
import { neon, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

config({ path: ".env.local" });

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("Error: DATABASE_URL is not set in .env.local");
  process.exit(1);
}

neonConfig.fetchFunction = async (
  input: RequestInfo | URL,
  init?: RequestInit
) => {
  const maxAttempts = 3;
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fetch(input, init);
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 800 * attempt));
      }
    }
  }
  throw lastError;
};

const sql = neon(databaseUrl);
const db = drizzle(sql, { schema });

const DEFAULT_CATEGORIES = [
  { name: "Politics", slug: "politics" },
  { name: "Governance", slug: "governance" },
  { name: "Economy", slug: "economy" },
  { name: "Infrastructure", slug: "infrastructure" },
  { name: "Press Releases", slug: "press-releases" },
  { name: "Opinion", slug: "opinion" },
];

type SeedPost = {
  title: string;
  slug: string;
  summary: string;
  body: string;
  coverImageUrl: string;
  categorySlug: string;
  featured?: boolean;
  daysAgo: number;
};

const SAMPLE_POSTS: SeedPost[] = [
  {
    title: "Federal Lawmakers Unveil New National Youth Empowerment Bill in Abuja",
    slug: "federal-lawmakers-unveil-national-youth-empowerment-bill-abuja",
    summary:
      "A bipartisan coalition at the National Assembly has introduced legislation aimed at expanding digital skills training and startup grants for young Nigerians.",
    body: `
      <p>Lawmakers in Abuja have formally presented the National Youth Empowerment and Digital Opportunity Bill, a landmark proposal designed to tackle youth unemployment through targeted funding and vocational training.</p>
      <h2>Key Highlights of the Bill</h2>
      <ul>
        <li>Establishment of regional technology and innovation hubs across all six geopolitical zones.</li>
        <li>Low-interest startup grants for youth-led enterprises in agriculture, renewable energy, and software.</li>
        <li>Public-private partnerships to guarantee apprenticeship placements for recent graduates.</li>
      </ul>
      <blockquote>"Nigeria's greatest asset is its young population. Investing in their skills today secures our economic prosperity tomorrow."</blockquote>
      <p>Committee hearings are scheduled to begin next month, with stakeholders from universities, tech communities, and state ministries expected to contribute.</p>
    `,
    coverImageUrl:
      "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "politics",
    featured: true,
    daysAgo: 0,
  },
  {
    title: "Governors' Forum Backs Unified Digital Revenue Collection Framework",
    slug: "governors-forum-backs-unified-digital-revenue-framework",
    summary:
      "State executives agree to adopt transparent electronic tax and licensing portals to boost internally generated revenue and cut leakages.",
    body: `
      <p>Following a closed-door meeting in Abuja, state governors have endorsed a unified digital revenue collection framework aimed at improving accountability and simplifying payments for small businesses.</p>
      <p>Officials noted that eliminating multiple manual levies will create a more predictable business environment while increasing funds available for schools, clinics, and local roads.</p>
      <h3>Next Steps</h3>
      <p>A technical working group will roll out pilot integrations across 12 states over the next two quarters before expanding nationwide.</p>
    `,
    coverImageUrl:
      "https://images.unsplash.com/photo-1577415124269-fc1140a69e91?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "governance",
    daysAgo: 1,
  },
  {
    title: "Central Policy Summit Highlights Strong Growth in Non-Oil Exports",
    slug: "central-policy-summit-highlights-growth-non-oil-exports",
    summary:
      "Economic analysts report steady increases in processed agricultural goods, textiles, and creative services exports over the past year.",
    body: `
      <p>Nigeria's non-oil export sector has recorded encouraging momentum according to figures presented at this week's National Economic Policy Summit in Lagos.</p>
      <p>Value-added agricultural exports including cocoa derivatives, sesame, and cashew led the gains, alongside rising international demand for Nigerian fintech and media services.</p>
      <p>Economists emphasized that reliable power supply and faster port clearance remain essential to sustaining this upward trajectory.</p>
    `,
    coverImageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "economy",
    daysAgo: 2,
  },
  {
    title: "Phase Two of Lagos–Kano Expressway Rehabilitation Reaches 70% Completion",
    slug: "lagos-kano-expressway-rehabilitation-reaches-70-percent",
    summary:
      "Engineers confirm major drainage, resurfacing, and bridge strengthening milestones along the vital north-south commercial corridor.",
    body: `
      <p>The Federal Ministry of Works has announced that rehabilitation works on Phase Two of the Lagos–Kano Expressway corridor have reached 70 percent completion ahead of the rainy season.</p>
      <p>Haulage operators and commuters report noticeably shorter travel times on newly reopened sections, reducing transport costs for essential food supplies moving between northern farms and southern markets.</p>
      <p>Motorists are advised to continue observing safety diversions near active bridge expansion zones.</p>
    `,
    coverImageUrl:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "infrastructure",
    daysAgo: 3,
  },
  {
    title: "Official Press Release: Town Hall Dialogue on Community Security Scheduled",
    slug: "official-press-release-town-hall-dialogue-community-security",
    summary:
      "Traditional rulers, youth leaders, and civic groups are invited to a regional consultation on grassroots safety and neighborhood policing.",
    body: `
      <p><strong>FOR IMMEDIATE RELEASE</strong></p>
      <p>The Office of Public Communications invites community leaders, women's associations, youth representatives, and civil society organizations to an open Town Hall Dialogue on Community Security this Saturday at 10:00 AM.</p>
      <p>The forum will provide a direct platform for citizens to share concerns, review recent neighborhood lighting initiatives, and collaborate on practical safety measures.</p>
      <p>Admission is open to all residents, and written memoranda may be submitted at the venue registration desk.</p>
    `,
    coverImageUrl:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "press-releases",
    daysAgo: 4,
  },
  {
    title: "Opinion: Why Transparent Local Budgets Are the Bedrock of Democracy",
    slug: "opinion-why-transparent-local-budgets-bedrock-of-democracy",
    summary:
      "When citizens can see how public funds are allocated at the ward level, accountability improves and community trust grows stronger.",
    body: `
      <p>National debates often dominate our headlines, yet the roads people drive on every morning, the primary schools their children attend, and the clinics they visit are largely shaped by local governance.</p>
      <p>Publishing simple, readable local budgets online and in community centers empowers residents to ask informed questions and celebrate genuine progress.</p>
      <blockquote>"Transparency is not merely a policy requirement; it is the bridge that connects elected representatives to the daily hopes of the people they serve."</blockquote>
      <p>Across Nigeria, municipalities that embrace open budgeting consistently report higher civic participation and better project completion rates.</p>
    `,
    coverImageUrl:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "opinion",
    daysAgo: 5,
  },
  {
    title: "Rural Solar Mini-Grid Initiative Brings Clean Power to 40 Communities",
    slug: "rural-solar-mini-grid-initiative-brings-clean-power-40-communities",
    summary:
      "Newly commissioned solar stations are powering cold-storage units, water pumps, and small workshops across agricultural settlements.",
    body: `
      <p>Forty rural communities have been connected to clean electricity following the commissioning of new solar mini-grids delivered through a joint federal and private-sector energy access program.</p>
      <p>Local farmers say dependable daytime power has already helped cut post-harvest spoilage through shared cold-storage facilities, while tailoring shops and grain mills have reduced spending on diesel generators.</p>
    `,
    coverImageUrl:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "infrastructure",
    daysAgo: 6,
  },
  {
    title: "Stakeholders Call for Expanded Financing for Women-Owned Agribusinesses",
    slug: "stakeholders-call-expanded-financing-women-owned-agribusinesses",
    summary:
      "Policy leaders and cooperative societies advocate dedicated credit guarantees to scale food processing and distribution led by women.",
    body: `
      <p>Speaking at a regional agribusiness forum, cooperative leaders urged commercial banks and development finance institutions to broaden access to affordable credit for women-owned farms and food processors.</p>
      <p>Participants noted that strengthening financing across the agricultural value chain will improve household incomes, reduce food inflation, and create thousands of rural jobs.</p>
    `,
    coverImageUrl:
      "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "economy",
    daysAgo: 7,
  },
  {
    title: "Civil Service Modernization Drive Introduces Paperless File Tracking",
    slug: "civil-service-modernization-introduces-paperless-file-tracking",
    summary:
      "Ministries begin migrating procurement records and citizen service requests to a secure electronic workflow to cut administrative delays.",
    body: `
      <p>As part of ongoing public-sector reforms, several ministries and agencies have rolled out a paperless file tracking system designed to speed up approvals and reduce bottlenecks.</p>
      <p>Staff training workshops are underway across departments to ensure smooth adoption while safeguarding sensitive government records with strict access controls.</p>
    `,
    coverImageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "governance",
    daysAgo: 8,
  },
  {
    title: "Coalition Delegates Convene for Regional Unity and Policy Roundtable",
    slug: "coalition-delegates-convene-regional-unity-policy-roundtable",
    summary:
      "Party leaders and grassroots representatives emphasize issue-based campaigns focused on education, healthcare, and job creation.",
    body: `
      <p>Delegates from across the region gathered this week for a policy roundtable centered on strengthening internal party democracy and aligning legislative priorities with citizens' everyday needs.</p>
      <p>Speakers underscored the importance of peaceful civic engagement, inclusive representation, and clear performance benchmarks for elected officials at all levels.</p>
    `,
    coverImageUrl:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "politics",
    daysAgo: 9,
  },
];

async function run() {
  console.log("Ensuring categories exist...");
  await db
    .insert(schema.categories)
    .values(DEFAULT_CATEGORIES)
    .onConflictDoNothing({ target: schema.categories.slug });

  const allCategories = await db.select().from(schema.categories);
  const categoryMap = new Map(allCategories.map((c) => [c.slug, c.id]));

  const [adminUser] = await db
    .select({ id: schema.users.id })
    .from(schema.users)
    .where(eq(schema.users.role, "admin"))
    .limit(1);

  const authorId = adminUser?.id ?? null;
  const now = Date.now();

  console.log("Inserting 10 sample published posts...");
  let insertedCount = 0;

  for (const item of SAMPLE_POSTS) {
    const publishedAt = new Date(now - item.daysAgo * 24 * 60 * 60 * 1000);
    const result = await db
      .insert(schema.posts)
      .values({
        title: item.title,
        slug: item.slug,
        summary: item.summary,
        body: item.body.trim(),
        coverImageUrl: item.coverImageUrl,
        categoryId: categoryMap.get(item.categorySlug) ?? null,
        authorId,
        status: "published",
        featured: Boolean(item.featured),
        publishedAt,
        createdAt: publishedAt,
        updatedAt: publishedAt,
      })
      .onConflictDoNothing({ target: schema.posts.slug })
      .returning({ id: schema.posts.id });

    if (result.length > 0) insertedCount++;
  }

  console.log(`Done! Inserted ${insertedCount} new post(s) (existing slugs skipped).`);
}

run().catch((err) => {
  console.error("Failed to seed posts:", err);
  process.exit(1);
});
