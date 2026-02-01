import { seed } from './seed';

async function bootstrap() {
  try {
    await seed();
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

bootstrap();
