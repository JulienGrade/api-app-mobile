// @ts-ignore
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

function generateArticles() {
    const topicsReact = [
        "Navigation avancée avec React Navigation",
        "Optimiser les performances React Native",
        "Gestion d'état avec Zustand",
        "TanStack Query en production",
        "Architecture feature-based",
        "Animations avec Reanimated",
        "Design system mobile scalable",
        "Formulaires robustes avec React Hook Form",
        "Gestion offline-first",
        "Structurer un projet Expo pro",
    ];

    const topicsBackend = [
        "JWT vs Session",
        "Pourquoi implémenter un refresh token",
        "Rotation sécurisée des tokens",
        "Architecture REST scalable",
        "Validation avec Zod",
        "Pagination efficace en base de données",
        "Gestion des rôles RBAC",
        "Logs et observabilité",
        "Sécuriser une API Express",
        "Optimisation Prisma",
    ];

    const articles: {
        title: string;
        content: string;
        categorySlug: string;
    }[] = [];

    // 30 articles React Native
    for (let i = 0; i < 30; i++) {
        const topic = topicsReact[i % topicsReact.length];
        articles.push({
            title: `${topic} - Partie ${i + 1}`,
            content: `
        Cet article explique en détail ${topic}.
        
        Nous abordons les bonnes pratiques, les erreurs fréquentes
        et les optimisations possibles dans un contexte production.
        
        Exemple concret, code, explication architecturale et retour d'expérience.
        
        Ceci est un article généré automatiquement pour enrichir
        le scroll infini de l'application mobile.
      `,
            categorySlug: "react-native",
        });
    }

    // 30 articles Backend
    for (let i = 0; i < 30; i++) {
        const topic = topicsBackend[i % topicsBackend.length];
        articles.push({
            title: `${topic} - Cas pratique ${i + 1}`,
            content: `
        Analyse approfondie de ${topic}.
        
        Implémentation sécurisée, pièges courants,
        patterns avancés et considérations production.
        
        Architecture, gestion des erreurs, optimisation,
        et retours terrain.
        
        Contenu pédagogique généré pour tests pagination.
      `,
            categorySlug: "backend",
        });
    }

    return articles;
}

async function main() {
    // ---------------------
    // USERS
    // ---------------------

    const userEmail = "demo@demo.com";
    const userPassword = await bcrypt.hash("Password123!", 10);

    await prisma.user.upsert({
        where: { email: userEmail },
        update: {},
        create: {
            email: userEmail,
            password: userPassword,
            role: "USER",
        },
    });

    const adminEmail = "admin@demo.com";
    const adminPassword = await bcrypt.hash("Admin123!", 10);

    await prisma.user.upsert({
        where: { email: adminEmail },
        update: {},
        create: {
            email: adminEmail,
            password: adminPassword,
            role: "ADMIN",
        },
    });

    console.log("Users seeded");

    // ---------------------
    // CATEGORIES
    // ---------------------

    const catReact = await prisma.category.upsert({
        where: { slug: "react-native" },
        update: {},
        create: { name: "React Native", slug: "react-native" },
    });

    const catBackend = await prisma.category.upsert({
        where: { slug: "backend" },
        update: {},
        create: { name: "Backend", slug: "backend" },
    });

    console.log("Categories seeded");

    // ---------------------
    // ARTICLES
    // ---------------------

    const generatedArticles = generateArticles();

    for (const article of generatedArticles) {
        const categoryId =
            article.categorySlug === "react-native"
                ? catReact.id
                : catBackend.id;

        await prisma.article.create({
            data: {
                title: article.title,
                content: article.content,
                categoryId,
            },
        });
    }

    console.log(`${generatedArticles.length} articles created`);
    console.log("Seed completed successfully");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });