const path = require('path');

// Resolve modules from backend/node_modules since this script lives at the project root
const backendDir = path.join(__dirname, 'backend');
const mongoose = require(path.join(backendDir, 'node_modules', 'mongoose'));
const dotenv = require(path.join(backendDir, 'node_modules', 'dotenv'));

// Load environment variables from backend/.env
dotenv.config({ path: path.join(backendDir, '.env') });

const MONGO_URI = process.env.MONGO_URI || 'mongodb://vishakhaojha57_db_user:Savitri321@ac-ea6a4ye-shard-00-00.qntejh6.mongodb.net:27017,ac-ea6a4ye-shard-00-01.qntejh6.mongodb.net:27017,ac-ea6a4ye-shard-00-02.qntejh6.mongodb.net:27017/?ssl=true&authSource=admin&retryWrites=true&w=majority&appName=Cluster0';

// Register models
require('./backend/models/User');
require('./backend/models/Lesson');
require('./backend/models/Quiz');
require('./backend/models/Progress');

const User = mongoose.model('User');
const Lesson = mongoose.model('Lesson');
const Quiz = mongoose.model('Quiz');
const Progress = mongoose.model('Progress');

const frenchLessonsData = [
  {
    title: 'Introduction to French Greetings',
    description: 'Learn standard greetings and farewells in French.',
    language: 'French',
    order: 1,
    content: 'Greet people with "Bonjour" (Hello/Good morning) or "Salut" (Hi - informal). Bid farewell using "Au revoir" (Goodbye) or "À bientôt" (See you soon). Use "Merci" to say thank you and "S\'il vous plaît" for please.',
    quizzes: [
      {
        question: 'How do you say "Hello" in French?',
        options: ['Bonjour', 'Au revoir', 'Merci', 'S\'il vous plaît'],
        correctAnswer: 'Bonjour',
        points: 10
      },
      {
        question: 'What is the informal French greeting meaning "Hi"?',
        options: ['Bonjour', 'Salut', 'Bonsoir', 'Adieu'],
        correctAnswer: 'Salut',
        points: 10
      },
      {
        question: 'What does "Au revoir" mean?',
        options: ['Good morning', 'Please', 'Thank you', 'Goodbye'],
        correctAnswer: 'Goodbye',
        points: 10
      }
    ]
  },
  {
    title: 'French Numbers 1 to 10',
    description: 'Master counting from one to ten in French.',
    language: 'French',
    order: 2,
    content: 'Numbers in French are: un (1), deux (2), trois (3), quatre (4), cinq (5), six (6), sept (7), huit (8), neuf (9), dix (10). Practice pronouncing them aloud!',
    quizzes: [
      {
        question: 'What is the French word for the number 3?',
        options: ['Un', 'Deux', 'Trois', 'Quatre'],
        correctAnswer: 'Trois',
        points: 10
      },
      {
        question: 'Which number does "Sept" represent?',
        options: ['6', '7', '8', '9'],
        correctAnswer: '7',
        points: 10
      },
      {
        question: 'Which French number comes immediately after "Neuf" (9)?',
        options: ['Dix', 'Huit', 'Six', 'Cinq'],
        correctAnswer: 'Dix',
        points: 10
      }
    ]
  },
  {
    title: 'Common French Pronouns',
    description: 'Understand basic subject pronouns for everyday speech.',
    language: 'French',
    order: 3,
    content: 'Subject pronouns let you identify who is doing the action. In French, they are: Je (I), Tu (You - informal), Il (He), Elle (She), Nous (We), Vous (You - formal/plural), Ils (They - masculine/mixed), Elles (They - feminine).',
    quizzes: [
      {
        question: 'Which French pronoun means "I"?',
        options: ['Je', 'Tu', 'Il', 'Nous'],
        correctAnswer: 'Je',
        points: 10
      },
      {
        question: 'What is the polite or plural word for "You" in French?',
        options: ['Tu', 'Nous', 'Vous', 'Ils'],
        correctAnswer: 'Vous',
        points: 10
      },
      {
        question: 'What does the pronoun "Elle" mean?',
        options: ['He', 'She', 'They', 'We'],
        correctAnswer: 'She',
        points: 10
      }
    ]
  },
  {
    title: 'Basic French Colors',
    description: 'Learn vocabulary for primary and secondary colors.',
    language: 'French',
    order: 4,
    content: 'Expand your vocabulary with French colors: Rouge (Red), Bleu (Blue), Vert (Green), Jaune (Yellow), Noir (Black), Blanc (White), Rose (Pink), and Orange (Orange).',
    quizzes: [
      {
        question: 'What color is "Bleu"?',
        options: ['Red', 'Green', 'Blue', 'Black'],
        correctAnswer: 'Blue',
        points: 10
      },
      {
        question: 'How do you say "Red" in French?',
        options: ['Rouge', 'Vert', 'Jaune', 'Blanc'],
        correctAnswer: 'Rouge',
        points: 10
      },
      {
        question: 'What color is "Vert"?',
        options: ['Yellow', 'White', 'Green', 'Black'],
        correctAnswer: 'Green',
        points: 10
      }
    ]
  },
  {
    title: 'Ordering Food in a French Café',
    description: 'Learn useful phrases to interact with servers.',
    language: 'French',
    order: 5,
    content: 'When entering a café, say "Bonjour". To order, say "Je voudrais..." (I would like...) or "Un café, s\'il vous plaît" (A coffee, please). To request the check, say "L\'addition, s\'il vous plaît" (The bill, please).',
    quizzes: [
      {
        question: 'What does "S\'il vous plaît" mean?',
        options: ['Thank you', 'Please', 'Excuse me', 'Hello'],
        correctAnswer: 'Please',
        points: 10
      },
      {
        question: 'How do you request the bill in French?',
        options: ["L'addition, s'il vous plaît", "Un café, s'il vous plaît", 'Bonjour', 'Merci'],
        correctAnswer: "L'addition, s'il vous plaît",
        points: 10
      },
      {
        question: 'What does "un café" mean?',
        options: ['a tea', 'a croissant', 'a coffee', 'a water'],
        correctAnswer: 'a coffee',
        points: 10
      }
    ]
  }
];

const germanLessonsData = [
  {
    title: 'Introduction to German Greetings',
    description: 'Learn simple ways to say hello and goodbye in German.',
    language: 'German',
    order: 1,
    content: 'Greet others with "Hallo" (Hello) or "Guten Morgen" (Good morning). Say goodbye with "Tschüss" (Bye - informal) or "Auf Wiedersehen" (Goodbye - formal). Say thank you using "Danke", and please or welcome with "Bitte".',
    quizzes: [
      {
        question: 'How do you say "Hello" in German?',
        options: ['Hallo', 'Tschüss', 'Danke', 'Bitte'],
        correctAnswer: 'Hallo',
        points: 10
      },
      {
        question: 'What does the informal German parting "Tschüss" mean?',
        options: ['Hello', 'Please', 'Goodbye', 'Thank you'],
        correctAnswer: 'Goodbye',
        points: 10
      },
      {
        question: 'What is the English translation of "Guten Morgen"?',
        options: ['Good afternoon', 'Good evening', 'Good morning', 'Goodbye'],
        correctAnswer: 'Good morning',
        points: 10
      }
    ]
  },
  {
    title: 'German Numbers 1 to 10',
    description: 'Master counting from one to ten in German.',
    language: 'German',
    order: 2,
    content: 'Learn numbers: eins (1), zwei (2), drei (3), vier (4), fünf (5), sechs (6), sieben (7), acht (8), neun (9), zehn (10). Take notice of the spelling patterns.',
    quizzes: [
      {
        question: 'What is the German word for the number 5?',
        options: ['Drei', 'Vier', 'Fünf', 'Sechs'],
        correctAnswer: 'Fünf',
        points: 10
      },
      {
        question: 'What number does the word "Acht" stand for?',
        options: ['6', '7', '8', '9'],
        correctAnswer: '8',
        points: 10
      },
      {
        question: 'Which number is "Zehn"?',
        options: ['2', '10', '1', '4'],
        correctAnswer: '10',
        points: 10
      }
    ]
  },
  {
    title: 'German Subject Pronouns',
    description: 'Identify subject pronouns for basic sentence structure.',
    language: 'German',
    order: 3,
    content: 'Subject pronouns in German indicate who is speaking or being spoken about: ich (I), du (you - informal), er (he), sie (she), es (it), wir (we), ihr (you all), sie (they), Sie (you - formal/capitalized).',
    quizzes: [
      {
        question: 'Which German pronoun translates to "I"?',
        options: ['ich', 'du', 'er', 'wir'],
        correctAnswer: 'ich',
        points: 10
      },
      {
        question: 'What is the informal singular word for "you" in German?',
        options: ['ich', 'du', 'sie', 'ihr'],
        correctAnswer: 'du',
        points: 10
      },
      {
        question: 'What does the pronoun "wir" translate to?',
        options: ['He', 'She', 'They', 'We'],
        correctAnswer: 'We',
        points: 10
      }
    ]
  },
  {
    title: 'Common German Colors',
    description: 'Color vocabulary for describing everyday objects.',
    language: 'German',
    order: 4,
    content: 'Learn common colors: Rot (Red), Blau (Blue), Grün (Green), Gelb (Yellow), Schwarz (Black), Weiß (White), Grau (Grey), and Braun (Brown).',
    quizzes: [
      {
        question: 'What color is "Rot"?',
        options: ['Blue', 'Red', 'Green', 'Yellow'],
        correctAnswer: 'Red',
        points: 10
      },
      {
        question: 'How do you say "Green" in German?',
        options: ['Grün', 'Blau', 'Rot', 'Gelb'],
        correctAnswer: 'Grün',
        points: 10
      },
      {
        question: 'What color does the word "Weiß" represent?',
        options: ['Black', 'White', 'Yellow', 'Blue'],
        correctAnswer: 'White',
        points: 10
      }
    ]
  },
  {
    title: 'Basic German Conversation Phrases',
    description: 'Ask and answer basic questions when meeting someone.',
    language: 'German',
    order: 5,
    content: 'Use simple conversation starters: "Wie geht es dir?" (How are you?), "Mir geht es gut" (I am doing well), "Wie heißt du?" (What is your name?), "Ich heiße..." (My name is...), and "Woher kommst du?" (Where are you from?).',
    quizzes: [
      {
        question: 'What does "Danke" mean?',
        options: ['Please', 'Thank you', 'Excuse me', 'Hello'],
        correctAnswer: 'Thank you',
        points: 10
      },
      {
        question: 'How do you ask "How are you?" in German?',
        options: ['Wie geht es dir?', 'Wie heißt du?', 'Woher kommst du?', 'Guten Tag'],
        correctAnswer: 'Wie geht es dir?',
        points: 10
      },
      {
        question: 'What is the German word for "Please"?',
        options: ['Danke', 'Bitte', 'Hallo', 'Tschüss'],
        correctAnswer: 'Bitte',
        points: 10
      }
    ]
  }
];

const seedDatabase = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected successfully!');

    // Clean existing data
    console.log('Clearing old database records (User, Lesson, Quiz, Progress)...');
    await User.deleteMany({});
    await Lesson.deleteMany({});
    await Quiz.deleteMany({});
    await Progress.deleteMany({});
    console.log('🗑️ Database cleared!');

    // Seed default User
    const defaultUser = await User.create({
      username: 'default_learner',
      email: 'learner@example.com',
      password: 'password123'
    });
    console.log(`👤 Seeded default learner: ${defaultUser.username} (${defaultUser.email})`);

    // Merge lessons data
    const allLessonsData = [...frenchLessonsData, ...germanLessonsData];

    for (const lessonItem of allLessonsData) {
      // Destructure quiz arrays to insert them separately
      const { quizzes, ...lessonFields } = lessonItem;

      // Create Lesson
      const createdLesson = await Lesson.create(lessonFields);
      console.log(`📖 Created Lesson: [${createdLesson.language}] Order ${createdLesson.order} - "${createdLesson.title}"`);

      // Prepare and create Quizzes associated with this lessonId
      const quizItems = quizzes.map(q => ({
        ...q,
        lesson: createdLesson._id
      }));

      const createdQuizzes = await Quiz.insertMany(quizItems);
      console.log(`   ❓ Seeded ${createdQuizzes.length} quiz questions.`);
    }

    console.log('\n🎉 Seed script finished successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during seeding process:', error);
    process.exit(1);
  }
};

seedDatabase();
