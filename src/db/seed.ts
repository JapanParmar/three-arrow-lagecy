import "dotenv/config";
import { faqs as initialFaqs } from "../data/faqs";
import { hashPassword } from "../lib/password";
import { destroyDb, getDb } from "./index";

const initialTestimonials = [
  {
    customer_name: "Rajeshwar Mehta",
    designation: "Founder, Enigma Precision",
    quote:
      "Three Arrows Legacy has transformed how our family approaches long-term equity and SIP allocation. Their quarterly reviews and clear risk discipline give us genuine peace of mind.",
    avatar_url:
      "https://cdn.21st.dev/assets/mirror/68/68c583189c0e1ce21e113c290c7052e2293db7036c14e54a632fb15290d9b8c4.jpg",
    card_theme: "mint",
  },
  {
    customer_name: "Rika Shinoda",
    designation: "Managing Director, Kintsugi Labs",
    quote:
      "Onboarding our corporate treasury and Demat mandate was seamless—their advisory depth truly stands out.",
    avatar_url:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    card_theme: "blue",
  },
  {
    customer_name: "Vikramaditya Rao",
    designation: "CEO, OdeaoLabs India",
    quote:
      "Their team pairs Nuvama Wealth's institutional execution with real human responsiveness on every IPO and bond allocation.",
    avatar_url:
      "https://cdn.21st.dev/assets/mirror/d7/d7ef0bb3c8517d3cb8bd73c054a87fcfbe86f836cff141a280a6431faa73847a.jpg",
    card_theme: "dark",
  },
  {
    customer_name: "Arjun Kapoor",
    designation: "Director, Labsbo Ventures",
    quote:
      "Clear fee transparency and structured PMS due diligence—Three Arrows Legacy exceeded our expectations from day one.",
    avatar_url:
      "https://cdn.21st.dev/assets/mirror/aa/aaff9c71c06802290840b09e412d9d7a92159d3182cb1fb0e88c216711d27e47.jpg",
    card_theme: "dark",
  },
  {
    customer_name: "Steven Sunny",
    designation: "Co-Founder, Boxefi",
    quote:
      "Their investor servicing desk is exceptional—always available for KYC updates, ASBA guidance, and portfolio rebalancing.",
    avatar_url:
      "https://cdn.21st.dev/assets/mirror/34/34e73337944b73c8b25343cb5ff45ac43bb85358b64dc8d54f88769191d55253.jpg",
    card_theme: "dark",
  },
  {
    customer_name: "Siddharth Nair",
    designation: "Partner, Horizon Infra",
    quote:
      "Three Arrows Legacy has been a key partner in structuring our multi-asset retirement and fixed-income ladder.",
    avatar_url:
      "https://cdn.21st.dev/assets/mirror/5f/5fd63161d12eb2ed836aba11edd36efd6824e27b6a96151c1ee998a037b50f6d.jpg",
    card_theme: "blue",
  },
  {
    customer_name: "Paul Brauch",
    designation: "CTO, Spectrum Systems",
    quote:
      "Three Arrows Legacy has been a true turning point for our wealth journey. Their patient planning, combined with Nuvama Wealth's deep research and governance, has made a lasting impact on our family's financial confidence.",
    avatar_url:
      "https://cdn.21st.dev/assets/mirror/03/037ea54a1e1b16d4cb42b0ef3d87b27d6b39d3ced535afa3f97ef861753b6ea8.jpg",
    card_theme: "mint",
  },
];

export async function seedDatabase() {
  const { db, provider } = getDb();
  const now = new Date();

  const adminEmail = (process.env.ADMIN_SEED_EMAIL || "admin@threearrowlegacy.com").trim().toLowerCase();
  const adminName = (process.env.ADMIN_SEED_NAME || "Three Arrows Admin").trim();
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || "ChangeMeNow!123";

  const existingAdmin = await db
    .selectFrom("admin_users")
    .select("id")
    .where("email", "=", adminEmail)
    .executeTakeFirst();

  if (!existingAdmin) {
    await db
      .insertInto("admin_users")
      .values({
        email: adminEmail,
        name: adminName,
        password_hash: hashPassword(adminPassword),
        role: "superadmin",
        is_active: true,
        last_login_at: null,
        created_at: now,
        updated_at: now,
      })
      .execute();
    console.log(`[db:seed] Created initial admin user: ${adminEmail}`);
  } else {
    console.log(`[db:seed] Admin user already exists: ${adminEmail}`);
  }

  const existingFaqCount = await db
    .selectFrom("faqs")
    .select((eb) => eb.fn.countAll<string>().as("count"))
    .executeTakeFirst();

  if (Number(existingFaqCount?.count || 0) === 0) {
    for (let i = 0; i < initialFaqs.length; i++) {
      const f = initialFaqs[i];
      await db
        .insertInto("faqs")
        .values({
          category: f.category,
          question: f.question,
          answer: f.answer,
          display_order: i + 1,
          is_published: true,
          created_at: now,
          updated_at: now,
        })
        .execute();
    }
    console.log(`[db:seed] Seeded ${initialFaqs.length} FAQs.`);
  } else {
    console.log(`[db:seed] FAQs already present (${existingFaqCount?.count}). Skipping.`);
  }

  const existingTestimonialCount = await db
    .selectFrom("testimonials")
    .select((eb) => eb.fn.countAll<string>().as("count"))
    .executeTakeFirst();

  if (Number(existingTestimonialCount?.count || 0) === 0) {
    for (let i = 0; i < initialTestimonials.length; i++) {
      const t = initialTestimonials[i];
      await db
        .insertInto("testimonials")
        .values({
          customer_name: t.customer_name,
          designation: t.designation,
          quote: t.quote,
          avatar_url: t.avatar_url,
          card_theme: t.card_theme,
          display_order: i + 1,
          is_published: true,
          created_at: now,
          updated_at: now,
        })
        .execute();
    }
    console.log(`[db:seed] Seeded ${initialTestimonials.length} testimonials.`);
  } else {
    console.log(
      `[db:seed] Testimonials already present (${existingTestimonialCount?.count}). Skipping.`
    );
  }

  console.log(`[db:seed] Completed cleanly on provider=${provider}.`);
}

const isDirectRun =
  typeof process !== "undefined" &&
  Array.isArray(process.argv) &&
  process.argv[1]?.includes("seed");

if (isDirectRun) {
  seedDatabase()
    .catch((err) => {
      console.error("[db:seed] Failed:", err);
      process.exitCode = 1;
    })
    .finally(async () => {
      await destroyDb();
    });
}
