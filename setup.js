import { db } from './server/db.js';
import { meals, sponsors } from './shared/schema.js';

async function seedData() {
  console.log('🌱 Seeding database with sample data...');

  try {
    // Sample meals data
    const sampleMeals = [
      {
        name: 'Protein Power Bowl',
        description: 'High-protein quinoa bowl with grilled chicken, black beans, and avocado',
        category: 'lunch',
        calories: 520,
        protein: 35,
        imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400'
      },
      {
        name: 'Greek Yogurt Parfait',
        description: 'Greek yogurt layered with berries, granola, and honey',
        category: 'breakfast',
        calories: 280,
        protein: 20,
        imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400'
      },
      {
        name: 'Grilled Salmon',
        description: 'Omega-3 rich salmon with roasted vegetables and sweet potato',
        category: 'dinner',
        calories: 450,
        protein: 42,
        imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400'
      },
      {
        name: 'Protein Smoothie',
        description: 'Post-workout smoothie with protein powder, banana, and peanut butter',
        category: 'snacks',
        calories: 320,
        protein: 25,
        imageUrl: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400'
      },
      {
        name: 'Whey Protein Powder',
        description: 'High-quality whey protein isolate for muscle recovery',
        category: 'supplements',
        calories: 120,
        protein: 25,
        imageUrl: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400'
      }
    ];

    // Sample sponsors data
    const sampleSponsors = [
      {
        name: 'FitGear Pro',
        category: 'Equipment',
        description: 'Premium fitness equipment and accessories',
        logoUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200',
        offerTitle: '20% Off All Equipment',
        offerDescription: 'Get 20% off on all fitness equipment and accessories',
        discount: '20%',
        isActive: true
      },
      {
        name: 'NutriMax Supplements',
        category: 'Supplements',
        description: 'High-quality sports nutrition and supplements',
        logoUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200',
        offerTitle: 'Buy 2 Get 1 Free',
        offerDescription: 'Special offer on protein powders and pre-workout supplements',
        discount: 'BOGO',
        isActive: true
      },
      {
        name: 'ActiveWear Plus',
        category: 'Apparel',
        description: 'Comfortable and stylish workout clothing',
        logoUrl: 'https://images.unsplash.com/photo-1506629905607-d9d36b10bb40?w=200',
        offerTitle: '15% Student Discount',
        offerDescription: 'Special discount for students on all activewear',
        discount: '15%',
        isActive: true
      }
    ];

    // Insert meals
    console.log('📦 Inserting sample meals...');
    await db.insert(meals).values(sampleMeals);

    // Insert sponsors
    console.log('🏢 Inserting sample sponsors...');
    await db.insert(sponsors).values(sampleSponsors);

    console.log('✅ Database seeded successfully!');
    console.log(`Added ${sampleMeals.length} meals and ${sampleSponsors.length} sponsors`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

seedData()
  .then(() => {
    console.log('🎉 Setup completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('💥 Setup failed:', error);
    process.exit(1);
  });
