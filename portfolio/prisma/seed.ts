import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.siteSettings.findFirst();
  if (!existing) {
    await prisma.siteSettings.create({
      data: {
        name: "Nakul Sharma",
        title: "API Developer | Currently Learning Machine Learning | Aspiring AI Engineer",
        about: "I am a B.Tech CSE (AI) 3rd year student at ABESIT, AKTU. I specialize in Python, backend development, and data science libraries like NumPy, Pandas, Matplotlib, and Scikit-learn. I also know SQL and am currently learning Django.",
        email: "nakulsharmavats123@gmail.com",
        githubUrl: "https://github.com/nakulsharma02",
        linkedinUrl: "https://www.linkedin.com/in/nakul-sharma-782576356",
        discordUrl: "https://discord.com/users/1350863068510556243",
        twitterUrl: "",
        resumeUrl: "",
        profileImage: "",
        skills: "Python,Backend Development,FastAPI,NumPy,Pandas,Matplotlib,Scikit-learn,SQL,Django,Machine Learning",
      },
    });
    console.log("✅ SiteSettings seeded");
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
